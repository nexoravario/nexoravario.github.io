/* Rafiq calm alone-at-home planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-alone';
var T={ar:{title:'مخطط البقاء وحيدا في الدار بهدوء',sub:'بزاف حيوانات تخاف كي تبقى وحدها. بالتدريج والروتين الثابت تقدر تعلم حيوانك بلي الرجوع دايما يجي، بلا عقاب وبلا صراخ. كلش يبقى في جهازك.',species:'الحيوان',speciesList:['قط','كلب'],
stage:'شحال يبقى وحدو عادة',stages:['دقائق قليلة برك','ساعة ولا زوج','نصف نهار','نهار كامل تقريبا'],
tips:['الدقائق القليلة هي البداية الصحيحة: اخرج وارجع بهدوء، وزيد الوقت بشوية كي يبقى هادئ','ساعة ولا زوج تحتاج تدريبا بالتدريج قبلها، ما تنقزش من دقائق لساعات في نهار واحد','نصف نهار يحتاج تحضيرا: مرحاض قبل الخروج، ماء، لعبة آمنة، وبلاصة نوم يعرفها','نهار كامل بزاف على أغلب الحيوانات، فكر في واحد يزورو في الوسط ولا يقعد معاه، خاصة الكلاب والقطط الصغيرة'],
place:'وين يقعد كي تخرج',places:['الدار كاملة بأمان','غرفة وحدة آمنة','مع حيوان آخر يعرفو'],
pace:'واش يدير كي يبقى وحدو',paces:['ينام بهدوء أغلب الوقت','يبكي ولا ينبح شوية ومن بعد يهدأ','يخرب الأثاث ولا الأبواب','يوسخ في الدار رغم التدريب'],
warn:'هذا المخطط للتدريب باللطف برك، ماشي تشخيص وماشي دواء. ما تعاقبش حيوانك على تخريب ولا وسخ تلقاه كي ترجع، العقاب بعد الوقت ما يعلمو والو ويزيد الخوف. إذا جرح روحو، كسر سنانو على الباب، ولا رفض الماكلة، روح للبيطري ولا مختص سلوك. ما تعطيه حتى مهدئ بلا بيطري.',
previewT:'معاينة خطة البقاء وحيدا',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة البقاء وحيدا',copied:'تنسخت خطة البقاء وحيدا',
ready:'الخطة حاضرة. ابدا بغياب قصير وهادئ، وزيد الوقت غير كي يبقى مرتاح.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['غياب قصير ويزيد بالتدريج','ابدا بدقائق، ارجع قبل ما يقلق، وزيد الوقت بشوية على أيام، ماشي في نهار واحد'],
['خروج ورجوع بلا احتفال كبير','اخرج وارجع بهدوء، بلا وداع طويل وبلا فرحة كبيرة عند الباب، باش يولي الغياب حاجة عادية'],
['مرحاض ومشي قبل الخروج','خليه يقضي حاجتو ويمشي ولا يلعب شوية قبل ما تخرج، الحيوان المتعب يرقد أهدأ'],
['ماء نظيف وبلاصة نوم يعرفها','خلي ماء نظيفا وفراشو المعتاد ولبسة فيها ريحتك، الروائح المعروفة تهديه'],
['لعبة آمنة بلا خطر اختناق','لعبة مطاطية قوية ولا لعبة ماكلة آمنة، بلا خيوط وبلا قطع صغيرة يقدر يبلعها وحدو'],
['نحي الخطر من متناولو','الأدوية، مواد التنظيف، الأسلاك، والأكل الخطر يتبعدو، وسكر الأبواب على البلايص الخطرة'],
['ما تعاقبش عند الرجوع','إذا لقيت تخريبا ولا وسخا، نظف بهدوء بلا صراخ، ورجع خطوة في التدريب: وقت أقصر في المرة الجاية'],
['واحد يزورو إذا طال الغياب','إذا الغياب طويل، واحد من العائلة ولا جار تثق فيه يزورو في الوسط للماء والمرحاض واللعب، بلا ما تعطي مفاتيحك لأي واحد']]},
fr:{title:'Planificateur de calme quand il reste seul à la maison',sub:'Beaucoup d’animaux ont peur de rester seuls. Avec la progressivité et une routine stable, vous pouvez apprendre à votre animal que le retour vient toujours, sans punition ni cris. Tout reste sur votre appareil.',species:'Animal',speciesList:['Chat','Chien'],
stage:'Combien de temps il reste seul d’habitude',stages:['Quelques minutes seulement','Une heure ou deux','Une demi-journée','Presque toute la journée'],
tips:['Quelques minutes sont le bon début : sortez et revenez calmement, et augmentez le temps doucement tant qu’il reste calme','Une heure ou deux demandent un apprentissage progressif avant, ne sautez pas de minutes à des heures en un jour','Une demi-journée demande de la préparation : toilette avant de sortir, eau, jouet sûr et un endroit de sommeil connu','Toute la journée, c’est beaucoup pour la plupart des animaux, pensez à quelqu’un qui passe au milieu ou reste avec lui, surtout les chiens et les jeunes chats'],
place:'Où il reste quand vous sortez',places:['Toute la maison en sécurité','Une seule pièce sûre','Avec un autre animal qu’il connaît'],
pace:'Ce qu’il fait quand il reste seul',paces:['Il dort calmement la plupart du temps','Il pleure ou aboie un peu puis se calme','Il abîme les meubles ou les portes','Il salit la maison malgré l’apprentissage'],
warn:'Ce planificateur concerne l’apprentissage en douceur seulement, ce n’est ni un diagnostic ni un médicament. Ne punissez pas votre animal pour des dégâts ou des salissures trouvés à votre retour, la punition après coup ne lui apprend rien et augmente la peur. S’il se blesse, se casse les dents sur la porte ou refuse la nourriture, allez chez le vétérinaire ou un spécialiste du comportement. Ne lui donnez aucun calmant sans vétérinaire.',
previewT:'Aperçu du plan de solitude',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de solitude',copied:'Plan de solitude copié',
ready:'Le plan est prêt. Commencez par une absence courte et calme, et augmentez le temps seulement tant qu’il reste à l’aise.',
missing:'Il manque encore avant de compléter le plan',
items:[
['Absence courte qui augmente doucement','Commencez par des minutes, revenez avant l’inquiétude, et augmentez le temps doucement sur plusieurs jours, pas en un jour'],
['Départ et retour sans grande fête','Sortez et revenez calmement, sans long au revoir ni grande joie à la porte, pour que l’absence devienne normale'],
['Toilette et promenade avant de sortir','Laissez-le faire ses besoins et marcher ou jouer un peu avant votre départ, un animal fatigué dort plus calmement'],
['Eau propre et endroit de sommeil connu','Laissez de l’eau propre, son couchage habituel et un vêtement avec votre odeur, les odeurs connues le calment'],
['Jouet sûr sans risque d’étouffement','Un jouet en caoutchouc solide ou un jouet à nourriture sûr, sans ficelles ni petites pièces qu’il pourrait avaler seul'],
['Éloignez les dangers de sa portée','Médicaments, produits de nettoyage, câbles et nourriture dangereuse sont éloignés, et fermez les portes des endroits dangereux'],
['Ne punissez pas au retour','Si vous trouvez des dégâts ou des salissures, nettoyez calmement sans crier, et reculez d’un pas dans l’apprentissage : moins de temps la prochaine fois'],
['Quelqu’un passe si l’absence est longue','Si l’absence est longue, un membre de la famille ou un voisin de confiance passe au milieu pour l’eau, la toilette et le jeu, sans donner vos clés à n’importe qui']]},
en:{title:'Calm alone-at-home planner',sub:'Many animals fear staying alone. With gradual steps and a steady routine you can teach your animal that you always come back, without punishment or shouting. Everything stays on your device.',species:'Animal',speciesList:['Cat','Dog'],
stage:'How long it usually stays alone',stages:['Only a few minutes','An hour or two','Half a day','Almost the whole day'],
tips:['A few minutes is the right start: go out and come back calmly, and add time slowly while it stays calm','An hour or two needs gradual training first, do not jump from minutes to hours in one day','Half a day needs preparation: toilet before leaving, water, a safe toy and a sleeping place it knows','A whole day is a lot for most animals, think of someone visiting in the middle or staying with it, especially dogs and young cats'],
place:'Where it stays when you go out',places:['The whole home, made safe','One safe room','With another animal it knows'],
pace:'What it does when left alone',paces:['Sleeps calmly most of the time','Cries or barks a little then settles','Damages furniture or doors','Soils the home despite training'],
warn:'This planner is for gentle training only, not a diagnosis and not medicine. Do not punish your animal for damage or mess you find on return, punishment after the fact teaches nothing and increases fear. If it injures itself, breaks teeth on the door or refuses food, go to the vet or a behaviour specialist. Never give any sedative without a vet.',
previewT:'Alone-at-home plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the alone-at-home plan',copied:'Alone-at-home plan copied',
ready:'The plan is ready. Start with a short, calm absence, and add time only while it stays comfortable.',
missing:'Still missing before the plan is complete',
items:[
['Short absence, growing gradually','Start with minutes, return before worry starts, and add time slowly over days, not in one day'],
['Leaving and returning without a big fuss','Go out and come back calmly, with no long goodbye and no big celebration at the door, so absence becomes normal'],
['Toilet and walk before leaving','Let it relieve itself and walk or play a little before you leave, a tired animal sleeps more calmly'],
['Clean water and a familiar sleeping place','Leave clean water, its usual bed and a piece of clothing with your scent, familiar smells calm it'],
['Safe toy with no choking risk','A strong rubber toy or a safe food toy, with no strings and no small pieces it could swallow alone'],
['Move dangers out of reach','Medicines, cleaning products, cables and dangerous food are moved away, and doors to risky places are closed'],
['No punishment on return','If you find damage or mess, clean calmly without shouting, and step back in training: shorter time next time'],
['A visitor if the absence is long','If the absence is long, family or a trusted neighbour visits in the middle for water, toilet and play, without giving your keys to just anyone']]}}
;
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,3),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="al-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('aloneBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="al-warn">'+t.warn+'</p>'
 +'<div class="al-grid">'
 +sel('alSpecies',t.species,t.speciesList,state.species)
 +sel('alStage',t.stage,t.stages,state.stage)
 +sel('alPlace',t.place,t.places,state.place)
 +sel('alPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="al-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="al-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="al-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="al-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="al-list">'+t.items.map(function(it,i){
   return '<label class="al-item'+(state.done[i]?' al-done':'')+'"><input type="checkbox" data-al="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="al-verdict'+(n===total?' al-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="al-actions"><button type="button" class="btn btn-green" id="alCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="alReset">'+t.reset+'</button></div>'
 +'<p class="al-msg" id="alMsg" role="status" aria-live="polite"></p>';
 [['alSpecies','species'],['alStage','stage'],['alPlace','place'],['alPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-al]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-al'))]=c.checked;save();
   var idx=c.getAttribute('data-al');render();
   var n2=host.querySelector('[data-al="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('alReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('alCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('alMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('aloneBox'))return;
 var sec=document.createElement('section');sec.id='aloneBox';sec.className='panel al-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
