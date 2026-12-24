// حفظ محلي ونسخة احتياطية لمساعد التأكيد — في متصفح المستعمل برك، ما كاش خادم.
// الاستيراد ذرّي: أي عنصر غالط يرفض الملف كامل وما يمسش البيانات الحالية.
import { TYPES, STATUSES, REASONS, FIELD_LIMITS, normalizePhone } from "./core.js";

export const STORAGE_KEY = "nexora-confirmation-assistant:v1";
export const CORRUPT_KEY = STORAGE_KEY + ":corrupt";
const APP_ID = "nexora-confirmation-assistant";
const VERSION = 1;
const MAX_ITEMS = 5000;
const MAX_TEXT = 2_000_000; // ~2MB، يكفي آلاف الطلبات ويحبس ملفات ضخمة
// حد الحروف يخدم بعد ما الملف يتقرا كامل في ذاكرة الهاتف: ملف غالط ضخم
// (فيديو تبدل اسمو .json) كان يعلّق الصفحة قبل ما يترفض. نفحصو حجم الملف
// قبل القراءة، بسقف بايتات ما يكسر حتى نسخة شرعية: نص ≤2M حرف ما يفوتش
// 6MB في UTF-8 (3 بايتات للحرف كحد أقصى)، والعربية 2 برك.
export const MAX_IMPORT_FILE_BYTES = 6_000_000;
export function assertImportFileSize(size) {
  if (typeof size === "number" && Number.isFinite(size) && size > MAX_IMPORT_FILE_BYTES)
    bad("الملف كبير بزاف — اختار ملف النسخة الاحتياطية الصحيح");
}

const bad = (msg) => { throw new Error(msg); };
// مفاتيح موروثة (constructor/__proto__) تتعدى بحثا عاديا في TYPES/STATUSES
// وتدخل عنصرا مسموما يعطل رسم الطابور ويبقى في الحفظ المحلي — ملكية صريحة برك.
const has = (o, k) => typeof k === "string" && Object.hasOwn(o, k);
const str = (v, label, max) => {
  if (typeof v !== "string" || !v.trim() || v.trim().length > max) bad(`النسخة غير صالحة: ${label}`);
  return v.trim();
};
const isoOrNull = (v, label) => {
  if (v === null || v === undefined) return null;
  if (typeof v !== "string" || Number.isNaN(Date.parse(v))) bad(`النسخة غير صالحة: ${label}`);
  return new Date(v).toISOString();
};

// يبني عنصرا نظيفا بحقول معروفة برك — أي حقل زائد/غريب يطيح، ما يدخلش للتطبيق.
export function validateItem(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) bad("النسخة غير صالحة: عنصر ماشي كائن");
  if (!has(TYPES, raw.type)) bad("النسخة غير صالحة: النوع");
  if (!has(STATUSES, raw.status)) bad("النسخة غير صالحة: الحالة");
  const rawReason = raw.reason ?? "";
  if (!REASONS.includes(rawReason)) bad("النسخة غير صالحة: السبب");
  // السبب يخص غير ما ردش/ملغي/راجع (كيما recordAttempt): نسخة قديمة فيها
  // «مؤكد · السبب: ما ردش» تتنظف وقت الحفظ/الاستيراد ماشي تبقى تكذب في البطاقة.
  const reasonFor = (status, r) => (["unreachable", "cancelled", "returned"].includes(status) ? r : "");
  const reason = reasonFor(raw.status, rawReason);
  const total = raw.total ?? 0;
  if (typeof total !== "number" || !Number.isFinite(total) || total < 0) bad("النسخة غير صالحة: المجموع");
  // ما كاش حد عددي للمحاولات هنا: التسجيل يقبل «ما ردش» بلا حد، وحد 100 كان
  // يخلي العنصر 101 يسمم حفظ الطابور كامل برسالة «التخزين ممتلئ» المضللة
  // والتصدير ثاني يفشل. الاستيراد محبوس بـ MAX_TEXT وMAX_ITEMS، والحفظ
  // المحلي إذا فات حصة المتصفح يتنبه في الواجهة والتصدير يبقى ممكنا.
  if (!Array.isArray(raw.attempts)) bad("النسخة غير صالحة: المحاولات");
  const attempts = raw.attempts.map((a) => {
    if (!a || typeof a !== "object" || !has(STATUSES, a.outcome) || a.outcome === "pending") bad("النسخة غير صالحة: محاولة");
    const r = a.reason ?? "";
    if (!REASONS.includes(r)) bad("النسخة غير صالحة: سبب محاولة");
    const attempt = { at: isoOrNull(a.at, "وقت محاولة") ?? bad("النسخة غير صالحة: وقت محاولة"), outcome: a.outcome, reason: reasonFor(a.outcome, r) };
    // حالة ما قبل النتيجة (للتراجع): تتقبل مدققة إذا موجودة، والنسخ القديمة
    // بلا بيها تبقى صالحة والتراجع يستنتج الحالة من المحاولة اللي قبلها.
    if (a.prevStatus !== undefined) {
      if (!has(STATUSES, a.prevStatus)) bad("النسخة غير صالحة: حالة قبل النتيجة");
      attempt.prevStatus = a.prevStatus;
    }
    if (a.prevReason !== undefined) {
      if (!REASONS.includes(a.prevReason)) bad("النسخة غير صالحة: سبب قبل النتيجة");
      // كي الحالة اللي قبلها معروفة وما عندهاش سبب (يستنى/مؤكد/مُسلّم)،
      // السبب القديم يطيح باش التراجع ما يرجعوش على بطاقة ما يخصهاش.
      attempt.prevReason = a.prevStatus !== undefined ? reasonFor(a.prevStatus, a.prevReason) : a.prevReason;
    }
    if (a.prevNextCallAt !== undefined) attempt.prevNextCallAt = isoOrNull(a.prevNextCallAt, "وقت رجوع قبل النتيجة");
    return attempt;
  });
  const createdAt = isoOrNull(raw.createdAt, "وقت الإنشاء") ?? new Date().toISOString();
  // عنصر يستنى/ما ردش بلا وقت رجوع (نسخة قديمة/مستوردة) كان يبقى في «الباقي»
  // وما يبانش مستحقا أبدا: يتصلح لوقت إنشائو فيبان مستحقا الآن والتاجر يقرر.
  // المؤكد/النهائي بلا وقت يبقاو كيما هوما — ما عندهمش مكالمة جاية.
  const nextCallAt = isoOrNull(raw.nextCallAt, "وقت الرجوع")
    ?? (["pending", "unreachable"].includes(raw.status) ? createdAt : null);
  return {
    id: str(raw.id, "المعرف", FIELD_LIMITS.id),
    type: raw.type,
    name: str(raw.name, "الاسم", FIELD_LIMITS.name),
    phone: normalizePhone(raw.phone), // يرمي إذا الرقم ماشي جزائري صحيح
    title: str(raw.title, "الطلب أو الخدمة", FIELD_LIMITS.title),
    total,
    details: raw.details === undefined ? "" : typeof raw.details === "string" && raw.details.trim().length <= FIELD_LIMITS.details ? raw.details.trim() : bad("النسخة غير صالحة: التفاصيل"),
    status: raw.status,
    attempts,
    nextCallAt,
    reason,
    createdAt,
  };
}

export function validateItems(list) {
  if (!Array.isArray(list)) bad("النسخة غير صالحة: ما كاش قائمة عناصر");
  if (list.length > MAX_ITEMS) bad(`النسخة كبيرة بزاف: أكثر من ${MAX_ITEMS} عنصر`);
  const items = list.map(validateItem);
  if (new Set(items.map((i) => i.id)).size !== items.length) bad("النسخة غير صالحة: معرفات مكررة");
  return items;
}

export function serializeBackup(items, now = new Date()) {
  return JSON.stringify({ app: APP_ID, version: VERSION, exportedAt: now.toISOString(), items: validateItems(items) }, null, 2);
}

export function parseBackup(text) {
  if (typeof text !== "string" || text.length > MAX_TEXT) bad("الملف كبير بزاف ولا فارغ");
  let data;
  try { data = JSON.parse(text); } catch { bad("الملف ماشي JSON صحيح"); }
  if (!data || data.app !== APP_ID) bad("هذا الملف ماشي نسخة احتياطية من مساعد التأكيد");
  if (data.version !== VERSION) bad("إصدار النسخة ما يدعموش هذا التطبيق");
  return validateItems(data.items);
}

// storage: أي كائن فيه getItem/setItem/removeItem (localStorage في المتصفح، خيالي في الاختبار).
export function saveItems(storage, items) {
  storage.setItem(STORAGE_KEY, serializeBackup(items));
}

export function loadItems(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  if (raw === null || raw === undefined || raw === "") return { items: [], corrupted: false };
  try {
    return { items: parseBackup(raw), corrupted: false };
  } catch {
    // ما نمسحوش البيانات الخاسرة بصمت: نحتفظو بيها في مفتاح وحدو ونبداو فارغين مع تنبيه.
    try { storage.setItem(CORRUPT_KEY, raw); storage.removeItem(STORAGE_KEY); } catch { /* التخزين ممتلئ/محظور */ }
    return { items: [], corrupted: true };
  }
}

export function clearItems(storage) {
  storage.removeItem(STORAGE_KEY);
}

// سطحان مفتوحان معا (المساعد + لوحة التاجر، ولا زوج تبويبات) على نفس الحفظ:
// اللي يحفظ ثانيا كان يكتب فوق إضافة الأول بصمت خاطر نسختو في الذاكرة قديمة.
// حدث `storage` يوصل للصفحات الأخرى برك (ماشي اللي حفظت)، فنقراو القيمة
// الجديدة مدققة كيما الاستيراد: مفتاح آخر يتجاهل، مسح في الجهة الأخرى يولي
// قائمة فارغة، وقيمة خاسرة ما تبدل والو هنا وتتنبه في الواجهة.
export function parseExternalChange(key, newValue) {
  if (key !== STORAGE_KEY) return null;
  if (newValue === null || newValue === undefined || newValue === "") return { items: [], corrupted: false };
  try {
    return { items: parseBackup(newValue), corrupted: false };
  } catch {
    return { items: null, corrupted: true };
  }
}

// مقارنة بعد التنظيف/التدقيق: حفظ جاي من الجهة الأخرى بنفس العناصر بالضبط
// (مثلا مزامنة اللوحة عاودت حفظت نفس الشي) ما يعاودش الرسم ولا يزعج التاجر.
export function itemsEqual(a, b) {
  try {
    return JSON.stringify(validateItems(a)) === JSON.stringify(validateItems(b));
  } catch {
    return false;
  }
}
