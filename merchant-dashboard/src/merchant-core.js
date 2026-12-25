// Local-only merchant dashboard core. No server, accounts, delivery API or payments.
export const WILAYAS=[[1,"أدرار"],[2,"الشلف"],[3,"الأغواط"],[4,"أم البواقي"],[5,"باتنة"],[6,"بجاية"],[7,"بسكرة"],[8,"بشار"],[9,"البليدة"],[10,"البويرة"],[11,"تمنراست"],[12,"تبسة"],[13,"تلمسان"],[14,"تيارت"],[15,"تيزي وزو"],[16,"الجزائر"],[17,"الجلفة"],[18,"جيجل"],[19,"سطيف"],[20,"سعيدة"],[21,"سكيكدة"],[22,"سيدي بلعباس"],[23,"عنابة"],[24,"قالمة"],[25,"قسنطينة"],[26,"المدية"],[27,"مستغانم"],[28,"المسيلة"],[29,"معسكر"],[30,"ورقلة"],[31,"وهران"],[32,"البيض"],[33,"إليزي"],[34,"برج بوعريريج"],[35,"بومرداس"],[36,"الطارف"],[37,"تندوف"],[38,"تيسمسيلت"],[39,"الوادي"],[40,"خنشلة"],[41,"سوق أهراس"],[42,"تيبازة"],[43,"ميلة"],[44,"عين الدفلى"],[45,"النعامة"],[46,"عين تموشنت"],[47,"غرداية"],[48,"غليزان"],[49,"تيميمون"],[50,"برج باجي مختار"],[51,"أولاد جلال"],[52,"بني عباس"],[53,"عين صالح"],[54,"عين قزام"],[55,"تقرت"],[56,"جانت"],[57,"المغير"],[58,"المنيعة"]];
export const STATUSES={new:"جديد",confirmed:"مؤكد",shipped:"مشحون",delivered:"مُسلّم",returned:"راجع",cancelled:"ملغي"};
export const TRANSITIONS={new:["confirmed","cancelled"],confirmed:["shipped","cancelled"],shipped:["delivered","returned"],delivered:["returned"],returned:[],cancelled:[]};
// مفاتيح موروثة (constructor/__proto__) تتعدى بحثا عاديا في STATUSES وتدخل
// حالة مخترعة تكسر TRANSITIONS والعرض — التحقق على مفاتيح الكائن نفسو برك.
const has=(o,k)=>typeof k==="string"&&Object.hasOwn(o,k);
const num=(v,label,{int=false,min=0}={})=>{if(typeof v!=="number"||!Number.isFinite(v)||v<min||(int&&!Number.isInteger(v)))throw new Error(label+" غير صحيح");return v};
const str=(v,label)=>{if(typeof v!=="string"||!v.trim())throw new Error(label+" لازم");return v.trim()};
// نفس تطبيع مساعد التأكيد: أرقام عربية (٠٥٥٠…) و+213 (0)5… و2135… تتقبل،
// والتحقق يبقى صارم (5/6/7 + 8 أرقام) باش طلب اللوحة وطابور التأكيد يتطابقو.
export function normalizePhone(v){
 const c=String(v??"")
  .replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-0x660))
  .replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-0x6f0))
  .replace(/[\s()./-]/g,"");
 const m=/^(?:(?:\+213|00213|213)0?|0)([567]\d{8})$/.exec(c);
 if(!m)throw new Error("رقم هاتف جزائري غير صحيح");return "+213"+m[1];
}
export function createProduct(x={}){return{id:str(x.id||crypto.randomUUID(),"المعرف"),name:str(x.name,"اسم المنتج"),price:num(x.price,"السعر"),cost:num(x.cost??0,"التكلفة"),stock:num(x.stock,"المخزون",{int:true})}}
// رسائل حراس المخزون وتنبيه الحجز الزائد تقول للتاجر «صحح المخزون الأساسي»،
// بصح اللوحة ما كان فيها حتى تعديل منتج: غلطة في المخزون ولا السعر وقت
// الإدخال معناها مسح كل البيانات ولا بقاء التنبيه والحراس محبوسين للأبد.
// التعديل بنفس قواعد الإنشاء والمعرف ما يتبدلش. الطلبات الموجودة تبقى بسعرها
// واسمها وقت الطلب (لقطة)، والتعديل يخص المتاح والطلبات الجاية برك. تنقيص
// المخزون تحت الحجز ما يتحبسش هنا — يقدر يكون الحقيقة (تلف/نقص) — بصح
// overReservedProducts يبقى ينبه بالزيادة حتى تتصلح، ماشي يتخبى.
export function updateProduct(product,patch={}){
 if(!product||typeof product.id!=="string"||!product.id.trim())throw new Error("المنتج ما كاش");
 return createProduct({...product,...patch,id:product.id});
}
export function createOrder(x,product,fees={}){
 if(!product)throw new Error("المنتج ما كاش");
 const wilaya=num(x.wilaya,"الولاية",{int:true,min:1}); if(wilaya>58)throw new Error("الولاية غير صحيحة");
 const deliveryFee=x.deliveryFee??fees[wilaya]; if(deliveryFee===undefined)throw new Error("دخل سعر توصيل هذي الولاية أولا");
 const status=x.status||"new"; if(!has(STATUSES,status))throw new Error("الحالة غير صحيحة");
 return{id:str(x.id||crypto.randomUUID(),"المعرف"),customer:str(x.customer,"اسم الزبون"),phone:normalizePhone(x.phone),productId:product.id,productName:product.name,quantity:num(x.quantity??1,"الكمية",{int:true,min:1}),wilaya,commune:String(x.commune||"").trim(),status,unitPrice:num(x.unitPrice??product.price,"السعر"),unitCost:num(x.unitCost??product.cost,"التكلفة"),deliveryFee:num(deliveryFee,"التوصيل"),returnFee:num(x.returnFee??0,"سعر الرجوع"),adCost:num(x.adCost??0,"الإعلان"),otherCost:num(x.otherCost??0,"مصاريف أخرى"),notes:String(x.notes||"")};
}
export function transition(order,next){if(!(has(TRANSITIONS,order.status)?TRANSITIONS[order.status]:[]).includes(next))throw new Error("تبديل حالة غير مسموح");return{...order,status:next}}
// Stock entered is base stock. Confirmed/shipped reserve it, delivered consumes it.
// New/cancelled/returned do not consume it. Editing base stock is merchant's responsibility.
export function availableStock(product,orders){return product.stock-orders.filter(o=>o.productId===product.id&&["confirmed","shipped","delivered"].includes(o.status)).reduce((s,o)=>s+o.quantity,0)}
// التأكيد هو نقطة حجز المخزون، بصح حتى جهة ما كانت تفحصو: نموذج الطلب يفحص
// الكمية ضد المتاح وقت الإنشاء، والطلب الجديد ما يحجزش — زوج طلبات جدد كل واحد
// بكمية المخزون كامل يتأكدو معا والمتاح يولي سالبا، والتاجر يشحن منتجا ما كاش.
// الحارس هنا يخدم قائمة الطلبات وطابور التأكيد والمزامنة معا، قبل ما يتمس أي شيء.
export function assertConfirmableStock(order,orders,products){
 if(!order||order.status!=="new"||!Array.isArray(products))return;
 const product=products.find(p=>p.id===order.productId);
 if(!product)throw new Error("منتج هذا الطلب ما كاش في المخزون — تحقق من المنتجات قبل ما تأكد");
 const available=availableStock(product,orders);
 if(order.quantity>available)
  throw new Error(`المخزون ما يكفيش للتأكيد: الكمية ${order.quantity} والمتاح ${Math.max(available,0)} من «${product.name}» — ألغي طلبا مؤكدا آخر ولا صحح المخزون الأساسي قبل ما تأكد، باش ما تشحنش منتجا ما كاش`);
}
// حفظ قديم (قبل حراس المخزون) ولا استيراد من نسخة أقدم يقدر يوصل بحجز فوق
// المخزون الأساسي: التحميل كان يقبلو بصمت والمتاح يبان سالبا بلا تفسير،
// فيحسب التاجر الرقم غلطة عرض ويشحن منتجا ما كاش. ضرك اللوحة تنبه بالمنتج
// والحجز والزيادة حتى يتصلح، بلا ما تطيّح حتى طلب من بيانات التاجر.
export function overReservedProducts(products,orders){
 return products.flatMap(product=>{
  const reserved=orders.filter(o=>o.productId===product.id&&["confirmed","shipped","delivered"].includes(o.status)).reduce((s,o)=>s+o.quantity,0);
  return reserved>product.stock?[{id:product.id,name:product.name,stock:product.stock,reserved,excess:reserved-product.stock}]:[];
 });
}
export function orderTotal(o){return o.unitPrice*o.quantity+o.deliveryFee}
// Delivery fee is treated as pass-through and excluded from product profit.
export function orderProfit(o){
 if(o.status==="delivered")return (o.unitPrice-o.unitCost)*o.quantity-o.adCost-o.otherCost;
 if(o.status==="returned")return -(o.returnFee+o.adCost+o.otherCost);
 return 0;
}
export function summarize(orders){
 const c=s=>orders.filter(o=>o.status===s).length, delivered=c("delivered"),returned=c("returned");
 return{orders:orders.length,delivered,returned,pending:orders.filter(o=>["new","confirmed","shipped"].includes(o.status)).length,
 revenue:orders.filter(o=>o.status==="delivered").reduce((s,o)=>s+orderTotal(o),0),
 profit:orders.reduce((s,o)=>s+orderProfit(o),0),
 returnLoss:-orders.filter(o=>o.status==="returned").reduce((s,o)=>s+orderProfit(o),0),
 returnRate:(delivered+returned)?returned/(delivered+returned):0};
}
// نفس تسطيح مساعد التأكيد: سطر جديد في اسم الزبون/المنتج/البلدية ما يوليش
// سطرا مزيفا (مجموع ثاني ولا تعليمة) في رسالة واتساب اللي يبعثها التاجر بيدو.
const oneLine=(v,max)=>String(v??"").replace(/\s+/g," ").trim().slice(0,max);
export function whatsappLink(o){
 const w=WILAYAS.find(x=>x[0]===o.wilaya)?.[1]||o.wilaya;
 const commune=oneLine(o.commune,80);
 const text=`سلام ${oneLine(o.customer,80)}\nطلبك: ${oneLine(o.productName,160)} × ${o.quantity}\nالولاية: ${oneLine(w,80)}${commune?" - "+commune:""}\nالمجموع عند الاستلام: ${orderTotal(o)} دينار جزائري\nالحالة: ${STATUSES[o.status]}`;
 return `https://wa.me/${o.phone.slice(1)}?text=${encodeURIComponent(text)}`;
}
// تحميل حفظ اللوحة المحلي مدققا، كيما حفظ الطابور: قبل، JSON خاسر كان يبدا
// فارغا بصمت وأول حفظ يكتب فوق بيانات التاجر، وشكل خاسر (منتجات ماشي قائمة،
// حالة طلب constructor، سعر توصيل سالب) كان يكسر عرض اللوحة كامل في الهاتف.
// ضرك كل سجل يتدقق وحدو بنفس قواعد الإنشاء: الصحيح يبقى، الخاسر يطيح ويتحسب
// باش الواجهة تنبه، والنسخة الأصلية تتحفظ في مفتاح :corrupt ماشي تتمسح بصمت.
const plain=v=>v&&typeof v==="object"&&!Array.isArray(v);
// تحليل نقي بلا كتابة: يخدم التحميل الأول وتبديل جا من تبويب آخر (حدث
// storage) بنفس التدقيق — تبويبان مفتوحان على اللوحة كان الثاني فيهم يحفظ
// نسختو القديمة ويكتب فوق منتجات/طلبات الأول بصمت، خاطر المستمع كان
// للطابور برك. البيانات تتحدث في الحين والعرض يتأجل كي التاجر في نص خدمة.
export function parseDashboardState(raw){
 const empty=()=>({products:[],orders:[],fees:{}});
 if(raw===null||raw===undefined||raw==="")return{state:empty(),corrupted:false,dropped:0};
 let data=null,dropped=0,corrupted=false;
 try{data=JSON.parse(raw)}catch{corrupted=true}
 if(!plain(data)){corrupted=true;data={}}
 const products=[],productIds=new Set();
 if(data.products!==undefined&&!Array.isArray(data.products))corrupted=true;
 for(const rawProduct of Array.isArray(data.products)?data.products:[]){
  try{
   if(!plain(rawProduct)||typeof rawProduct.id!=="string"||!rawProduct.id.trim())throw new Error("معرف منتج");
   const product=createProduct(rawProduct);
   if(productIds.has(product.id))throw new Error("منتج مكرر");
   productIds.add(product.id);products.push(product);
  }catch{corrupted=true;dropped++}
 }
 const fees={};
 if(data.fees!==undefined&&!plain(data.fees))corrupted=true;
 for(const [wilaya,fee] of Object.entries(plain(data.fees)?data.fees:{})){
  const code=/^\d+$/.test(wilaya)?Number(wilaya):NaN;
  try{
   if(!Number.isInteger(code)||code<1||code>58||Object.hasOwn(fees,code))throw new Error("ولاية");
   fees[code]=num(fee,"التوصيل");
  }catch{corrupted=true;dropped++}
 }
 const orders=[],orderIds=new Set();
 if(data.orders!==undefined&&!Array.isArray(data.orders))corrupted=true;
 for(const rawOrder of Array.isArray(data.orders)?data.orders:[]){
  try{
   if(!plain(rawOrder)||typeof rawOrder.id!=="string"||!rawOrder.id.trim())throw new Error("معرف طلب");
   if(typeof rawOrder.productId!=="string")throw new Error("منتج الطلب");
   for(const field of ["commune","notes","productName"])
    if(rawOrder[field]!==undefined&&typeof rawOrder[field]!=="string")throw new Error(field);
   const product=products.find(p=>p.id===rawOrder.productId.trim());
   if(!product)throw new Error("منتج الطلب ما كاش");
   const order=createOrder(rawOrder,product,{});
   if(orderIds.has(order.id))throw new Error("طلب مكرر");
   orderIds.add(order.id);
   orders.push({...order,productName:rawOrder.productName?.trim()||product.name});
  }catch{corrupted=true;dropped++}
 }
 return{state:{products,orders,fees},corrupted,dropped};
}
export function loadDashboardState(storage,key){
 const raw=storage.getItem(key);
 const result=parseDashboardState(raw);
 if(result.corrupted){
  // إذا حفظ النسخة الخاسرة فشل (تخزين ممتلئ) ما نمسحوش الأصل: الاستثناء
  // يوقف قبل removeItem، فتبقى البيانات الأصلية في بلاصتها للاسترجاع.
  try{storage.setItem(key+":corrupt",raw);storage.removeItem(key)}catch{/* الأصل يبقى */}
 }
 return result;
}
export const CSV_COLUMNS=["id","customer","phone","productId","productName","quantity","wilaya","commune","status","unitPrice","unitCost","deliveryFee","returnFee","adCost","otherCost","notes"];
const FORMULA=/^(?:[\t\r]|\s*[=+\-@])/;
function field(v){let t=String(v??"");if(typeof v==="string"&&FORMULA.test(t))t="'"+t;return /[",\r\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}
export function ordersToCSV(orders){return [CSV_COLUMNS.join(","),...orders.map(o=>CSV_COLUMNS.map(k=>field(o[k])).join(","))].join("\r\n")+"\r\n"}
function parseCSV(text){
 const s=String(text).replace(/^\ufeff/,""),rows=[];let row=[],f="",q=false;
 for(let i=0;i<s.length;i++){const c=s[i];
  if(q){if(c==='"'&&s[i+1]==='"'){f+='"';i++}else if(c==='"')q=false;else f+=c}
  else if(c==='"'&&f==="")q=true;else if(c===","){row.push(f);f=""}
  else if(c==="\r"||c==="\n"){if(c==="\r"&&s[i+1]==="\n")i++;row.push(f);f="";if(row.some(x=>x!==""))rows.push(row);row=[]}
  else f+=c}
 if(q)throw new Error("CSV ناقص علامة اقتباس"); if(f||row.length){row.push(f);rows.push(row)} return rows;
}
const unprotect=v=>v.startsWith("'")&&FORMULA.test(v.slice(1))?v.slice(1):v;
function csvNum(v,label,int=false){const t=String(v).trim();if(!(int?/^\d+$/: /^\d+(?:\.\d+)?$/).test(t))throw new Error(label+" في CSV غير صحيح");return Number(t)}
// نفس حدود نسخة الطابور الاحتياطية (2M حرف/5000 عنصر): CSV بلا حد كان
// يقبل 20,000 طلب، اللوحة ترسمهم الكل في الهاتف وحفظ الطابور يفشل فوق
// 5000 — التاجر يخسر الاستيراد كامل بعد ما علّق هاتفو. الرفض قبل التحليل
// وبسطر واضح يقسم بيه الملف، ماشي تعليق وبعدو فشل حفظ.
const MAX_CSV_TEXT=2_000_000,MAX_CSV_ROWS=5000;
export function ordersFromCSV(text,products,existingOrders=[]){
 if(typeof text!=="string"||text.length>MAX_CSV_TEXT)throw new Error("ملف CSV كبير بزاف — قسمو على ملفات أصغر وعاود");
 const rows=parseCSV(text); if(!rows.length||rows[0].join(",")!==CSV_COLUMNS.join(","))throw new Error("عناوين CSV ما يطابقوش ملفنا");
 if(rows.length-1>MAX_CSV_ROWS)throw new Error(`ملف CSV فيه أكثر من ${MAX_CSV_ROWS} طلب — قسمو على ملفات أصغر وعاود`);
 const seen=new Set();
 const orders=rows.slice(1).map((r,i)=>{if(r.length!==CSV_COLUMNS.length)throw new Error(`سطر ${i+2} ناقص`);
  const x=Object.fromEntries(CSV_COLUMNS.map((k,j)=>[k,unprotect(r[j])]));
  if(seen.has(x.id))throw new Error("معرف طلب مكرر"); seen.add(x.id);
  const p=products.find(p=>p.id===x.productId); if(!p)throw new Error("منتج CSV ما كاش في المخزون");
  for(const k of ["quantity","wilaya"])x[k]=csvNum(x[k],k,true);
  for(const k of ["unitPrice","unitCost","deliveryFee","returnFee","adCost","otherCost"])x[k]=csvNum(x[k],k);
  const o=createOrder(x,p,{}); return {...o,productName:x.productName||p.name};
 });
 // طلبات CSV المؤكدة/المشحونة/المُسلّمة تحجز المخزون من لحظة الاستيراد،
 // بصح الاستيراد ما كانش يفحصو: ملف فيه زوج طلبات محجوزة بكمية 5 ومخزون 5
 // كان يتقبل كامل والمتاح يولي سالبا بلا حتى تنبيه، فيشحن التاجر منتجا ما
 // كاش. ضرك الحجز الجاي (مع حجز الطلبات الموجودة) ما يفوتش المخزون الأساسي،
 // والرفض ذرّي قبل ما يتزاد حتى طلب. الجديد/الملغي/الراجع ما يحجزش فيبقى
 // يتقبل (الجديد يتحارس وقت التأكيد كيما قبل).
 const reserving=o=>["confirmed","shipped","delivered"].includes(o.status);
 for(const product of products){
  const incoming=orders.filter(o=>o.productId===product.id&&reserving(o)).reduce((s,o)=>s+o.quantity,0);
  if(!incoming)continue;
  const available=availableStock(product,existingOrders);
  if(incoming>available)
   throw new Error(`استيراد CSV يفوت المخزون: «${product.name}» فيه طلبات مؤكدة/مشحونة/مُسلّمة بكمية ${incoming} والمتاح ${Math.max(available,0)} — صحح المخزون الأساسي ولا ألغي طلبا مؤكدا ولا نقص كمية الملف وعاود، ما تزاد حتى طلب`);
 }
 return orders;
}
