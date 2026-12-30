/* Rafiq vaccination and vet follow-up planner. Local only, no phone, no exact address, no money, no diagnosis, no medicine. Vet decides vaccines and doses. */
(function(){
'use strict';
var KEY='rafiq-vacc';
var T={
ar:{title:'مخطط التلقيح والمتابعة عند البيطري',sub:'حضر زيارة التلقيح والمتابعة بلا ما تنسى الدفتر ولا الموعد الجاي. كلش يبقى في جهازك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
age:'وضعية التلقيح',ageList:['أول زيارة للبيطري','تذكير قريب','ما نعرفش واش دار قبل'],
place:'الدفتر الصحي',places:['عندي الدفتر','ما عنديش دفتر','الدفتر عند المنسق'],
pace:'التذكير قبل الموعد',paces:['قبل أسبوع','قبل يومين','في نفس النهار'],
tips:['أول زيارة: خلي البيطري يفحص الحيوان قبل كلش، وهو يقرر واش يحتاج ووقتاش. اسألو على الدفتر والموعد الجاي واكتبهم عندك.',
'تذكير قريب: جيب الدفتر معاك باش البيطري يشوف واش تدار قبل، وما تعاودش تلقيح بلا ما يسألك. أكد الموعد قبل ما تخرج.',
'ما تعرفش واش دار قبل: قولها للبيطري بصراحة وما تخمنش. هو يقرر منين يبدا على حساب العمر والحالة، وسجل كلش في دفتر جديد.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'خطة المتابعة حاضرة. أكد الموعد مع البيطري وجيب الدفتر معاك نهار الزيارة.',
missing:'مازال ناقص قبل الزيارة',
warn:'التلقيح والجرعات والمنتجات ضد الطفيليات قرار البيطري وحدو على حساب العمر والوزن والحالة. ما تشريش لقاح وتديرو وحدك، وما تعطي حتى دواء من عندك. إذا الحيوان مريض ولا حامل ولا صغير بزاف، اسأل البيطري قبل الزيارة، وإذا بان تعب شديد بعدها اتصل بيه في الحين.',
items:[
['الدفتر الصحي في بلاصة معروفة','احفظ الدفتر في بلاصة وحدة، ودير صورة من الصفحات المهمة في هاتفك باش ما تضيعش'],
['موعد مؤكد مع البيطري','أكد النهار والساعة قبل ما تخرج، وخلي وقت زايد للطريق والانتظار'],
['سؤال البيطري على الخطة الجاية','اسألو واش تدار اليوم، وواش الموعد الجاي، واكتب الجواب في الدفتر'],
['ملاحظات قبل الزيارة','اكتب الأكل والنشاط وأي تبدل لاحظتو، باش تعاون البيطري في الفحص'],
['قفص نقل آمن وبطانية مألوفة','قفص مسكر مليح فيه بطانية يعرفها، وما تخليش الحيوان يدور في السيارة'],
['راحة ومراقبة بعد الزيارة','بلاصة هادئة وماء قريب، وراقبو بلا ما تمس بلاصة الحقنة'],
['كتابة الموعد الجاي','سجل تاريخ الزيارة الجاية في الدفتر وفي هاتفك قبل ما تنسى'],
['حتى دواء بلا بيطري','الجرعة تتحسب على الوزن والحالة: ما تعطي حتى دواء ولا منتج من عندك']]},
fr:{title:'Planificateur de vaccination et de suivi vétérinaire',sub:'Préparez la visite de vaccination et de suivi sans oublier le carnet ni le prochain rendez-vous. Tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
age:'Situation vaccinale',ageList:['Première visite chez le vétérinaire','Rappel proche','Historique inconnu'],
place:'Carnet de santé',places:['J’ai le carnet','Je n’ai pas de carnet','Le carnet est chez le coordinateur'],
pace:'Rappel avant le rendez-vous',paces:['Une semaine avant','Deux jours avant','Le jour même'],
tips:['Première visite : laissez le vétérinaire examiner l’animal d’abord, il décide de ce qu’il faut et quand. Demandez le carnet et le prochain rendez-vous, puis notez-les.',
'Rappel proche : apportez le carnet pour que le vétérinaire voie ce qui a déjà été fait, sans refaire un vaccin sans son avis. Confirmez le rendez-vous avant de partir.',
'Historique inconnu : dites-le franchement au vétérinaire sans deviner. Il décide par où commencer selon l’âge et l’état, et notez tout dans un nouveau carnet.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Le plan de suivi est prêt. Confirmez le rendez-vous avec le vétérinaire et apportez le carnet le jour de la visite.',
missing:'Il manque encore avant la visite',
warn:'Les vaccins, les doses et les produits contre les parasites relèvent du vétérinaire seul, selon l’âge, le poids et l’état. N’achetez pas un vaccin pour l’injecter vous-même et ne donnez aucun médicament de votre propre initiative. Si l’animal est malade, gestante ou très jeune, demandez au vétérinaire avant la visite, et en cas de fatigue forte après, contactez-le aussitôt.',
items:[
['Le carnet de santé à une place connue','Gardez le carnet à un seul endroit et photographiez les pages importantes sur votre téléphone pour ne rien perdre'],
['Un rendez-vous confirmé avec le vétérinaire','Confirmez le jour et l’heure avant de partir, avec du temps en plus pour la route et l’attente'],
['Demander la suite au vétérinaire','Demandez ce qui a été fait aujourd’hui et quel est le prochain rendez-vous, puis écrivez la réponse dans le carnet'],
['Des notes avant la visite','Notez l’appétit, l’activité et tout changement remarqué pour aider l’examen du vétérinaire'],
['Une caisse de transport sûre et une couverture familière','Une caisse bien fermée avec une couverture qu’il connaît, sans laisser l’animal libre dans la voiture'],
['Repos et surveillance après la visite','Un endroit calme et de l’eau à proximité, en le surveillant sans toucher le point d’injection'],
['Écrire le prochain rendez-vous','Notez la date de la prochaine visite dans le carnet et sur votre téléphone avant d’oublier'],
['Aucun médicament sans vétérinaire','La dose dépend du poids et de l’état : ne donnez aucun médicament ni produit de votre propre initiative']]},
en:{title:'Vaccination and vet follow-up planner',sub:'Prepare the vaccination and follow-up visit without forgetting the health booklet or the next appointment. Everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
age:'Vaccination situation',ageList:['First vet visit','Booster due soon','Unknown history'],
place:'Health booklet',places:['I have the booklet','I have no booklet','The booklet is with the coordinator'],
pace:'Reminder before the appointment',paces:['One week before','Two days before','On the same day'],
tips:['First visit: let the vet examine the animal first; the vet decides what is needed and when. Ask about the booklet and the next appointment, then write them down.',
'Booster due soon: bring the booklet so the vet can see what was already done, without repeating a vaccine without their advice. Confirm the appointment before you leave.',
'Unknown history: tell the vet honestly and do not guess. The vet decides where to start based on age and condition, and record everything in a new booklet.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'The follow-up plan is ready. Confirm the appointment with the vet and bring the booklet on the visit day.',
missing:'Still missing before the visit',
warn:'Vaccines, doses and parasite products are the vet decision alone, based on age, weight and condition. Do not buy a vaccine and inject it yourself, and never give any medicine on your own. If the animal is ill, pregnant or very young, ask the vet before the visit, and if strong tiredness appears afterwards, contact the vet at once.',
items:[
['The health booklet in a known place','Keep the booklet in one place and photograph the important pages on your phone so nothing is lost'],
['A confirmed appointment with the vet','Confirm the day and time before you leave, with extra time for travel and waiting'],
['Ask the vet about the next steps','Ask what was done today and what the next appointment is, then write the answer in the booklet'],
['Notes before the visit','Write down appetite, activity and any change you noticed to help the vet examination'],
['A safe carrier and a familiar blanket','A well-closed carrier with a blanket it knows, without letting the animal loose in the car'],
['Rest and watching after the visit','A calm place and water nearby, watching it without touching the injection spot'],
['Write down the next appointment','Record the next visit date in the booklet and on your phone before you forget'],
['No medicine without a vet','The dose depends on weight and condition: never give any medicine or product on your own']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),age:clamp(s.age,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,age:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="vc-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('vaccBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="vc-warn">'+t.warn+'</p>'
 +'<div class="vc-grid">'
 +sel('vcSpecies',t.species,t.speciesList,state.species)
 +sel('vcAge',t.age,t.ageList,state.age)
 +sel('vcPlace',t.place,t.places,state.place)
 +sel('vcPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="vc-tip" aria-live="polite">'+esc(t.tips[state.age])+'</p>'
 +'<div class="vc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="vc-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="vc-list">'+t.items.map(function(it,i){
   return '<label class="vc-item'+(state.done[i]?' vc-done':'')+'"><input type="checkbox" data-vc="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="vc-verdict'+(n===total?' vc-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="vc-actions"><button type="button" class="btn btn-green" id="vcCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="vcReset">'+t.reset+'</button></div>'
 +'<p class="vc-msg" id="vcMsg" role="status" aria-live="polite"></p>';
 [['vcSpecies','species'],['vcPlace','place'],['vcPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('vcAge').addEventListener('change',function(e){state.age=Number(e.target.value);save();render();var s=document.getElementById('vcAge');if(s)s.focus()});
 host.querySelectorAll('[data-vc]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-vc'))]=c.checked;save();
   var idx=c.getAttribute('data-vc');render();
   var n2=host.querySelector('[data-vc="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('vcReset').addEventListener('click',function(){state={species:0,age:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('vcCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.age+': '+t.ageList[state.age],
     t.place+': '+t.places[state.place],
     t.pace+': '+t.paces[state.pace],'',
     t.tips[state.age],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#treatment']);
   var txt=lines.join('\n'),msg=document.getElementById('vcMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-treatment');if(!view||document.getElementById('vaccBox'))return;
 var sec=document.createElement('section');sec.id='vaccBox';sec.className='panel vc-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
