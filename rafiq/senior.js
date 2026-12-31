/* Rafiq senior animal gentle care planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-senior';
var T={
ar:{title:'مخطط العناية اللطيفة بالحيوان الكبير في السن',sub:'حضر راحة قطك ولا كلبك كي يكبر في السن، بخطوات صغيرة كل نهار. كلش يبقى في جهازك، بلا تشخيص وبلا دواء وبلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
stage:'مرحلة السن',stages:['بدا يكبر','كبير في السن','ضعيف ويحتاج عون بزاف'],
tips:['كي يبدا يكبر، لاحظ النشاط والأكل والنوم من بكري، وخلي موعد البيطري منتظم باش تلاحظ التبدل في وقتو','الحيوان الكبير يحتاج بلاصة نوم طرية وقريبة، حركة قصيرة ولطيفة، وروتين هادئ ما يتبدلش بزاف','الضعيف بزاف يحتاج عون قريب في الماء والأكل والحمام، وما تخليهش يطلع ولا ينقز وحدو، والبيطري هو اللي يوجهك'],
place:'وين يعيش',places:['في الدار','في الدار مع خرجات قصيرة','في حوش آمن ومظلل'],
pace:'وتيرة المراجعة',paces:['كل نهار نظرة قصيرة','كل أسبوع مراجعة','كل شهر مع البيطري'],
warn:'هذا المخطط للراحة والملاحظة برك، ماشي تشخيص وماشي دواء. ما تعطيش دواء تاع البشر ولا دواء حيوان آخر. إذا حبس على الأكل، ولا يتنفس بصعوبة، ولا يبكي من الوجع، ولا ما يقدرش ينوض، روح للبيطري بلا ما تستنى.',
previewT:'معاينة خطة العناية',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة العناية',copied:'تنسخت خطة العناية',
ready:'الخطة حاضرة. خلي الراحة والروتين الهادئ كل نهار، ولاحظ أي تبدل واكتبو للبيطري في الموعد الجاي.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['موعد البيطري معروف','اكتب تاريخ آخر زيارة والموعد الجاي، وخلي الدفتر الصحي قريب'],
['فراش طري وقريب من الأرض','بلاصة نوم دافئة وهادئة بلا طلوع ولا نقز، وبعيدة على التيار تاع الهواء'],
['الماء والأكل ساهلين عليه','صحون قريبة وثابتة ما تزلقش، وماء نظيف يتبدل كل نهار'],
['حركة قصيرة ولطيفة','مشي ولا لعب خفيف على قد طاقتو، وحبس إذا تعب ولا لهث بزاف'],
['ملاحظة الأكل والوزن','اكتب إذا نقصت الشهية ولا تبدل الوزن، وقولها للبيطري بلا ما تبدل الأكل وحدك'],
['نظرة لطيفة على الفم والشعر','شوف بلا ما تجرح، وإذا كاين ريحة قوية ولا جرح ولا حكة بزاف البيطري يشوفو'],
['طريق واضح وضوء في الليل','نحي العوائق من طريقو للماء والحمام، وخلي ضوء خفيف في الليل'],
['وقت هادئ مع العائلة','اقعد معاه وحن عليه كل نهار، الحيوان الكبير يحتاج الحنان كيما يحتاج الراحة']]},
fr:{title:'Planificateur de soins doux pour animal âgé',sub:'Préparez le confort de votre chat ou de votre chien quand il vieillit, par petits gestes chaque jour. Tout reste sur votre appareil, sans diagnostic, sans médicament, sans numéro et sans adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
stage:'Étape de l’âge',stages:['Il commence à vieillir','Animal âgé','Fragile et besoin de beaucoup d’aide'],
tips:['Quand il commence à vieillir, observez tôt l’activité, l’appétit et le sommeil, et gardez des visites régulières chez le vétérinaire pour remarquer les changements à temps','Un animal âgé a besoin d’un couchage doux et proche, de mouvements courts et doux, et d’une routine calme qui change peu','Un animal très fragile a besoin d’aide proche pour l’eau, la nourriture et la toilette, ne le laissez pas monter ni sauter seul, et le vétérinaire vous guide'],
place:'Où il vit',places:['À la maison','À la maison avec de courtes sorties','Dans une cour sûre et ombragée'],
pace:'Rythme de suivi',paces:['Un coup d’œil court chaque jour','Un bilan chaque semaine','Chaque mois avec le vétérinaire'],
warn:'Ce plan sert seulement au confort et à l’observation, ce n’est ni un diagnostic ni un médicament. Ne donnez ni médicament humain ni celui d’un autre animal. S’il arrête de manger, respire difficilement, pleure de douleur ou ne peut plus se lever, allez chez le vétérinaire sans attendre.',
previewT:'Aperçu du plan de soins',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de soins',copied:'Plan de soins copié',
ready:'Le plan est prêt. Gardez le confort et une routine calme chaque jour, notez tout changement et dites-le au vétérinaire au prochain rendez-vous.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Le rendez-vous vétérinaire est connu','Notez la date de la dernière visite et le prochain rendez-vous, et gardez le carnet de santé proche'],
['Couchage doux et près du sol','Un endroit chaud et calme sans monter ni sauter, loin des courants d’air'],
['Eau et nourriture faciles d’accès','Des gamelles proches et stables qui ne glissent pas, et de l’eau propre changée chaque jour'],
['Mouvement court et doux','Marche ou jeu léger selon son énergie, et arrêtez s’il fatigue ou halète beaucoup'],
['Observation de l’appétit et du poids','Notez si l’appétit baisse ou si le poids change, et dites-le au vétérinaire sans changer la nourriture seul'],
['Regard doux sur la bouche et le pelage','Regardez sans blesser, et si forte odeur, plaie ou démangeaison forte, le vétérinaire le voit'],
['Chemin dégagé et lumière la nuit','Retirez les obstacles vers l’eau et la toilette, et laissez une lumière douce la nuit'],
['Temps calme en famille','Restez près de lui et caressez-le chaque jour, un animal âgé a besoin de tendresse comme de repos']]},
en:{title:'Gentle care planner for a senior animal',sub:'Prepare comfort for your cat or dog as they grow old, with small steps every day. Everything stays on your device, with no diagnosis, no medicine, no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
stage:'Age stage',stages:['Starting to grow old','Senior animal','Frail and needing much help'],
tips:['As they start to grow old, watch activity, appetite and sleep early, and keep regular vet visits so changes are noticed in time','A senior animal needs a soft bed close by, short gentle movement, and a calm routine that changes little','A very frail animal needs close help with water, food and the toilet, do not let them climb or jump alone, and the vet guides you'],
place:'Where they live',places:['At home','At home with short outings','In a safe shaded yard'],
pace:'Check pace',paces:['A short look every day','A review every week','Every month with the vet'],
warn:'This plan is only for comfort and observation, it is not a diagnosis and not medicine. Do not give human medicine or another animal medicine. If they stop eating, breathe with difficulty, cry in pain or cannot get up, go to the vet without waiting.',
previewT:'Care plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the care plan',copied:'Care plan copied',
ready:'The plan is ready. Keep comfort and a calm routine every day, note any change and tell the vet at the next appointment.',
missing:'Still missing before finishing the plan',
items:[
['The vet appointment is known','Write the last visit date and the next appointment, and keep the health booklet close'],
['Soft bed close to the floor','A warm quiet sleeping place with no climbing or jumping, away from draughts'],
['Water and food easy to reach','Bowls close and steady that do not slide, and clean water changed every day'],
['Short gentle movement','Light walking or play within their energy, and stop if they tire or pant a lot'],
['Watching appetite and weight','Note if appetite drops or weight changes, and tell the vet without changing food alone'],
['Gentle look at mouth and coat','Look without hurting, and if there is a strong smell, a wound or much scratching, the vet sees it'],
['Clear path and light at night','Remove obstacles on the way to water and the toilet, and leave a soft light at night'],
['Calm time with the family','Sit with them and stroke them every day, a senior animal needs tenderness as much as rest']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="sn-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('seniorBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="sn-warn">'+t.warn+'</p>'
 +'<div class="sn-grid">'
 +sel('snSpecies',t.species,t.speciesList,state.species)
 +sel('snStage',t.stage,t.stages,state.stage)
 +sel('snPlace',t.place,t.places,state.place)
 +sel('snPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="sn-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="sn-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="sn-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="sn-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="sn-list">'+t.items.map(function(it,i){
   return '<label class="sn-item'+(state.done[i]?' sn-done':'')+'"><input type="checkbox" data-sn="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="sn-verdict'+(n===total?' sn-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="sn-actions"><button type="button" class="btn btn-green" id="snCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="snReset">'+t.reset+'</button></div>'
 +'<p class="sn-msg" id="snMsg" role="status" aria-live="polite"></p>';
 [['snSpecies','species'],['snStage','stage'],['snPlace','place'],['snPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-sn]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-sn'))]=c.checked;save();
   var idx=c.getAttribute('data-sn');render();
   var n2=host.querySelector('[data-sn="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('snReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('snCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#treatment';
   var msg=document.getElementById('snMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-treatment');if(!view||document.getElementById('seniorBox'))return;
 var sec=document.createElement('section');sec.id='seniorBox';sec.className='panel sn-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
