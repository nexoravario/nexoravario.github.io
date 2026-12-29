/* Rafiq safe carrier transport planner. Local only, no phone, no exact address, no money, no diagnosis. */
(function(){
'use strict';
var KEY='rafiq-transport';
var T={
ar:{title:'مخطط النقل الآمن بالصندوق',sub:'حضر نقل قط ولا كلب في صندوق آمن بلا خوف وبلا خطر، سواء للبيطري ولا للتسليم ولا لنقل إنقاذ. كلش يبقى في جهازك برك، وبالحي العام برك بلا عنوان دار.',
purpose:'سبب النقل',purposes:['زيارة بيطري','تسليم تبني','نقل إنقاذ'],
distance:'طول الطريق',distances:['قصير في نفس الحي','متوسط بين الأحياء','طويل بين الولايات'],
carrier:'نوع الصندوق',carriers:['صندوق بلاستيك بباب حديد','صندوق قماشي قوي','صندوق كبير للكلب'],
companion:'شكون يرافقك',companions:['شخص معروف يهدي الحيوان','جمعية معروفة','وحدي بلا مساعدة'],
tips:['زيارة البيطري: خلي الحيوان يدخل الصندوق بهدوء قبل الخروج، وحط معاه غطاء يعرفو، وسجل ملاحظاتك باش تحكيها للبيطري بلا ما تنسى.',
'تسليم التبني: اتفق على بلاصة عامة في النهار، وخلي الحيوان في الصندوق حتى يوصل المتبني ويشوفو بهدوء، بلا فلوس وبلا صور وثائق.',
'نقل الإنقاذ: قرب بهدوء وبلا ما تجري ورا الحيوان، وغطي الصندوق جزئيا باش ينقص الخوف، وارفع الصندوق من لتحت بيديك الزوج.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. انقل بهدوء، وخلي الصندوق ثابت ومتهوي، وما تخليش الحيوان وحدو في سيارة مغلقة وسخونة.',
missing:'مازال ناقص في القائمة',
warn:'هذي خطة نقل وتنظيم برك. ما تعطيش عنوان دارك ولا رقمك، وما تدفعش فلوس نقل لشخص مجهول، وما تعطيش دواء ولا مهدئ من عندك. إذا كان الحيوان مجروح ولا يتنفس بصعوبة، روح لأقرب بيطري مباشرة.',
items:[
['صندوق سليم ومغلق مليح','الباب يغلق مليح والقفلات ثابتة، بلا كسر ولا فتحات كبيرة يقدر يخرج منها الحيوان'],
['تهوية واضحة','فتحات التهوية مفتوحة وما هيش مسدودة بالغطاء، والهواء يدخل ويخرج بحرية'],
['غطاء يعرفو الحيوان','بطانية ولا منشفة نظيفة بريحة مألوفة في قاع الصندوق، بلا خيوط طويلة'],
['الحيوان داخل الصندوق دايما','ما ينقلش حر في السيارة ولا في اليدين في الشارع، حتى لو كان هادئ'],
['الصندوق ثابت في الطريق','الصندوق محطوط على سطح ثابت ومربوط ولا مسنود، ما يزلقش مع الفرامل والمنعطفات'],
['ظل وهواء بلا سخونية','ما يتحطش الصندوق في الشمس ولا في سيارة مغلقة سخونة، وتوقف في الظل إذا طال الطريق'],
['رفع آمن بيديك الزوج','ارفع الصندوق من لتحت بيديك الزوج ولا مع مرافق، ماشي من المقبض وحدو إذا كان ثقيل'],
['تنظيف بعد الوصول','بعد النقل نظف الصندوق وخليه ينشف، واغسل يديك، وسجل كيفاش كان الحيوان في الطريق']]},
fr:{title:'Plan de transport sûr en caisse',sub:'Préparez le transport d’un chat ou d’un chien en caisse sûre, sans peur ni danger, pour le vétérinaire, une remise d’adoption ou un transfert de sauvetage. Tout reste sur votre appareil, avec le quartier général seulement, sans adresse de domicile.',
purpose:'Motif du transport',purposes:['Visite chez le vétérinaire','Remise d’adoption','Transfert de sauvetage'],
distance:'Longueur du trajet',distances:['Court, dans le même quartier','Moyen, entre quartiers','Long, entre wilayas'],
carrier:'Type de caisse',carriers:['Caisse plastique à porte métallique','Caisse en tissu solide','Grande caisse pour chien'],
companion:'Qui vous accompagne',companions:['Une personne connue qui calme l’animal','Une association connue','Seul, sans aide'],
tips:['Visite chez le vétérinaire : laissez l’animal entrer calmement dans la caisse avant le départ, mettez une couverture familière, et notez vos observations pour le vétérinaire.',
'Remise d’adoption : convenez d’un lieu public en journée, gardez l’animal en caisse jusqu’à l’arrivée de l’adoptant, sans argent ni photos de documents.',
'Transfert de sauvetage : approchez calmement sans courir après l’animal, couvrez partiellement la caisse pour réduire la peur, et soulevez-la par dessous à deux mains.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Transportez calmement, caisse stable et ventilée, et ne laissez jamais l’animal seul dans une voiture fermée et chaude.',
missing:'Il manque encore dans la liste',
warn:'Ceci est un plan de transport et d’organisation seulement. Ne donnez ni votre adresse ni votre numéro, ne payez pas de transport à un inconnu, et ne donnez ni médicament ni calmant de vous-même. Si l’animal est blessé ou respire difficilement, allez directement chez le vétérinaire le plus proche.',
items:[
['Caisse intacte et bien fermée','Porte bien fermée et fermetures solides, sans casse ni grandes ouvertures par où l’animal pourrait sortir'],
['Ventilation dégagée','Ouvertures de ventilation libres, non bouchées par la couverture, air qui circule librement'],
['Couverture familière','Couverture ou serviette propre à odeur familière au fond de la caisse, sans longs fils'],
['Animal toujours en caisse','Jamais transporté libre dans la voiture ni dans les bras dans la rue, même s’il est calme'],
['Caisse stable en route','Caisse posée sur une surface stable, attachée ou calée, sans glisser aux freinages et virages'],
['Ombre et air, sans chaleur','Jamais de caisse au soleil ni dans une voiture fermée chaude, arrêt à l’ombre si le trajet est long'],
['Soulèvement sûr à deux mains','Soulevez la caisse par dessous à deux mains ou avec un accompagnant, pas seulement par la poignée si elle est lourde'],
['Nettoyage après l’arrivée','Après le transport, nettoyez la caisse, laissez-la sécher, lavez-vous les mains et notez le comportement de l’animal']]},
en:{title:'Safe carrier transport plan',sub:'Prepare transporting a cat or dog in a safe carrier without fear or danger, for a vet visit, an adoption handover or a rescue transfer. Everything stays on your device, with the general neighbourhood only, no home address.',
purpose:'Reason for transport',purposes:['Vet visit','Adoption handover','Rescue transfer'],
distance:'Trip length',distances:['Short, same neighbourhood','Medium, between neighbourhoods','Long, between wilayas'],
carrier:'Carrier type',carriers:['Plastic carrier with metal door','Strong fabric carrier','Large dog carrier'],
companion:'Who accompanies you',companions:['A known person who calms the animal','A known association','On my own, no help'],
tips:['Vet visit: let the animal enter the carrier calmly before leaving, add a familiar blanket, and note your observations so you can tell the vet.',
'Adoption handover: agree on a public daytime place, keep the animal in the carrier until the adopter arrives and sees it calmly, with no money and no document photos.',
'Rescue transfer: approach calmly without chasing the animal, partly cover the carrier to reduce fear, and lift it from underneath with both hands.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Transport calmly, carrier stable and ventilated, and never leave the animal alone in a closed hot car.',
missing:'Still missing from the checklist',
warn:'This is a transport and organisation plan only. Do not give your home address or number, do not pay transport money to a stranger, and do not give any medicine or sedative yourself. If the animal is injured or breathing with difficulty, go straight to the nearest vet.',
items:[
['Carrier sound and well closed','Door closes properly and latches are firm, with no breakage or large openings the animal could escape through'],
['Ventilation clear','Ventilation openings free and not blocked by the blanket, air moving in and out freely'],
['Familiar blanket','A clean blanket or towel with a familiar smell on the carrier floor, with no long threads'],
['Animal always in the carrier','Never carried loose in the car or in arms in the street, even if it is calm'],
['Carrier stable on the road','Carrier on a stable surface, secured or wedged, not sliding with braking and turns'],
['Shade and air, no heat','Never place the carrier in sun or a closed hot car, and stop in shade on a long trip'],
['Safe lift with both hands','Lift the carrier from underneath with both hands or with a companion, not by the handle alone if heavy'],
['Cleaning after arrival','After transport, clean the carrier and let it dry, wash your hands, and note how the animal was on the trip']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{purpose:clamp(s.purpose,2),distance:clamp(s.distance,2),carrier:clamp(s.carrier,2),companion:clamp(s.companion,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{purpose:0,distance:0,carrier:0,companion:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="tr-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('transportBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="tr-warn">'+t.warn+'</p>'
 +'<div class="tr-grid">'
 +sel('trPurpose',t.purpose,t.purposes,state.purpose)
 +sel('trDistance',t.distance,t.distances,state.distance)
 +sel('trCarrier',t.carrier,t.carriers,state.carrier)
 +sel('trCompanion',t.companion,t.companions,state.companion)
 +'</div>'
 +'<p class="tr-tip" aria-live="polite">'+esc(t.tips[state.purpose])+'</p>'
 +'<div class="tr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="tr-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="tr-list">'+t.items.map(function(it,i){
   return '<label class="tr-item'+(state.done[i]?' tr-done':'')+'"><input type="checkbox" data-tr="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="tr-verdict'+(n===total?' tr-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="tr-actions"><button type="button" class="btn btn-green" id="trCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="trReset">'+t.reset+'</button></div>'
 +'<p class="tr-msg" id="trMsg" role="status" aria-live="polite"></p>';
 [['trDistance','distance'],['trCarrier','carrier'],['trCompanion','companion']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('trPurpose').addEventListener('change',function(e){state.purpose=Number(e.target.value);save();render();var s=document.getElementById('trPurpose');if(s)s.focus()});
 host.querySelectorAll('[data-tr]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-tr'))]=c.checked;save();
   var idx=c.getAttribute('data-tr');render();
   var n2=host.querySelector('[data-tr="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('trReset').addEventListener('click',function(){state={purpose:0,distance:0,carrier:0,companion:0,done:[]};save();render()});
 document.getElementById('trCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.purpose+': '+t.purposes[state.purpose],
     t.distance+': '+t.distances[state.distance],
     t.carrier+': '+t.carriers[state.carrier],
     t.companion+': '+t.companions[state.companion],'',
     t.tips[state.purpose],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#rescue']);
   var txt=lines.join('\n'),msg=document.getElementById('trMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-rescue');if(!view||document.getElementById('transportBox'))return;
 var sec=document.createElement('section');sec.id='transportBox';sec.className='panel tr-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
