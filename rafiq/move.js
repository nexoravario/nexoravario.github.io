/* Rafiq moving home planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-move';
var T={
ar:{title:'مخطط الانتقال لدار جديدة مع الحيوان',sub:'حضر قطك ولا كلبك قبل ما تبدل الدار، باش ما يخافش وما يهربش وما يضيعش في الحي الجديد. كلش يبقى في جهازك، بلا دواء وبلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
stage:'نوع الانتقال',stages:['نفس الحي ولا قريب','حي آخر في نفس المدينة','مدينة أخرى بعيدة'],
tips:['الانتقال القريب ساهل في الطريق، بصح الحيوان يقدر يحاول يرجع للدار القديمة، خليه داخل الدار الجديدة مليح في الأيام الأولى','في حي جديد، الروائح والأصوات كلها جديدة عليه، خليه يكتشف الدار غرفة بغرفة وما تخرجوش وحدو','في مدينة بعيدة، الطريق طويلة وتعييه، حضر الماء والراحة في الطريق، وكي توصلو خليه يرتاح في غرفة هادئة قبل كلش'],
place:'الدار الجديدة',places:['شقة','دار مع حوش','دار مع حديقة'],
pace:'وقت الانتقال',paces:['مازال عندنا وقت للتحضير','قريب، أيام برك','اليوم ولا غدوة'],
warn:'هذا المخطط للتحضير والحماية برك، ماشي تشخيص وماشي دواء. ما تعطيش مهدئ ولا دواء تاع البشر باش يهدأ في الطريق. ما تخليهش وحدو في سيارة سخونة، وما تفتحش باب القفص في الطريق. إذا حبس على الأكل أكثر من يوم بعد الانتقال، ولا يتنفس بصعوبة، ولا جرح روحو، روح للبيطري.',
previewT:'معاينة خطة الانتقال',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة الانتقال',copied:'تنسخت خطة الانتقال',
ready:'الخطة حاضرة. انقلوه في آخر مرحلة، وخليه داخل الدار الجديدة حتى يتعود مليح قبل أي خرجة.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['قفص نقل آمن ومجرب من قبل','خليه يدخل للقفص في الدار القديمة أيام قبل الانتقال، وحط فيه بطانية فيها ريحتو'],
['غرفة هادئة واجدة في الدار الجديدة','حضر غرفة وحدة فيها الماء والأكل وبلاصة النوم، وخليه يبدا منها قبل ما يكتشف باقي الدار'],
['حوايجو المعروفة ما تتبدلش','نفس الأكل ونفس الرمل ونفس البطانية في الأيام الأولى، التبديل الكبير يخوفو'],
['النوافذ والأبواب تتسكر مليح','في الدار الجديدة شوف كل منفذ يقدر يهرب منو، والحيوان الخايف يجرب يرجع لبلاصتو القديمة'],
['طوق وصورة حديثة','طوق مريح وصورة واضحة حديثة في تلفونك، إذا هرب في الحي الجديد تعاونك تلقاه'],
['دفتر الصحة وأوراق البيطري','خلي دفتر التلقيح وأوراقو معاك في يدك، ماشي في صناديق الانتقال'],
['يبقى داخل الدار في الأيام الأولى','ما تخرجوش للحوش ولا الحديقة وحدو حتى يعرف الدار الجديدة ويهدأ، والخرجة الأولى تكون معاك وبالحبل'],
['تعرف على بيطري قريب من الدار الجديدة','اعرف أقرب بيطري قبل ما تحتاجو، وخلي معلومتو عندك في الدار']]},
fr:{title:'Planificateur de déménagement avec votre animal',sub:'Préparez votre chat ou votre chien avant de changer de maison, pour éviter la peur, la fuite et la perte dans le nouveau quartier. Tout reste sur votre appareil, sans médicament, sans numéro et sans adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
stage:'Type de déménagement',stages:['Même quartier ou tout près','Autre quartier dans la même ville','Autre ville lointaine'],
tips:['Un déménagement proche est facile sur la route, mais l’animal peut essayer de revenir à l’ancienne maison, gardez-le bien à l’intérieur les premiers jours','Dans un nouveau quartier, odeurs et bruits sont nouveaux pour lui, laissez-le découvrir la maison pièce par pièce et ne le laissez pas sortir seul','Vers une ville lointaine, la route est longue et fatigante, préparez eau et pauses, et à l’arrivée laissez-le se reposer dans une pièce calme avant tout'],
place:'Nouvelle maison',places:['Appartement','Maison avec cour','Maison avec jardin'],
pace:'Moment du déménagement',paces:['Il reste du temps pour préparer','Bientôt, quelques jours seulement','Aujourd’hui ou demain'],
warn:'Ce plan sert seulement à préparer et protéger, ce n’est ni un diagnostic ni un médicament. Ne donnez ni calmant ni médicament humain pour la route. Ne le laissez pas seul dans une voiture chaude et n’ouvrez pas la cage en route. S’il arrête de manger plus d’un jour après le déménagement, respire difficilement ou se blesse, allez chez le vétérinaire.',
previewT:'Aperçu du plan de déménagement',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de déménagement',copied:'Plan de déménagement copié',
ready:'Le plan est prêt. Transportez-le en dernier, et gardez-le dans la nouvelle maison jusqu’à ce qu’il soit bien habitué avant toute sortie.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Cage de transport sûre et déjà essayée','Laissez-le entrer dans la cage dans l’ancienne maison quelques jours avant, avec une couverture portant son odeur'],
['Pièce calme prête dans la nouvelle maison','Préparez une seule pièce avec eau, nourriture et couchage, et laissez-le commencer par là avant le reste de la maison'],
['Ses affaires familières ne changent pas','Même nourriture, même litière et même couverture les premiers jours, un grand changement l’effraie'],
['Fenêtres et portes bien fermées','Dans la nouvelle maison, vérifiez chaque issue par où il pourrait fuir, un animal effrayé essaie de revenir à son ancien endroit'],
['Collier et photo récente','Un collier confortable et une photo claire et récente dans votre téléphone, pour le retrouver s’il fuit dans le nouveau quartier'],
['Carnet de santé et papiers du vétérinaire','Gardez le carnet de vaccination et ses papiers avec vous, pas dans les cartons du déménagement'],
['Il reste dans la maison les premiers jours','Ne le laissez pas seul dans la cour ou le jardin avant qu’il connaisse la nouvelle maison et se calme, et la première sortie se fait avec vous en laisse'],
['Connaître un vétérinaire près de la nouvelle maison','Repérez le vétérinaire le plus proche avant d’en avoir besoin, et gardez son information à la maison']]},
en:{title:'Moving home planner with your animal',sub:'Prepare your cat or dog before changing home, so they do not panic, escape or get lost in the new neighbourhood. Everything stays on your device, with no medicine, no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
stage:'Move type',stages:['Same neighbourhood or very near','Another neighbourhood in the same city','A faraway city'],
tips:['A nearby move is easy on the road, but the animal may try to return to the old home, keep them well indoors in the first days','In a new neighbourhood, smells and sounds are all new, let them discover the home room by room and do not let them out alone','To a faraway city, the road is long and tiring, prepare water and rest stops, and on arrival let them rest in a quiet room before anything'],
place:'The new home',places:['Apartment','House with a yard','House with a garden'],
pace:'Move timing',paces:['There is still time to prepare','Soon, only a few days','Today or tomorrow'],
warn:'This plan is only for preparation and protection, it is not a diagnosis and not medicine. Do not give sedatives or human medicine for the road. Do not leave them alone in a hot car and do not open the carrier on the road. If they stop eating for more than a day after the move, breathe with difficulty, or injure themselves, go to the vet.',
previewT:'Moving plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the moving plan',copied:'Moving plan copied',
ready:'The plan is ready. Move them last, and keep them inside the new home until they are well settled before any outing.',
missing:'Still missing before finishing the plan',
items:[
['Safe carrier already tried before','Let them enter the carrier in the old home days before the move, with a blanket carrying their smell'],
['Quiet room ready in the new home','Prepare one room with water, food and a bed, and let them start there before discovering the rest of the home'],
['Familiar things do not change','Same food, same litter and same blanket in the first days, big change frightens them'],
['Windows and doors closed well','In the new home, check every exit they could escape through, a frightened animal tries to return to its old place'],
['Collar and a recent photo','A comfortable collar and a clear recent photo on your phone, to help find them if they escape in the new neighbourhood'],
['Health booklet and vet papers','Keep the vaccination booklet and their papers with you, not in the moving boxes'],
['They stay indoors in the first days','Do not let them alone in the yard or garden until they know the new home and settle, and the first outing is with you on a lead'],
['Know a vet near the new home','Find the nearest vet before you need one, and keep the information at home']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="mv-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('moveBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="mv-warn">'+t.warn+'</p>'
 +'<div class="mv-grid">'
 +sel('mvSpecies',t.species,t.speciesList,state.species)
 +sel('mvStage',t.stage,t.stages,state.stage)
 +sel('mvPlace',t.place,t.places,state.place)
 +sel('mvPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="mv-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="mv-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="mv-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="mv-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="mv-list">'+t.items.map(function(it,i){
   return '<label class="mv-item'+(state.done[i]?' mv-done':'')+'"><input type="checkbox" data-mv="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="mv-verdict'+(n===total?' mv-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="mv-actions"><button type="button" class="btn btn-green" id="mvCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="mvReset">'+t.reset+'</button></div>'
 +'<p class="mv-msg" id="mvMsg" role="status" aria-live="polite"></p>';
 [['mvSpecies','species'],['mvStage','stage'],['mvPlace','place'],['mvPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-mv]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-mv'))]=c.checked;save();
   var idx=c.getAttribute('data-mv');render();
   var n2=host.querySelector('[data-mv="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('mvReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('mvCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('mvMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('moveBox'))return;
 var sec=document.createElement('section');sec.id='moveBox';sec.className='panel mv-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
