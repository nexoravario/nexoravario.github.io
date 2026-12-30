/* Rafiq daily routine planner. Local only, no phone, no exact address, no money, no diagnosis, no medicine. */
(function(){
'use strict';
var KEY='rafiq-routine';
var T={
ar:{title:'مخطط الروتين اليومي',sub:'نظم نهار القط ولا الكلب تاعك بخطوات ثابتة باش يرتاح ويحس بالأمان. كلش يبقى في جهازك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
age:'العمر',ageList:['صغير','بالغ','كبير في السن'],
place:'وين يعيش',places:['داخل الدار','الدار مع حوش آمن','عند متطوع مؤقتا'],
pace:'إيقاع النهار',paces:['هادئ','متوسط','نشيط'],
tips:['صغير: وجبات صغيرة في أوقات ثابتة كيما قال البيطري، نوم بزاف في بلاصة دافئة، ولعب قصير بلا ما تعييه.',
'بالغ: أوقات ثابتة للأكل واللعب والراحة، ونشاط كل نهار على حساب طاقتو بلا إفراط.',
'كبير في السن: خطوات قصيرة وهادئة، فراش ساهل الوصول، وماء قريب، ولاحظ أي تبدل في الشهية ولا الحركة وخبر البيطري.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'روتين النهار كامل. خليه ثابت كل نهار، والحيوان يرتاح كي يعرف واش يستناه.',
missing:'مازال ناقص في روتين النهار',
warn:'الروتين ما يعوضش البيطري: كمية الأكل ونوعو على حساب العمر والصحة يحددهم البيطري، وما تعطي حتى دواء ولا مكمل من عندك. إذا تبدلت الشهية ولا الشرب ولا النشاط ولا قضاء الحاجة وبقات، روح للبيطري بلا ما تستنى.',
items:[
['ماء نظيف جديد','بدل الماء كل نهار واغسل الإناء، وخليه دايما في بلاصة يقدر يوصلها'],
['وجبات في أوقات ثابتة','نفس الأوقات كل نهار، بلا أكل من مائدة الإنسان وبلا تبديل مفاجئ في النوع'],
['قضاء الحاجة نظيف','صندوق الرمل يتنظف كل نهار للقط، والخروج في أوقات ثابتة للكلب مع كيس للنظافة'],
['لعب ونشاط على حسابو','لعب قصير ومتكرر خير من مرة طويلة تعييه، ووقف كي يبين بلي عيا'],
['فحص سريع بالعين','شوف العينين والوذنين والفرو والرجلين بلا ما توجعو، ولاحظ أي جرح ولا حكة زايدة'],
['تمشيط خفيف','مشط الفرو بلطف على حساب النوع، ووقف إذا ما عجبوش وكمل في وقت آخر'],
['ركن نوم هادئ','فراش نظيف بعيد على الضجيج والتيار، يقدر يروحلو وقت ما يحب بلا ما يقلقوه'],
['ملاحظة أي تبدل','اكتب واش تبدل في الأكل ولا الشرب ولا النشاط، باش تخبر البيطري بمعلومات صحيحة']]},
fr:{title:'Planificateur de routine quotidienne',sub:'Organisez la journée de votre chat ou de votre chien avec des étapes régulières pour qu’il se sente en sécurité. Tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
age:'Âge',ageList:['Jeune','Adulte','Âgé'],
place:'Lieu de vie',places:['Dans la maison','Maison avec cour sûre','Chez un bénévole temporairement'],
pace:'Rythme de la journée',paces:['Calme','Moyen','Actif'],
tips:['Jeune : petits repas à heures fixes comme l’a dit le vétérinaire, beaucoup de sommeil dans un endroit chaud, et jeux courts sans le fatiguer.',
'Adulte : heures fixes pour manger, jouer et se reposer, et une activité chaque jour selon son énergie, sans excès.',
'Âgé : étapes courtes et calmes, couchage facile d’accès, eau à proximité, et surveillez tout changement d’appétit ou de mobilité pour en parler au vétérinaire.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Routine du jour complète. Gardez-la régulière chaque jour : l’animal se détend quand il sait ce qui l’attend.',
missing:'Il manque encore dans la routine du jour',
warn:'La routine ne remplace pas le vétérinaire : la quantité et le type de nourriture selon l’âge et la santé sont fixés par le vétérinaire, et ne donnez aucun médicament ni complément de vous-même. Si l’appétit, la soif, l’activité ou les besoins changent durablement, allez chez le vétérinaire sans attendre.',
items:[
['Eau propre et fraîche','Changez l’eau chaque jour, lavez le bol et laissez-le toujours accessible'],
['Repas à heures fixes','Les mêmes heures chaque jour, sans nourriture de table humaine et sans changement brutal de type'],
['Besoins propres','Litière nettoyée chaque jour pour le chat, sorties à heures fixes pour le chien avec un sac de propreté'],
['Jeu et activité à son rythme','Des jeux courts et répétés valent mieux qu’une longue séance fatigante, arrêtez quand il montre sa fatigue'],
['Contrôle rapide à l’œil','Regardez les yeux, les oreilles, le pelage et les pattes sans lui faire mal, notez toute plaie ou démangeaison'],
['Brossage léger','Brossez doucement selon le pelage, arrêtez si cela ne lui plaît pas et reprenez plus tard'],
['Coin de sommeil calme','Couchage propre loin du bruit et des courants d’air, accessible quand il veut sans être dérangé'],
['Noter tout changement','Écrivez ce qui change dans l’appétit, la soif ou l’activité pour informer le vétérinaire avec des faits justes']]},
en:{title:'Daily routine planner',sub:'Organise your cat or dog’s day with steady steps so it feels safe and relaxed. Everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
age:'Age',ageList:['Young','Adult','Senior'],
place:'Where it lives',places:['Inside the home','Home with a safe yard','With a volunteer for now'],
pace:'Pace of the day',paces:['Calm','Medium','Active'],
tips:['Young: small meals at fixed times as the vet said, plenty of sleep in a warm place, and short play without tiring it out.',
'Adult: fixed times for eating, play and rest, and daily activity matched to its energy, without excess.',
'Senior: short calm steps, bedding that is easy to reach, water nearby, and watch for any change in appetite or movement to tell the vet.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Daily routine complete. Keep it steady every day: an animal relaxes when it knows what to expect.',
missing:'Still missing from the daily routine',
warn:'A routine does not replace the vet: food amount and type for age and health are set by the vet, and do not give any medicine or supplement yourself. If appetite, drinking, activity or toilet habits change and stay changed, go to the vet without waiting.',
items:[
['Fresh clean water','Change the water daily, wash the bowl, and always keep it within reach'],
['Meals at fixed times','The same times every day, no human table food and no sudden change of type'],
['Clean toilet habits','Litter cleaned daily for a cat, fixed outing times for a dog with a waste bag'],
['Play and activity at its pace','Short repeated play is better than one long tiring session; stop when it shows tiredness'],
['Quick visual check','Look at eyes, ears, coat and paws without hurting it, and note any wound or extra scratching'],
['Light brushing','Brush gently for its coat type, stop if it dislikes it and continue another time'],
['Quiet sleeping corner','Clean bedding away from noise and draughts, reachable whenever it wants without being disturbed'],
['Note any change','Write down changes in appetite, drinking or activity so you can tell the vet accurate facts']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),age:clamp(s.age,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,age:1,place:0,pace:1,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="rt-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('routineBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="rt-warn">'+t.warn+'</p>'
 +'<div class="rt-grid">'
 +sel('rtSpecies',t.species,t.speciesList,state.species)
 +sel('rtAge',t.age,t.ageList,state.age)
 +sel('rtPlace',t.place,t.places,state.place)
 +sel('rtPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="rt-tip" aria-live="polite">'+esc(t.tips[state.age])+'</p>'
 +'<div class="rt-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="rt-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="rt-list">'+t.items.map(function(it,i){
   return '<label class="rt-item'+(state.done[i]?' rt-done':'')+'"><input type="checkbox" data-rt="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="rt-verdict'+(n===total?' rt-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="rt-actions"><button type="button" class="btn btn-green" id="rtCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="rtReset">'+t.reset+'</button></div>'
 +'<p class="rt-msg" id="rtMsg" role="status" aria-live="polite"></p>';
 [['rtSpecies','species'],['rtPlace','place'],['rtPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('rtAge').addEventListener('change',function(e){state.age=Number(e.target.value);save();render();var s=document.getElementById('rtAge');if(s)s.focus()});
 host.querySelectorAll('[data-rt]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-rt'))]=c.checked;save();
   var idx=c.getAttribute('data-rt');render();
   var n2=host.querySelector('[data-rt="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('rtReset').addEventListener('click',function(){state={species:0,age:1,place:0,pace:1,done:[]};save();render()});
 document.getElementById('rtCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.age+': '+t.ageList[state.age],
     t.place+': '+t.places[state.place],
     t.pace+': '+t.paces[state.pace],'',
     t.tips[state.age],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#behaviour']);
   var txt=lines.join('\n'),msg=document.getElementById('rtMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('routineBox'))return;
 var sec=document.createElement('section');sec.id='routineBox';sec.className='panel rt-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
