/* Rafiq in-kind donation sorting planner. Local only, no money, no medicine, no phone, no exact address. */
(function(){
'use strict';
var KEY='rafiq-donate';
var T={
ar:{title:'مخطط فرز وحفظ التبرعات العينية',sub:'نظم فرز وحفظ وتوزيع التبرعات العينية كيما الأكل والبطانيات ومواد التنظيف، باش توصل للحيوانات سليمة وفي وقتها. كلش يبقى في جهازك برك، وبالحي العام برك بلا عنوان دار.',
kind:'نوع التبرع',kinds:['أكل جاف مغلق','أكل معلب مغلق','بطانيات وأغطية نظيفة'],
store:'بلاصة الحفظ',stores:['بلاصة جافة وباردة','خزانة مغلقة بعيدة على الشمس','عند جمعية معروفة'],
pace:'سرعة التوزيع',paces:['في نفس السمانة','على حساب الحاجة','قبل ما يقرب تاريخ الانتهاء'],
sorter:'شكون يفرز معاك',sorters:['متطوع معروف','جمعية معروفة','وحدي بلا مساعدة'],
tips:['الأكل الجاف: شوف الكيس مغلق وما فيهش ثقوب ولا رطوبة ولا ريحة غريبة، وسجل تاريخ الانتهاء، والأقدم يتوزع هو الأول.',
'الأكل المعلب: شوف العلبة ما هيش منتفخة ولا مصدية ولا مضروبة بزاف، وما تفتح حتى علبة قبل وقت التوزيع.',
'البطانيات والأغطية: تكون نظيفة ومغسولة وجافة، بلا أزرار ولا خيوط طويلة تقدر تعلق فيها الحيوانات، وتتحفظ في كيس مغلق.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. وزع الأقدم هو الأول، وسجل واش خرج ووين راح بالحي العام برك، وخلي البلاصة نظيفة.',
missing:'مازال ناقص في القائمة',
warn:'هذي خطة فرز وتنظيم برك. ما تجمعش فلوس باسم التبرعات، وما تقبلش دواء ولا أكل مفتوح ولا فاسد ولا منتهي، وما تعطيش عنوان دارك. إذا شكيت في أكل، ما توزعوش واسأل بيطري ولا جمعية معروفة.',
items:[
['تاريخ الانتهاء واضح','كل كيس ولا علبة عندها تاريخ انتهاء مقروء وما فاتش، واللي قرب يخلص يتوزع هو الأول'],
['التغليف مغلق وسليم','الأكياس والعلب مغلقة، بلا ثقوب ولا انتفاخ ولا صدأ ولا تسرب ولا ريحة غريبة'],
['بلا دواء وبلا أكل مفتوح','ما تقبلش دواء ولا أكل مفتوح ولا بقايا أكل الدار، غير منتجات مغلقة ومعروفة المصدر'],
['حفظ جاف وبارد','البلاصة جافة وبعيدة على الشمس والرطوبة ومواد التنظيف، والأكل مرفوع شوية على الأرض'],
['حماية من الحشرات والقوارض','الأكياس المفتوحة للاستعمال تتحط في علبة مغلقة، والبلاصة تتنظف وتتراقب بانتظام'],
['بطاقة بالتاريخ والنوع','اكتب على كل مجموعة النوع وتاريخ الوصول وتاريخ الانتهاء، باش الفرز يبقى واضح'],
['الأقدم يتوزع هو الأول','رتب المجموعات بالتاريخ، والأقدم يخرج قبل الجديد، وسجل واش توزع ووين بالحي العام برك'],
['يدين وأدوات نظيفة','اغسل يديك قبل الفرز وبعدو، واستعمل أدوات نظيفة، وما تخلطش الأكل مع مواد التنظيف']]},
fr:{title:'Plan de tri et de conservation des dons en nature',sub:'Organisez le tri, la conservation et la distribution des dons en nature comme la nourriture, les couvertures et les produits de nettoyage, pour qu’ils arrivent aux animaux en bon état et à temps. Tout reste sur votre appareil, avec le quartier général seulement, sans adresse de domicile.',
kind:'Type de don',kinds:['Nourriture sèche fermée','Nourriture en boîte fermée','Couvertures propres'],
store:'Lieu de conservation',stores:['Lieu sec et frais','Armoire fermée à l’abri du soleil','Chez une association connue'],
pace:'Rythme de distribution',paces:['Dans la même semaine','Selon le besoin','Avant l’approche de la date de péremption'],
sorter:'Qui trie avec vous',sorters:['Un bénévole connu','Une association connue','Seul, sans aide'],
tips:['Nourriture sèche : vérifiez que le sac est fermé, sans trous, humidité ni odeur étrange, notez la date de péremption, et distribuez le plus ancien en premier.',
'Nourriture en boîte : vérifiez que la boîte n’est ni gonflée, ni rouillée, ni très abîmée, et n’ouvrez aucune boîte avant la distribution.',
'Couvertures : propres, lavées et sèches, sans boutons ni longs fils où les animaux pourraient se coincer, conservées dans un sac fermé.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Distribuez le plus ancien en premier, notez ce qui est parti et vers quel quartier général, et gardez le lieu propre.',
missing:'Il manque encore dans la liste',
warn:'Ceci est un plan de tri et d’organisation seulement. Ne collectez pas d’argent au nom des dons, n’acceptez ni médicament, ni nourriture ouverte, avariée ou périmée, et ne donnez pas votre adresse de domicile. En cas de doute sur une nourriture, ne la distribuez pas et demandez à un vétérinaire ou à une association connue.',
items:[
['Date de péremption lisible','Chaque sac ou boîte a une date de péremption lisible et non dépassée, et ce qui expire bientôt part en premier'],
['Emballage fermé et intact','Sacs et boîtes fermés, sans trous, gonflement, rouille, fuite ni odeur étrange'],
['Aucun médicament ni nourriture ouverte','N’acceptez ni médicament, ni nourriture ouverte, ni restes de repas, seulement des produits fermés de source connue'],
['Conservation sèche et fraîche','Lieu sec, à l’abri du soleil, de l’humidité et des produits de nettoyage, nourriture légèrement surélevée'],
['Protection contre insectes et rongeurs','Les sacs ouverts en cours d’usage dans une boîte fermée, lieu nettoyé et contrôlé régulièrement'],
['Étiquette avec date et type','Notez sur chaque lot le type, la date d’arrivée et la date de péremption, pour un tri clair'],
['Le plus ancien distribué en premier','Rangez les lots par date, le plus ancien sort avant le nouveau, et notez ce qui a été distribué et vers quel quartier général'],
['Mains et outils propres','Lavez-vous les mains avant et après le tri, utilisez des outils propres, et ne mélangez pas nourriture et produits de nettoyage']]},
en:{title:'In-kind donation sorting and storage plan',sub:'Organise sorting, storing and distributing in-kind donations such as food, blankets and cleaning supplies, so they reach animals sound and on time. Everything stays on your device, with the general neighbourhood only, no home address.',
kind:'Donation type',kinds:['Sealed dry food','Sealed canned food','Clean blankets and covers'],
store:'Storage place',stores:['Dry cool place','Closed cupboard away from sun','At a known association'],
pace:'Distribution pace',paces:['Within the same week','As needed','Before the expiry date approaches'],
sorter:'Who sorts with you',sorters:['A known volunteer','A known association','On my own, no help'],
tips:['Dry food: check the bag is sealed with no holes, damp or strange smell, note the expiry date, and distribute the oldest first.',
'Canned food: check the can is not swollen, rusty or badly dented, and open no can before distribution time.',
'Blankets and covers: clean, washed and dry, with no buttons or long threads animals could get caught in, stored in a closed bag.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Distribute the oldest first, note what went out and to which general neighbourhood, and keep the place clean.',
missing:'Still missing from the checklist',
warn:'This is a sorting and organisation plan only. Collect no money in the name of donations, accept no medicine and no open, spoiled or expired food, and do not give your home address. If you doubt a food, do not distribute it and ask a vet or a known association.',
items:[
['Expiry date readable','Every bag or can has a readable expiry date that has not passed, and what expires soon goes out first'],
['Packaging sealed and sound','Bags and cans sealed, with no holes, swelling, rust, leaks or strange smell'],
['No medicine and no open food','Accept no medicine, no open food and no household leftovers, only sealed products from a known source'],
['Dry cool storage','A dry place away from sun, damp and cleaning products, with food slightly raised off the ground'],
['Protection from insects and rodents','Open bags in use kept in a closed container, place cleaned and checked regularly'],
['Label with date and type','Write the type, arrival date and expiry date on each batch, so sorting stays clear'],
['Oldest distributed first','Arrange batches by date, oldest goes out before new, and note what was distributed and to which general neighbourhood'],
['Clean hands and tools','Wash hands before and after sorting, use clean tools, and never mix food with cleaning products']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{kind:clamp(s.kind,2),store:clamp(s.store,2),pace:clamp(s.pace,2),sorter:clamp(s.sorter,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{kind:0,store:0,pace:0,sorter:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="dn-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('donateBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="dn-warn">'+t.warn+'</p>'
 +'<div class="dn-grid">'
 +sel('dnKind',t.kind,t.kinds,state.kind)
 +sel('dnStore',t.store,t.stores,state.store)
 +sel('dnPace',t.pace,t.paces,state.pace)
 +sel('dnSorter',t.sorter,t.sorters,state.sorter)
 +'</div>'
 +'<p class="dn-tip" aria-live="polite">'+esc(t.tips[state.kind])+'</p>'
 +'<div class="dn-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="dn-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="dn-list">'+t.items.map(function(it,i){
   return '<label class="dn-item'+(state.done[i]?' dn-done':'')+'"><input type="checkbox" data-dn="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="dn-verdict'+(n===total?' dn-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="dn-actions"><button type="button" class="btn btn-green" id="dnCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="dnReset">'+t.reset+'</button></div>'
 +'<p class="dn-msg" id="dnMsg" role="status" aria-live="polite"></p>';
 [['dnStore','store'],['dnPace','pace'],['dnSorter','sorter']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('dnKind').addEventListener('change',function(e){state.kind=Number(e.target.value);save();render();var s=document.getElementById('dnKind');if(s)s.focus()});
 host.querySelectorAll('[data-dn]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-dn'))]=c.checked;save();
   var idx=c.getAttribute('data-dn');render();
   var n2=host.querySelector('[data-dn="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('dnReset').addEventListener('click',function(){state={kind:0,store:0,pace:0,sorter:0,done:[]};save();render()});
 document.getElementById('dnCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.kind+': '+t.kinds[state.kind],
     t.store+': '+t.stores[state.store],
     t.pace+': '+t.paces[state.pace],
     t.sorter+': '+t.sorters[state.sorter],'',
     t.tips[state.kind],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#food']);
   var txt=lines.join('\n'),msg=document.getElementById('dnMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-food');if(!view||document.getElementById('donateBox'))return;
 var sec=document.createElement('section');sec.id='donateBox';sec.className='panel dn-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
