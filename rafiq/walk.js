/* Rafiq safe daily walk planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-walk';
var T={ar:{title:'مخطط المشي اليومي الآمن',sub:'المشي الهادئ يفرغ الطاقة ويخلي حيوانك متوازن، بصح السلامة قبل المتعة: حزام مليح، ماء، وبلاصة هادئة. كلش يبقى في جهازك.',species:'الحيوان',speciesList:['قط','كلب'],
stage:'وقت المشي',stages:['الصباح بكري قبل السخونية','آخر النهار كي تبرد الدنيا','الليل في بلاصة مضوية','وسط النهار في الصيف'],
tips:['الصباح بكري هو الأحسن: الهواء بارد، الأرض ما سخنتش، والشوارع هادئة','آخر النهار مليح ثاني، غير تأكد بلي الأرض بردت قبل ما تخرج','الليل اختار بلاصة مضوية ومعروفة، وخلي حيوانك باين للسيارات بلا ما تقرب من الطريق','وسط النهار في الصيف خطر: الأرض السخونة تحرق الرجلين، أجل المشي للصباح ولا آخر النهار، وخلي غير خروج قصير للظل والماء'],
place:'وين تمشي',places:['حي هادئ تعرفو','حديقة ولا بلاصة خضراء','الحوش ولا السطح الآمن'],
pace:'طاقة الحيوان',paces:['هادئ ويمشي بشوية','نشيط ويحب يجري ويلعب','يخاف من الناس والضجيج'],
warn:'هذا المخطط للمشي اليومي برك، ماشي تشخيص وماشي دواء. ما تخليش حيوانك يجري بلا حزام قرب الطريق، وما تمشيهش على أرض سخونة، وإذا لهث بزاف، عرج، ولا حبس ما يقدرش يكمل، وقف في الظل واعطيه ماء وروح للبيطري إذا ما تحسنش.',
previewT:'معاينة خطة المشي',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة المشي',copied:'تنسخت خطة المشي',
ready:'الخطة حاضرة. امش بهدوء، خلي حيوانك يشم ويكتشف، وارجع قبل ما يتعب.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['حزام على المقاس ومربوط مليح','الحزام أأمن من الطوق للرقبة، جرب صبعين بين الحزام والجسم، وتأكد من المشبك والحبل قبل الخروج'],
['طوق فيه تعريف بلا معلومات خاصة','اسم الحيوان برك يكفي في الطوق، بلا عنوان دار وبلا معلومات حساسة، وصورة حديثة في هاتفك تعاون إذا ضاع'],
['ماء وكاس صغير','خد ماء نظيف معاك خاصة في السخونية، واعطيه يشرب في الظل كل شوية، بلا ما تجبرو'],
['أكياس للنظافة','خد أكياسا صغيرة ونظف وراء حيوانك، هكا تبقى البلاصة نظيفة والجيران راضيين'],
['جرب حرارة الأرض بيدك','حط ظهر يدك على الأرض خمس ثواني، إذا ما قدرتش تصبر عليها، رجلين حيوانك ما يقدروش ثاني، امش في الظل ولا أجل'],
['مسافة من الحيوانات والناس','ما تقربش من حيوان ما تعرفوش، وبدل الطريق بهدوء إذا بان توتر، بلا شد وبلا صراخ'],
['راحة في الظل ومراقبة التنفس','وقف في الظل إذا لهث بزاف ولا قعد، خليه يرتاح ويشرب، وما تكملش بالقوة'],
['عند الرجوع: شوف الرجلين والفراء','شوف بين صوابعو على شوك ولا حجرة صغيرة، ومسح رجليه، وإذا شفت حاجة لاصقة في الفراء ما تنحيهاش بالقوة وروح للبيطري']]},
fr:{title:'Planificateur de promenade quotidienne sûre',sub:'Une promenade calme dépense l’énergie et garde votre animal équilibré, mais la sécurité passe avant le plaisir : un bon harnais, de l’eau et un endroit calme. Tout reste sur votre appareil.',species:'Animal',speciesList:['Chat','Chien'],
stage:'Moment de la promenade',stages:['Tôt le matin avant la chaleur','En fin de journée quand il fait frais','La nuit dans un endroit éclairé','En plein midi en été'],
tips:['Tôt le matin est le meilleur moment : l’air est frais, le sol n’est pas chaud et les rues sont calmes','La fin de journée convient aussi, vérifiez seulement que le sol a refroidi avant de sortir','La nuit, choisissez un endroit éclairé et connu, et gardez votre animal visible pour les voitures sans approcher la route','Le plein midi en été est dangereux : le sol chaud brûle les pattes, remettez la promenade au matin ou au soir, avec juste une courte sortie à l’ombre avec de l’eau'],
place:'Où promener',places:['Un quartier calme que vous connaissez','Un parc ou un espace vert','La cour ou un toit sûr'],
pace:'Énergie de l’animal',paces:['Calme, il marche lentement','Actif, il aime courir et jouer','Il a peur des gens et du bruit'],
warn:'Ce planificateur concerne la promenade quotidienne seulement, ce n’est ni un diagnostic ni un médicament. Ne laissez pas votre animal courir sans laisse près de la route, ne le faites pas marcher sur un sol chaud, et s’il halète beaucoup, boite ou s’arrête sans pouvoir continuer, arrêtez-vous à l’ombre, donnez-lui de l’eau et allez chez le vétérinaire s’il ne va pas mieux.',
previewT:'Aperçu du plan de promenade',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de promenade',copied:'Plan de promenade copié',
ready:'Le plan est prêt. Marchez calmement, laissez votre animal renifler et découvrir, et rentrez avant qu’il ne fatigue.',
missing:'Il manque encore avant de compléter le plan',
items:[
['Harnais à la bonne taille, bien fermé','Le harnais est plus sûr que le collier pour le cou, laissez deux doigts entre le harnais et le corps, et vérifiez la boucle et la laisse avant de sortir'],
['Collier avec identification sans données privées','Le nom de l’animal suffit sur le collier, sans adresse du domicile ni données sensibles, et une photo récente sur votre téléphone aide s’il se perd'],
['Eau et petit bol','Prenez de l’eau propre, surtout quand il fait chaud, et laissez-le boire à l’ombre de temps en temps, sans le forcer'],
['Sacs pour la propreté','Prenez de petits sacs et nettoyez derrière votre animal, ainsi l’endroit reste propre et les voisins sont contents'],
['Testez la chaleur du sol avec la main','Posez le dos de la main sur le sol cinq secondes, si vous ne pouvez pas le supporter, ses pattes ne le peuvent pas non plus, marchez à l’ombre ou remettez à plus tard'],
['Distance avec les animaux et les gens','N’approchez pas un animal que vous ne connaissez pas, et changez de chemin calmement si une tension apparaît, sans tirer ni crier'],
['Repos à l’ombre et surveillance de la respiration','Arrêtez-vous à l’ombre s’il halète beaucoup ou s’assoit, laissez-le se reposer et boire, sans continuer de force'],
['Au retour : pattes et pelage','Regardez entre ses doigts pour une épine ou un petit caillou, essuyez ses pattes, et si quelque chose est accroché au pelage, ne l’arrachez pas de force et allez chez le vétérinaire']]},
en:{title:'Safe daily walk planner',sub:'A calm walk spends energy and keeps your animal balanced, but safety comes before fun: a good harness, water and a quiet place. Everything stays on your device.',species:'Animal',speciesList:['Cat','Dog'],
stage:'Walk time',stages:['Early morning before the heat','Late afternoon when it cools down','At night in a lit place','Midday in summer'],
tips:['Early morning is best: the air is cool, the ground is not hot and the streets are quiet','Late afternoon works too, just check the ground has cooled before you go out','At night choose a lit, familiar place, and keep your animal visible to cars without going near the road','Midday in summer is dangerous: hot ground burns paws, move the walk to morning or evening, with only a short shaded outing with water'],
place:'Where to walk',places:['A quiet neighbourhood you know','A park or green space','The yard or a safe roof'],
pace:'Animal energy',paces:['Calm and walks slowly','Active and loves to run and play','Afraid of people and noise'],
warn:'This planner is for the daily walk only, not a diagnosis and not medicine. Do not let your animal run off leash near the road, do not walk it on hot ground, and if it pants heavily, limps or stops and cannot continue, stop in the shade, give water and go to the vet if it does not improve.',
previewT:'Walk plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the walk plan',copied:'Walk plan copied',
ready:'The plan is ready. Walk calmly, let your animal sniff and explore, and head back before it gets tired.',
missing:'Still missing before the plan is complete',
items:[
['Well-fitted harness, properly closed','A harness is safer than a collar for the neck, leave two fingers between harness and body, and check the buckle and leash before going out'],
['Collar with identification, no private details','The animal name is enough on the collar, with no home address and no sensitive details, and a recent photo on your phone helps if it gets lost'],
['Water and a small bowl','Take clean water, especially in the heat, and let it drink in the shade now and then, without forcing it'],
['Bags for cleanliness','Take small bags and clean up after your animal, so the place stays clean and neighbours stay happy'],
['Test the ground heat with your hand','Put the back of your hand on the ground for five seconds, if you cannot bear it, its paws cannot either, walk in shade or postpone'],
['Distance from animals and people','Do not approach an animal you do not know, and calmly change path if tension appears, without pulling or shouting'],
['Shade rest and breathing watch','Stop in the shade if it pants heavily or sits down, let it rest and drink, and do not continue by force'],
['On return: paws and coat','Look between the toes for a thorn or small stone, wipe the paws, and if something is stuck in the coat do not pull it out by force, go to the vet']]}}
;
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,3),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="wk-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('walkBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="wk-warn">'+t.warn+'</p>'
 +'<div class="wk-grid">'
 +sel('wkSpecies',t.species,t.speciesList,state.species)
 +sel('wkStage',t.stage,t.stages,state.stage)
 +sel('wkPlace',t.place,t.places,state.place)
 +sel('wkPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="wk-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="wk-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="wk-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="wk-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="wk-list">'+t.items.map(function(it,i){
   return '<label class="wk-item'+(state.done[i]?' wk-done':'')+'"><input type="checkbox" data-wk="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="wk-verdict'+(n===total?' wk-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="wk-actions"><button type="button" class="btn btn-green" id="wkCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="wkReset">'+t.reset+'</button></div>'
 +'<p class="wk-msg" id="wkMsg" role="status" aria-live="polite"></p>';
 [['wkSpecies','species'],['wkStage','stage'],['wkPlace','place'],['wkPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-wk]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-wk'))]=c.checked;save();
   var idx=c.getAttribute('data-wk');render();
   var n2=host.querySelector('[data-wk="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('wkReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('wkCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('wkMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('walkBox'))return;
 var sec=document.createElement('section');sec.id='walkBox';sec.className='panel wk-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
