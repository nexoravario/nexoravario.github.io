/* Rafiq safe recall training planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-recall';
var T={ar:{title:'مخطط تدريب النداء والرجوع بأمان',sub:'كي تنادي حيوانك ويرجع ليك بفرحة، تقدر تحميه من الطريق والخطر. التدريب يكون قصير، بالمكافأة، وبلا عقاب. كلش يبقى في جهازك.',species:'الحيوان',speciesList:['قط','كلب'],
stage:'مستوى الحيوان اليوم',stages:['يبدا من الصفر وما يعرفش النداء','يرجع في الدار بصح يتشتت برا','يرجع في الحوش ولا بلاصة هادئة','يتشتت بزاف مع الناس ولا الحيوانات'],
tips:['ابدا داخل الدار وبلا مشتتات، نادي مرة وحدة وكافئه كي يوصل، وعاود مرات قليلة برك في الحصة','الدار ساهلة عليه، زيد الصعوبة بشوية: غرفة أخرى، من بعد الحوش، وما تنقزش للشارع','مليح، ثبت النجاح في البلاصة الهادئة وزيد المسافة بشوية مع حبل طويل، بلا ما تحررو قرب الطريق','رجع خطوة للوراء: بلاصة هادئة ومسافة قصيرة ومكافأة أقوى، التشتت الكبير يعني الدرس صعب عليه اليوم'],
place:'وين تتدرب',places:['داخل الدار','حوش ولا حديقة مسيجة','بلاصة هادئة بحبل طويل'],
pace:'واش يحفزو أكثر',paces:['ماكلة صغيرة يحبها بزاف','لعبة يحبها','مدح ولمس هادئ'],
warn:'هذا المخطط للتدريب باللطف برك، ماشي تشخيص وماشي دواء. ما تعاقبش حيوانك كي يرجع متأخر، ما تجريش وراه، وما تحرروش قرب الطريق ولا في بلاصة ما تعرفهاش حتى لو كان يرجع مليح في الدار.',
previewT:'معاينة خطة النداء',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة النداء',copied:'تنسخت خطة النداء',
ready:'الخطة حاضرة. ابدا بحصة قصيرة اليوم، وكمل وانتوما فرحانين قبل ما يتعب ولا يمل.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['كلمة نداء وحدة ثابتة','اختار كلمة وحدة قصيرة وفرحة، واستعملها غير للرجوع، بلا ما تعاودها بزاف حتى تفقد معناها'],
['نادي مرة وحدة واصبر','نادي مرة، انحني شوية وافتح يديك، واعطيه وقت يفكر ويجي، بلا صراخ وبلا تكرار متواصل'],
['كافئه فور ما يوصل','المكافأة توصل في نفس الثانية اللي يوصلك فيها، هكا يربط الرجوع بحاجة مليحة'],
['ما تناديهش لحاجة يكرهها','ما تستعملش النداء للحمام ولا الدواء ولا نهاية اللعب دايما، باش ما يولي النداء خبر خايب'],
['حصة قصيرة وناجحة','خمس دقائق تكفي، وكمل الحصة بعد نجاح مليح، ماشي بعد ما يتعب ولا يغلط بزاف'],
['زيد الصعوبة درجة درجة','المسافة، البلاصة، والمشتتات: بدل حاجة وحدة في كل مرة، وإذا غلط رجع للدرجة الساهلة'],
['حبل طويل برا الدار','برا البلاصة المسيجة استعمل حبلا طويلا مع الحزام، وخليه يحس بالحرية بلا خطر الهروب'],
['إذا ما رجعش ما تعاقبوش','ما تجريش وراه وما تعاقبوش كي يوصل، اقرب منو بهدوء ولا ابعد عليه شوية وخليه يتبعك، ومن بعد سهل الدرس']]},
fr:{title:'Planificateur d’apprentissage du rappel en sécurité',sub:'Quand votre animal revient vers vous avec joie quand vous l’appelez, vous pouvez le protéger de la route et du danger. L’apprentissage est court, avec récompense et sans punition. Tout reste sur votre appareil.',species:'Animal',speciesList:['Chat','Chien'],
stage:'Niveau de l’animal aujourd’hui',stages:['Il part de zéro et ne connaît pas le rappel','Il revient à la maison mais se distrait dehors','Il revient dans la cour ou un endroit calme','Il se distrait beaucoup avec les gens ou les animaux'],
tips:['Commencez dans la maison sans distractions, appelez une fois, récompensez dès l’arrivée, et répétez seulement quelques fois par séance','La maison lui est facile, augmentez la difficulté doucement : une autre pièce, puis la cour, sans sauter vers la rue','Bien, consolidez la réussite dans l’endroit calme et augmentez la distance doucement avec une longe, sans le libérer près de la route','Reculez d’un pas : endroit calme, courte distance et récompense plus forte, une grande distraction veut dire que la leçon est trop dure aujourd’hui'],
place:'Où vous entraînez',places:['Dans la maison','Cour ou jardin clôturé','Endroit calme avec une longe'],
pace:'Ce qui le motive le plus',paces:['Une petite nourriture qu’il adore','Un jouet qu’il aime','Des félicitations et un toucher calme'],
warn:'Ce planificateur concerne l’apprentissage en douceur seulement, ce n’est ni un diagnostic ni un médicament. Ne punissez pas votre animal quand il revient tard, ne courez pas derrière lui, et ne le libérez pas près de la route ni dans un endroit inconnu même s’il revient bien à la maison.',
previewT:'Aperçu du plan de rappel',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de rappel',copied:'Plan de rappel copié',
ready:'Le plan est prêt. Commencez par une courte séance aujourd’hui, et terminez pendant que vous êtes contents, avant la fatigue ou l’ennui.',
missing:'Il manque encore avant de compléter le plan',
items:[
['Un seul mot de rappel, toujours le même','Choisissez un mot court et joyeux, réservé au retour, sans le répéter trop souvent jusqu’à lui faire perdre son sens'],
['Appelez une fois et patientez','Appelez une fois, penchez-vous un peu, ouvrez les bras et laissez-lui le temps de réfléchir et de venir, sans crier ni répéter sans arrêt'],
['Récompensez dès l’arrivée','La récompense arrive à la seconde même où il vous rejoint, ainsi il relie le retour à quelque chose de bon'],
['Ne l’appelez pas pour ce qu’il déteste','N’utilisez pas le rappel pour le bain, le médicament ou toujours pour finir le jeu, pour qu’il ne devienne pas une mauvaise nouvelle'],
['Séance courte et réussie','Cinq minutes suffisent, et terminez la séance après une belle réussite, pas après la fatigue ou beaucoup d’erreurs'],
['Augmentez la difficulté pas à pas','Distance, endroit et distractions : changez une seule chose à la fois, et s’il se trompe revenez au niveau facile'],
['Longe dehors','Hors de l’endroit clôturé, utilisez une longe avec le harnais, pour qu’il sente la liberté sans risque de fuite'],
['S’il ne revient pas, ne le punissez pas','Ne courez pas derrière lui et ne le punissez pas à son arrivée, approchez calmement ou éloignez-vous un peu pour qu’il vous suive, puis rendez la leçon plus facile']]},
en:{title:'Safe recall training planner',sub:'When your animal comes back to you happily when called, you can protect it from roads and danger. Training stays short, reward-based and punishment-free. Everything stays on your device.',species:'Animal',speciesList:['Cat','Dog'],
stage:'Animal level today',stages:['Starting from zero, does not know recall','Comes back at home but gets distracted outside','Comes back in the yard or a quiet place','Gets very distracted by people or animals'],
tips:['Start indoors with no distractions, call once, reward on arrival, and repeat only a few times per session','Home is easy for it, raise difficulty slowly: another room, then the yard, without jumping to the street','Good, lock in success in the quiet place and add distance slowly on a long line, without freeing it near the road','Step back: quiet place, short distance and a stronger reward, big distraction means the lesson is too hard today'],
place:'Where you train',places:['Inside the home','Fenced yard or garden','Quiet place on a long line'],
pace:'What motivates it most',paces:['A small food it loves','A toy it loves','Praise and calm touch'],
warn:'This planner is for gentle training only, not a diagnosis and not medicine. Do not punish your animal when it returns late, do not chase it, and do not free it near the road or in an unknown place even if it recalls well at home.',
previewT:'Recall plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the recall plan',copied:'Recall plan copied',
ready:'The plan is ready. Start with a short session today, and finish while you are both happy, before tiredness or boredom.',
missing:'Still missing before the plan is complete',
items:[
['One fixed recall word','Choose one short, happy word used only for coming back, without repeating it so often that it loses meaning'],
['Call once and wait','Call once, crouch a little, open your arms and give it time to think and come, without shouting or repeating nonstop'],
['Reward the moment it arrives','The reward lands the same second it reaches you, so it links coming back with something good'],
['Never call it for things it hates','Do not use recall for baths, medicine or always to end play, so the call never becomes bad news'],
['Short, successful session','Five minutes is enough, and end the session after a good success, not after tiredness or many mistakes'],
['Raise difficulty step by step','Distance, place and distractions: change one thing at a time, and if it fails go back to the easy step'],
['Long line outside','Outside the fenced place use a long line with the harness, so it feels free without escape risk'],
['If it does not come, do not punish','Do not chase it and do not punish it on arrival, move closer calmly or step away a little so it follows you, then make the lesson easier']]}}
;
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,3),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="rc-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('recallBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="rc-warn">'+t.warn+'</p>'
 +'<div class="rc-grid">'
 +sel('rcSpecies',t.species,t.speciesList,state.species)
 +sel('rcStage',t.stage,t.stages,state.stage)
 +sel('rcPlace',t.place,t.places,state.place)
 +sel('rcPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="rc-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="rc-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="rc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="rc-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="rc-list">'+t.items.map(function(it,i){
   return '<label class="rc-item'+(state.done[i]?' rc-done':'')+'"><input type="checkbox" data-rc="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="rc-verdict'+(n===total?' rc-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="rc-actions"><button type="button" class="btn btn-green" id="rcCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="rcReset">'+t.reset+'</button></div>'
 +'<p class="rc-msg" id="rcMsg" role="status" aria-live="polite"></p>';
 [['rcSpecies','species'],['rcStage','stage'],['rcPlace','place'],['rcPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-rc]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-rc'))]=c.checked;save();
   var idx=c.getAttribute('data-rc');render();
   var n2=host.querySelector('[data-rc="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('rcReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('rcCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('rcMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('recallBox'))return;
 var sec=document.createElement('section');sec.id='recallBox';sec.className='panel rc-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
