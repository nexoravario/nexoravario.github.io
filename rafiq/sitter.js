/* Rafiq pet sitter planner. Local only, no phone, no exact address, no keys or codes, no money, no medicine, no diagnosis. Selections only. */
(function(){
'use strict';
var KEY='rafiq-sitter';
var T={
ar:{title:'مخطط جليس الحيوان وقت السفر',sub:'حضر شكون يعتني بقطك ولا كلبك كي تسافر، بلا ما تخليه وحدو. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق وبلا مفاتيح ولا رموز.',
species:'الحيوان',speciesList:['قط','كلب'],
duration:'مدة الغياب',durations:['نهاية الأسبوع','حوالي أسبوع','أكثر من أسبوع'],
tips:['غياب قصير ما يعنيش تخليه وحدو، لازم واحد يزورو كل نهار يشوف الماء والأكل والحمام ويلعب معاه شوية','أسبوع يحتاج زيارات منتظمة وروتين ثابت، والجليس لازم يعرف عاداتو قبل ما تسافر','غياب طويل يحتاج جليس مجرب وشخص احتياطي، واتفقو من الأول على واش يصرا إذا تأخرت في الرجوع'],
place:'وين يقعد الحيوان',places:['الجليس يزورو في الدار','عند الجليس في دارو','عند عائلة تثق فيها'],
updates:'أخبار الحيوان',updatesList:['كل نهار','كل يومين','غير في الحالة المستعجلة'],
warn:'ما تخليش الحيوان وحدو أيام بلا زيارة، وما تعطيش المفاتيح ولا العنوان الدقيق ولا الرموز في منشور ولا في هذا التطبيق. العنوان والرقم يتبادلو بيناتكم في الخاص برك مع شخص تثق فيه، وإذا مرض ولا حبس على الأكل الجليس يتصل بالبيطري بلا ما يستنى رجوعك.',
previewT:'معاينة خطة الجليس',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.duration+': '+t.durations[s.duration],t.place+': '+t.places[s.place],t.updates+': '+t.updatesList[s.updates]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة الجليس',copied:'تنسخت خطة الجليس',
ready:'الخطة حاضرة. عرف الجليس على الحيوان قبل السفر، وخلي الروتين مكتوب وواضح، واتفقو على الاحتياطي قبل ما تروح.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['الجليس يعرف الحيوان قبل السفر','خليه يزورو ويلعب معاه وانت حاضر، باش ما يخافش منو كي تغيب'],
['الأكل والماء مكتوبين','اكتب النوع والكمية والأوقات كيما مولف، وخلي أكل زيادة على الأيام'],
['الحمام والخروج واضحين','وين صندوق الرمل ولا وقت المشي، وكيفاش يتنظف كل نهار'],
['الباب والنوافذ مسكرين مليح','الحيوان الخايف يقدر يهرب، الجليس يتأكد من الباب قبل ما يخرج'],
['البيطري معروف عند الجليس','اسم البيطري وبلاصتو العامة عند الجليس في الخاص، ماشي في منشور'],
['الدفتر الصحي قريب','خلي نسخة من الدفتر الصحي في بلاصة يعرفها الجليس، والأصل يبقى عندك'],
['حاجة مولفها معاه','فراش ولا لعبة فيها ريحتو تخليه هادئ في بلاصة جديدة'],
['احتياطي وتاريخ الرجوع متفقين','شخص ثاني يعرف إذا الجليس صرالو ظرف، وتاريخ الرجوع واضح بيناتكم']]},
fr:{title:'Planificateur de garde pendant le voyage',sub:'Préparez qui s’occupe de votre chat ou de votre chien quand vous voyagez, sans le laisser seul. Tout reste sur votre appareil, sans numéro, sans adresse précise, sans clés et sans codes.',
species:'Animal',speciesList:['Chat','Chien'],
duration:'Durée de l’absence',durations:['Le week-end','Environ une semaine','Plus d’une semaine'],
tips:['Une courte absence ne veut pas dire le laisser seul, quelqu’un doit passer chaque jour pour l’eau, la nourriture, la litière et un peu de jeu','Une semaine demande des visites régulières et une routine stable, et la personne doit connaître ses habitudes avant votre départ','Une longue absence demande une personne expérimentée et un remplaçant, et convenez dès le début de ce qui se passe si votre retour est retardé'],
place:'Où reste l’animal',places:['La personne passe à la maison','Chez la personne qui le garde','Chez une famille de confiance'],
updates:'Des nouvelles de l’animal',updatesList:['Chaque jour','Tous les deux jours','Seulement en cas d’urgence'],
warn:'Ne laissez pas l’animal seul des jours sans visite, et ne donnez ni les clés, ni l’adresse précise, ni les codes dans une publication ou dans cette application. L’adresse et le numéro s’échangent seulement en privé avec une personne de confiance, et s’il tombe malade ou arrête de manger, la personne appelle le vétérinaire sans attendre votre retour.',
previewT:'Aperçu du plan de garde',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.duration+' : '+t.durations[s.duration],t.place+' : '+t.places[s.place],t.updates+' : '+t.updatesList[s.updates]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de garde',copied:'Plan de garde copié',
ready:'Le plan est prêt. Présentez la personne à l’animal avant le voyage, laissez la routine écrite et claire, et convenez du remplaçant avant de partir.',
missing:'Il manque encore avant de terminer le plan',
items:[
['La personne connaît l’animal avant le voyage','Laissez-la lui rendre visite et jouer avec lui en votre présence, pour qu’il n’ait pas peur quand vous partez'],
['La nourriture et l’eau sont écrites','Écrivez le type, la quantité et les heures comme d’habitude, et laissez de la nourriture en plus des jours prévus'],
['La litière et les sorties sont claires','Où se trouve le bac à litière ou les heures de promenade, et comment nettoyer chaque jour'],
['La porte et les fenêtres bien fermées','Un animal effrayé peut fuir, la personne vérifie la porte avant de sortir'],
['Le vétérinaire est connu de la personne','Le nom du vétérinaire et son lieu général en privé, pas dans une publication'],
['Le carnet de santé est à portée','Laissez une copie du carnet de santé dans un endroit que la personne connaît, et gardez l’original chez vous'],
['Un objet familier avec lui','Une couverture ou un jouet avec son odeur le garde calme dans un nouvel endroit'],
['Remplaçant et date de retour convenus','Une deuxième personne sait quoi faire si la première a un empêchement, et la date de retour est claire entre vous']]},
en:{title:'Pet sitter planner for travel',sub:'Prepare who cares for your cat or dog when you travel, without leaving them alone. Everything stays on your device, with no number, no exact address, no keys and no codes.',
species:'Animal',speciesList:['Cat','Dog'],
duration:'Length of absence',durations:['A weekend','About a week','More than a week'],
tips:['A short absence does not mean leaving them alone, someone must visit every day for water, food, the toilet and a little play','A week needs regular visits and a steady routine, and the sitter should know their habits before you leave','A long absence needs an experienced sitter and a backup person, and agree from the start what happens if your return is delayed'],
place:'Where the animal stays',places:['The sitter visits at home','At the sitter home','With a trusted family'],
updates:'News about the animal',updatesList:['Every day','Every two days','Only in an emergency'],
warn:'Do not leave the animal alone for days without a visit, and do not give keys, the exact address or codes in a post or in this app. The address and number are shared only in private with a person you trust, and if the animal falls ill or stops eating, the sitter calls the vet without waiting for your return.',
previewT:'Sitter plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.duration+': '+t.durations[s.duration],t.place+': '+t.places[s.place],t.updates+': '+t.updatesList[s.updates]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the sitter plan',copied:'Sitter plan copied',
ready:'The plan is ready. Introduce the sitter to the animal before the trip, leave the routine written and clear, and agree the backup before you go.',
missing:'Still missing before finishing the plan',
items:[
['The sitter knows the animal before the trip','Let them visit and play while you are present, so the animal is not afraid when you leave'],
['Food and water are written down','Write the type, amount and times as usual, and leave extra food beyond the planned days'],
['Toilet and walks are clear','Where the litter box is or the walking times, and how to clean every day'],
['Door and windows firmly closed','A frightened animal can escape, so the sitter checks the door before leaving'],
['The vet is known to the sitter','The vet name and general place shared in private, not in a post'],
['The health booklet is within reach','Leave a copy of the health booklet where the sitter knows, and keep the original with you'],
['A familiar thing stays with them','A blanket or toy with their smell keeps them calm in a new place'],
['Backup and return date agreed','A second person knows what to do if the sitter has a problem, and the return date is clear between you']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),duration:clamp(s.duration,2),place:clamp(s.place,2),updates:clamp(s.updates,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,duration:0,place:0,updates:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="ps-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('sitterBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="ps-warn">'+t.warn+'</p>'
 +'<div class="ps-grid">'
 +sel('psSpecies',t.species,t.speciesList,state.species)
 +sel('psDuration',t.duration,t.durations,state.duration)
 +sel('psPlace',t.place,t.places,state.place)
 +sel('psUpdates',t.updates,t.updatesList,state.updates)
 +'</div>'
 +'<p class="ps-tip" aria-live="polite">'+esc(t.tips[state.duration])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="ps-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="ps-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="ps-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="ps-list">'+t.items.map(function(it,i){
   return '<label class="ps-item'+(state.done[i]?' ps-done':'')+'"><input type="checkbox" data-ps="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="ps-verdict'+(n===total?' ps-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="ps-actions"><button type="button" class="btn btn-green" id="psCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="psReset">'+t.reset+'</button></div>'
 +'<p class="ps-msg" id="psMsg" role="status" aria-live="polite"></p>';
 [['psSpecies','species'],['psDuration','duration'],['psPlace','place'],['psUpdates','updates']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-ps]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-ps'))]=c.checked;save();
   var idx=c.getAttribute('data-ps');render();
   var n2=host.querySelector('[data-ps="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('psReset').addEventListener('click',function(){state={species:0,duration:0,place:0,updates:0,done:[]};save();render()});
 document.getElementById('psCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#volunteers';
   var msg=document.getElementById('psMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-volunteers');if(!view||document.getElementById('sitterBox'))return;
 var sec=document.createElement('section');sec.id='sitterBox';sec.className='panel ps-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
