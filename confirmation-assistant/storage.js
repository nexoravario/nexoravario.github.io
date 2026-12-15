// حفظ محلي ونسخة احتياطية لمساعد التأكيد — في متصفح المستعمل برك، ما كاش خادم.
// الاستيراد ذرّي: أي عنصر غالط يرفض الملف كامل وما يمسش البيانات الحالية.
import { TYPES, STATUSES, REASONS, normalizePhone } from "./core.js";

export const STORAGE_KEY = "nexora-confirmation-assistant:v1";
export const CORRUPT_KEY = STORAGE_KEY + ":corrupt";
const APP_ID = "nexora-confirmation-assistant";
const VERSION = 1;
const MAX_ITEMS = 5000;
const MAX_TEXT = 2_000_000; // ~2MB، يكفي آلاف الطلبات ويحبس ملفات ضخمة

const bad = (msg) => { throw new Error(msg); };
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
  if (!TYPES[raw.type]) bad("النسخة غير صالحة: النوع");
  if (!STATUSES[raw.status]) bad("النسخة غير صالحة: الحالة");
  const reason = raw.reason ?? "";
  if (!REASONS.includes(reason)) bad("النسخة غير صالحة: السبب");
  const total = raw.total ?? 0;
  if (typeof total !== "number" || !Number.isFinite(total) || total < 0) bad("النسخة غير صالحة: المجموع");
  if (!Array.isArray(raw.attempts) || raw.attempts.length > 100) bad("النسخة غير صالحة: المحاولات");
  const attempts = raw.attempts.map((a) => {
    if (!a || typeof a !== "object" || !STATUSES[a.outcome] || a.outcome === "pending") bad("النسخة غير صالحة: محاولة");
    const r = a.reason ?? "";
    if (!REASONS.includes(r)) bad("النسخة غير صالحة: سبب محاولة");
    return { at: isoOrNull(a.at, "وقت محاولة") ?? bad("النسخة غير صالحة: وقت محاولة"), outcome: a.outcome, reason: r };
  });
  return {
    id: str(raw.id, "المعرف", 100),
    type: raw.type,
    name: str(raw.name, "الاسم", 200),
    phone: normalizePhone(raw.phone), // يرمي إذا الرقم ماشي جزائري صحيح
    title: str(raw.title, "الطلب أو الخدمة", 300),
    total,
    details: typeof raw.details === "string" ? raw.details.trim().slice(0, 1000) : "",
    status: raw.status,
    attempts,
    nextCallAt: isoOrNull(raw.nextCallAt, "وقت الرجوع"),
    reason,
    createdAt: isoOrNull(raw.createdAt, "وقت الإنشاء") ?? new Date().toISOString(),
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
