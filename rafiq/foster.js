/* Rafiq temporary foster home planner. Local only, no phone, no exact address, no money, no diagnosis, no medicine. */
(function(){
'use strict';
var KEY='rafiq-foster';
var T={
ar:{title:'مخطط الدار المؤقتة',sub:'حضر دارك باش تستقبل قط ولا كلب مؤقتا حتى يلقى دار دائمة. كلش يبقى في جهازك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
age:'مدة الاستقبال',ageList:['أيام قليلة','من أسبوعين لشهر','حتى التبني'],
place:'بلاصة الحيوان',places:['غرفة وحدو في الأول','ركن هادئ في الدار','حوش آمن مسكر'],
pace:'حيوانات أخرى في الدار',paces:['ما كاش','كاين قط','كاين كلب'],
tips:['أيام قليلة: الهدف هو الأمان والراحة برك. بلاصة هادئة، ماء وأكل، وبلا زيارات وبلا تبديلات كبار حتى يروح لبلاصتو الجاية.',
'من أسبوعين لشهر: روتين ثابت كل نهار، لعب خفيف، وتصوير واضح باش يعاون في التبني، مع اتفاق واضح مع المنسق على المدة.',
'حتى التبني: صبر وروتين ثابت، تعليم عادات الدار بلطف، وتحديثات منتظمة للمنسق حتى يتلقى المتبني المناسب، بلا استعجال وبلا بيع.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'الدار المؤقتة حاضرة. استقبل الحيوان بهدوء وخلي المنسق يعرف بلي وصل بخير.',
missing:'مازال ناقص قبل الاستقبال',
warn:'الاستقبال مؤقت وبلا مقابل: ما تبيعش الحيوان وما تطلبش دراهم، وإذا ما قدرتش تكمل رجعو للمنسق وما تعطيهش لأي واحد. إذا مرض ولا ما كلاش، خبر المنسق وروح للبيطري، وما تعطي حتى دواء من عندك.',
items:[
['بلاصة هادئة وحدو في الأول','فراش نظيف وماء قريب، بعيد على الضجيج، حتى يتعود على الروائح والأصوات'],
['أكل وماء وأدوات حاضرة','إناء للماء وإناء للأكل، صندوق رمل للقط ولا مقود للكلب، قبل ما يوصل'],
['معلومات صحية من المنسق','اسأل على التلقيح والعلاج اللي دارهم البيطري، واكتبهم باش ما تنساش'],
['باب ونوافذ مسكرة مليح','سكر المنافذ اللي يقدر يهرب منها، خاصة في الأيام الأولى وهو خايف'],
['تعريف تدريجي بالحيوانات الأخرى','بلا مواجهة مباشرة في الأول: ريحة وصوت من بعيد، وبعدها لقاء قصير مراقب'],
['اتفاق واضح مع المنسق','المدة، شكون يجيب الأكل، وواش دير في الطوارئ، كلش متفق عليه قبل الاستقبال'],
['صور وتحديثات للتبني','صور واضحة في ضوء النهار بلا ما تبين عنوان دارك، تبعثها للمنسق باش يعاون في التبني'],
['خطة رجوع آمنة','إذا تبدلت ظروفك، خبر المنسق بكري باش يلقى بلاصة أخرى، وما تخليش الحيوان وحدو']]},
fr:{title:'Planificateur d’accueil temporaire',sub:'Préparez votre maison pour accueillir temporairement un chat ou un chien jusqu’à son foyer définitif. Tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
age:'Durée d’accueil',ageList:['Quelques jours','Deux semaines à un mois','Jusqu’à l’adoption'],
place:'Place de l’animal',places:['Une pièce à lui au début','Un coin calme dans la maison','Une cour sûre et fermée'],
pace:'Autres animaux à la maison',paces:['Aucun','Un chat','Un chien'],
tips:['Quelques jours : l’objectif est seulement la sécurité et le repos. Un endroit calme, eau et nourriture, sans visites ni grands changements jusqu’à sa prochaine étape.',
'Deux semaines à un mois : routine régulière chaque jour, jeux légers et photos claires pour aider l’adoption, avec un accord clair avec le coordinateur sur la durée.',
'Jusqu’à l’adoption : patience et routine régulière, apprentissage doux des habitudes de maison et nouvelles régulières au coordinateur jusqu’au bon adoptant, sans précipitation ni vente.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'L’accueil temporaire est prêt. Recevez l’animal calmement et prévenez le coordinateur de son arrivée en sécurité.',
missing:'Il manque encore avant l’accueil',
warn:'L’accueil est temporaire et sans contrepartie : ne vendez pas l’animal et ne demandez pas d’argent ; si vous ne pouvez pas continuer, rendez-le au coordinateur et ne le donnez à personne d’autre. S’il tombe malade ou ne mange pas, prévenez le coordinateur et allez chez le vétérinaire, sans donner de médicament vous-même.',
items:[
['Un endroit calme à lui au début','Couchage propre et eau à proximité, loin du bruit, jusqu’à ce qu’il s’habitue aux odeurs et aux sons'],
['Nourriture, eau et matériel prêts','Bol d’eau et bol de nourriture, litière pour le chat ou laisse pour le chien, avant son arrivée'],
['Informations de santé du coordinateur','Demandez les vaccins et soins déjà faits par le vétérinaire et notez-les pour ne pas oublier'],
['Portes et fenêtres bien fermées','Fermez les sorties par lesquelles il pourrait fuir, surtout les premiers jours quand il a peur'],
['Présentation progressive aux autres animaux','Pas de rencontre directe au début : odeur et son de loin, puis courte rencontre surveillée'],
['Accord clair avec le coordinateur','La durée, qui fournit la nourriture et quoi faire en urgence : tout est convenu avant l’accueil'],
['Photos et nouvelles pour l’adoption','Photos claires en lumière du jour sans montrer votre adresse, envoyées au coordinateur pour aider l’adoption'],
['Plan de retour sûr','Si votre situation change, prévenez le coordinateur tôt pour trouver un autre endroit, et ne laissez jamais l’animal seul']]},
en:{title:'Temporary foster home planner',sub:'Prepare your home to foster a cat or dog until it finds a permanent home. Everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
age:'Foster duration',ageList:['A few days','Two weeks to a month','Until adoption'],
place:'Animal’s place',places:['Its own room at first','A quiet corner in the home','A safe enclosed yard'],
pace:'Other animals at home',paces:['None','A cat','A dog'],
tips:['A few days: the goal is only safety and rest. A quiet place, water and food, with no visits and no big changes until its next step.',
'Two weeks to a month: a steady daily routine, light play and clear photos to help adoption, with a clear agreement with the coordinator on duration.',
'Until adoption: patience and a steady routine, gentle house-habit training and regular updates to the coordinator until the right adopter is found, with no rush and no sale.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'The foster home is ready. Receive the animal calmly and let the coordinator know it arrived safely.',
missing:'Still missing before fostering',
warn:'Fostering is temporary and unpaid: do not sell the animal or ask for money, and if you cannot continue, return it to the coordinator and do not give it to anyone else. If it falls ill or stops eating, tell the coordinator and go to the vet, without giving any medicine yourself.',
items:[
['A quiet place of its own at first','Clean bedding and water nearby, away from noise, until it gets used to smells and sounds'],
['Food, water and supplies ready','Water bowl and food bowl, litter box for a cat or lead for a dog, before it arrives'],
['Health information from the coordinator','Ask about vaccinations and care already done by the vet, and write them down so you do not forget'],
['Doors and windows firmly closed','Close escape routes it could slip through, especially in the first days while it is scared'],
['Gradual introduction to other animals','No direct meeting at first: smell and sound from afar, then a short supervised meeting'],
['Clear agreement with the coordinator','Duration, who provides food, and what to do in an emergency: all agreed before fostering starts'],
['Photos and updates for adoption','Clear daylight photos without showing your home address, sent to the coordinator to help adoption'],
['A safe return plan','If your circumstances change, tell the coordinator early so another place can be found, and never leave the animal alone']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),age:clamp(s.age,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,age:1,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="fs-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('fosterBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="fs-warn">'+t.warn+'</p>'
 +'<div class="fs-grid">'
 +sel('fsSpecies',t.species,t.speciesList,state.species)
 +sel('fsAge',t.age,t.ageList,state.age)
 +sel('fsPlace',t.place,t.places,state.place)
 +sel('fsPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="fs-tip" aria-live="polite">'+esc(t.tips[state.age])+'</p>'
 +'<div class="fs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="fs-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="fs-list">'+t.items.map(function(it,i){
   return '<label class="fs-item'+(state.done[i]?' fs-done':'')+'"><input type="checkbox" data-fs="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="fs-verdict'+(n===total?' fs-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="fs-actions"><button type="button" class="btn btn-green" id="fsCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="fsReset">'+t.reset+'</button></div>'
 +'<p class="fs-msg" id="fsMsg" role="status" aria-live="polite"></p>';
 [['fsSpecies','species'],['fsPlace','place'],['fsPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('fsAge').addEventListener('change',function(e){state.age=Number(e.target.value);save();render();var s=document.getElementById('fsAge');if(s)s.focus()});
 host.querySelectorAll('[data-fs]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-fs'))]=c.checked;save();
   var idx=c.getAttribute('data-fs');render();
   var n2=host.querySelector('[data-fs="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('fsReset').addEventListener('click',function(){state={species:0,age:1,place:0,pace:0,done:[]};save();render()});
 document.getElementById('fsCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.age+': '+t.ageList[state.age],
     t.place+': '+t.places[state.place],
     t.pace+': '+t.paces[state.pace],'',
     t.tips[state.age],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#volunteers']);
   var txt=lines.join('\n'),msg=document.getElementById('fsMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-volunteers');if(!view||document.getElementById('fosterBox'))return;
 var sec=document.createElement('section');sec.id='fosterBox';sec.className='panel fs-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
