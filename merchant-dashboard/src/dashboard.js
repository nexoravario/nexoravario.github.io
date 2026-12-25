import * as m from './merchant-core.js';
import { createItem, dueQueue, dueSignature, filterItems } from '../confirmation-assistant/core.js';
import { metricsHtml, duplicatesHtml, queueHtml, copyCallScript, queueBusy, callbackPreset, nextFocusTarget, restoreQueueFocus } from '../confirmation-assistant/app.js';
import { serializeBackup, parseBackup, saveItems, loadItems, parseExternalChange, itemsEqual, assertImportFileSize } from '../confirmation-assistant/storage.js';
import { syncOrdersAndQueue, applyQueueOutcome, applyQueueUndo, applyQueueRemove, canRemoveFromQueue, outcomesFor, canUndoFromQueue, canWhatsappFromQueue, withoutLinkedItems } from './confirmation-sync.js';
const $=s=>document.querySelector(s), KEY='nexora-merchant-demo-v1';
const loadedState=m.loadDashboardState(localStorage,KEY);
let state=loadedState.state;
// طابور التأكيد: نفس الحفظ المحلي متاع المساعد المستقل، بلا مصدر ثاني يتعارض معاه.
const loadedQueue=loadItems(localStorage);
let confirmItems=loadedQueue.items, confirmConflicts=0, confirmQuery='', lastDueSig=null, externalPending=false, externalDashboardPending=false;
const sigNow=()=>dueSignature(filterItems(confirmItems,confirmQuery));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>new Intl.NumberFormat('ar-DZ').format(v)+' دينار جزائري';
const msg=t=>$('#msg').textContent=t||'';
const cmsg=t=>$('#confirmMsg').textContent=t||'';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{msg('⚠ ما تسجلتش بيانات اللوحة محليا — التخزين ممتلئ ولا محظور، صدّر CSV.')}};
const saveQueue=()=>{try{saveItems(localStorage,confirmItems);return true}catch{cmsg('⚠ ما تسجلش الطابور محليا — التخزين ممتلئ ولا محظور، صدّر نسخة الطابور.');return false}};
// المزامنة قبل كل عرض: طلب جديد يدخل الطابور، وحالة متبدلة في أي جهة تتبعها الجهة الأخرى.
function syncQueue(){
 const prevOrders=state.orders, prevItems=confirmItems;
 const r=syncOrdersAndQueue(state.orders,confirmItems,new Date(),state.products);
 state.orders=r.orders; confirmItems=r.items; confirmConflicts=r.conflicts;
 if(r.orders!==prevOrders)save();
 if(r.items!==prevItems)saveQueue();
}
for(const id of ['#feeWilaya','#orderWilaya'])$(id).innerHTML=m.WILAYAS.map(([c,n])=>`<option value="${c}">${c} — ${n}</option>`).join('');
const canDeleteQueueItem=item=>canRemoveFromQueue(state.orders,item);
// أزرار نتيجة البطاقة تتبع حالة الطلب المرتبط: المشحون ما يعرضش «ملغي» الميت
const outcomesForQueueItem=item=>outcomesFor(item,state.orders);
// التراجع/واتساب البطاقة يتبعو حالة الطلب: المشحون ما يعرضش تراجعا ميتا ولا «قبل الشحن»
const cardOptsForQueueItem=item=>({canUndo:canUndoFromQueue(state.orders,item),showWhatsapp:canWhatsappFromQueue(state.orders,item)});
function render(){
 externalPending=false; externalDashboardPending=false;
 syncQueue();
 const s=m.summarize(state.orders);
 $('#stats').innerHTML=[['الطلبات',s.orders],['قيد الخدمة',s.pending],['المدخول المُسلّم',money(s.revenue)],['الربح بعد الرجوع',money(s.profit)],['المُسلّمة',s.delivered],['الراجعة',s.returned],['نسبة الرجوع',Math.round(s.returnRate*100)+'%'],['خسارة الرجوع',money(s.returnLoss)]].map(x=>`<div class="stat"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
 const overReserved=m.overReservedProducts(state.products,state.orders);
 $('#products').innerHTML=(overReserved.length?overReserved.map(x=>`<p class="warn" role="alert">⚠ حجز فوق المخزون: «${esc(x.name)}» محجوز بكمية ${x.reserved} والمخزون الأساسي ${x.stock} — الزيادة ${x.excess} ما كاش في الحقيقة. ألغي طلبا مؤكدا قبل الشحن ولا ما تشحنش الزيادة، والتأكيدات الجديدة محبوسة حتى يتصلح الحجز.</p>`).join(''):'')
  +(state.products.length?state.products.map(p=>`<div class="row"><h3>${esc(p.name)}</h3><div class="meta">${money(p.price)} · التكلفة ${money(p.cost)} · المتاح <b>${m.availableStock(p,state.orders)}</b> من ${p.stock}</div><details class="editProduct"><summary>عدّل المنتج — الاسم، السعر، التكلفة، المخزون الأساسي</summary><form data-edit-product="${esc(p.id)}" class="fields"><label>المنتج<input name="name" required value="${esc(p.name)}"></label><label>سعر البيع<input name="price" type="number" min="0" required value="${p.price}"></label><label>التكلفة<input name="cost" type="number" min="0" value="${p.cost}"></label><label>المخزون الأساسي<input name="stock" type="number" min="0" step="1" required value="${p.stock}"></label><button class="btn primary">احفظ التعديل</button></form><p class="hint">التعديل يبدل المتاح والطلبات الجاية برك — الطلبات الموجودة تبقى بسعرها واسمها وقت الطلب. إذا نقصت المخزون تحت الحجز، تنبيه الحجز الزائد يبقى يبان حتى يتصلح.</p></details></div>`).join(''):'<p class="hint">ما كاش منتجات بعد.</p>');
 $('#orderProduct').innerHTML=state.products.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
 $('#fees').innerHTML=Object.entries(state.fees).map(([c,f])=>`<span class="status">${c} ${esc(m.WILAYAS.find(w=>w[0]==c)?.[1])}: ${money(f)}</span> `).join('')||'<p class="hint">ما دخلت حتى سعر.</p>';
 $('#orders').innerHTML=state.orders.length?[...state.orders].reverse().map(o=>`<article class="row"><h3>${esc(o.customer)} <span class="status">${m.STATUSES[o.status]}</span></h3>
 <div class="meta">${esc(o.productName)} × ${o.quantity} · ${esc(m.WILAYAS.find(w=>w[0]===o.wilaya)?.[1])} ${esc(o.commune)} · ${esc(o.phone)}</div>
 <div>المجموع <b>${money(m.orderTotal(o))}</b> · الربح المحسوب ${money(m.orderProfit(o))}</div>${o.notes?`<div class="meta">${esc(o.notes)}</div>`:''}
 <div class="actions">${m.TRANSITIONS[o.status].length?`<select data-status="${esc(o.id)}" aria-label="بدل حالة طلب ${esc(o.customer)}"><option value="">بدل الحالة…</option>${m.TRANSITIONS[o.status].map(x=>`<option value="${x}">${m.STATUSES[x]}</option>`).join('')}</select>`:''}
 <a class="btn" target="_blank" rel="noopener" href="${esc(m.whatsappLink(o))}" aria-label="واتساب ${esc(o.customer)}">واتساب الزبون</a></div></article>`).join(''):'<p class="hint">ما كاش طلبات بعد.</p>';
 document.querySelectorAll('[data-status]').forEach(el=>el.onchange=()=>{try{const order=state.orders.find(o=>o.id===el.dataset.status);if(el.value==='confirmed')m.assertConfirmableStock(order,state.orders,state.products);state.orders=state.orders.map(o=>o.id===el.dataset.status?m.transition(o,el.value):o);save();render();msg('')}catch(e){render();msg(e.message)}});
 $('#confirmStats').innerHTML=metricsHtml(confirmItems);
 $('#confirmDups').innerHTML=duplicatesHtml(confirmItems)
  +(confirmConflicts?`<p class="warn" role="alert">تنبيه: ${confirmConflicts} تعارض بين حالة الطلب في اللوحة ونتيجة التأكيد — ما بدلنا حتى جهة — تحقق في قائمة الطلبات وصحح الحالة الغالطة بنفسك.</p>`:'');
 $('#confirmQueue').innerHTML=queueHtml(confirmItems,new Date(),outcomesForQueueItem,3,confirmQuery,canDeleteQueueItem,cardOptsForQueueItem);
 lastDueSig=sigNow();
 $('#dueJump').textContent=`طابور التأكيد — ${dueQueue(confirmItems).length} مستحق الآن`;
}
const data=f=>Object.fromEntries(new FormData(f));
$('#productForm').onsubmit=e=>{e.preventDefault();try{const x=data(e.target);['price','cost','stock'].forEach(k=>x[k]=Number(x[k]));state.products.push(m.createProduct(x));e.target.reset();save();render();msg('')}catch(x){msg(x.message)}};
// تعديل منتج موجود: بلا هذا، غلطة مخزون/سعر وقت الإدخال ما تتصلحش إلا بمسح
// كل البيانات، ورسائل «صحح المخزون الأساسي» تبقى بلا طريق. التفويض على
// #products خاطر الصفوف تتعاود ترسم مع كل render.
$('#products').addEventListener('submit',e=>{
 const form=e.target.closest('[data-edit-product]'); if(!form)return;
 e.preventDefault();
 try{
  const x=data(form); ['price','cost','stock'].forEach(k=>x[k]=Number(x[k]));
  const current=state.products.find(p=>p.id===form.dataset.editProduct);
  const updated=m.updateProduct(current,x);
  state.products=state.products.map(p=>p.id===updated.id?updated:p);
  save(); render();
  const over=m.overReservedProducts(state.products,state.orders).find(o=>o.id===updated.id);
  msg(over?`تسجل تعديل «${updated.name}» — بصح الحجز مازال فوق المخزون بزيادة ${over.excess}: ألغي طلبا مؤكدا قبل الشحن ولا ما تشحنش الزيادة.`:`تسجل تعديل «${updated.name}» محليا — المتاح ولى ${m.availableStock(updated,state.orders)} من ${updated.stock}.`);
 }catch(err){msg(err.message)}
});
$('#feeForm').onsubmit=e=>{e.preventDefault();const x=data(e.target);state.fees[x.wilaya]=Number(x.fee);save();render()};
$('#orderForm').onsubmit=e=>{e.preventDefault();try{const x=data(e.target);['quantity','wilaya','adCost','returnFee','otherCost'].forEach(k=>x[k]=Number(x[k]));const p=state.products.find(p=>p.id===x.productId);const o=m.createOrder(x,p,state.fees);if(x.quantity>m.availableStock(p,state.orders))throw new Error('الكمية أكبر من المخزون المتاح');state.orders.push(o);save();render();msg('')}catch(x){msg(x.message)}};
$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+m.ordersToCSV(state.orders)],{type:'text/csv;charset=utf-8'}));a.download='nexora-orders.csv';a.click();URL.revokeObjectURL(a.href)};
$('#import').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;assertImportFileSize(file.size);const incoming=m.ordersFromCSV(await file.text(),state.products,state.orders);const ids=new Set(state.orders.map(o=>o.id));if(incoming.some(o=>ids.has(o.id)))throw new Error('فيه طلبات موجودة من قبل');state.orders.push(...incoming);save();render();msg('')}catch(x){msg(x.message)}e.target.value=''};
$('#demo').onclick=()=>{if(state.products.length&&!confirm('تبدل البيانات الحالية ببيانات خيالية؟'))return;const p=m.createProduct({id:'demo-p',name:'منتج تجريبي خيالي',price:2500,cost:1400,stock:20});state={products:[p],fees:{9:600,16:800},orders:[]};confirmItems=withoutLinkedItems(confirmItems);
 [['زبون خيالي 1','0550123456',9,'delivered'],['زبون خيالي 2','0660123456',16,'shipped'],['زبون خيالي 3','0770123456',9,'returned'],['زبون خيالي 4','0550654321',9,'new']].forEach(([customer,phone,wilaya,status],i)=>state.orders.push({...m.createOrder({id:'demo-'+i,customer,phone,wilaya,quantity:1,adCost:250,returnFee:400},p,state.fees),status}));save();saveQueue();render();cmsg('الطلب الخيالي الجديد دخل طابور التأكيد وحدو — جرب تأكدو من هنا.')};
$('#clear').onclick=()=>{if(confirm('تمسح كل بيانات اللوحة المحلية وعناصر طلباتها من الطابور؟ المواعيد المستقلة تبقى.')){state={products:[],orders:[],fees:{}};confirmItems=withoutLinkedItems(confirmItems);save();saveQueue();render();cmsg('تمسحت بيانات اللوحة وعناصر طلباتها من الطابور.')}};
// بحث الطابور: الحقل خارج #confirmQueue، الكتابة تعاود عرض الطابور برك والتركيز يبقى
$('#confirmSearch').addEventListener('input',e=>{confirmQuery=e.target.value;$('#confirmQueue').innerHTML=queueHtml(confirmItems,new Date(),outcomesForQueueItem,3,confirmQuery,canDeleteQueueItem,cardOptsForQueueItem);lastDueSig=sigNow()});
// اللوحة تبقى مفتوحة ووقت الرجوع يفوت: كل 30 ثانية (وعند الرجوع للصفحة من
// الخلفية) نعاودو عرض الطابور وعدد المستحقين غير كي تبدلو، بلا ما نمسو
// نماذج المنتج/الطلب، ونتأجلو كي التاجر في نص خدمة داخل بطاقة.
const dashboardBusy=()=>queueBusy($('#confirmQueue'),document.activeElement)
 ||!!document.activeElement?.closest?.('form,#orders select');
const refreshDue=()=>{
 // تبديل جا من المساعد المستقل ولا تبويب آخر والتاجر كان في نص خدمة:
 // البيانات تحدثت وقتها، والعرض يتجدد غير كي يخلص اللي في يدو.
 if((externalPending||externalDashboardPending)&&!dashboardBusy()){render();msg('تبدلت بيانات اللوحة ولا الطابور في صفحة أخرى وتحدث العرض هنا.');return}
 const sig=sigNow();
 if(sig===lastDueSig)return;
 if(queueBusy($('#confirmQueue'),document.activeElement))return;
 lastDueSig=sig;
 $('#confirmQueue').innerHTML=queueHtml(confirmItems,new Date(),outcomesForQueueItem,3,confirmQuery,canDeleteQueueItem,cardOptsForQueueItem);
 const n=dueQueue(confirmItems).length;
 $('#dueJump').textContent=`طابور التأكيد — ${n} مستحق الآن`;
 if(n&&!$('#confirmMsg').textContent.includes('⚠'))cmsg(`ولى عندك ${n} مستحق الآن — اتصل بهذو أولا.`);
};
setInterval(refreshDue,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDue()});
// نفس حفظ الطابور مفتوح في المساعد المستقل ولا تبويب آخر: إضافة من الجهة
// الأخرى كانت تتمسح بصمت كي اللوحة تحفظ نسختها القديمة. حدث storage يوصل
// هنا برك كي جهة أخرى تبدل، فنحدثو البيانات في الحين والعرض إذا ما كانش
// التاجر في نص خدمة داخل بطاقة. المزامنة في render ترجع عناصر طلبات اللوحة.
window.addEventListener('storage',e=>{
 // تبويب آخر مفتوح على اللوحة نفسها: بلا هذا، حفظ من هنا بنسخة قديمة كان
 // يكتب فوق منتجات/طلبات/أسعار التبويب الآخر بصمت (المستمع كان للطابور برك).
 if(e.key===KEY){
  const r=m.parseDashboardState(e.newValue);
  const empty=!r.state.products.length&&!r.state.orders.length&&!Object.keys(r.state.fees).length;
  if(r.corrupted&&!r.dropped&&empty){msg('⚠ تبدل حفظ اللوحة في صفحة أخرى بقيمة خاسرة — ما بدلنا والو هنا. عاود حمّل الصفحة ولا استورد CSV الطلبات إذا عندك.');return}
  if(JSON.stringify(state)===JSON.stringify(r.state))return;
  state=r.state;
  if(r.corrupted){try{localStorage.setItem(KEY+':corrupt',e.newValue)}catch{}}
  const warn=r.corrupted?` ⚠ وطاح ${r.dropped} سجل خاسر من التبديل — تحقق من منتجاتك وطلباتك.`:'';
  if(dashboardBusy()){externalDashboardPending=true;msg('تبدلت بيانات اللوحة في صفحة أخرى — البيانات تحدثت وما تتمسحش، والعرض يتجدد كي تكمل اللي في يدك.'+warn)}
  else{render();msg(`تبدلت بيانات اللوحة في صفحة أخرى — ولات ${state.products.length} منتج و${state.orders.length} طلب هنا ثاني.`+warn)}
  return;
 }
 const r=parseExternalChange(e.key,e.newValue);
 if(!r)return;
 if(r.corrupted){cmsg('⚠ تبدل حفظ الطابور في صفحة أخرى بقيمة خاسرة — ما بدلنا والو هنا. عاود حمّل الصفحة ولا استورد نسخة احتياطية.');return}
 if(itemsEqual(confirmItems,r.items))return;
 confirmItems=r.items;
 if(queueBusy($('#confirmQueue'),document.activeElement)){externalPending=true;cmsg('تبدل طابور التأكيد في صفحة أخرى — البيانات تحدثت وما تتمسحش، والعرض يتجدد كي تكمل اللي في يدك.')}
 else{render();cmsg(`تبدل طابور التأكيد في صفحة أخرى — ولى فيه ${confirmItems.length} عنصر هنا ثاني.`)}
});
// طابور التأكيد: إضافة يدوية (موعد ولا طلب خارج اللوحة)، نتائج، ونسخة احتياطية.
$('#confirmAddForm').onsubmit=e=>{e.preventDefault();try{const x=data(e.target);confirmItems=[...confirmItems,createItem({type:x.type,name:x.name,phone:x.phone,title:x.title,total:Number(x.total||0),details:x.details,nextCallAt:x.nextCallAt?new Date(x.nextCallAt).toISOString():undefined})];e.target.reset();if(saveQueue())cmsg('تزاد للطابور وتسجل محليا.');render()}catch(err){cmsg(err.message)}};
$('#confirmQueue').addEventListener('click',async e=>{
 const presetBtn=e.target.closest('[data-callback-preset]');
 if(presetBtn){
  const input=document.querySelector(`[data-callback="${CSS.escape(presetBtn.dataset.id)}"]`);
  const value=callbackPreset(presetBtn.dataset.callbackPreset);
  if(input&&value){input.value=value;cmsg(`تحدد وقت الرجوع: ${new Date(value).toLocaleString('ar-DZ',{dateStyle:'medium',timeStyle:'short'})} — اضغط «ما ردش» باش يتسجل، ولا بدلو بيدك.`)}
  return;
 }
 const copyBtn=e.target.closest('[data-copy-script]');
 if(copyBtn){
  const item=confirmItems.find(i=>i.id===copyBtn.dataset.copyScript);
  try{await copyCallScript(item,navigator.clipboard?.writeText?.bind(navigator.clipboard));cmsg('تنسخ نص المكالمة — الصقو وين تحب، والاتصال يبقى بيدك.')}
  catch{cmsg('النسخ ما خدمش في هذا المتصفح — افتح نص المكالمة وانسخو بيدك.')}
  return;
 }
 const undoBtn=e.target.closest('[data-undo]');
 if(undoBtn){
  const item=confirmItems.find(i=>i.id===undoBtn.dataset.undo); if(!item)return;
  if(!confirm(`ترجع على آخر نتيجة متاع ${item.name}؟ المحاولة تتمسح، والحالة ترجع كيما كانت قبلها في الطابور والطلب المرتبط بيها.`))return;
  const before=confirmItems;
  try{
   const r=applyQueueUndo(state.orders,confirmItems,item.id,new Date(),state.products);
   state.orders=r.orders; confirmItems=r.items; save(); const ok=saveQueue(); render();
   restoreQueueFocus($('#confirmQueue'),nextFocusTarget(before,confirmItems,item.id,new Date(),confirmQuery));
   if(ok)cmsg('تراجعت على آخر نتيجة وتسجل محليا.');
  }catch(err){cmsg(err.message)}
  return;
 }
 const removeBtn=e.target.closest('[data-remove]');
 if(removeBtn){
  const item=confirmItems.find(i=>i.id===removeBtn.dataset.remove); if(!item)return;
  if(!confirm(`تمسح عنصر ${item.name} (${item.phone}) من الطابور؟ ما يرجعش إلا بنسخة احتياطية مصدّرة.`))return;
  const before=confirmItems;
  try{
   const r=applyQueueRemove(state.orders,confirmItems,item.id);
   confirmItems=r.items; const ok=saveQueue(); render();
   restoreQueueFocus($('#confirmQueue'),nextFocusTarget(before,confirmItems,item.id,new Date(),confirmQuery));
   if(ok)cmsg('تمسح العنصر من الطابور وتسجل محليا.');
  }catch(err){cmsg(err.message)}
  return;
 }
 const btn=e.target.closest('[data-action]'); if(!btn)return;
 const id=btn.dataset.id;
 const reason=document.querySelector(`[data-reason="${CSS.escape(id)}"]`)?.value||'';
 const cb=document.querySelector(`[data-callback="${CSS.escape(id)}"]`)?.value;
 const before=confirmItems;
 try{
  const r=applyQueueOutcome(state.orders,confirmItems,id,btn.dataset.action,{reason,nextCallAt:cb?new Date(cb).toISOString():null,products:state.products});
  state.orders=r.orders; confirmItems=r.items; save(); const ok=saveQueue(); render();
  restoreQueueFocus($('#confirmQueue'),nextFocusTarget(before,confirmItems,id,new Date(),confirmQuery));
  if(ok)cmsg('تسجلت النتيجة محليا، وحالة الطلب في اللوحة تبعتها إذا كان مربوط بيها.');
 }catch(err){cmsg(err.message)}
});
$('#confirmExport').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([serializeBackup(confirmItems)],{type:'application/json'}));a.download=`confirmation-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(a.href);cmsg(`تصدّرت نسخة طابور فيها ${confirmItems.length} عنصر. احفظها في بلاصة آمنة — فيها أرقام زبائنك.`)};
$('#confirmImport').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
  assertImportFileSize(file.size); // ملف ضخم يترفض قبل ما يتقرا في ذاكرة الهاتف
  const imported=parseBackup(await file.text()); // يرمي قبل ما يمس البيانات الحالية
  if(!confirm(`تستورد ${imported.length} عنصر وتبدّل بيهم ${confirmItems.length} الحاليين؟ الطلبات الجديدة في اللوحة ترجع للطابور وحدها.`)){cmsg('تلغى الاستيراد، بياناتك ما تبدلتش.');return}
  confirmItems=imported; const ok=saveQueue(); render();
  if(ok)cmsg(`استوردت ${imported.length} عنصر وتسجلو محليا.`);
 }catch(err){cmsg('الاستيراد ترفض: '+err.message+' — بياناتك الحالية ما تمسّتش.')}};
render();
if(loadedState.corrupted)msg(`⚠ لقينا جزء خاسر في بيانات اللوحة المحلية: احتفظنا بالنسخة الأصلية وحدها وما كتبناش فوقها${loadedState.dropped?`، وطاح ${loadedState.dropped} سجل خاسر`:'، وبدينا فارغين'}. الصحيح بقى كيما هو — تحقق من منتجاتك وطلباتك وأسعار التوصيل، واستورد CSV الطلبات إذا عندك.`);
if(loadedQueue.corrupted)cmsg('⚠ لقينا بيانات طابور محلية خاسرة: احتفظنا بيها وحدها وبدينا فارغين. استورد نسخة احتياطية إذا عندك.');
else if(confirmItems.length)cmsg(`رجعنا ${confirmItems.length} عنصر طابور من الحفظ المحلي.`);
