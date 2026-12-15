// واجهة هاتف RTL مستقلة لمساعد التأكيد — يدوية برك: ما تتصل، ما تبعث، ما تربط توصيل.
// الحفظ في localStorage متاع هذا المتصفح برك + تصدير/استيراد نسخة احتياطية؛ ما كاش خادم.
import { TYPES, STATUSES, REASONS, NEXT_OUTCOMES, createItem, recordAttempt, dueQueue, duplicatePhones, metrics, whatsappLink, callScript } from "./core.js";
import { serializeBackup, parseBackup, saveItems, loadItems, clearItems } from "./storage.js";

export const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (r) => `${Math.round(r * 100)}%`;
const fmtTotal = (t) => (t ? `${Number(t).toLocaleString("fr-DZ")} دينار جزائري` : "المجموع ما تحددش");
const fmtWhen = (iso) => (iso ? new Date(iso).toLocaleString("ar-DZ", { dateStyle: "medium", timeStyle: "short" }) : "—");

export function metricsHtml(items) {
  const m = metrics(items);
  const card = (label, value) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`;
  return [
    card("الكل", m.total), card("يستنى التأكيد", m.pending), card("محاولات", m.attempts),
    card("نسبة التأكيد", pct(m.confirmationRate)), card("نسبة التسليم", pct(m.deliveryRate)), card("نسبة الرجوع", pct(m.returnRate)),
  ].join("");
}

export function duplicatesHtml(items) {
  const dups = duplicatePhones(items);
  if (!dups.length) return "";
  return `<p class="warn" role="alert">تنبيه: أرقام مكررة — ${dups.map((d) => `${esc(d.phone)} (${d.ids.length})`).join("، ")}. تحقق قبل ما تشحن، ممكن طلب مكرر.</p>`;
}

export const ALL_OUTCOMES = ["confirmed", "unreachable", "cancelled", "delivered", "returned"];

export function itemCardHtml(item, allowedOutcomes = ALL_OUTCOMES) {
  // غير النتائج اللي تسمح بيها حالة العنصر (NEXT_OUTCOMES) وتسمح بيها الجهة
  // العارضة معا: البطاقة النهائية ما فيهاش أزرار نتيجة تتضغط بالغالط.
  const allowed = (NEXT_OUTCOMES[item.status] || []).filter((s) => allowedOutcomes.includes(s));
  const outcomes = allowed
    .map((s) => `<button type="button" class="btn outcome" data-action="${s}" data-id="${esc(item.id)}">${STATUSES[s]}</button>`).join("");
  const reasons = REASONS.map((r) => `<option value="${esc(r)}">${r ? esc(r) : "السبب (اختياري)"}</option>`).join("");
  return `<article class="card" data-card="${esc(item.id)}">
    <header><strong>${esc(item.name)}</strong><span class="badge">${esc(TYPES[item.type])} · ${esc(STATUSES[item.status])}</span></header>
    <p>${esc(item.title)} — ${esc(fmtTotal(item.total))}</p>
    ${item.details ? `<p class="muted">${esc(item.details)}</p>` : ""}
    <p class="muted" dir="ltr">${esc(item.phone)}</p>
    <p class="muted">المحاولات: ${item.attempts.length}${item.nextCallAt ? ` · الرجوع: ${esc(fmtWhen(item.nextCallAt))}` : ""}${item.reason ? ` · السبب: ${esc(item.reason)}` : ""}</p>
    <div class="row">
      <a class="btn primary" href="tel:${esc(item.phone)}" aria-label="اتصال بـ${esc(item.name)}">اتصال</a>
      <a class="btn" href="${esc(whatsappLink(item))}" target="_blank" rel="noopener" aria-label="واتساب يدوي لـ${esc(item.name)}">واتساب يدوي</a>
    </div>
    <details class="script">
      <summary>نص المكالمة — اقراه قبل ما تتصل</summary>
      <ol>${callScript(item).split("\n").map((line) => `<li>${esc(line)}</li>`).join("")}</ol>
      <button type="button" class="btn" data-copy-script="${esc(item.id)}" aria-label="انسخ نص مكالمة ${esc(item.name)}">انسخ نص المكالمة</button>
    </details>
    ${allowed.length ? `<label>السبب<select data-reason="${esc(item.id)}" aria-label="سبب نتيجة ${esc(item.name)}">${reasons}</select></label>
    ${allowed.includes("unreachable") ? `<label>وقت الرجوع إذا ما ردش<input type="datetime-local" data-callback="${esc(item.id)}" aria-label="وقت رجوع ${esc(item.name)} إذا ما ردش"></label>` : ""}
    <div class="row wrap" role="group" aria-label="نتيجة محاولة ${esc(item.name)}">${outcomes}</div>`
    : `<p class="muted">حالة نهائية في طابور التأكيد — ما تتبدلش من هنا.</p>`}
  </article>`;
}

// outcomesFor(item) يخلي اللوحة تحبس نتائج التسليم/الرجوع على الطلبات المرتبطة بيها،
// خاطر حالة الشحن والتسليم والمخزون والربح تتبدل من قائمة الطلبات برك.
// headingLevel: المساعد المستقل h2، وداخل لوحة التاجر الطابور تحت h2 متاع اللوحة فيولي h3.
export function queueHtml(items, now = new Date(), outcomesFor = () => ALL_OUTCOMES, headingLevel = 2) {
  const h = headingLevel === 3 ? "h3" : "h2";
  const due = dueQueue(items, now);
  const dueIds = new Set(due.map((i) => i.id));
  const rest = items.filter((i) => !dueIds.has(i.id));
  const section = (title, list, empty) =>
    `<section><${h}>${title} (${list.length})</${h}>${list.length ? list.map((i) => itemCardHtml(i, outcomesFor(i))).join("") : `<p class="muted">${empty}</p>`}</section>`;
  return section("مستحق الآن — اتصل بهذو أولا", due, "ما كاش حتى واحد مستحق الآن.")
    + section("الباقي", rest, "ما كاش عناصر أخرى.");
}

// نسخ نص المكالمة: writeText تجي من المتصفح (clipboard) ولا خيالية في الاختبار.
// إذا النسخ ما خدمش نرميو باش الواجهة تقولها صراحة، ماشي تدعي بلي تنسخ.
export async function copyCallScript(item, writeText) {
  if (typeof writeText !== "function") throw new Error("النسخ ما يخدمش في هذا المتصفح");
  const text = callScript(item);
  await writeText(text);
  return text;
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
  const $ = (s) => document.querySelector(s);
  const render = (msg = "") => {
    $("#stats").innerHTML = metricsHtml(items);
    $("#dups").innerHTML = duplicatesHtml(items);
    $("#queue").innerHTML = queueHtml(items);
    $("#msg").textContent = msg;
  };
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
    const copyBtn = e.target.closest("[data-copy-script]");
    if (copyBtn) {
      const item = items.find((i) => i.id === copyBtn.dataset.copyScript);
      try {
        await copyCallScript(item, navigator.clipboard?.writeText?.bind(navigator.clipboard));
        $("#msg").textContent = "تنسخ نص المكالمة — الصقو وين تحب، والاتصال يبقى بيدك.";
      } catch { $("#msg").textContent = "النسخ ما خدمش في هذا المتصفح — افتح نص المكالمة وانسخو بيدك."; }
      return;
    }
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const reason = document.querySelector(`[data-reason="${CSS.escape(id)}"]`)?.value || "";
    const cb = document.querySelector(`[data-callback="${CSS.escape(id)}"]`)?.value;
    try {
      items = items.map((i) => (i.id === id
        ? recordAttempt(i, btn.dataset.action, { reason, nextCallAt: cb ? new Date(cb).toISOString() : null })
        : i));
      persist("تسجلت النتيجة محليا.");
    } catch (err) { render(err.message); }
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
      const imported = parseBackup(await file.text()); // يرمي قبل ما يمس البيانات الحالية
      if (!confirm(`تستورد ${imported.length} عنصر وتبدّل بيهم ${items.length} الحاليين؟`)) { render("تلغى الاستيراد، بياناتك ما تبدلتش."); return; }
      items = imported; persist(`استوردت ${imported.length} عنصر وتسجلو محليا.`);
    } catch (err) { render("الاستيراد ترفض: " + err.message + " — بياناتك الحالية ما تمسّتش."); }
  });
  render(loaded.corrupted
    ? "⚠ لقينا بيانات محلية خاسرة: احتفظنا بيها وحدها وبدينا فارغين. استورد نسخة احتياطية إذا عندك."
    : items.length ? `رجعنا ${items.length} عنصر من الحفظ المحلي.` : "");
}
