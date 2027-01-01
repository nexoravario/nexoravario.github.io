/* Rafiq safe first-minutes rescue planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-aid';
var T={ar:{title:'مخطط الإنقاذ الآمن في الدقائق الأولى',sub:'لقيت قط ولا كلب في الشارع ويحتاج مساعدة؟ امش بهذه الخطوات بهدوء باش تحمي روحك وتحميه، بلا مطاردة وبلا دواء. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق.',species:'الحيوان',speciesList:['قط','كلب'],
stage:'حال الحيوان كي لقيتو',stages:['مصاب ولا ما يقدرش يتحرك مليح','محصور في بلاصة خطيرة','خايف ويهرب من الناس','صغير وحدو بلا أم باينة'],
tips:['إذا كان مصاب، قربك بسرعة يقدر يخوفو ويخليه يعض ولا يهرب للطريق، راقب من بعيد وخلي المساعدة المختصة توصل في أقرب وقت','إذا كان محصور، ما تدخلش يدك في بلاصة ما تشوفهاش، وافتحلو مخرج آمن وخليه يخرج وحدو إذا قدر','الحيوان الخايف ما يتشدش بالمطاردة، اقعد بعيد شوية، هبط لمستواه، وخليه هو يقرب ولا يستقر في بلاصة آمنة','الصغير وحدو ما يعنيش ديما بلي الأم راحت، راقب من بعيد وقتا معقولا قبل ما تمسو، إلا إذا كان في خطر مباشر'],
place:'وين لقيتو',places:['قريب من الطريق والسيارات','في الحي ولا قدام الديار','في السوق ولا بلاصة فيها ناس بزاف'],
pace:'المساعدة اللي تقدر توصلها',paces:['راني وحدي دابا','كاين ناس يعاونوني','نقدر نوصل لبيطري ولا جمعية معروفة'],
warn:'هذا المخطط للإنقاذ الآمن برك، ماشي تشخيص وماشي دواء. ما تعطي حتى دواء بشري، وما تجبرش الحيوان المصاب ولا الصغير على الأكل ولا الماء. إذا عضك ولا خدشك حيوان ما تعرفوش، اغسل البلاصة بالماء والصابون وروح للطبيب في نفس النهار. وإذا كان الحيوان عدواني ولا خطر على الناس، ما تقربش واتصل بالسلطات المحلية.',
previewT:'معاينة خطة الإنقاذ',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة الإنقاذ',copied:'تنسخت خطة الإنقاذ',
ready:'الخطة حاضرة. أمن البلاصة، راقب من بعيد، بلا مطاردة، ووصل الحيوان لبيطري ولا جمعية معروفة.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['أمن البلاصة قبل ما تقرب','شوف الطريق والسيارات أولا، وما توقفش في بلاصة خطيرة على جال الإنقاذ، سلامتك هي الأولى'],
['راقب من بعيد قبل اللمس','شوف إذا يتنفس، إذا يقدر يتحرك، وإذا كاين خطر قريب، والصغير راقب إذا الأم ترجع قبل ما تمسو'],
['بلا مطاردة وبلا حصر في الزاوية','المطاردة تخوفو وتقدر تديه للطريق، خليه يستقر وافتحلو طريق خروج آمن'],
['قرب بهدوء ومن الجنب','صوت هادئ وحركات بطيئة، وإذا كان لازم تمسو دير قفازات ولا منشفة سميكة، الحيوان الموجوع يقدر يعض حتى وهو طيب'],
['صندوق ولا كرتونة بثقوب وقماش نظيف','حطو بهدوء وسند جسمو كامل، ما ترفعوش من رقبتو ولا من رجل مصابة، وإذا ما قدرتش تحركو بأمان احرس البلاصة واطلب مساعدة'],
['بلا دواء وبلا أكل ولا ماء بالقوة','الدواء البشري يقدر يقتلو، والحيوان المصاب ولا الصغير بزاف ما يتجبرش على الأكل ولا الماء'],
['دفء وهدوء وبعيد على الزحمة','بلاصة هادئة ودافئة بعيدة على الأطفال والحيوانات الأخرى، وصور من بعيد للتعريف بيه بلا عنوان دقيق'],
['وصل لمساعدة مختصة بسرعة','بيطري ولا جمعية معروفة هي الخطوة الجاية، وإذا كان خطر على الناس اتصل بالسلطات المحلية وما تقربش']]},
fr:{title:'Planificateur de sauvetage sûr des premières minutes',sub:'Vous avez trouvé un chat ou un chien dans la rue qui a besoin d’aide ? Suivez ces étapes calmement pour vous protéger et le protéger, sans poursuite et sans médicament. Tout reste sur votre appareil, sans numéro et sans adresse précise.',species:'Animal',speciesList:['Chat','Chien'],
stage:'État de l’animal quand vous l’avez trouvé',stages:['Blessé ou incapable de bien bouger','Coincé dans un endroit dangereux','Effrayé et fuyant les gens','Petit et seul sans mère visible'],
tips:['S’il est blessé, approcher vite peut l’effrayer et le faire mordre ou fuir vers la route, observez de loin et faites arriver l’aide spécialisée au plus tôt','S’il est coincé, ne mettez pas la main dans un endroit que vous ne voyez pas, ouvrez-lui une sortie sûre et laissez-le sortir seul s’il le peut','Un animal effrayé ne s’attrape pas en le poursuivant, restez un peu à distance, baissez-vous à son niveau, et laissez-le approcher ou se calmer dans un endroit sûr','Un petit seul ne veut pas toujours dire que la mère est partie, observez de loin un moment raisonnable avant de le toucher, sauf danger direct'],
place:'Où vous l’avez trouvé',places:['Près de la route et des voitures','Dans le quartier ou devant les maisons','Au marché ou dans un endroit très fréquenté'],
pace:'Aide que vous pouvez joindre',paces:['Je suis seul pour le moment','Des gens peuvent m’aider','Je peux joindre un vétérinaire ou une association connue'],
warn:'Ce plan sert seulement au sauvetage sûr, ce n’est ni un diagnostic ni un médicament. Ne donnez aucun médicament humain, et ne forcez jamais un animal blessé ou très petit à manger ou à boire. Si un animal inconnu vous mord ou vous griffe, lavez l’endroit à l’eau et au savon et allez chez le médecin le même jour. Si l’animal est agressif ou dangereux pour les gens, n’approchez pas et contactez les autorités locales.',
previewT:'Aperçu du plan de sauvetage',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de sauvetage',copied:'Plan de sauvetage copié',
ready:'Le plan est prêt. Sécurisez l’endroit, observez de loin, sans poursuite, et emmenez l’animal chez un vétérinaire ou une association connue.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Sécuriser l’endroit avant d’approcher','Regardez d’abord la route et les voitures, et ne vous arrêtez pas dans un endroit dangereux pour le sauvetage, votre sécurité passe en premier'],
['Observer de loin avant de toucher','Voyez s’il respire, s’il peut bouger, et s’il y a un danger proche, et pour un petit, surveillez si la mère revient avant de le toucher'],
['Sans poursuite et sans coin sans issue','La poursuite l’effraie et peut l’envoyer vers la route, laissez-le se calmer et ouvrez-lui une sortie sûre'],
['Approcher calmement et par le côté','Voix calme et gestes lents, et s’il faut le toucher, portez des gants ou une serviette épaisse, un animal qui souffre peut mordre même s’il est gentil'],
['Boîte ou carton troué avec un tissu propre','Posez-le doucement en soutenant tout son corps, ne le soulevez ni par le cou ni par une patte blessée, et si vous ne pouvez pas le bouger en sécurité, gardez l’endroit et demandez de l’aide'],
['Sans médicament et sans nourriture ni eau forcées','Un médicament humain peut le tuer, et un animal blessé ou très petit ne doit jamais être forcé à manger ou à boire'],
['Chaleur, calme et loin de la foule','Un endroit calme et chaud, loin des enfants et des autres animaux, et une photo de loin pour l’identifier sans adresse précise'],
['Joindre vite une aide spécialisée','Un vétérinaire ou une association connue est l’étape suivante, et s’il est dangereux pour les gens, contactez les autorités locales sans approcher']]},
en:{title:'Safe first-minutes rescue planner',sub:'Found a cat or dog in the street that needs help? Follow these steps calmly to protect yourself and them, with no chasing and no medicine. Everything stays on your device, with no number and no exact address.',species:'Animal',speciesList:['Cat','Dog'],
stage:'How the animal was when you found them',stages:['Injured or unable to move well','Trapped in a dangerous place','Scared and running from people','Young and alone with no mother in sight'],
tips:['If they are injured, approaching fast can frighten them into biting or running into the road, watch from a distance and get specialist help as soon as you can','If they are trapped, do not put your hand somewhere you cannot see, open a safe way out and let them leave on their own if they can','A scared animal is not caught by chasing, stay a little way back, lower yourself to their level, and let them come closer or settle somewhere safe','A young one alone does not always mean the mother is gone, watch from a distance for a reasonable while before touching them, unless there is direct danger'],
place:'Where you found them',places:['Near the road and cars','In the neighbourhood or in front of homes','In the market or a very crowded place'],
pace:'Help you can reach',paces:['I am alone for now','People can help me','I can reach a vet or a known association'],
warn:'This plan is only for safe rescue, it is not a diagnosis and not medicine. Never give human medicine, and never force an injured or very young animal to eat or drink. If an unknown animal bites or scratches you, wash the place with water and soap and see a doctor the same day. If the animal is aggressive or a danger to people, do not approach and contact the local authorities.',
previewT:'Rescue plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the rescue plan',copied:'Rescue plan copied',
ready:'The plan is ready. Make the place safe, watch from a distance, no chasing, and get the animal to a vet or a known association.',
missing:'Still missing before finishing the plan',
items:[
['Make the place safe before approaching','Look at the road and cars first, and do not stop somewhere dangerous for the rescue, your safety comes first'],
['Watch from a distance before touching','See whether they are breathing, whether they can move, and whether danger is near, and for a young one watch whether the mother returns before touching them'],
['No chasing and no cornering','Chasing frightens them and can send them into the road, let them settle and open a safe way out'],
['Approach calmly and from the side','A calm voice and slow movements, and if you must touch them wear gloves or use a thick towel, an animal in pain can bite even when they are gentle'],
['Box or carton with holes and clean cloth','Settle them gently supporting their whole body, never lift by the neck or an injured leg, and if you cannot move them safely, guard the place and ask for help'],
['No medicine and no forced food or water','Human medicine can kill them, and an injured or very young animal must never be forced to eat or drink'],
['Warmth, quiet and away from crowds','A calm warm place away from children and other animals, and a photo from a distance to identify them with no exact address'],
['Reach specialist help quickly','A vet or a known association is the next step, and if they are a danger to people, contact the local authorities without approaching']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,3),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="aid-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('aidBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="aid-warn">'+t.warn+'</p>'
 +'<div class="aid-grid">'
 +sel('aidSpecies',t.species,t.speciesList,state.species)
 +sel('aidStage',t.stage,t.stages,state.stage)
 +sel('aidPlace',t.place,t.places,state.place)
 +sel('aidPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="aid-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="aid-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="aid-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="aid-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="aid-list">'+t.items.map(function(it,i){
   return '<label class="aid-item'+(state.done[i]?' aid-done':'')+'"><input type="checkbox" data-aid="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="aid-verdict'+(n===total?' aid-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="aid-actions"><button type="button" class="btn btn-green" id="aidCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="aidReset">'+t.reset+'</button></div>'
 +'<p class="aid-msg" id="aidMsg" role="status" aria-live="polite"></p>';
 [['aidSpecies','species'],['aidStage','stage'],['aidPlace','place'],['aidPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-aid]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-aid'))]=c.checked;save();
   var idx=c.getAttribute('data-aid');render();
   var n2=host.querySelector('[data-aid="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('aidReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('aidCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#rescue';
   var msg=document.getElementById('aidMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-rescue');if(!view||document.getElementById('aidBox'))return;
 var sec=document.createElement('section');sec.id='aidBox';sec.className='panel aid-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
