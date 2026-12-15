// Local-only confirmation queue. It never calls, messages, or sends anything by itself.
export const TYPES={order:"طلب COD",appointment:"موعد خدمة"};
export const STATUSES={pending:"يستنى",confirmed:"مؤكد",unreachable:"ما ردش",cancelled:"ملغي",delivered:"مُسلّم/تم",returned:"راجع/ما جاش"};
export const REASONS=["","رقم غالط","ما ردش","بدل رايو","السعر/التوصيل","العنوان","تأخر","طلب مكرر","أخرى"];
const req=(v,l)=>{if(typeof v!=="string"||!v.trim())throw new Error(l+" لازم");return v.trim()};
export function normalizePhone(v){const c=String(v??"").replace(/[\s().-]/g,"");const m=/^(?:\+213|00213|0)([567]\d{8})$/.exec(c);if(!m)throw new Error("رقم هاتف جزائري غير صحيح");return "+213"+m[1]}
export function createItem(x={},now=new Date()){
 if(!TYPES[x.type])throw new Error("النوع غير صحيح");
 const total=x.total??0; if(typeof total!=="number"||!Number.isFinite(total)||total<0)throw new Error("المجموع غير صحيح");
 return{id:req(x.id||crypto.randomUUID(),"المعرف"),type:x.type,name:req(x.name,"الاسم"),phone:normalizePhone(x.phone),title:req(x.title,"الطلب أو الخدمة"),total,details:String(x.details||"").trim(),status:"pending",attempts:[],nextCallAt:x.nextCallAt||now.toISOString(),reason:"",createdAt:now.toISOString()};
}
// آلة حالات النتائج: المؤكد ما يرجعش «ما ردش» ولا يتأكد مرتين، والمُسلّم يقدر
// يولي راجع برك (كيما لوحة التاجر)، والملغي/الراجع نهائيين. بلا هذا، ضغطة غالطة
// على بطاقة قديمة تخسر الحالة والنسب وعدد المحاولات.
export const NEXT_OUTCOMES={
 pending:["confirmed","unreachable","cancelled","delivered","returned"],
 unreachable:["confirmed","unreachable","cancelled","delivered","returned"],
 confirmed:["cancelled","delivered","returned"],
 delivered:["returned"],
 returned:[],cancelled:[],
};
export function recordAttempt(item,outcome,{now=new Date(),nextCallAt=null,reason=""}={}){
 if(!STATUSES[outcome]||outcome==="pending")throw new Error("نتيجة غير صحيحة");
 if(!(NEXT_OUTCOMES[item.status]||[]).includes(outcome))
  throw new Error(`ما تقدرش تبدل «${STATUSES[item.status]||item.status}» إلى «${STATUSES[outcome]}» من طابور التأكيد`);
 if(reason&&!REASONS.includes(reason))throw new Error("السبب غير صحيح");
 if(outcome==="unreachable"){
  if(!nextCallAt)throw new Error("حدد وقت الرجوع للمكالمة");
  if(Number.isNaN(Date.parse(nextCallAt)))throw new Error("وقت الرجوع غير صحيح");
  nextCallAt=new Date(nextCallAt).toISOString();
 }
 return{...item,status:outcome,reason,nextCallAt:outcome==="unreachable"?nextCallAt:null,attempts:[...item.attempts,{at:now.toISOString(),outcome,reason}]};
}
export function dueQueue(items,now=new Date()){
 return items.filter(i=>["pending","unreachable"].includes(i.status)&&i.nextCallAt&&new Date(i.nextCallAt)<=now)
  .sort((a,b)=>new Date(a.nextCallAt)-new Date(b.nextCallAt)||a.createdAt.localeCompare(b.createdAt));
}
// تنبيه التكرار للعناصر النشطة برك (يستنى/ما ردش/مؤكد): طلب مُسلّم ولا ملغي
// ولا راجع ما هوش خطر شحن مزدوج، وإلا زبون يعاود يطلب يبقى «مكرر» للأبد
// والتاجر يولي يتجاهل التنبيه حتى كي يكون الخطر حقيقي.
export function duplicatePhones(items){
 const m=new Map(); for(const i of items){if(!["pending","unreachable","confirmed"].includes(i.status))continue;if(!m.has(i.phone))m.set(i.phone,[]);m.get(i.phone).push(i.id)}
 return [...m].filter(([,ids])=>ids.length>1).map(([phone,ids])=>({phone,ids}));
}
export function metrics(items){
 const n=s=>items.filter(i=>i.status===s).length, confirmed=n("confirmed")+n("delivered")+n("returned"), finished=n("delivered")+n("returned");
 return{total:items.length,pending:n("pending")+n("unreachable"),confirmed,cancelled:n("cancelled"),delivered:n("delivered"),returned:n("returned"),
  confirmationRate:items.length?confirmed/items.length:0,deliveryRate:finished?n("delivered")/finished:0,returnRate:finished?n("returned")/finished:0,
  attempts:items.reduce((s,i)=>s+i.attempts.length,0)};
}
// نص مكالمة قصير يتولد من بيانات العنصر برك: منتج/خدمة، مجموع كامل، عنوان ولا
// Stop desk، ووقت تقديري بلا وعد ثابت. اللي ناقص (مجموع/عنوان/وقت) يبان كتعليمة
// للتاجر بين قوسين — ما يخترعش رقم ولا مدة، والتاجر هو اللي يتصل ويقرر.
const oneLine=(v,max)=>String(v??"").replace(/\s+/g," ").trim().slice(0,max);
export function callScript(i){
 const name=oneLine(i.name,80),title=oneLine(i.title,160),details=oneLine(i.details,300);
 const total=typeof i.total==="number"&&Number.isFinite(i.total)&&i.total>0?i.total:0;
 if(i.type==="appointment")return[
  `سلام ${name}، نتصلو بيك باش نأكدو موعدك.`,
  `الخدمة: ${title}.`,
  total?`الثمن: ${total} دينار جزائري.`:"[للتاجر: الثمن ما تحددش — أكدو مع الزبون قبل الموعد، ما تخترعش رقم.]",
  details?`المكان والتفاصيل: ${details} — صحيح؟`:"[للتاجر: المكان ما كاش — اسأل عليه وخد التفاصيل بالضبط قبل ما تأكد.]",
  "الوقت: [قول نهار وساعة الموعد] — وإذا تأخرت ولا بدلت، علّمنا قبل باش نبدلو الموعد.",
  "إذا كلش صحيح قول «نأكد»، وإذا بدلت رايك قولها ضرك بلا مشكل.",
 ].join("\n");
 return[
  `سلام ${name}، نتصلو بيك باش نأكدو طلبك.`,
  `المنتج: ${title}.`,
  total?`المجموع الكامل مع التوصيل: ${total} دينار جزائري، والدفع عند الاستلام.`:"[للتاجر: المجموع الكامل ما تحددش — أكدو مع الزبون قبل الشحن، ما تخترعش رقم.]",
  details?`العنوان والاستلام: ${details} — صحيح، ولا تفضل Stop desk؟`:"[للتاجر: العنوان ما كاش — اسأل: توصيل للدار ولا Stop desk؟ وخد العنوان ولا المكتب بالضبط.]",
  "الوقت: [قول الوقت التقديري اللي تقدر عليه] — هذا تقدير ماشي وعد ثابت، وإذا تبدل نعلموك.",
  "إذا كلش صحيح قول «نأكد» ونشحنو، وإذا بدلت رايك قولها ضرك بلا مشكل.",
 ].join("\n");
}
export function whatsappLink(i){
 const amount=i.total?`\nالمجموع: ${i.total} دينار جزائري`:"";
 const text=`سلام ${i.name}\nنأكدو ${i.type==="order"?"طلبك":"موعدك"}: ${i.title}${amount}${i.details?"\n"+i.details:""}\nرد علينا بنعم للتأكيد ولا لا للإلغاء`;
 return `https://wa.me/${i.phone.slice(1)}?text=${encodeURIComponent(text)}`;
}
