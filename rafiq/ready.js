/* Rafiq adoption readiness + first 7 days plan. Local only, no personal data, no guarantee. */
(function(){
'use strict';
var KEY='rafiq-ready';
var T={
ar:{title:'هل راك جاهز للتبني؟',sub:'جاوب بصدق قبل ما تطلب حيوان. اختيارك يبقى في جهازك برك وما يتبعث لحتى واحد، والنتيجة إرشاد برك ماشي موافقة على التبني.',
species:'الحيوان اللي تفكر فيه',cat:'قط',dog:'كلب',progress:'جاهز',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطتي',copied:'تنسخت الخطة',
low:'مازال بكري: حضر الأساسيات أولا، والحيوان يستنى دار جاهزة خير من رجوع بعد أيام.',
mid:'قريب: كمل النقاط الناقصة قبل ما تستقبل الحيوان.',
high:'جاهزية مليحة: راجع الخطة مع المشرف والبيطري، والقرار الأخير يبقى بعد التحقق البشري.',
missing:'مازال تحضر',planT:'خطة أول 7 أيام في الدار',warn:'إذا رفض الأكل ولا بان تعبان، اتصل بالبيطري بسرعة وما تستناش. هذي الخطة إرشاد عام، ماشي تشخيص ولا دواء.',
items:[
['اتفاق الدار','كل اللي يسكنو معاك موافقين، وإذا كاري عندك إذن صاحب الدار'],
['مكان آمن','ركن هادئ داخل الدار، ونوافذ وشرفة مؤمنة، وباب ما يخرجش منو وحدو'],
['وقت كل يوم','عندك وقت يومي للأكل واللعب والتنظيف، والمشي إذا كان كلب'],
['ميزانية ثابتة','تقدر تخلص الأكل والمستلزمات والبيطري من مالك، بلا تبرعات'],
['بيطري معروف','تعرف بيطري قريب وعندك كيفاش تنقل الحيوان ليه عند الحاجة'],
['مستلزمات جاهزة','أكل وماء ووعاء، ورمل للقط ولا مقود للكلب، وصندوق نقل آمن'],
['التزام طويل','مستعد لسنوات طويلة، وعندك حل للعطل والسفر بلا ما تخليه وحدو'],
['تعارف بالتدريج','عندك خطة هادئة لتعريفو بالأطفال ولا الحيوانات اللي عندك']],
plan:{
cat:['اليوم 1: ركن هادئ، ماء نظيف، نفس الأكل اللي متعود عليه، وخليه يخرج وحدو بلا ضغط',
'اليوم 2 و3: أوقات أكل ثابتة، صندوق رمل نظيف في مكان هادئ، ولعب قصير إذا هو حب',
'اليوم 4 و5: خليه يكتشف غرفة بعد غرفة، وخدش وعمود خدش قريب من بلاصة نومو',
'اليوم 6 و7: احجز فحص عند البيطري، ولاحظ الأكل والشرب والرمل والسلوك وكتبهم'],
dog:['اليوم 1: ركن هادئ للنوم، ماء نظيف، نفس الأكل اللي متعود عليه، ومشي قصير وهادئ',
'اليوم 2 و3: أوقات أكل ومشي ثابتة، مقود ديما برا، وبلاصة قضاء حاجة وحدة تتكرر',
'اليوم 4 و5: مشي أطول شوية ولعب قصير، وتعريف هادئ بالناس والأصوات بلا زحمة',
'اليوم 6 و7: احجز فحص عند البيطري، ولاحظ الأكل والطاقة والسلوك وكتبهم']}},
fr:{title:'Êtes-vous prêt à adopter ?',sub:'Répondez honnêtement avant de demander un animal. Vos choix restent sur votre appareil, et le résultat est un repère, pas une approbation d’adoption.',
species:'Animal envisagé',cat:'Chat',dog:'Chien',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier mon plan',copied:'Plan copié',
low:'Trop tôt : préparez d’abord l’essentiel. Un animal attend mieux un foyer prêt qu’un retour après quelques jours.',
mid:'Presque : terminez les points manquants avant d’accueillir l’animal.',
high:'Bonne préparation : revoyez le plan avec le modérateur et le vétérinaire, la décision finale reste après vérification humaine.',
missing:'Reste à préparer',planT:'Plan des 7 premiers jours à la maison',warn:'S’il refuse de manger ou semble malade, appelez vite un vétérinaire sans attendre. Ce plan est général, ni diagnostic ni médicament.',
items:[
['Accord du foyer','Toutes les personnes du foyer sont d’accord, et le propriétaire aussi si vous louez'],
['Lieu sûr','Un coin calme à l’intérieur, fenêtres et balcon sécurisés, pas de sortie seul'],
['Temps chaque jour','Du temps quotidien pour nourrir, jouer, nettoyer, et promener un chien'],
['Budget stable','Vous pouvez payer nourriture, matériel et vétérinaire sans dons'],
['Vétérinaire connu','Vous connaissez un vétérinaire proche et comment y transporter l’animal'],
['Matériel prêt','Nourriture, eau et gamelle, litière pour un chat ou laisse pour un chien, caisse de transport sûre'],
['Engagement long','Prêt pour de longues années, avec une solution pour les vacances et voyages'],
['Présentations douces','Un plan calme pour le présenter aux enfants ou aux animaux déjà présents']],
plan:{
cat:['Jour 1 : coin calme, eau propre, même nourriture qu’avant, laissez-le sortir seul sans pression',
'Jours 2 et 3 : repas à heures fixes, litière propre au calme, jeu court s’il le souhaite',
'Jours 4 et 5 : découverte pièce par pièce, griffoir près de son couchage',
'Jours 6 et 7 : rendez-vous vétérinaire, notez appétit, eau, litière et comportement'],
dog:['Jour 1 : coin calme pour dormir, eau propre, même nourriture qu’avant, promenade courte et calme',
'Jours 2 et 3 : repas et promenades à heures fixes, laisse toujours dehors, même lieu pour les besoins',
'Jours 4 et 5 : promenade un peu plus longue, jeu court, rencontres calmes sans foule',
'Jours 6 et 7 : rendez-vous vétérinaire, notez appétit, énergie et comportement']}},
en:{title:'Are you ready to adopt?',sub:'Answer honestly before requesting an animal. Your choices stay on your device, and the result is guidance only, not adoption approval.',
species:'Animal you are considering',cat:'Cat',dog:'Dog',progress:'ready',of:'of',reset:'Start again',copy:'Copy my plan',copied:'Plan copied',
low:'Too early: prepare the basics first. An animal is better waiting for a ready home than being returned after a few days.',
mid:'Almost: finish the missing points before welcoming the animal.',
high:'Good readiness: review the plan with the moderator and vet; the final decision still needs human verification.',
missing:'Still to prepare',planT:'First 7 days at home plan',warn:'If it refuses food or seems unwell, contact a vet promptly and do not wait. This plan is general guidance, not a diagnosis or medicine.',
items:[
['Household agreement','Everyone at home agrees, and the landlord too if you rent'],
['Safe place','A quiet indoor corner, secured windows and balcony, no escaping alone'],
['Time every day','Daily time for feeding, play and cleaning, plus walks for a dog'],
['Steady budget','You can pay for food, supplies and the vet yourself, with no donations'],
['Known vet','You know a nearby vet and how to transport the animal there'],
['Supplies ready','Food, water and bowl, litter for a cat or a lead for a dog, and a safe carrier'],
['Long commitment','Ready for many years, with a plan for holidays and travel'],
['Slow introductions','A calm plan to introduce children or animals already at home']],
plan:{
cat:['Day 1: quiet corner, clean water, the same food as before, let it come out alone with no pressure',
'Days 2 and 3: fixed feeding times, clean litter in a quiet place, short play if it wants',
'Days 4 and 5: let it explore room by room, scratcher near its sleeping place',
'Days 6 and 7: book a vet check, note appetite, drinking, litter and behaviour'],
dog:['Day 1: quiet sleeping corner, clean water, the same food as before, a short calm walk',
'Days 2 and 3: fixed feeding and walk times, lead always on outside, one repeated toilet spot',
'Days 4 and 5: slightly longer walks and short play, calm introductions without crowds',
'Days 6 and 7: book a vet check, note appetite, energy and behaviour']}}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{sp:s.sp==='dog'?'dog':'cat',done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{sp:'cat',done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function render(){
 var t=T[lang()],host=document.getElementById('readyBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var verdict=n>=7?t.high:(n>=4?t.mid:t.low),tier=n>=7?'high':(n>=4?'mid':'low');
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(x){return x[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<label class="rd-sp"><span>'+t.species+'</span><select id="rdSp"><option value="cat">'+t.cat+'</option><option value="dog">'+t.dog+'</option></select></label>'
 +'<div class="rd-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="rd-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="rd-list">'+t.items.map(function(it,i){
   return '<label class="rd-item'+(state.done[i]?' rd-done':'')+'"><input type="checkbox" data-rd="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<div class="rd-verdict rd-'+tier+'" aria-live="polite"><p>'+verdict+'</p>'
 +(missing.length&&n>=4?'<p><b>'+t.missing+':</b> '+missing.join(' • ')+'</p>':'')+'</div>'
 +'<h4>'+t.planT+'</h4><ol class="rd-plan">'+t.plan[state.sp].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'
 +'<p class="rd-warn">'+t.warn+'</p>'
 +'<div class="rd-actions"><button type="button" class="btn btn-green" id="rdCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="rdReset">'+t.reset+'</button></div>'
 +'<p class="rd-msg" id="rdMsg" role="status" aria-live="polite"></p>';
 var sp=document.getElementById('rdSp');sp.value=state.sp;
 sp.addEventListener('change',function(){state.sp=sp.value;save();render();document.getElementById('rdSp').focus()});
 host.querySelectorAll('[data-rd]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-rd'))]=c.checked;save();
   var idx=c.getAttribute('data-rd');render();
   var n2=host.querySelector('[data-rd="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('rdReset').addEventListener('click',function(){state.done=[];save();render()});
 document.getElementById('rdCopy').addEventListener('click',function(){
   var lines=[t.title+' ('+n+'/'+total+')',''].concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]+' — '+it[1]}))
     .concat(['',t.planT]).concat(t.plan[state.sp]).concat(['',t.warn,'https://nexoravario.github.io/rafiq/#adoption']);
   var txt=lines.join('\n'),msg=document.getElementById('rdMsg');
   function ok(){msg.textContent=t.copied}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,function(){fallback()})}else fallback();
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
 });
}
function init(){
 var view=document.getElementById('view-adoption');if(!view||document.getElementById('readyBox'))return;
 var sec=document.createElement('section');sec.id='readyBox';sec.className='panel rd-panel';
 var bar=view.querySelector('.toolbar');
 if(bar)view.insertBefore(sec,bar);else view.appendChild(sec);
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
