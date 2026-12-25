// ربط لوحة التاجر بمساعد التأكيد — محلي ويدوي برك: ما يتصل، ما يبعث، ما يربط توصيل.
// طلب اللوحة الجديد يدخل طابور التأكيد وحدو بمعرف ثابت (بلا إعادة كتابة وبلا تكرار)،
// ونتيجة التأكيد ترجع لحالة الطلب. الشحن/التسليم/الرجوع يبقاو من قائمة الطلبات برك،
// خاطر هوما اللي يحركو المخزون والربح.
import { createItem, recordAttempt, undoLastAttempt, removeItem, FIELD_LIMITS } from "../confirmation-assistant/core.js";
import { WILAYAS, orderTotal, transition, assertConfirmableStock } from "./merchant-core.js";

export const ORDER_PREFIX = "order:";
export const linkedOrderId = (item) =>
  item && typeof item.id === "string" && item.id.startsWith(ORDER_PREFIX)
    ? item.id.slice(ORDER_PREFIX.length)
    : null;

// النتائج المسموحة في طابور اللوحة تتبع حالة الطلب المرتبط، ماشي الربط برك:
// المرتبط ما يتسلمش/يرجعش من هنا، والمشحون كان يعرض زر «ملغي» والضغط عليه
// يترفض دايما (الشحن ما يتلغاش من الطابور) — زر ميت يضيع وقت التاجر ويخليه
// يحسب الإلغاء تسجل. الجديد: تأكيد/ما ردش/إلغاء، المؤكد: إلغاء قبل الشحن
// برك، والمشحون وما بعدو يتبدلو من قائمة الطلبات برك. اليتيم (طلبو تمسح)
// يبقى كيما كان، والمستقل بلا حبس (undefined = كل النتائج).
export const outcomesFor = (item, orders = []) => {
  const oid = linkedOrderId(item);
  if (!oid) return undefined;
  const order = orders.find((o) => o.id === oid);
  if (!order || order.status === "new") return ["confirmed", "unreachable", "cancelled"];
  if (order.status === "confirmed") return ["cancelled"];
  return [];
};

// زر التراجع وواتساب البطاقة يتبعو حالة الطلب المرتبط ثاني، ماشي حالة العنصر
// برك: طلب تأكد من الطابور ومن بعد تشحن كانت بطاقتو تعرض «ارجع على آخر نتيجة»
// والضغط عليه (بعد تأكيد) يترفض دايما خاطر الشحن ما يتمسحش، وواتساب يقول
// للزبون «علّمنا قبل الشحن» والطلب تشحن خلاص. التراجع يبان غير كي حالة الطلب
// هي بالضبط نتيجة الضغطة (نفس حارس applyQueueUndo)، وواتساب الطابور يبان غير
// كي رسالتو تطابق حالة الطلب — المشحون عندو واتساب قائمة الطلبات بحالتو الصحيحة.
// المستقل واليتيم (طلبو تمسح) ما يتحبسوش.
export const canUndoFromQueue = (orders, item) => {
  const oid = linkedOrderId(item);
  if (!oid) return true;
  const order = orders.find((o) => o.id === oid);
  if (!order) return true;
  const from = { confirmed: "confirmed", cancelled: "cancelled", unreachable: "new" }[item.status];
  return from !== undefined && order.status === from;
};
export const canWhatsappFromQueue = (orders, item) => {
  const oid = linkedOrderId(item);
  if (!oid) return true;
  const order = orders.find((o) => o.id === oid);
  if (!order) return true;
  return (["pending", "unreachable"].includes(item.status) && order.status === "new")
    || (item.status === "confirmed" && order.status === "confirmed");
};

export function confirmationItemForOrder(order, now = new Date()) {
  const wilaya = WILAYAS.find((w) => w[0] === order.wilaya)?.[1] || order.wilaya;
  const details = [`${wilaya}${order.commune ? " - " + order.commune : ""}`, order.notes]
    .filter(Boolean).join(" · ");
  // الطابور عرض مختصر: الحقول الطويلة تتقص لحد الحفظ باش المزامنة ما تتكسرش،
  // والبيانات الكاملة تبقى في طلب اللوحة نفسو.
  return createItem({
    id: ORDER_PREFIX + order.id,
    type: "order",
    name: String(order.customer).slice(0, FIELD_LIMITS.name),
    phone: order.phone,
    title: `${order.productName} × ${order.quantity}`.slice(0, FIELD_LIMITS.title),
    total: orderTotal(order),
    details: details.slice(0, FIELD_LIMITS.details),
  }, now);
}

// حالة الطلب في اللوحة -> حالة عنصر التأكيد، كي التاجر يبدلها من قائمة الطلبات.
const ITEM_STATUS_FOR_ORDER = {
  confirmed: "confirmed", shipped: "confirmed",
  delivered: "delivered", returned: "returned", cancelled: "cancelled",
};

// يزامن في الاتجاهين بلا ما يخترع محاولات:
// - طلب جديد بلا عنصر -> يتزاد للطابور (مرة وحدة، بالمعرف الثابت).
// - عنصر مؤكد/ملغي وطلبو مازال جديد (تأكد في صفحة المساعد) -> الطلب يتبع.
// - طلب تقدم في اللوحة وعنصرو مازال يستنى -> العنصر يتبع وما يبقاش مستحق.
// - طلب تأكد من الطابور ومن بعد تشحن وتسلم/رجع في اللوحة -> العنصر يتبع
//   للأمام برك (مؤكد->مُسلّم/راجع، مُسلّم->راجع): بلا هذا يبقى «مؤكد» للأبد،
//   نسب التسليم/الرجوع ما تتحسبش، وتنبيه الأرقام المكررة يبقى شاعل على زبون
//   تسلم طلبو. مؤكد->ملغي من اللوحة يبقى تعارضا يتنبه، ما يتكتبش فوق التأكيد.
// - تعارض نهائي (مثلا عنصر ملغي وطلب مؤكد) ما يتبدل حتى واحد ويتحسب باش يتنبه.
//   كل تركيبة محسومة ما تطابقش تتحسب: راجع×مشحون/مُسلّم/ملغي ومُسلّم×مشحون/ملغي
//   وملغي×راجع كانو صامتين — التاجر يحسب الربح مُسلّم والطابور يقول راجع.
export function syncOrdersAndQueue(orders, items, now = new Date(), products = null) {
  let nextOrders = orders;
  let nextItems = items;
  let added = 0, conflicts = 0;
  const itemByOrder = new Map();
  for (const item of nextItems) {
    const oid = linkedOrderId(item);
    if (oid) itemByOrder.set(oid, item);
  }
  for (const order of orders) {
    const item = itemByOrder.get(order.id);
    if (!item) {
      if (order.status === "new") {
        // طلب قديم برقم غالط ولا معرف طويل ما يكسرش اللوحة كاملة:
        // يتخطى ويتحسب تعارض باش يتنبه التاجر ويصلحو بنفسو.
        try {
          const created = confirmationItemForOrder(order, now);
          nextItems = [...nextItems, created];
          itemByOrder.set(order.id, created);
          added++;
        } catch { conflicts++; }
      }
      continue;
    }
    if (order.status === "new" && (item.status === "confirmed" || item.status === "cancelled")) {
      // تأكيد جا من المساعد المستقل يحجز المخزون ثاني: إذا ما يكفيش ما نأكدوش
      // الطلب بصمت فوق مخزون سالب — يتحسب تعارضا يتنبه بيه التاجر ويقرر بنفسو
      // (يلغي مؤكدا آخر ولا يصحح المخزون)، والعنصر يبقى مؤكدا كيما سجلو.
      // الفحص على nextOrders باش تأكيدين في نفس المزامنة يشوفو حجز بعضاهم.
      let blocked = false;
      if (item.status === "confirmed" && products) {
        try { assertConfirmableStock(order, nextOrders, products); } catch { blocked = true; }
      }
      if (blocked) conflicts++;
      else nextOrders = nextOrders.map((o) => (o.id === order.id ? transition(o, item.status) : o));
    } else if (ITEM_STATUS_FOR_ORDER[order.status] && (
      ["pending", "unreachable"].includes(item.status) ||
      (item.status === "confirmed" && ["delivered", "returned"].includes(ITEM_STATUS_FOR_ORDER[order.status])) ||
      (item.status === "delivered" && ITEM_STATUS_FOR_ORDER[order.status] === "returned")
    )) {
      // تبديل اللوحة ما معاهش سبب: سبب «ما ردش» متاع محاولة قديمة كان يبقى
      // على المؤكد، وكي يتلغى الطلب من اللوحة يولي هو «سبب الإلغاء» في ملخص
      // الخسائر وهو كاذب. ضرك يطيح، والإلغاء/الرجوع من اللوحة يبانو «بلا سبب
      // مسجل» بصراحة ماشي بسبب مخترع من محاولة فاتت.
      nextItems = nextItems.map((i) => (i.id === item.id
        ? { ...i, status: ITEM_STATUS_FOR_ORDER[order.status], nextCallAt: null, reason: "" }
        : i));
    } else if (
      (item.status === "cancelled" && ["confirmed", "shipped", "delivered", "returned"].includes(order.status)) ||
      (item.status === "confirmed" && order.status === "cancelled") ||
      (["delivered", "returned"].includes(item.status) && ["new", "confirmed", "shipped", "cancelled"].includes(order.status)) ||
      (item.status === "returned" && order.status === "delivered")
    ) {
      conflicts++;
    }
  }
  return { orders: nextOrders, items: nextItems, added, conflicts };
}

// نتيجة من طابور اللوحة: تسجل المحاولة، وإذا العنصر مربوط بطلب جديد
// المؤكد/الملغي يبدلو حالة الطلب في نفس العملية. التسليم/الرجوع للمرتبط يترفضو.
export function applyQueueOutcome(orders, items, itemId, outcome, opts = {}) {
  const item = items.find((i) => i.id === itemId);
  if (!item) throw new Error("العنصر ما كاش في الطابور");
  const oid = linkedOrderId(item);
  if (oid && (outcome === "delivered" || outcome === "returned")) {
    throw new Error("الشحن والتسليم والرجوع يتبدلو من قائمة الطلبات، ماشي من طابور التأكيد");
  }
  // «ما ردش» على طلب تقدم في اللوحة (مؤكد/مشحون/مُسلّم/راجع/ملغي) كانت
  // تتقبل في العمق مع أن outcomesFor يخفي الزر: العنصر يرجع مستحقا بوقت
  // رجوع فيعاود التاجر يتصل يطلب تأكيد طلب محسوم، والمحاولة ما تتراجعش
  // خاطر canUndoFromQueue يشترط طلبا جديدا. اليتيم والمستقل ما يتحبسوش.
  if (oid && outcome === "unreachable") {
    const order = orders.find((o) => o.id === oid);
    if (order && order.status !== "new")
      throw new Error("حالة الطلب في اللوحة تقدمت — «ما ردش» تتسجل غير على طلب جديد، تحقق من قائمة الطلبات أولا");
  }
  // التأكيد من الطابور يحجز المخزون: طلب ثاني بكمية المخزون كامل كان يتأكد
  // فوق الأول والمتاح يولي سالبا. نرفضو قبل تسجيل المحاولة، والعنصر يبقى
  // يستنى باش التاجر يقرر (يلغي مؤكدا آخر ولا يصحح المخزون) ومن بعد يعاود.
  if (oid && outcome === "confirmed" && opts.products) {
    const order = orders.find((o) => o.id === oid);
    if (order) assertConfirmableStock(order, orders, opts.products);
  }
  const updated = recordAttempt(item, outcome, opts); // يرمي قبل ما يمس حتى حاجة
  const nextItems = items.map((i) => (i.id === itemId ? updated : i));
  let nextOrders = orders;
  if (oid && (outcome === "confirmed" || outcome === "cancelled")) {
    const order = orders.find((o) => o.id === oid);
    // جديد -> مؤكد/ملغي، ومؤكد -> ملغي (زبون بدل رايو قبل الشحن) برك.
    if (order && (order.status === "new" || (order.status === "confirmed" && outcome === "cancelled"))) {
      nextOrders = orders.map((o) => (o.id === oid ? transition(o, outcome) : o));
    } else if (order && order.status !== outcome) {
      throw new Error("حالة الطلب في اللوحة ما تطابقش هذي النتيجة — تحقق من قائمة الطلبات أولا");
    }
    // طلب ما كاش (تمسح) ولا حالتو هي النتيجة: المحاولة تتسجل برك.
  }
  return { orders: nextOrders, items: nextItems };
}

// التراجع على آخر نتيجة من طابور اللوحة: العنصر يرجع لحالتو اللي قبلها،
// والطلب المرتبط يتبعو غير كي حالتو هي بالضبط نتيجة هذيك الضغطة. إذا الطلب
// تقدم من بعد (تشحن/تسلم) نرفضو كامل — التراجع ما يمسحش شحن ولا مخزون ولا ربح.
export function applyQueueUndo(orders, items, itemId, now = new Date(), products = null) {
  const item = items.find((i) => i.id === itemId);
  if (!item) throw new Error("العنصر ما كاش في الطابور");
  const updated = undoLastAttempt(item, now); // يرمي قبل ما يمس حتى حاجة
  const oid = linkedOrderId(item);
  let nextOrders = orders;
  if (oid) {
    const order = orders.find((o) => o.id === oid);
    if (order) {
      const outcome = item.status, prev = updated.status;
      // وين لازم يكون الطلب ضرك، ووين يرجع، لكل نتيجة مربوطة تقدر تتراجع
      const revert = {
        confirmed: { from: "confirmed", to: "new" },
        cancelled: { from: "cancelled", to: prev === "confirmed" ? "confirmed" : "new" },
        unreachable: { from: "new", to: "new" },
      }[outcome];
      if (!revert)
        throw new Error("التسليم والرجوع ما يتراجعوش من طابور التأكيد — حالة الطلب والمخزون في قائمة الطلبات");
      if (order.status !== revert.from)
        throw new Error("حالة الطلب في اللوحة تقدمت من بعد هذي النتيجة — التراجع من الطابور ما يبدلهاش، تحقق من قائمة الطلبات");
      // التراجع على إلغاء كان مؤكدا يعاود يحجز المخزون: إذا طلب آخر خذا
      // الحجز من بعد الإلغاء، التراجع بلا فحص كان يرجع مؤكدين فوق مخزون
      // سالب. نفحصو كيما تأكيد جديد قبل ما يتمس أي شيء، والعنصر يبقى ملغيا
      // بمحاولتو باش التاجر يحرر مخزونا ويعاود التراجع.
      if (revert.to === "confirmed" && products)
        assertConfirmableStock({ ...order, status: "new" }, orders, products);
      if (revert.to !== order.status)
        // تصحيح ضغطة غالطة، ماشي تبديل حالة للأمام: على هذا ما نستعملوش
        // transition() اللي يرفض الرجوع، بصح الحارس الفوق يثبت الحالة بالضبط.
        nextOrders = orders.map((o) => (o.id === oid ? { ...o, status: revert.to } : o));
    }
    // طلب ما كاش (تمسح من اللوحة): العنصر يتراجع وحدو.
  }
  return { orders: nextOrders, items: items.map((i) => (i.id === itemId ? updated : i)) };
}

// مسح عنصر واحد من طابور اللوحة: المستقل (موعد/طلب خارج اللوحة) واليتيم
// (طلبو تمسح) يتمسحو، بصح المرتبط بطلب موجود ما يتمسحش من هنا — المزامنة
// ترجعو إذا الطلب جديد، وحالة الطلب والمخزون ما يتبدلوش بمسح صامت. الإلغاء
// الصحيح يكون بنتيجة «ملغي» ولا من قائمة الطلبات.
export const canRemoveFromQueue = (orders, item) => {
  const oid = linkedOrderId(item);
  return !oid || !orders.some((o) => o.id === oid);
};
export function applyQueueRemove(orders, items, itemId) {
  const item = items.find((i) => i.id === itemId);
  if (!item) throw new Error("العنصر ما كاش في الطابور");
  if (!canRemoveFromQueue(orders, item))
    throw new Error("هذا العنصر مربوط بطلب في اللوحة — ما يتمسحش من الطابور، ألغي الطلب بنتيجة «ملغي» ولا من قائمة الطلبات");
  return { orders, items: removeItem(items, itemId) };
}

// مسح بيانات اللوحة يمسح عناصر طلباتها من الطابور، ويخلي المواعيد المستقلة.
export const withoutLinkedItems = (items) => items.filter((i) => !linkedOrderId(i));
