/* Rafiq sterilisation preparation planner. Local only, no phone, no exact address, no money, no diagnosis, no medicine. */
(function(){
'use strict';
var KEY='rafiq-steril';
var T={
ar:{title:'تحضير التعقيم عند البيطري',sub:'جهز روحك قبل وبعد عملية التعقيم باش الحيوان يرتاح وبلا فوضى. العملية والقرار عند البيطري برك، وكلش يبقى في جهازك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
sex:'الجنس',sexList:['أنثى','ذكر'],
stage:'المرحلة اللي راك فيها',stages:['قبل الموعد','نهار العملية','بعد الرجوع للدار'],
rest:'بلاصة الراحة بعد العملية',rests:['ركن هادئ داخل الدار','غرفة وحدها بعيد على الحيوانات الأخرى','قفص راحة واسع إذا قال البيطري'],
tips:['قبل الموعد: اتفق مع البيطري على النهار والوقت، واسألو على الأكل والماء قبل العملية، وما تبدل حتى حاجة من عندك.',
'نهار العملية: روح في الوقت، بالحامل النظيف والبطانية، وخلي الحيوان هادئ في الطريق بلا ما تفتح الحامل برا.',
'بعد الرجوع للدار: خليه يرتاح في بلاصة هادئة ودافئة، قريب من الماء، وبعيد على الدرج والقفز والحيوانات الأخرى حتى يقول البيطري.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. راك جاهز، واتبع تعليمات البيطري حرفيا واكتب موعد المراجعة باش ما تنساهش.',
missing:'مازال ناقص في القائمة',
warn:'القرار والعملية عند البيطري برك: هو اللي يقرر إذا الحيوان جاهز ووقتاش. ما تعطي حتى دواء ولا مسكن من عندك، وما تحط حتى منتج على الجرح. إذا شفت نزيف ولا الجرح تفتح ولا الحيوان خامل بزاف ولا ما ياكلش بعد الوقت اللي قالو البيطري، روح للبيطري مباشرة بلا ما تستنى.',
items:[
['تأكيد الموعد مع البيطري','العمر والصحة والتلقيح يراجعهم البيطري قبل ما يقرر نهار العملية'],
['تعليمات الأكل والماء من البيطري','ما تصومش الحيوان من عندك، اتبع الوقت اللي يقولو البيطري بالضبط'],
['حامل نظيف وبطانية','حامل يغلق مليح ومهوى، وبطانية نظيفة فيها ريحة مألوفة للطريق والرجوع'],
['ركن راحة هادئ مجهز','فراش نظيف على الأرض، ماء قريب، وبعيد على الدرج والقفز والضجيج'],
['طوق حماية إذا وصى بيه البيطري','باش ما يلحسش الجرح، ويبقى لابسو بالمدة اللي قالها البيطري برك'],
['مراقبة الجرح بلا لمس','شوف برك كل نهار، ما تلمسش وما تحط حتى منتج، وإذا شكيت عيط للبيطري'],
['بلا حمام وبلا لعب قوي','حتى يقول البيطري، لا حمام لا جري لا قفز لا لعب مع حيوانات أخرى'],
['موعد المراجعة مكتوب','اكتب واش قال البيطري وتاريخ المراجعة في بلاصة تشوفها كل نهار']]},
fr:{title:'Préparer la stérilisation chez le vétérinaire',sub:'Préparez-vous avant et après la stérilisation pour que l’animal se repose sans stress. La décision et l’opération appartiennent au vétérinaire seul, et tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
sex:'Sexe',sexList:['Femelle','Mâle'],
stage:'Étape où vous êtes',stages:['Avant le rendez-vous','Le jour de l’opération','Après le retour à la maison'],
rest:'Lieu de repos après l’opération',rests:['Coin calme dans la maison','Pièce séparée, loin des autres animaux','Grande cage de repos si le vétérinaire le dit'],
tips:['Avant le rendez-vous : convenez du jour et de l’heure avec le vétérinaire, demandez pour la nourriture et l’eau avant l’opération, et ne changez rien de vous-même.',
'Le jour de l’opération : arrivez à l’heure, avec la caisse propre et la couverture, et gardez l’animal au calme pendant le trajet sans ouvrir la caisse dehors.',
'Après le retour : laissez-le se reposer dans un endroit calme et chaud, près de l’eau, loin des escaliers, des sauts et des autres animaux jusqu’à l’avis du vétérinaire.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Vous êtes prêt : suivez les instructions du vétérinaire à la lettre et notez le rendez-vous de contrôle pour ne pas l’oublier.',
missing:'Il manque encore dans la liste',
warn:'La décision et l’opération appartiennent au vétérinaire seul : c’est lui qui dit si l’animal est prêt et quand. Ne donnez aucun médicament ni antidouleur de vous-même, et ne mettez aucun produit sur la plaie. En cas de saignement, de plaie ouverte, de grande fatigue ou de refus de manger après le délai indiqué par le vétérinaire, allez directement chez le vétérinaire sans attendre.',
items:[
['Rendez-vous confirmé avec le vétérinaire','L’âge, la santé et la vaccination sont vérifiés par le vétérinaire avant de fixer le jour'],
['Instructions nourriture et eau du vétérinaire','Ne faites pas jeûner l’animal de vous-même, suivez exactement l’heure indiquée par le vétérinaire'],
['Caisse propre et couverture','Caisse qui ferme bien et ventilée, couverture propre avec une odeur familière pour l’aller et le retour'],
['Coin de repos calme préparé','Couchage propre au sol, eau à proximité, loin des escaliers, des sauts et du bruit'],
['Collerette si le vétérinaire la conseille','Pour empêcher de lécher la plaie, portée seulement pendant la durée indiquée par le vétérinaire'],
['Surveiller la plaie sans toucher','Regardez seulement chaque jour, ne touchez pas et ne mettez aucun produit, en cas de doute appelez le vétérinaire'],
['Pas de bain ni de jeu intense','Jusqu’à l’avis du vétérinaire : pas de bain, pas de course, pas de sauts, pas de jeu avec d’autres animaux'],
['Rendez-vous de contrôle noté','Notez ce que le vétérinaire a dit et la date du contrôle dans un endroit visible chaque jour']]},
en:{title:'Preparing sterilisation at the vet',sub:'Get ready before and after the sterilisation operation so your animal can rest without stress. The decision and the operation belong to the vet alone, and everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
sex:'Sex',sexList:['Female','Male'],
stage:'Stage you are at',stages:['Before the appointment','On the operation day','After coming home'],
rest:'Resting place after the operation',rests:['Quiet corner inside the home','Separate room, away from other animals','Large rest cage if the vet says so'],
tips:['Before the appointment: agree the day and time with the vet, ask about food and water before the operation, and change nothing yourself.',
'On the operation day: arrive on time, with the clean carrier and blanket, and keep the animal calm on the way without opening the carrier outside.',
'After coming home: let it rest in a quiet warm place, near water, away from stairs, jumping and other animals until the vet says otherwise.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. You are ready: follow the vet’s instructions exactly and write down the check-up appointment so you do not forget it.',
missing:'Still missing from the checklist',
warn:'The decision and the operation belong to the vet alone: the vet decides whether the animal is ready and when. Do not give any medicine or painkiller yourself, and do not put any product on the wound. If you see bleeding, an opened wound, great tiredness, or refusal to eat after the time the vet indicated, go straight to the vet without waiting.',
items:[
['Appointment confirmed with the vet','Age, health and vaccination are checked by the vet before fixing the day'],
['Food and water instructions from the vet','Do not fast the animal yourself; follow exactly the time the vet indicates'],
['Clean carrier and blanket','A well-closing ventilated carrier and a clean blanket with a familiar smell for the trip there and back'],
['Quiet resting corner prepared','Clean bedding on the floor, water nearby, away from stairs, jumping and noise'],
['Protective collar if the vet advises it','To stop licking the wound, worn only for the length of time the vet indicates'],
['Watch the wound without touching','Only look each day, do not touch and do not apply any product; if in doubt, call the vet'],
['No bath and no rough play','Until the vet says so: no bath, no running, no jumping, no playing with other animals'],
['Check-up appointment written down','Write what the vet said and the check-up date somewhere you see every day']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),sex:clamp(s.sex,1),stage:clamp(s.stage,2),rest:clamp(s.rest,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,sex:0,stage:0,rest:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="st-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('sterilBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="st-warn">'+t.warn+'</p>'
 +'<div class="st-grid">'
 +sel('stSpecies',t.species,t.speciesList,state.species)
 +sel('stSex',t.sex,t.sexList,state.sex)
 +sel('stStage',t.stage,t.stages,state.stage)
 +sel('stRest',t.rest,t.rests,state.rest)
 +'</div>'
 +'<p class="st-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<div class="st-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="st-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="st-list">'+t.items.map(function(it,i){
   return '<label class="st-item'+(state.done[i]?' st-done':'')+'"><input type="checkbox" data-st="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="st-verdict'+(n===total?' st-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="st-actions"><button type="button" class="btn btn-green" id="stCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="stReset">'+t.reset+'</button></div>'
 +'<p class="st-msg" id="stMsg" role="status" aria-live="polite"></p>';
 [['stSpecies','species'],['stSex','sex'],['stRest','rest']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('stStage').addEventListener('change',function(e){state.stage=Number(e.target.value);save();render();var s=document.getElementById('stStage');if(s)s.focus()});
 host.querySelectorAll('[data-st]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-st'))]=c.checked;save();
   var idx=c.getAttribute('data-st');render();
   var n2=host.querySelector('[data-st="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('stReset').addEventListener('click',function(){state={species:0,sex:0,stage:0,rest:0,done:[]};save();render()});
 document.getElementById('stCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.sex+': '+t.sexList[state.sex],
     t.stage+': '+t.stages[state.stage],
     t.rest+': '+t.rests[state.rest],'',
     t.tips[state.stage],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#treatment']);
   var txt=lines.join('\n'),msg=document.getElementById('stMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-treatment');if(!view||document.getElementById('sterilBox'))return;
 var sec=document.createElement('section');sec.id='sterilBox';sec.className='panel st-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
