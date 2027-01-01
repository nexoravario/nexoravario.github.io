/* Rafiq carrier training planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-carrier';
var T={
ar:{title:'مخطط تعويد الحيوان على صندوق النقل',sub:'صندوق النقل ما لازمش يبان غير نهار البيطري. عود حيوانك عليه بشوية وبالمكافاة، باش يدخل وحدو بلا خوف وبلا قوة. كلش يبقى في جهازك.',
species:'الحيوان',speciesList:['قط','كلب'],
fear:'كيفاش يشوف الصندوق ذرك',fears:['هادئ ويدخل وحدو','يحذر ويقرب بشوية','يخاف بزاف ويهرب منو'],
tips:['مليح، خلي الصندوق دايما مفتوح في بلاصة هادئة مع غطاء يعرفو، وكافئه كل مرة يدخل وحدو باش تبقى الذكرى مليحة',
'امش خطوة بخطوة وما تستعجلش: خلي الماكلة والمكافاة قريبة من الباب أولا، ومن بعد داخل الصندوق بشوية كل نهار',
'ما تجبرهش وما تحاصرهش بالصندوق، هذا يزيد الخوف. ابدأ من بعيد: الصندوق مفتوح في الغرفة والمكافاة برا، وإذا بقى الخوف قوي ولا عنده موعد قريب كلم البيطري قبل الموعد'],
time:'الوقت اللي عندك',times:['اليوم، الموعد قريب بزاف','عندي أيام قليلة','عندي أسبوع ولا أكثر'],
goal:'علاش تحتاج الصندوق',goals:['زيارة البيطري','سفر ولا تنقل','دار جديدة ولا تبني'],
warn:'هذا المخطط للتعويد الهادئ برك، ماشي دواء وماشي تخدير. ما تعطيش مهدئات البشر أبدا، وما تخليش الحيوان وحدو في سيارة سخونة ولو دقائق. إذا كان يلهث بزاف، يرتعش، يجرح روحه وهو يحاول يخرج، ولا رفض الماكلة، حبس وكلم البيطري.',
previewT:'معاينة خطة التعويد',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.fear+': '+t.fears[s.fear],t.time+': '+t.times[s.time],t.goal+': '+t.goals[s.goal]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة التعويد',copied:'تنسخت خطة التعويد',
ready:'الخطة حاضرة. نهار التنقل حط غطاء خفيف فوق الصندوق، ثبت الصندوق مليح في السيارة، وامش بهدوء بلا ما تفتح الباب في الطريق.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['الصندوق مفتوح في بلاصة هادئة','حط الصندوق بلا باب ولا الباب مفتوح في ركن هادئ، مع غطاء ولا لبسة فيها ريحتك، وخليه جزء عادي من الدار'],
['المكافاة قريبة من الباب','حط مكافاة يحبها قدام الباب، وخليه ياكلها ويمشي بلا ما تسكر عليه ولا تمسكه'],
['الماكلة داخل الصندوق','قدم وجبة خفيفة داخل الصندوق في الخلف، وكل نهار قرب الصحن شوية إذا كان هادئ'],
['الباب يتسكر ثواني برك','سكر الباب ثواني قليلة وهو ياكل، وافتح قبل ما يقلق، وزيد الوقت بشوية كل مرة'],
['ارفع الصندوق شوية وحطه','ارفع الصندوق سنتيمترات قليلة وحطه في الأرض بهدوء، وكافئه، باش يتعلم بلي الرفع ما يخوفش'],
['مشية قصيرة داخل الدار','احمل الصندوق من غرفة لغرفة وحطه، وافتح الباب وخليه يخرج وحدو في بلاصة يعرفها'],
['تجربة السيارة واقفة','حط الصندوق مثبت في سيارة واقفة في الظل دقائق قليلة معاك، بلا ما تمشي، ومن بعد ارجع للدار'],
['فحص أخير قبل التنقل','تأكد من القفل والتهوية وبطانة تمتص الماء، غطاء خفيف فوق الصندوق، وماء للطريق الطويلة بلا ما تفتح الباب برا الدار']]},
fr:{title:'Planificateur d’habituation à la caisse de transport',sub:'La caisse ne doit pas apparaître seulement le jour du vétérinaire. Habituez votre animal en douceur, avec des récompenses, pour qu’il y entre seul sans peur et sans force. Tout reste sur votre appareil.',
species:'Animal',speciesList:['Chat','Chien'],
fear:'Comment il voit la caisse maintenant',fears:['Calme, il y entre seul','Prudent, il approche doucement','Très effrayé, il la fuit'],
tips:['Parfait, laissez la caisse toujours ouverte dans un coin calme avec une couverture connue, et récompensez chaque entrée volontaire pour garder un bon souvenir',
'Avancez étape par étape sans presser : la nourriture et la récompense près de la porte d’abord, puis dans la caisse un peu plus chaque jour',
'Ne le forcez pas et ne le coincez pas avec la caisse, cela augmente la peur. Commencez de loin : caisse ouverte dans la pièce, récompense dehors, et si la peur reste forte ou si le rendez-vous est proche, appelez le vétérinaire avant le jour même'],
time:'Temps disponible',times:['Aujourd’hui, rendez-vous très proche','Quelques jours','Une semaine ou plus'],
goal:'Pourquoi la caisse',goals:['Visite chez le vétérinaire','Voyage ou déplacement','Nouvelle maison ou adoption'],
warn:'Ce plan sert seulement à habituer en douceur, ce n’est ni un médicament ni une sédation. Ne donnez jamais de calmants pour humains, et ne laissez jamais l’animal seul dans une voiture chaude, même quelques minutes. S’il halète beaucoup, tremble, se blesse en essayant de sortir ou refuse de manger, arrêtez et appelez le vétérinaire.',
previewT:'Aperçu du plan d’habituation',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.fear+' : '+t.fears[s.fear],t.time+' : '+t.times[s.time],t.goal+' : '+t.goals[s.goal]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Le plan est prêt. Le jour du déplacement, posez un tissu léger sur la caisse, fixez-la bien dans la voiture et roulez calmement sans ouvrir la porte en route.',
missing:'Il manque encore avant la fin du plan',
items:[
['Caisse ouverte dans un coin calme','Posez la caisse sans porte ou porte ouverte dans un coin calme, avec une couverture ou un vêtement portant votre odeur, comme un meuble normal de la maison'],
['Récompense près de la porte','Mettez une friandise aimée devant la porte et laissez-le la manger puis partir, sans fermer ni le tenir'],
['Nourriture dans la caisse','Servez un petit repas au fond de la caisse et avancez la gamelle un peu chaque jour s’il reste calme'],
['Porte fermée quelques secondes','Fermez la porte quelques secondes pendant qu’il mange, ouvrez avant l’inquiétude, puis allongez doucement à chaque fois'],
['Soulever un peu puis reposer','Soulevez la caisse de quelques centimètres, reposez-la doucement et récompensez, pour que le soulèvement devienne normal'],
['Petit trajet dans la maison','Portez la caisse d’une pièce à l’autre, posez-la et ouvrez pour le laisser sortir seul dans un endroit connu'],
['Essai voiture à l’arrêt','Fixez la caisse dans une voiture garée à l’ombre quelques minutes avec vous, sans rouler, puis rentrez à la maison'],
['Dernier contrôle avant le départ','Vérifiez le verrou, l’aération et un fond absorbant, un tissu léger sur la caisse, et de l’eau pour un long trajet sans ouvrir la porte dehors']]},
en:{title:'Carrier training planner',sub:'The carrier should not appear only on vet day. Teach your animal gently, with rewards, so it walks in alone with no fear and no force. Everything stays on your device.',
species:'Animal',speciesList:['Cat','Dog'],
fear:'How it sees the carrier now',fears:['Calm, walks in alone','Wary, approaches slowly','Very scared, runs from it'],
tips:['Great, keep the carrier always open in a quiet corner with a familiar blanket, and reward every voluntary entry so the memory stays good',
'Go step by step with no rush: food and rewards near the door first, then inside the carrier a little more each day',
'Never force or corner it with the carrier, that grows the fear. Start from far: carrier open in the room, reward outside, and if fear stays strong or the appointment is near, call the vet before the day'],
time:'Time you have',times:['Today, appointment very near','A few days','A week or more'],
goal:'Why you need the carrier',goals:['Vet visit','Travel or a trip','New home or adoption'],
warn:'This plan is only for gentle training, it is not medicine and not sedation. Never give human sedatives, and never leave the animal alone in a hot car, even for minutes. If it pants heavily, trembles, hurts itself trying to get out, or refuses food, stop and call the vet.',
previewT:'Training plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.fear+': '+t.fears[s.fear],t.time+': '+t.times[s.time],t.goal+': '+t.goals[s.goal]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the training plan',copied:'Training plan copied',
ready:'The plan is ready. On travel day put a light cloth over the carrier, secure it well in the car, and drive calmly without opening the door on the road.',
missing:'Still missing before the plan is complete',
items:[
['Carrier open in a quiet corner','Put the carrier with no door or door open in a quiet corner, with a blanket or clothing carrying your scent, as a normal part of the home'],
['Reward near the door','Put a favourite treat in front of the door and let it eat and walk away, with no closing and no holding'],
['Food inside the carrier','Serve a light meal at the back of the carrier and move the bowl a little further each day if it stays calm'],
['Door closed for seconds only','Close the door for a few seconds while it eats, open before worry starts, and lengthen gently each time'],
['Lift a little, then put down','Lift the carrier a few centimetres, put it down gently and reward, so being lifted becomes normal'],
['Short walk inside the home','Carry the carrier from room to room, put it down and open so it walks out alone in a familiar place'],
['Parked car trial','Secure the carrier in a parked car in the shade for a few minutes with you, without driving, then go back home'],
['Final check before travel','Check the latch, ventilation and an absorbent pad, a light cloth over the carrier, and water for a long trip without opening the door outside']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),fear:clamp(s.fear,2),time:clamp(s.time,2),goal:clamp(s.goal,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,fear:0,time:0,goal:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="cr-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('carrierBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="cr-warn">'+t.warn+'</p>'
 +'<div class="cr-grid">'
 +sel('crSpecies',t.species,t.speciesList,state.species)
 +sel('crFear',t.fear,t.fears,state.fear)
 +sel('crTime',t.time,t.times,state.time)
 +sel('crGoal',t.goal,t.goals,state.goal)
 +'</div>'
 +'<p class="cr-tip" aria-live="polite">'+esc(t.tips[state.fear])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="cr-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="cr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="cr-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="cr-list">'+t.items.map(function(it,i){
   return '<label class="cr-item'+(state.done[i]?' cr-done':'')+'"><input type="checkbox" data-cr="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="cr-verdict'+(n===total?' cr-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="cr-actions"><button type="button" class="btn btn-green" id="crCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="crReset">'+t.reset+'</button></div>'
 +'<p class="cr-msg" id="crMsg" role="status" aria-live="polite"></p>';
 [['crSpecies','species'],['crFear','fear'],['crTime','time'],['crGoal','goal']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-cr]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-cr'))]=c.checked;save();
   var idx=c.getAttribute('data-cr');render();
   var n2=host.querySelector('[data-cr="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('crReset').addEventListener('click',function(){state={species:0,fear:0,time:0,goal:0,done:[]};save();render()});
 document.getElementById('crCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#treatment';
   var msg=document.getElementById('crMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-treatment');if(!view||document.getElementById('carrierBox'))return;
 var sec=document.createElement('section');sec.id='carrierBox';sec.className='panel cr-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
