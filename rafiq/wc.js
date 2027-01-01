/* Rafiq toilet training planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-wc';
var T={ar:{title:'مخطط تدريب القط ولا الكلب على بلاصة الحمام',sub:'علم حيوانك بلاصة الحمام بالهدوء والتكرار والمكافأة، بلا عقاب وبلا صراخ. كلش يبقى في جهازك، بلا دواء وبلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
stage:'وين راك في التدريب',stages:['رانا في البداية','يتعلم وبصح مازال حوادث','كان نظيف وتبدل فجأة'],
tips:['في البداية، النجاح يجي من التكرار في نفس البلاصة ونفس الأوقات، ماشي من طول الحصة','الحوادث في وقت التعلم عادية، نظف بهدوء ورجع للروتين، والعقاب بعد الحادث ما يعلم والو','إذا كان نظيف وتبدل فجأة، ما تعتبروش عناد، هذي علامة تستاهل فحص عند البيطري قبل أي تدريب'],
place:'بلاصة الحمام',places:['صندوق رمل داخل الدار','حوش ولا حديقة الدار','برا في الخرجة'],
pace:'حال الدار',paces:['روتين هادئ وثابت','دار فيها حركة بزاف','كاين حيوانات أخرى في الدار'],
warn:'هذا المخطط للتدريب بالهدوء برك، ماشي تشخيص وماشي دواء. ما تعاقبش الحيوان على الحوادث، وما تحكش وجهو في الوسخ أبدا. إذا شفت دم، ولا يحاول وما يقدرش يبول، ولا يبكي من الوجع، ولا تبدل فجأة بعد ما كان نظيف، روح للبيطري بسرعة وما تستناش.',
previewT:'معاينة خطة التدريب',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة التدريب',copied:'تنسخت خطة التدريب',
ready:'الخطة حاضرة. نفس البلاصة، نفس الأوقات، مكافأة في الحين، وبلا عقاب على الحوادث.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['بلاصة وحدة ثابتة ومعروفة','نفس البلاصة كل مرة، بعيدة على الأكل والنوم، وما تتبدلش كل نهار'],
['أوقات ثابتة كل نهار','بعد النوم، بعد الأكل، وبعد اللعب هي الأوقات اللي يحتاج فيها الحيوان بزاف'],
['مكافأة في الحين وبهدوء','كي يديرها في البلاصة الصحيحة، كلمة مليحة ومكافأة صغيرة في نفس اللحظة'],
['تنظيف الحوادث بلا رائحة تبقى','نظف البلاصة مليح باش ما تبقاش الرائحة وتعيطلو يرجع ليها، وبلا مواد قوية تضرو'],
['بلا عقاب وبلا صراخ','الصراخ بعد الحادث يخوفو برك وما يعلموش، وإذا شفتو في الحين خدو بهدوء للبلاصة الصحيحة'],
['الصندوق ولا البلاصة نظيفة ديما','صندوق الرمل يتنظف كل نهار، وإذا كاين حيوانات أخرى زيد صندوق آخر في بلاصة هادئة'],
['راقب العلامات قبل الحادث','الشم في الأرض والدوران والقلق علامات بلي يحتاج يروح، خدو في الحين بلا ما تستنى'],
['أي تبديل مفاجئ يروح للبيطري','دم، ولا محاولات بلا نتيجة، ولا تبديل فجأة بعد النظافة، هذي خدمة البيطري ماشي التدريب']]},
fr:{title:'Planificateur d’apprentissage de la propreté du chat ou du chien',sub:'Apprenez à votre animal l’endroit pour ses besoins avec calme, répétition et récompense, sans punition et sans cris. Tout reste sur votre appareil, sans médicament, sans numéro et sans adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
stage:'Où en est l’apprentissage',stages:['Nous sommes au début','Il apprend mais il y a encore des accidents','Il était propre et a changé soudainement'],
tips:['Au début, la réussite vient de la répétition au même endroit et aux mêmes heures, pas de la longueur de la séance','Les accidents pendant l’apprentissage sont normaux, nettoyez calmement et reprenez la routine, punir après l’accident n’apprend rien','S’il était propre et a changé soudainement, ne le prenez pas pour de l’obstination, ce signe mérite un examen chez le vétérinaire avant tout apprentissage'],
place:'Endroit des besoins',places:['Bac à litière dans la maison','Cour ou jardin de la maison','Dehors pendant la sortie'],
pace:'Ambiance de la maison',paces:['Routine calme et stable','Maison très animée','Il y a d’autres animaux dans la maison'],
warn:'Ce plan sert seulement à l’apprentissage en douceur, ce n’est ni un diagnostic ni un médicament. Ne punissez jamais l’animal pour les accidents, et ne lui frottez jamais le museau dans la saleté. Si vous voyez du sang, ou s’il essaie sans pouvoir uriner, ou pleure de douleur, ou change soudainement après avoir été propre, allez vite chez le vétérinaire sans attendre.',
previewT:'Aperçu du plan d’apprentissage',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan d’apprentissage',copied:'Plan d’apprentissage copié',
ready:'Le plan est prêt. Même endroit, mêmes heures, récompense immédiate, et aucune punition pour les accidents.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Un seul endroit fixe et connu','Le même endroit chaque fois, loin de la nourriture et du couchage, sans changer chaque jour'],
['Des heures fixes chaque jour','Après le sommeil, après le repas et après le jeu, ce sont les moments où l’animal en a le plus besoin'],
['Récompense immédiate et calme','Quand il fait au bon endroit, un mot gentil et une petite récompense au même moment'],
['Nettoyer les accidents sans laisser d’odeur','Nettoyez bien l’endroit pour que l’odeur ne reste pas et ne l’y rappelle pas, sans produits forts qui lui font mal'],
['Sans punition et sans cris','Crier après l’accident ne fait que l’effrayer et ne lui apprend rien, et si vous le voyez sur le moment, emmenez-le calmement au bon endroit'],
['Bac ou endroit toujours propre','Le bac à litière se nettoie chaque jour, et s’il y a d’autres animaux, ajoutez un autre bac dans un endroit calme'],
['Surveiller les signes avant l’accident','Renifler le sol, tourner et s’agiter sont des signes qu’il a besoin d’y aller, emmenez-le tout de suite sans attendre'],
['Tout changement soudain va chez le vétérinaire','Sang, essais sans résultat, ou changement soudain après la propreté, c’est le travail du vétérinaire, pas de l’apprentissage']]},
en:{title:'Cat or dog toilet training planner',sub:'Teach your animal the toilet place with calm, repetition and rewards, with no punishment and no shouting. Everything stays on your device, with no medicine, no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
stage:'Where training stands',stages:['We are at the beginning','Learning, but accidents still happen','Was clean and suddenly changed'],
tips:['At the beginning, success comes from repetition in the same place at the same times, not from a long session','Accidents while learning are normal, clean calmly and return to the routine, and punishment after an accident teaches nothing','If they were clean and suddenly changed, do not take it as stubbornness, that sign deserves a vet check before any training'],
place:'Toilet place',places:['Litter box inside the home','Yard or garden of the home','Outside during walks'],
pace:'Home situation',paces:['Calm and steady routine','A very busy home','There are other animals in the home'],
warn:'This plan is only for gentle training, it is not a diagnosis and not medicine. Never punish the animal for accidents, and never rub their face in the mess. If you see blood, or they try and cannot urinate, or cry in pain, or suddenly change after being clean, go to the vet quickly and do not wait.',
previewT:'Training plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the training plan',copied:'Training plan copied',
ready:'The plan is ready. Same place, same times, immediate reward, and no punishment for accidents.',
missing:'Still missing before finishing the plan',
items:[
['One fixed and known place','The same place every time, away from food and sleeping, and not changing every day'],
['Fixed times every day','After sleep, after food and after play are the times the animal needs it most'],
['Immediate and calm reward','When they go in the right place, a kind word and a small reward at that same moment'],
['Clean accidents leaving no smell','Clean the place well so the smell does not stay and call them back to it, with no strong products that hurt them'],
['No punishment and no shouting','Shouting after an accident only frightens them and teaches nothing, and if you catch the moment, take them calmly to the right place'],
['Box or place always clean','The litter box is cleaned every day, and if there are other animals, add another box in a calm place'],
['Watch the signs before an accident','Sniffing the floor, circling and restlessness are signs they need to go, take them at once without waiting'],
['Any sudden change goes to the vet','Blood, trying with no result, or a sudden change after being clean, that is vet work, not training']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="wc-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('wcBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="wc-warn">'+t.warn+'</p>'
 +'<div class="wc-grid">'
 +sel('wcSpecies',t.species,t.speciesList,state.species)
 +sel('wcStage',t.stage,t.stages,state.stage)
 +sel('wcPlace',t.place,t.places,state.place)
 +sel('wcPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="wc-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="wc-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="wc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="wc-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="wc-list">'+t.items.map(function(it,i){
   return '<label class="wc-item'+(state.done[i]?' wc-done':'')+'"><input type="checkbox" data-wc="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="wc-verdict'+(n===total?' wc-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="wc-actions"><button type="button" class="btn btn-green" id="wcCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="wcReset">'+t.reset+'</button></div>'
 +'<p class="wc-msg" id="wcMsg" role="status" aria-live="polite"></p>';
 [['wcSpecies','species'],['wcStage','stage'],['wcPlace','place'],['wcPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-wc]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-wc'))]=c.checked;save();
   var idx=c.getAttribute('data-wc');render();
   var n2=host.querySelector('[data-wc="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('wcReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('wcCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('wcMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('wcBox'))return;
 var sec=document.createElement('section');sec.id='wcBox';sec.className='panel wc-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
