/* Rafiq calm introduction planner. Local only, no force, no punishment, no diagnosis. */
(function(){
'use strict';
var KEY='rafiq-calm';
var T={
ar:{title:'خطة تعريف هادئة',sub:'حضر لقاء أول هادئ للقط ولا الكلب مع دار جديدة ولا حيوان آخر ولا زوار ولا صندوق النقل. كلش يبقى في جهازك برك، والحيوان هو لي يختار يقرب ولا يبعد.',
species:'الحيوان',speciesOpts:['قط','كلب'],
context:'الحالة',contexts:['دار جديدة','لقاء مع قط آخر','لقاء مع كلب آخر','زوار ولا أطفال','صندوق النقل','طريق البيطري'],
pace:'الوتيرة',paces:['بشوية بزاف على أيام','بشوية في نهار واحد','جلسات قصيرة ومتكررة'],
session:'مدة الجلسة',sessions:['خمس دقائق برك','عشر دقائق','حتى يبان التعب ولا التوتر'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. ابدأ بجلسة قصيرة ووقف قبل ما يتوتر الحيوان، وكرر غدوة بنفس الهدوء.',
missing:'مازال ناقص في القائمة',
warn:'ما تجبرش الحيوان يقرب، وما تعاقبوش على الخوف ولا الهروب ولا الصوت. إذا بان عض ولا هجوم ولا خوف كبير ما يحبسش، بعد بهدوء واتصل ببيطري ولا مختص سلوك موثوق.',
items:[
['مكان هادئ ومخرج مفتوح','غرفة هادئة وباب ولا طريق هروب واضح، بلا زحمة وبلا أصوات عالية'],
['فصل في الأول','باب ولا حاجز آمن يخليهم يشمو ويشوفو من بعيد بلا لمس مباشر'],
['ريحة مألوفة','غطاء ولا قطعة قماش بريحة الحيوان تبقى قريبة منو في المكان الجديد'],
['ماء ومخبأ','ماء نظيف ومكان يتخبى فيه ويرتاح، وما يخرجوهش منو بالقوة'],
['مكافأة صغيرة','قطعة صغيرة من أكلو المعتاد كي يبقى هادئ، بلا أكل جديد غريب'],
['لغة الجسد','راقب الأذنين والذيل والتنفس، ووقف الجلسة عند أول علامة توتر واضحة'],
['شخص واحد يهدر','صوت هادئ واحد برك، بلا ما يمدو اليدين فوق راسو ولا يحاصروه'],
['نهاية قبل التعب','سالي الجلسة وهو هادئ، واكتب واش نفع وواش خوفو للمرة الجاية']]},
fr:{title:'Plan de présentation calme',sub:'Préparez une première rencontre calme pour un chat ou un chien avec un nouveau foyer, un autre animal, des visiteurs ou la caisse de transport. Tout reste sur votre appareil ; l’animal choisit de s’approcher ou de s’éloigner.',
species:'Animal',speciesOpts:['Chat','Chien'],
context:'Situation',contexts:['Nouveau foyer','Rencontre avec un autre chat','Rencontre avec un autre chien','Visiteurs ou enfants','Caisse de transport','Trajet chez le vétérinaire'],
pace:'Rythme',paces:['Très lentement, sur plusieurs jours','Lentement, en une journée','Séances courtes et répétées'],
session:'Durée de séance',sessions:['Cinq minutes seulement','Dix minutes','Jusqu’aux premiers signes de fatigue ou de tension'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Commencez par une séance courte, arrêtez avant la tension, puis répétez demain avec le même calme.',
missing:'Il manque encore dans la liste',
warn:'Ne forcez jamais l’animal à s’approcher et ne le punissez pas pour la peur, la fuite ou les vocalises. En cas de morsure, d’attaque ou de peur intense qui ne passe pas, éloignez-vous calmement et contactez un vétérinaire ou un spécialiste du comportement de confiance.',
items:[
['Lieu calme et sortie ouverte','Une pièce calme avec une porte ou une voie de fuite claire, sans foule ni bruits forts'],
['Séparation au début','Une porte ou une barrière sûre pour se sentir et se voir de loin, sans contact direct'],
['Odeur familière','Une couverture ou un tissu portant son odeur reste près de lui dans le nouveau lieu'],
['Eau et cachette','Eau propre et un endroit pour se cacher et se reposer, sans l’en sortir de force'],
['Petite récompense','Un petit morceau de sa nourriture habituelle quand il reste calme, sans aliment nouveau étrange'],
['Langage corporel','Surveillez oreilles, queue et respiration, et arrêtez la séance au premier signe clair de tension'],
['Une seule voix','Une seule voix calme, sans mains au-dessus de sa tête et sans l’encercler'],
['Fin avant la fatigue','Terminez pendant qu’il est calme et notez ce qui a aidé et ce qui l’a effrayé pour la prochaine fois']]},
en:{title:'Calm introduction plan',sub:'Prepare a calm first meeting for a cat or dog with a new home, another animal, visitors or a carrier. Everything stays on your device; the animal chooses whether to approach or move away.',
species:'Animal',speciesOpts:['Cat','Dog'],
context:'Situation',contexts:['New home','Meeting another cat','Meeting another dog','Visitors or children','Carrier','Trip to the vet'],
pace:'Pace',paces:['Very slowly, over several days','Slowly, within one day','Short, repeated sessions'],
session:'Session length',sessions:['Five minutes only','Ten minutes','Until tiredness or tension appears'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Start with a short session, stop before tension builds, and repeat tomorrow with the same calm.',
missing:'Still missing from the checklist',
warn:'Never force the animal to approach, and never punish fear, hiding or vocalising. If there is biting, attacking or intense fear that does not settle, move away calmly and contact a vet or a trusted behaviour specialist.',
items:[
['Calm place, open exit','A quiet room with a clear door or escape route, no crowd and no loud sounds'],
['Separated at first','A door or safe barrier so they can smell and see from a distance, with no direct contact'],
['Familiar scent','A blanket or cloth with the animal’s scent stays nearby in the new place'],
['Water and hiding place','Clean water and somewhere to hide and rest, never pulled out by force'],
['Small reward','A small piece of its usual food while it stays calm, with no strange new food'],
['Body language','Watch ears, tail and breathing, and end the session at the first clear sign of tension'],
['One voice only','One calm voice, no hands over its head and no surrounding it'],
['End before tiredness','Finish while it is calm and note what helped and what frightened it for next time']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),context:clamp(s.context,5),pace:clamp(s.pace,2),session:clamp(s.session,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,context:0,pace:0,session:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="cp-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('calmBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="cp-warn">'+t.warn+'</p>'
 +'<div class="cp-grid">'
 +sel('cpSpecies',t.species,t.speciesOpts,state.species)
 +sel('cpContext',t.context,t.contexts,state.context)
 +sel('cpPace',t.pace,t.paces,state.pace)
 +sel('cpSession',t.session,t.sessions,state.session)
 +'</div>'
 +'<div class="cp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="cp-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="cp-list">'+t.items.map(function(it,i){
   return '<label class="cp-item'+(state.done[i]?' cp-done':'')+'"><input type="checkbox" data-cp="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="cp-verdict'+(n===total?' cp-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="cp-actions"><button type="button" class="btn btn-green" id="cpCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="cpReset">'+t.reset+'</button></div>'
 +'<p class="cp-msg" id="cpMsg" role="status" aria-live="polite"></p>';
 [['cpSpecies','species'],['cpContext','context'],['cpPace','pace'],['cpSession','session']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 host.querySelectorAll('[data-cp]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-cp'))]=c.checked;save();
   var idx=c.getAttribute('data-cp');render();
   var n2=host.querySelector('[data-cp="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('cpReset').addEventListener('click',function(){state={species:0,context:0,pace:0,session:0,done:[]};save();render()});
 document.getElementById('cpCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesOpts[state.species],
     t.context+': '+t.contexts[state.context],
     t.pace+': '+t.paces[state.pace],
     t.session+': '+t.sessions[state.session],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#behaviour']);
   var txt=lines.join('\n'),msg=document.getElementById('cpMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('calmBox'))return;
 var sec=document.createElement('section');sec.id='calmBox';sec.className='panel cp-panel';
 var notice=view.querySelector('.notice');
 if(notice)view.insertBefore(sec,notice);else view.appendChild(sec);
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
