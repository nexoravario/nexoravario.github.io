// Local-only confirmation queue. It never calls, messages, or sends anything by itself.
export const TYPES={order:"طلب COD",appointment:"موعد خدمة"};
export const STATUSES={pending:"يستنى",confirmed:"مؤكد",unreachable:"ما ردش",cancelled:"ملغي",delivered:"مُسلّم/تم",returned:"راجع/ما جاش"};
export const REASONS=["","رقم غالط","ما ردش","بدل رايو","السعر/التوصيل","العنوان","تأخر","طلب مكرر","أخرى"];
// حدود الحقول مصدر واحد للإنشاء والحفظ معا: بلا هذا، اسم طويل يتزاد في
// الذاكرة ومن بعد الحفظ يرفضو برسالة «التخزين ممتلئ» المضللة، والتفاصيل تتقص بصمت.
export const FIELD_LIMITS={id:100,name:200,title:300,details:1000};
// مفاتيح موروثة (constructor/__proto__/toString) ترجع قيما صادقة من
// Object.prototype: بحث عادي TYPES[x] كان يقبلها نوعا/حالة، والعنصر المسموم
// المستورد يعطل رسم الطابور كامل (NEXT_OUTCOMES[status] دالة ماشي مصفوفة)
// ويبقى محفوظا محليا. التحقق لازم يكون على مفاتيح الكائن نفسو برك.
const has=(o,k)=>typeof k==="string"&&Object.hasOwn(o,k);
const req=(v,l,max)=>{if(typeof v!=="string"||!v.trim())throw new Error(l+" لازم");const t=v.trim();if(max&&t.length>max)throw new Error(`${l} طويل بزاف — الحد ${max} حرف، قصّرو وعاود`);return t};
// أرقام تتلصق من واتساب/فيسبوك تجي بأرقام عربية (٠٥٥٠…) ولا +213 (0)5… ولا 2135…:
// نحوّلو الأرقام العربية ونحّيو الفواصل، ومن بعد نفس التحقق الصارم (5/6/7 + 8 أرقام).
export function normalizePhone(v){
 const c=String(v??"")
  .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660))
  .replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-0x6f0))
  .replace(/[\s()./-]/g,"");
 const m=/^(?:(?:\+213|00213|213)0?|0)([567]\d{8})$/.exec(c);
 if(!m)throw new Error("رقم هاتف جزائري غير صحيح");return "+213"+m[1];
}
export function createItem(x={},now=new Date()){
 if(!has(TYPES,x.type))throw new Error("النوع غير صحيح");
 const total=x.total??0; if(typeof total!=="number"||!Number.isFinite(total)||total<0)throw new Error("المجموع غير صحيح");
 const details=String(x.details||"").trim();
 if(details.length>FIELD_LIMITS.details)throw new Error(`التفاصيل طويلة بزاف — الحد ${FIELD_LIMITS.details} حرف، قصّرها وعاود`);
 // وقت اتصال ماشي تاريخ كان يتقبل ويخلي العنصر ما يبانش مستحق أبدا.
 let nextCallAt=now.toISOString();
 if(x.nextCallAt){if(Number.isNaN(Date.parse(x.nextCallAt)))throw new Error("وقت الاتصال غير صحيح");nextCallAt=new Date(x.nextCallAt).toISOString()}
 return{id:req(x.id||crypto.randomUUID(),"المعرف",FIELD_LIMITS.id),type:x.type,name:req(x.name,"الاسم",FIELD_LIMITS.name),phone:normalizePhone(x.phone),title:req(x.title,"الطلب أو الخدمة",FIELD_LIMITS.title),total,details,status:"pending",attempts:[],nextCallAt,reason:"",createdAt:now.toISOString()};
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
 if(!has(STATUSES,outcome)||outcome==="pending")throw new Error("نتيجة غير صحيحة");
 if(!(has(NEXT_OUTCOMES,item.status)?NEXT_OUTCOMES[item.status]:[]).includes(outcome))
  throw new Error(`ما تقدرش تبدل «${has(STATUSES,item.status)?STATUSES[item.status]:item.status}» إلى «${STATUSES[outcome]}» من طابور التأكيد`);
 if(reason&&!REASONS.includes(reason))throw new Error("السبب غير صحيح");
 if(outcome==="unreachable"){
  if(!nextCallAt)throw new Error("حدد وقت الرجوع للمكالمة");
  if(Number.isNaN(Date.parse(nextCallAt)))throw new Error("وقت الرجوع غير صحيح");
  // وقت رجوع فات (غلطة يوم/ساعة في منتقي الهاتف) كان يتقبل والعنصر يرجع
  // «مستحق الآن» فورا، فيحسب التاجر الجدولة ما خدمتش ويعاود يتصل في الحين.
  if(Date.parse(nextCallAt)<=now.getTime())throw new Error("وقت الرجوع فات — اختار وقت جاي للمكالمة الجاية");
  nextCallAt=new Date(nextCallAt).toISOString();
 }
 // السبب يخص غير ما ردش/ملغي/راجع: التاجر يختار سبب ومن بعد يضغط «مؤكد»
 // ولا «مُسلّم» كان السبب يبقى على البطاقة («مؤكد · السبب: السعر/التوصيل»)
 // ويتلقى في البحث كيما خسارة وهي ما هيش. المؤكد/المُسلّم بلا سبب، والسبب
 // اللي قبل النتيجة يبقى محفوظ في prevReason باش التراجع يرجعو بالضبط.
 const keptReason=["unreachable","cancelled","returned"].includes(outcome)?reason:"";
 // كل محاولة تحفظ الحالة اللي قبلها (prev*) باش ضغطة غالطة على «ملغي/مُسلّم»
 // تقدر تتراجع بالضبط، ماشي التاجر يخسر العنصر ولا يمسح الكل.
 return{...item,status:outcome,reason:keptReason,nextCallAt:outcome==="unreachable"?nextCallAt:null,
  attempts:[...item.attempts,{at:now.toISOString(),outcome,reason:keptReason,prevStatus:item.status,prevReason:item.reason||"",prevNextCallAt:item.nextCallAt??null}]};
}
// التراجع على آخر نتيجة برك: يرجّع الحالة/السبب/وقت الرجوع اللي كانو قبلها
// وينحّي المحاولة، فالنسب والمحاولات يرجعو كيما كانو. إذا الحالة تبدلت من
// جهة أخرى (مزامنة اللوحة) ما نكتبوش فوقها — نرفضو ونقولو علاش.
export function undoLastAttempt(item,now=new Date()){
 const attempts=item?.attempts||[],last=attempts[attempts.length-1];
 if(!last)throw new Error("ما كاش نتيجة مسجلة ترجع عليها");
 if(last.outcome!==item.status)
  throw new Error("الحالة تبدلت من بعد آخر نتيجة — التراجع من هنا يقدر يكتب فوق تبديل آخر، تحقق بنفسك");
 const before=attempts[attempts.length-2];
 const prevStatus=last.prevStatus??before?.outcome??"pending";
 if(!has(STATUSES,prevStatus))throw new Error("الحالة اللي قبل النتيجة ما هيش معروفة — ما نتراجعوش بلا ما نعرفو وين نرجعو");
 const prevReason=last.prevReason??before?.reason??"";
 if(!REASONS.includes(prevReason))throw new Error("سبب الحالة اللي قبل النتيجة غير صحيح");
 // نسخ قديمة بلا prevNextCallAt، ولا prevNextCallAt فارغ صراحة واللي قبلها
 // يستنى/ما ردش: يولي مستحق الآن والتاجر يعاود يحدد، ماشي يرجع بلا وقت
 // ويضيع من «مستحق الآن» أبدا ولا نخترعو وقت رجوع ما كانش مسجل.
 const rawPrevNextCallAt="prevNextCallAt" in last?last.prevNextCallAt:null;
 const prevNextCallAt=rawPrevNextCallAt??(["pending","unreachable"].includes(prevStatus)?now.toISOString():null);
 if(prevNextCallAt!==null&&Number.isNaN(Date.parse(prevNextCallAt)))throw new Error("وقت الرجوع اللي قبل النتيجة غير صحيح");
 return{...item,status:prevStatus,reason:prevReason,nextCallAt:prevNextCallAt,attempts:attempts.slice(0,-1)};
}
// مسح عنصر واحد دخل بالغالط (رقم غالط/تكرار كتابة): بلا هذا، العنصر الغالط
// يبقى يلوث النسب وتنبيه التكرار للأبد، والحل الوحيد كان مسح الكل ولا استيراد نسخة.
export function removeItem(items,id){
 if(!items.some(i=>i.id===id))throw new Error("العنصر ما كاش في الطابور");
 return items.filter(i=>i.id!==id);
}
// عنصر يستنى/ما ردش بلا وقت رجوع صحيح (نسخة قديمة ولا مستوردة) كان ما يدخلش
// «مستحق الآن» أبدا ويضيع في «الباقي» بلا ما يتنبه التاجر: بلا وقت معناها
// اتصل الآن، كيما وقت الاتصال الأولي الفارغ. المؤكد/النهائي بلا وقت ما همش
// مستحقين — هذوك ما عادش عندهم مكالمة.
export function dueQueue(items,now=new Date()){
 const t=i=>{const v=Date.parse(i.nextCallAt);return Number.isNaN(v)?null:v};
 return items.filter(i=>["pending","unreachable"].includes(i.status)&&(t(i)===null||t(i)<=now.getTime()))
  .sort((a,b)=>(t(a)??0)-(t(b)??0)||a.createdAt.localeCompare(b.createdAt));
}
// توقيع المستحقين: الصفحة تبقى مفتوحة في هاتف التاجر ووقت الرجوع يفوت،
// والعرض القديم يبقى يقول «الباقي / المكالمة الجاية» في الماضي حتى يعاود
// يحمّل الصفحة بيدو. الواجهة تقارن التوقيع كل 30 ثانية وتعاود العرض غير
// كي يتبدل فعلا، ماشي تعاود ترسم الطابور بلا سبب وتمسح ما يعمر فيه التاجر.
export function dueSignature(items,now=new Date()){
 return JSON.stringify(dueQueue(items,now).map(i=>i.id));
}
// «الباقي» كان بترتيب الإدخال: رجوع بعد يومين يبان قبل رجوع غدوة، وبطاقة
// مُسلّمة نهائية قبلهم — التاجر يقلب الكل باش يعرف المكالمة الجاية وقتاش.
// ضرك: اللي يستناو مكالمة بوقت صحيح أولا بالأقرب، من بعد بلا وقت صحيح،
// المؤكد، والنهائي آخر حاجة (الأحدث أولا باش التراجع/التحقق يبقى قريب).
const callTime=i=>{const t=Date.parse(i.nextCallAt);return Number.isNaN(t)?null:t};
const restRank=i=>["pending","unreachable"].includes(i.status)?(callTime(i)===null?1:0)
 :i.status==="confirmed"?2:3;
export function sortedRest(items){
 return [...items].sort((a,b)=>{
  const ra=restRank(a),rb=restRank(b);
  if(ra!==rb)return ra-rb;
  if(ra===0)return callTime(a)-callTime(b)||a.createdAt.localeCompare(b.createdAt)||a.id.localeCompare(b.id);
  return b.createdAt.localeCompare(a.createdAt)||a.id.localeCompare(b.id);
 });
}
// أقرب مكالمة جاية (يستنى/ما ردش ووقتها مازال ما وصلش): المؤكد والنهائي
// ما همش مكالمة جاية حتى لو بقى عندهم وقت قديم، والوقت الغالط ما يتخترعش.
export function nextUpcoming(items,now=new Date()){
 const future=items.filter(i=>["pending","unreachable"].includes(i.status)&&callTime(i)!==null&&callTime(i)>now.getTime());
 return future.length?sortedRest(future)[0]:null;
}
// تنبيه التكرار للعناصر النشطة برك (يستنى/ما ردش/مؤكد): طلب مُسلّم ولا ملغي
// ولا راجع ما هوش خطر شحن مزدوج، وإلا زبون يعاود يطلب يبقى «مكرر» للأبد
// والتاجر يولي يتجاهل التنبيه حتى كي يكون الخطر حقيقي.
export function duplicatePhones(items){
 const m=new Map(); for(const i of items){if(!["pending","unreachable","confirmed"].includes(i.status))continue;if(!m.has(i.phone))m.set(i.phone,[]);m.get(i.phone).push(i.id)}
 return [...m].filter(([,ids])=>ids.length>1).map(([phone,ids])=>({phone,ids}));
}
// بحث الطابور: الزبون يعاود يتصل، التاجر يلقاه بالهاتف ولا الاسم بلا ما يقلب
// كل البطاقات في الهاتف. الهاتف يتقارن بالأرقام برك (محلي 05… ولا +213… ولا
// أرقام عربية ٠٥… ولا جزء من الرقم)، والنص بلا تشكيل/همزات باش «امين» تلقى «أمين».
// البحث متعدد الكلمات: كل كلمة لازم تطابق حقلا ما (اسم/منتج/تفاصيل/نوع/حالة/
// سبب/هاتف) — «امين حذاء» و«0550 امين» و«ملغي السعر» كانو يرجعو فارغين خاطر
// السؤال كامل كان يتقارن كقطعة وحدة داخل حقل واحد، والحالة والسبب ما كانوش
// في البحث أصلا والتاجر يقلب البطاقات باش يلقى الملغيين بسبب السعر.
// الهمزة على الواو/الياء ثاني تتطبع: «مؤمن/مؤكد/رئيس/مسؤول» كانو ما يتلقاوش
// بـ«مومن/موكد/ريس/مسول» (الكتابة الطبيعية في الهاتف)، فبحث الحالة «موكد»
// يرجع فارغا والتاجر يحسب ما كاش مؤكدين. التضعيف اللي يخلقو التطبيع (مسوول/
// رييس) يتضغط، والهمزة وحدها تطيح (شيء=شي) — الطرفين يتطبعو بنفس الطريقة.
// الأكسون الفرنسية ثاني: أسماء ومنتجات وولايات (café/hôtel/Béjaïa/Sétif)
// تتكتب بالأكسون في الطلب والتاجر يبحث بلا بيها من كيبورد عربي، فكان البحث
// يرجع فارغا. نفككو الحروف (NFD) ونحّيو علامات الأكسون اللاتينية برك
// (U+0300–U+036F) ومن بعد نعاودو التركيب (NFC) باش الهمزة العربية ترجع
// حرفا واحدا ويخدم عليها التطبيع اللي تحت كيما قبل.
// «ال» التعريف ثاني: التاجر يكتب «الحذاء/البليدة/الملغي» والطلب مكتوب
// «حذاء/بليدة/ملغي» (ولا العكس) فكان البحث يرجع فارغا والعنصر قدامو.
// نحّيو «ال» من أول كل كلمة كي يبقى بعدها 3 حروف على الأقل — «الآن/اليد/
// الله» ما تتمسش خاطر الباقي قصير — والطرفين يتطبعو بنفس الطريقة.
// أرقام المقاس واللون تتكتب عربية (٤٢) في الطلب ولاتينية (42) في البحث ولا
// العكس، والحروف المغاربية (ڨالمة/ڥارس/چانت) تتكتب بالعادية (قالمة/فارس/
// جانت) من كيبورد آخر — الصيغتين كانو يرجعو فارغين. نحوّلو الأرقام العربية
// والمشرقية للاتينية ونطبعو ڨ/ڥ/چ/پ/ڭ لأقرب حرف عادي، والطرفين بنفس الطريقة.
const foldText=v=>String(v??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC")
 .replace(/œ/g,"oe").replace(/æ/g,"ae")
 .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660))
 .replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-0x6f0))
 .replace(/ڨ/g,"ق").replace(/ڥ/g,"ف").replace(/چ/g,"ج").replace(/پ/g,"ب").replace(/ڭ/g,"ك")
 .replace(/[ً-ٰٟـ]/g,"").replace(/[إأآ]/g,"ا").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ء/g,"").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/([وي])\1+/g,"$1")
 .replace(/(^|\s)ال(?=\S{3,})/g,"$1");
const foldDigits=v=>String(v??"")
 .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660))
 .replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-0x6f0))
 .replace(/\D/g,"");
// علامات الترقيم في البحث ما هيش جزء من الكلمة: «امين، حذاء» و«(امين) حذاء»
// و«حذاء/البليدة» و«0550000001، امين» كانو يرجعو فارغين خاطر الفاصلة/القوس
// يلصقو في الكلمة وما يطابقو حتى حقل — والتاجر يكتب كيما يهدر، والمثال في
// حقل البحث نفسو فيه فواصل. نقصّو الترقيم من أطراف كل كلمة ونفصلو بيه داخلها
// (السعر/التوصيل تولي كلمتين يطابقو السبب معا)، بصح كلمة الهاتف تبقى كاملة
// بفواصلها (0550-000-001) باش أرقامها تتقارن كرقم واحد ماشي قطع متفرقة.
// صيغ الهاتف اللي يقبلها الإدخال (00213… و+213 (0)…) لازم تخدم في البحث ثاني:
// الرقم يتلصق من سجل المكالمات ولا واتساب بصيغة 00213 ولا (0)، والبحث كان
// يقارن الأرقام كيما هي برك فيرجع فارغا والتاجر يحسب العنصر ما كاش.
// نحوّلو سؤال الهاتف لنفس الصيغة الدولية قبل المقارنة، بلا ما نوسعو التطابق:
// 00213 وحدها ولا 2130 وحدها ما يوليو «213» اللي تطابق كل الأرقام الجزائرية.
const phoneQueryVariants=digits=>{
 const variants=new Set([digits]);
 let d=digits;
 if(d.startsWith("00213")&&d.length>5){d=d.slice(2);variants.add(d)}
 if(d.startsWith("2130")&&/[567]/.test(d[4]||""))variants.add("213"+d.slice(4));
 return [...variants];
};
const phoneMatches=(intl,local,digits)=>
 phoneQueryVariants(digits).some(v=>v.length>=3&&(intl.includes(v)||local.includes(v)));
export function filterItems(items,query){
 const q=String(query??"").trim();
 if(!q)return items;
 const qDigits=foldDigits(q);
 // سؤال هاتف صافي (أرقام وفواصل برك): يقارن الرقم برك، ماشي المجموع ولا الاسم
 if(qDigits.length>=3&&/^[\d٠-٩۰-۹\s()./+-]+$/.test(q))
  return items.filter(i=>{const intl=foldDigits(i.phone);return phoneMatches(intl,"0"+intl.slice(3),qDigits)});
 const words=[];
 for(const raw of q.split(/\s+/)){
  const edge=raw.replace(/^[^\p{L}\p{N}+]+|[^\p{L}\p{N}]+$/gu,"");
  if(!edge)continue;
  if(/^[\d٠-٩۰-۹()./+-]+$/.test(edge)){words.push(edge);continue}
  words.push(...edge.split(/[،,;؛:.!?؟«»"“”()[\]{}<>|/\\_~^=*&#%@–—-]+/u).filter(Boolean));
 }
 if(!words.length)return items;
 const tokens=words.map(t=>({text:foldText(t),digits:foldDigits(t),phoneLike:/^[\d٠-٩۰-۹()./+-]+$/.test(t)}));
 return items.filter(i=>{
  const fields=[i.name,i.title,i.details,TYPES[i.type],STATUSES[i.status],i.reason].map(foldText);
  const intl=foldDigits(i.phone),local="0"+intl.slice(3);
  return tokens.every(t=>
   (t.phoneLike&&t.digits.length>=3&&phoneMatches(intl,local,t.digits))
   ||fields.some(f=>f.includes(t.text)));
 });
}
export function metrics(items){
 const n=s=>items.filter(i=>i.status===s).length, confirmed=n("confirmed")+n("delivered")+n("returned"), finished=n("delivered")+n("returned");
 // أسباب الإلغاء/الرجوع ملخصة من بيانات التاجر برك: الأسباب كانت تتسجل في
 // البطاقات وما تتلخصش، فالتاجر ما يعرفش واش يصلح (السعر؟ العنوان؟ التأخر؟).
 // غير الملغي/الراجع يدخلو؛ سبب «ما ردش» متاع محاولة قديمة ولا سبب مُسلّم ما يتحسبش خسارة.
 // اللي بلا سبب يبان «بلا سبب مسجل» ماشي يختفي، باش النسب تكمل 100% من الخسائر.
 const lost=items.filter(i=>["cancelled","returned"].includes(i.status));
 const byReason=new Map();
 for(const i of lost){const r=i.reason||"بلا سبب مسجل";byReason.set(r,(byReason.get(r)||0)+1)}
 const lossReasons=[...byReason].map(([reason,count])=>({reason,count,share:lost.length?count/lost.length:0}))
  .sort((a,b)=>b.count-a.count||(REASONS.indexOf(a.reason)+1||REASONS.length+1)-(REASONS.indexOf(b.reason)+1||REASONS.length+1));
 // نسبة التأكيد على المحسومين برك (مؤكد/مُسلّم/راجع + ملغي): اللي يستنى ولا
 // ما ردش مازال ما تحسمش، وحسابو في المقام يهبّط النسبة بلا سبب — 1 مؤكد و1
 // ملغي و8 يستناو كانت تخرج 10% وهي 50% من المحسومين. نفس منطق التسليم/الرجوع
 // اللي يتحسبو على المكمّلين برك. الأساس (base) يرجع مع النسبة باش الواجهة
 // تعرض «50% (1/2)» وتقول «—» كي ما تحسم حتى واحد بدل 0% المضللة.
 const decided=confirmed+n("cancelled");
 return{total:items.length,pending:n("pending")+n("unreachable"),confirmed,cancelled:n("cancelled"),delivered:n("delivered"),returned:n("returned"),
  confirmationRate:decided?confirmed/decided:0,confirmationBase:decided,
  deliveryRate:finished?n("delivered")/finished:0,returnRate:finished?n("returned")/finished:0,deliveryBase:finished,
  attempts:items.reduce((s,i)=>s+i.attempts.length,0),lossReasons};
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
// رسالة واتساب اليدوية تتسطح كيما نص المكالمة: الاسم/المنتج/العنوان يجيو من
// الزبون ولا يتلصقو، وسطر جديد فيهم كان يولي سطرا مزيفا في الرسالة (مجموع
// ثاني ولا تعليمة ما كتبهاش التاجر) والتفاصيل الطويلة تخلي الرابط ضخم.
// الرسالة تتبع الحالة ثاني: المؤكد ما يتطلبش منو التأكيد من جديد، والملغي/
// المُسلّم/الراجع ما توصلهمش «رد بنعم للتأكيد ولا لا للإلغاء» بضغطة غالطة
// على بطاقة قديمة — توصلهم الحالة برك، والتاجر هو اللي يقرر يبعث ولا لا.
export function whatsappLink(i){
 const amount=i.total?`\nالمجموع: ${i.total} دينار جزائري`:"";
 const details=oneLine(i.details,300);
 const what=i.type==="order"?"طلبك":"موعدك",title=oneLine(i.title,160);
 const tail=`${amount}${details?"\n"+details:""}`;
 let body;
 if(["pending","unreachable"].includes(i.status))
  body=`نأكدو ${what}: ${title}${tail}\nرد علينا بنعم للتأكيد ولا لا للإلغاء`;
 else if(i.status==="confirmed")
  body=`${what} مؤكد: ${title}${tail}\nإذا بدلت رايك علّمنا قبل ${i.type==="order"?"الشحن":"الموعد"}`;
 else{
  const label={cancelled:"ملغي",delivered:i.type==="order"?"مُسلّم":"تم",returned:i.type==="order"?"راجع":"ما تمش"}[i.status]
   ||oneLine(STATUSES[i.status]||i.status,40);
  body=`${what}: ${title}${tail}\nالحالة: ${label}`;
 }
 const text=`سلام ${oneLine(i.name,80)}\n${body}`;
 return `https://wa.me/${i.phone.slice(1)}?text=${encodeURIComponent(text)}`;
}
