// واجهة هاتف RTL مستقلة لمساعد التأكيد — يدوية برك: ما تتصل، ما تبعث، ما تربط توصيل.
// الحفظ في localStorage متاع هذا المتصفح برك + تصدير/استيراد نسخة احتياطية؛ ما كاش خادم.
import { TYPES, STATUSES, REASONS, NEXT_OUTCOMES, createItem, recordAttempt, undoLastAttempt, removeItem, dueQueue, dueSignature, sortedRest, nextUpcoming, duplicatePhones, metrics, whatsappLink, callScript, filterItems } from "./core.js";
import { serializeBackup, parseBackup, saveItems, loadItems, clearItems, parseExternalChange, itemsEqual, assertImportFileSize } from "./storage.js";

export const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (r) => `${Math.round(r * 100)}%`;
const fmtTotal = (t) => (t ? `${Number(t).toLocaleString("fr-DZ")} دينار جزائري` : "المجموع ما تحددش");
const fmtWhen = (iso) => (iso ? new Date(iso).toLocaleString("ar-DZ", { dateStyle: "medium", timeStyle: "short" }) : "—");

export function metricsHtml(items) {
  const m = metrics(items);
  const card = (label, value) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`;
  // النسبة مع أساسها «50% (1/2)»: التاجر يشوف على واش تحسبت، وكي ما تحسم
  // حتى واحد تبان «—» ماشي 0% اللي تخليه يحسب الخدمة خاسرة وهي مازال ما بداتش.
  const rate = (r, num, base) => (base ? `${pct(r)} (${num}/${base})` : "—");
  const cards = [
    card("الكل", m.total), card("يستنى التأكيد", m.pending), card("محاولات", m.attempts),
    card("نسبة التأكيد — المحسومين برك", rate(m.confirmationRate, m.confirmed, m.confirmationBase)),
    card("نسبة التسليم — المكمّلين برك", rate(m.deliveryRate, m.delivered, m.deliveryBase)),
    card("نسبة الرجوع — المكمّلين برك", rate(m.returnRate, m.returned, m.deliveryBase)),
  ];
  // ملخص أسباب الخسارة يبان غير كي كاين ملغي/راجع: التاجر يشوف واش يصلح أولا
  if (m.lossReasons.length) {
    const list = m.lossReasons.map((r) => `${esc(r.reason)}: ${r.count} (${pct(r.share)})`).join(" · ");
    cards.push(`<div class="stat wide"><span>أسباب الإلغاء والرجوع — من بياناتك انت برك</span><strong>${list}</strong></div>`);
  }
  return cards.join("");
}

export function duplicatesHtml(items) {
  const dups = duplicatePhones(items);
  if (!dups.length) return "";
  return `<p class="warn" role="alert">تنبيه: أرقام مكررة — ${dups.map((d) => `${esc(d.phone)} (${d.ids.length})`).join("، ")}. تحقق قبل ما تشحن، ممكن طلب مكرر.</p>`;
}

export const ALL_OUTCOMES = ["confirmed", "unreachable", "cancelled", "delivered", "returned"];

// وقت رجوع «ما ردش» كان يتعمر بمنتقي تاريخ/ساعة في كل مرة — بزاف لمسات في
// الهاتف والتاجر في نص مكالمات. زرّان سريعان يعمرو الحقل (بعد ساعة / غدوة
// نفس الوقت) والتاجر يبقى هو اللي يضغط «ما ردش» باش يتسجل، ولا يبدل الوقت بيدو.
export function callbackPreset(kind, now = new Date()) {
  const d = new Date(now);
  if (kind === "hour") d.setHours(d.getHours() + 1);
  else if (kind === "tomorrow") d.setDate(d.getDate() + 1);
  else return null;
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

// deletable=false يخفي زر المسح: لوحة التاجر تخفيه على العنصر المرتبط بطلب
// موجود، خاطر مسحو من الطابور برك ترجعو المزامنة ولا تكسر حالة الطلب.
// cardOpts.canUndo/showWhatsapp=false يخفيو التراجع/واتساب: اللوحة تحبسهم كي
// حالة الطلب المرتبط تقدمت (تشحن) باش ما يبانش زر ميت ولا رسالة «قبل الشحن».
export function itemCardHtml(item, allowedOutcomes = ALL_OUTCOMES, deletable = true, cardOpts = {}) {
  // غير النتائج اللي تسمح بيها حالة العنصر (NEXT_OUTCOMES) وتسمح بيها الجهة
  // العارضة معا: البطاقة النهائية ما فيهاش أزرار نتيجة تتضغط بالغالط.
  const allowed = (NEXT_OUTCOMES[item.status] || []).filter((s) => allowedOutcomes.includes(s));
  const outcomes = allowed
    .map((s) => `<button type="button" class="btn outcome" data-action="${s}" data-id="${esc(item.id)}">${STATUSES[s]}</button>`).join("");
  const reasons = REASONS.map((r) => `<option value="${esc(r)}">${r ? esc(r) : "السبب (اختياري)"}</option>`).join("");
  // التراجع يبان غير كي آخر نتيجة هي الحالة الحالية: ضغطة غالطة على نتيجة
  // نهائية تتصلح، بصح تبديل جا من المزامنة ما يتكتبش فوقو من هنا.
  const last = item.attempts[item.attempts.length - 1];
  const undo = last && last.outcome === item.status && cardOpts.canUndo !== false
    ? `<div class="row"><button type="button" class="btn" data-undo="${esc(item.id)}" aria-label="ارجع على آخر نتيجة لـ${esc(item.name)}">ارجع على آخر نتيجة (${esc(STATUSES[last.outcome])})</button></div>`
    : "";
  // وقت ونتيجة آخر محاولة كانو يتسجلو وما يبانوش (العدد برك): التاجر ما يعرفش
  // وقتاش اتصل آخر مرة فيعاود يتصل في نفس الساعة ولا يحسب روحو ما اتصلش أصلا.
  const lastNote = last
    ? ` · آخر محاولة: ${esc(STATUSES[last.outcome] || last.outcome)}${Number.isNaN(Date.parse(last.at)) ? "" : ` — ${esc(fmtWhen(last.at))}`}`
    : "";
  // «ما ردش» يتكرر بلا حد: البطاقة كانت تعرض العدد برك، والتاجر يعاود يتصل
  // بنفس الطريقة ولا يخلي العنصر معلقا للأبد. من 3 محاولات بلا رد نطلبو منو
  // يقرر بنفسو (وقت مختلف/واتساب يدوي/إلغاء) — ما يتلغى حتى شيء وحدو.
  const noAnswer = item.attempts.filter((a) => a.outcome === "unreachable").length;
  const noAnswerNote = noAnswer >= 3 && ["pending", "unreachable"].includes(item.status)
    ? `<p class="warn">تنبيه: ما ردش في ${noAnswer} محاولات — قبل ما تعاود تتصل قرر: وقت مختلف، واتساب يدوي، ولا إلغاء بسبب «ما ردش». ما يتبدل حتى شيء وحدو.</p>`
    : "";
  // إجراءات التأكيد للي مازال يستنى برك: نص المكالمة يقول «نأكدو طلبك» فما
  // يبانش على مؤكد ولا نهائي، وواتساب النهائي (ملغي/مُسلّم/راجع) يختفي باش
  // ضغطة غالطة ما تبعثش طلب تأكيد على طلب محسوم. الاتصال يبقى دايما —
  // التاجر يقدر يحتاج يتصل على رجوع ولا استفسار — وواتساب المؤكد يبقى
  // برسالة «طلبك مؤكد» من whatsappLink، ماشي طلب تأكيد جديد.
  const needsConfirm = ["pending", "unreachable"].includes(item.status);
  const showWhatsapp = (needsConfirm || item.status === "confirmed") && cardOpts.showWhatsapp !== false;
  return `<article class="card" data-card="${esc(item.id)}" tabindex="-1">
    <header><strong>${esc(item.name)}</strong><span class="badge">${esc(TYPES[item.type])} · ${esc(STATUSES[item.status])}</span></header>
    <p>${esc(item.title)} — ${esc(fmtTotal(item.total))}</p>
    ${item.details ? `<p class="muted">${esc(item.details)}</p>` : ""}
    <p class="muted" dir="ltr">${esc(item.phone)}</p>
    <p class="muted">المحاولات: ${item.attempts.length}${lastNote}${item.nextCallAt ? ` · الرجوع: ${esc(fmtWhen(item.nextCallAt))}` : ""}${item.reason ? ` · السبب: ${esc(item.reason)}` : ""}</p>
    ${noAnswerNote}
    <div class="row">
      <a class="btn primary" href="tel:${esc(item.phone)}" aria-label="اتصال بـ${esc(item.name)}">اتصال</a>
      ${showWhatsapp ? `<a class="btn" href="${esc(whatsappLink(item))}" target="_blank" rel="noopener" aria-label="واتساب يدوي لـ${esc(item.name)}">واتساب يدوي</a>` : ""}
    </div>
    ${needsConfirm ? `<details class="script">
      <summary>نص المكالمة — اقراه قبل ما تتصل</summary>
      <ol>${callScript(item).split("\n").map((line) => `<li>${esc(line)}</li>`).join("")}</ol>
      <button type="button" class="btn" data-copy-script="${esc(item.id)}" aria-label="انسخ نص مكالمة ${esc(item.name)}">انسخ نص المكالمة</button>
    </details>` : ""}
    ${allowed.length ? `<label>السبب<select data-reason="${esc(item.id)}" aria-label="سبب نتيجة ${esc(item.name)}">${reasons}</select></label>
    ${allowed.includes("unreachable") ? `<label>وقت الرجوع إذا ما ردش<input type="datetime-local" data-callback="${esc(item.id)}" aria-label="وقت رجوع ${esc(item.name)} إذا ما ردش"></label>
    <div class="row wrap" role="group" aria-label="وقت رجوع سريع لـ${esc(item.name)}">
      <button type="button" class="btn" data-callback-preset="hour" data-id="${esc(item.id)}" aria-label="رجوع ${esc(item.name)} بعد ساعة">بعد ساعة</button>
      <button type="button" class="btn" data-callback-preset="tomorrow" data-id="${esc(item.id)}" aria-label="رجوع ${esc(item.name)} غدوة نفس الوقت">غدوة نفس الوقت</button>
    </div>` : ""}
    <div class="row wrap" role="group" aria-label="نتيجة محاولة ${esc(item.name)}">${outcomes}</div>`
    : (NEXT_OUTCOMES[item.status] || []).length
      ? `<p class="muted">ما كاش نتيجة تتسجل من هنا لهذي الحالة — تبديلها يكون من قائمة الطلبات.</p>`
      : `<p class="muted">حالة نهائية في طابور التأكيد — ما تتبدلش بنتيجة جديدة من هنا.</p>`}
    ${undo}
    ${deletable ? `<div class="row"><button type="button" class="btn" data-remove="${esc(item.id)}" aria-label="امسح عنصر ${esc(item.name)} من الطابور">امسح هذا العنصر</button></div>` : ""}
  </article>`;
}

// outcomesFor(item) يخلي اللوحة تحبس نتائج التسليم/الرجوع على الطلبات المرتبطة بيها،
// خاطر حالة الشحن والتسليم والمخزون والربح تتبدل من قائمة الطلبات برك.
// headingLevel: المساعد المستقل h2، وداخل لوحة التاجر الطابور تحت h2 متاع اللوحة فيولي h3.
export function queueHtml(items, now = new Date(), outcomesFor = () => ALL_OUTCOMES, headingLevel = 2, query = "", canDelete = () => true, cardOptsFor = () => ({})) {
  const h = headingLevel === 3 ? "h3" : "h2";
  const searching = String(query ?? "").trim() !== "";
  const shown = filterItems(items, query);
  const due = dueQueue(shown, now);
  const dueIds = new Set(due.map((i) => i.id));
  // الباقي مرتب بالمكالمة الأقرب أولا والنهائي آخر حاجة، ماشي بترتيب الإدخال
  const rest = sortedRest(shown.filter((i) => !dueIds.has(i.id)));
  // كي ما كاش مستحق، التاجر يعرف المكالمة الجاية وقتاش بلا ما يقلب كل البطاقات
  const next = due.length ? null : nextUpcoming(shown, now);
  const nextNote = next
    ? `<p class="muted">${searching ? "المكالمة الجاية في نتائج البحث" : "المكالمة الجاية"}: ${esc(next.name)} — ${esc(fmtWhen(next.nextCallAt))}.</p>`
    : "";
  const section = (title, list, empty) =>
    `<section><${h}>${title} (${list.length})</${h}>${list.length ? list.map((i) => itemCardHtml(i, outcomesFor(i), canDelete(i), cardOptsFor(i))).join("") : `<p class="muted">${empty}</p>`}</section>`;
  // البحث يصفّي العرض برك: الإحصائيات وتنبيه التكرار يبقاو على كل العناصر
  const note = searching ? `<p class="muted">نتائج البحث: ${shown.length} من ${items.length} — امسح البحث باش تشوف الكل.</p>` : "";
  const emptyDue = searching && !shown.length ? "ما لقينا حتى عنصر يطابق البحث." : "ما كاش حتى واحد مستحق الآن.";
  return note + nextNote + section("مستحق الآن — اتصل بهذو أولا", due, emptyDue)
    + section("الباقي", rest, searching ? "ما كاش نتائج أخرى في البحث." : "ما كاش عناصر أخرى.");
}

// نسخ نص المكالمة: writeText تجي من المتصفح (clipboard) ولا خيالية في الاختبار.
// إذا النسخ ما خدمش نرميو باش الواجهة تقولها صراحة، ماشي تدعي بلي تنسخ.
export async function copyCallScript(item, writeText) {
  if (typeof writeText !== "function") throw new Error("النسخ ما يخدمش في هذا المتصفح");
  const text = callScript(item);
  await writeText(text);
  return text;
}

// التحديث التلقائي كي يولي واحد مستحق ما لازمش يمسح خدمة التاجر في نصها:
// سبب مختار، وقت رجوع معمر، نص مكالمة مفتوح، ولا تركيز داخل الطابور —
// التحديث يتأجل للتوقيت الجاي (التوقيع يبقى قديم) ماشي يضيع ما عمرو.
export function queueBusy(root, active = null) {
  if (!root) return false;
  if (active && root.contains?.(active)) return true;
  if (root.querySelector?.("details.script[open]")) return true;
  return [...(root.querySelectorAll?.("[data-reason],[data-callback]") || [])].some((el) => el.value);
}

// تسجيل نتيجة يعاود رسم الطابور كامل: الزر المضغوط يتمسح، التركيز يرجع
// لأول الصفحة، والبطاقة تهبط لقسم «الباقي» — في قائمة طويلة التاجر يضيع
// بلاصتو ويعاود يقلب من الفوق بعد كل مكالمة. الهدف بعد النتيجة: اتصال
// المستحق اللي بعدو في ترتيب قبل الضغطة (ويلف لأول مستحق بقى إذا كان هو
// الأخير)، وكي ما يبقى حتى مستحق يبقى التركيز على نفس البطاقة باش التراجع
// يبقى قريبا. التراجع يرجع العنصر مستحقا فيبقى التركيز على اتصالو هو،
// والخدمة على بطاقة من «الباقي» ما تقفزش بالتاجر لقسم المستحقين.
export function nextFocusTarget(before, after, actedId, now = new Date(), query = "") {
  const beforeDue = dueQueue(filterItems(before, query), now).map((i) => i.id);
  const afterShown = filterItems(after, query);
  const afterDue = new Set(dueQueue(afterShown, now).map((i) => i.id));
  const actedShown = afterShown.some((i) => i.id === actedId);
  if (afterDue.has(actedId) && !beforeDue.includes(actedId)) return { id: actedId, kind: "call" };
  if (!beforeDue.includes(actedId)) {
    if (actedShown) return { id: actedId, kind: "card" };
    const first = beforeDue.find((id) => afterDue.has(id));
    return first ? { id: first, kind: "call" } : null;
  }
  const idx = beforeDue.indexOf(actedId);
  const next = [...beforeDue.slice(idx + 1), ...beforeDue.slice(0, idx)].find((id) => afterDue.has(id));
  if (next) return { id: next, kind: "call" };
  return actedShown ? { id: actedId, kind: "card" } : null;
}

// يركز على الهدف بعد إعادة الرسم (المتصفح يمرر ليه وحدو فتبقى بلاصة
// التاجر في القائمة). البحث بـ dataset ماشي selector مبني من المعرف،
// خاطر معرف مستورد يقدر فيه علامات تكسر الـ selector.
export function restoreQueueFocus(root, target) {
  if (!root || !target) return false;
  const card = [...(root.querySelectorAll?.("[data-card]") || [])].find((el) => el.dataset?.card === target.id);
  if (!card) return false;
  const el = target.kind === "call" ? card.querySelector?.('a[href^="tel:"]') || card : card;
  el.focus?.();
  return true;
}

export const demoItems = (now = new Date()) => [
  createItem({ type: "order", name: "زبون خيالي 1", phone: "0550000001", title: "منتج تجريبي", total: 3500, details: "العنوان خيالي — للتجربة برك" }, now),
  createItem({ type: "appointment", name: "زبونة خيالية 2", phone: "0660000002", title: "موعد خدمة تجريبي" }, now),
];

// ربط DOM — يخدم غير في صفحة المساعد المستقلة (فيها #addForm)، باش لوحة التاجر
// والاختبارات في Node يقدرو يستوردو الدوال النقية بلا ما يتربط DOM غالط.
if (typeof document !== "undefined" && document.querySelector("#addForm")) {
  const loaded = loadItems(localStorage);
  let items = loaded.items;
  let query = "";
  let lastDueSig = null;
  let externalPending = false;
  const $ = (s) => document.querySelector(s);
  // التوقيع على المعروض برك (بعد البحث): مستحق خارج البحث ما يعاودش الرسم بلا فايدة
  const sigNow = () => dueSignature(filterItems(items, query));
  const render = (msg = "") => {
    externalPending = false;
    $("#stats").innerHTML = metricsHtml(items);
    $("#dups").innerHTML = duplicatesHtml(items);
    $("#queue").innerHTML = queueHtml(items, new Date(), undefined, 2, query);
    lastDueSig = sigNow();
    $("#msg").textContent = msg;
  };
  // حقل البحث خارج #queue: الكتابة تعاود عرض الطابور برك، التركيز ما يضيعش
  $("#queueSearch").addEventListener("input", (e) => {
    query = e.target.value;
    $("#queue").innerHTML = queueHtml(items, new Date(), undefined, 2, query);
    lastDueSig = sigNow();
  });
  // الصفحة تبقى مفتوحة ووقت الرجوع يفوت: كل 30 ثانية (وعند الرجوع للصفحة
  // بعد ما كانت في الخلفية، وين المؤقتات تتباطأ في الهاتف) نتحققو من
  // المستحقين ونعاودو عرض الطابور غير كي تبدلو، ونتأجلو كي التاجر في نص خدمة.
  const refreshDue = () => {
    // تبديل جا من صفحة أخرى والتاجر كان في نص خدمة: البيانات تحدثت في
    // الذاكرة وقتها (باش حفظو الجاي ما يمسحش إضافة الجهة الأخرى)، والعرض
    // يتجدد هنا غير كي يخلص اللي في يدو.
    if (externalPending && !queueBusy($("#queue"), document.activeElement)) {
      render("تبدل الطابور في صفحة أخرى وتحدث العرض هنا.");
      return;
    }
    const sig = sigNow();
    if (sig === lastDueSig) return;
    if (queueBusy($("#queue"), document.activeElement)) return;
    lastDueSig = sig;
    $("#queue").innerHTML = queueHtml(items, new Date(), undefined, 2, query);
    const n = dueQueue(filterItems(items, query)).length;
    if (n && !$("#msg").textContent.includes("⚠"))
      $("#msg").textContent = `ولى عندك ${n} مستحق الآن — اتصل بهذو أولا.`;
  };
  setInterval(refreshDue, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshDue(); });
  // نفس الحفظ مفتوح في لوحة التاجر ولا تبويب آخر: إضافة من الجهة الأخرى
  // كانت تتمسح بصمت كي هذي الصفحة تحفظ نسختها القديمة. حدث storage يوصل
  // هنا برك كي جهة أخرى تبدل، فنحدثو البيانات في الحين والعرض إذا ما كانش
  // التاجر في نص خدمة داخل بطاقة.
  window.addEventListener("storage", (e) => {
    const r = parseExternalChange(e.key, e.newValue);
    if (!r) return;
    if (r.corrupted) {
      $("#msg").textContent = "⚠ تبدل حفظ الطابور في صفحة أخرى بقيمة خاسرة — ما بدلنا والو هنا. عاود حمّل الصفحة ولا استورد نسخة احتياطية.";
      return;
    }
    if (itemsEqual(items, r.items)) return;
    items = r.items;
    if (queueBusy($("#queue"), document.activeElement)) {
      externalPending = true;
      $("#msg").textContent = "تبدل الطابور في صفحة أخرى — البيانات تحدثت وما تتمسحش، والعرض يتجدد كي تكمل اللي في يدك.";
    } else {
      render(`تبدل الطابور في صفحة أخرى — ولى فيه ${items.length} عنصر هنا ثاني.`);
    }
  });
  // كل تغيير يتسجل محليا؛ إذا التخزين رفض (ممتلئ/محظور) نقولوها صراحة ماشي بصمت.
  const persist = (msg) => {
    try { saveItems(localStorage, items); render(msg); }
    catch { render(msg + " ⚠ ما تسجلش محليا — التخزين ممتلئ ولا محظور، صدّر نسخة احتياطية."); }
  };
  $("#addForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    try {
      const next = f.get("nextCallAt");
      items = [...items, createItem({
        type: f.get("type"), name: f.get("name"), phone: f.get("phone"), title: f.get("title"),
        total: Number(f.get("total") || 0), details: f.get("details"),
        nextCallAt: next ? new Date(next).toISOString() : undefined,
      })];
      e.target.reset();
      persist("تزاد للطابور وتسجل محليا.");
    } catch (err) { render(err.message); }
  });
  $("#queue").addEventListener("click", async (e) => {
    const presetBtn = e.target.closest("[data-callback-preset]");
    if (presetBtn) {
      const input = document.querySelector(`[data-callback="${CSS.escape(presetBtn.dataset.id)}"]`);
      const value = callbackPreset(presetBtn.dataset.callbackPreset);
      if (input && value) {
        input.value = value;
        $("#msg").textContent = `تحدد وقت الرجوع: ${fmtWhen(new Date(value).toISOString())} — اضغط «ما ردش» باش يتسجل، ولا بدلو بيدك.`;
      }
      return;
    }
    const copyBtn = e.target.closest("[data-copy-script]");
    if (copyBtn) {
      const item = items.find((i) => i.id === copyBtn.dataset.copyScript);
      try {
        await copyCallScript(item, navigator.clipboard?.writeText?.bind(navigator.clipboard));
        $("#msg").textContent = "تنسخ نص المكالمة — الصقو وين تحب، والاتصال يبقى بيدك.";
      } catch { $("#msg").textContent = "النسخ ما خدمش في هذا المتصفح — افتح نص المكالمة وانسخو بيدك."; }
      return;
    }
    const undoBtn = e.target.closest("[data-undo]");
    if (undoBtn) {
      const item = items.find((i) => i.id === undoBtn.dataset.undo);
      if (!item) return;
      const last = item.attempts[item.attempts.length - 1];
      if (!confirm(`ترجع على آخر نتيجة (${STATUSES[last?.outcome] || ""}) متاع ${item.name}؟ المحاولة تتمسح والحالة ترجع كيما كانت قبلها.`)) return;
      const before = items;
      try {
        items = items.map((i) => (i.id === item.id ? undoLastAttempt(i) : i));
        persist("تراجعت على آخر نتيجة وتسجل محليا.");
        restoreQueueFocus($("#queue"), nextFocusTarget(before, items, item.id, new Date(), query));
      } catch (err) { render(err.message); restoreQueueFocus($("#queue"), { id: item.id, kind: "card" }); }
      return;
    }
    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      const item = items.find((i) => i.id === removeBtn.dataset.remove);
      if (!item) return;
      if (!confirm(`تمسح عنصر ${item.name} (${item.phone}) من الطابور؟ ما يرجعش إلا بنسخة احتياطية مصدّرة.`)) return;
      const before = items;
      try {
        items = removeItem(items, item.id);
        persist("تمسح العنصر من الطابور وتسجل محليا.");
        restoreQueueFocus($("#queue"), nextFocusTarget(before, items, item.id, new Date(), query));
      } catch (err) { render(err.message); restoreQueueFocus($("#queue"), { id: item.id, kind: "card" }); }
      return;
    }
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const reason = document.querySelector(`[data-reason="${CSS.escape(id)}"]`)?.value || "";
    const cb = document.querySelector(`[data-callback="${CSS.escape(id)}"]`)?.value;
    const before = items;
    try {
      items = items.map((i) => (i.id === id
        ? recordAttempt(i, btn.dataset.action, { reason, nextCallAt: cb ? new Date(cb).toISOString() : null })
        : i));
      persist("تسجلت النتيجة محليا.");
      restoreQueueFocus($("#queue"), nextFocusTarget(before, items, id, new Date(), query));
    } catch (err) { render(err.message); restoreQueueFocus($("#queue"), { id, kind: "card" }); }
  });
  $("#demo").addEventListener("click", () => { items = [...items, ...demoItems()]; persist("تزادت بيانات خيالية للتجربة برك."); });
  $("#clear").addEventListener("click", () => {
    if (items.length && !confirm(`تمسح ${items.length} عنصر من هذا المتصفح؟ ما يرجعوش إلا بنسخة احتياطية مصدّرة.`)) return;
    items = []; clearItems(localStorage); render("تمسح كلش من هذا المتصفح.");
  });
  $("#export").addEventListener("click", () => {
    const blob = new Blob([serializeBackup(items)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `confirmation-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
    render(`تصدّرت نسخة احتياطية فيها ${items.length} عنصر. احفظها في بلاصة آمنة — فيها أرقام زبائنك.`);
  });
  $("#importFile").addEventListener("change", async (e) => {
    const file = e.target.files[0]; e.target.value = "";
    if (!file) return;
    try {
      assertImportFileSize(file.size); // ملف ضخم يترفض قبل ما يتقرا في ذاكرة الهاتف
      const imported = parseBackup(await file.text()); // يرمي قبل ما يمس البيانات الحالية
      if (!confirm(`تستورد ${imported.length} عنصر وتبدّل بيهم ${items.length} الحاليين؟`)) { render("تلغى الاستيراد، بياناتك ما تبدلتش."); return; }
      items = imported; persist(`استوردت ${imported.length} عنصر وتسجلو محليا.`);
    } catch (err) { render("الاستيراد ترفض: " + err.message + " — بياناتك الحالية ما تمسّتش."); }
  });
  render(loaded.corrupted
    ? "⚠ لقينا بيانات محلية خاسرة: احتفظنا بيها وحدها وبدينا فارغين. استورد نسخة احتياطية إذا عندك."
    : items.length ? `رجعنا ${items.length} عنصر من الحفظ المحلي.` : "");
}
