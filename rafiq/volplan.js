/* Rafiq volunteer mission planner. Local only, no phone, no exact address, no money. */
(function(){
'use strict';
var KEY='rafiq-volplan';
var WILAYAS=["أدرار","الشلف","الأغواط","أم البواقي","باتنة","بجاية","بسكرة","بشار","البليدة","البويرة","تمنراست","تبسة","تلمسان","تيارت","تيزي وزو","الجزائر","الجلفة","جيجل","سطيف","سعيدة","سكيكدة","سيدي بلعباس","عنابة","قالمة","قسنطينة","المدية","مستغانم","المسيلة","معسكر","ورقلة","وهران","البيض","إليزي","برج بوعريريج","بومرداس","الطارف","تندوف","تيسمسيلت","الوادي","خنشلة","سوق أهراس","تيبازة","ميلة","عين الدفلى","النعامة","عين تموشنت","غرداية","غليزان","تيميمون","برج باجي مختار","أولاد جلال","بني عباس","عين صالح","عين قزام","تقرت","جانت","المغير","المنيعة","آفلو","بريكة","القنطرة","بئر العاتر","العريشة","قصر الشلالة","عين وسارة","مسعد","قصر البخاري","بوسعادة","الأبيض سيدي الشيخ"];
var T={
ar:{title:'حضر مهمة التطوع',sub:'اختار الدور والولاية والوقت ووسيلة النقل، وكمل قائمة الأمان قبل أي مهمة حقيقية. كلش يبقى في جهازك برك، والمهمة الحقيقية لازمها تحقق بشري وإشراف.',
role:'الدور',roles:['نقل آمن إلى بيطري أو حاضن','إطعام ومتابعة في منطقة','حضن مؤقت بعد تحقق','ملء محطة إطعام وتنظيفها','تصوير وكتابة وترجمة','تنسيق ومتابعة طلبات'],
wilaya:'الولاية',area:'البلدية أو الحي التقريبي',areaPh:'مثال: أولاد يعيش. بلا عنوان دقيق ولا رقم هاتف',
when:'وقت التوفر',whens:['أيام الأسبوع في النهار','نهاية الأسبوع','في المساء','حالات مستعجلة نهارا برك'],
hours:'الوقت في الأسبوع',hourOpts:['ساعة حتى ساعتين','ثلاث حتى خمس ساعات','أكثر من خمس ساعات'],
transport:'النقل',transports:['على رجلي في حيي','نقل عمومي','سيارة','ما عنديش نقل'],
exp:'الخبرة',exps:['جديد ونحب نتعلم','عندي تجربة مع القطط','عندي تجربة مع الكلاب','عندي تجربة مع الاثنين'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ بطاقة المهمة',copied:'تنسخت بطاقة المهمة',
ready:'قائمة الأمان كاملة. البطاقة جاهزة للنسخ، وبصح المهمة الحقيقية ما تبداش حتى يتحقق مشرف ويتفق معاك على التفاصيل.',
missing:'مازال ناقص في قائمة الأمان',
warn:'ما تروحش وحدك في الليل لمكان ما تعرفوش، وما تقبل حتى دراهم ولا تحولهم، وما تشاركش عنوانك الدقيق. إذا حسيت بالخطر وقف وارجع.',
items:[
['مكان عام وواضح','اللقاء الأول في مكان عام معروف، ماشي دار شخص ما تعرفوش'],
['شخص يعرف وين راك','قول لشخص تثق فيه وين رايح ووقتاش ترجع تقريبا'],
['حدود واضحة','تعرف واش تدير وواش ما تديرش، وتقدر ترفض أي مهمة فوق طاقتك'],
['معدات نظيفة','قفازات وصابون وماء، وصندوق نقل مغلق إذا كانت المهمة نقل'],
['بلا دراهم','ما تجمعش وما تحولش دراهم باسم الحيوانات، المساعدة عينية ولا خدمة برك'],
['بلا عنوان دقيق','البلدية والحي التقريبي يكفو في الأول، والعنوان الدقيق عند المشرف برك'],
['سلامة الحيوان','ما تحاصرش حيوان خائف وما تجريش وراه للطريق، واتصل ببيطري إذا مجروح بزاف'],
['تقرير النتيجة','بعد المهمة اكتب واش صار بلا صور أشخاص ولا معلومات خاصة']]},
fr:{title:'Préparer une mission bénévole',sub:'Choisissez le rôle, la wilaya, le temps et le transport, puis complétez la liste de sécurité avant toute vraie mission. Tout reste sur votre appareil ; une vraie mission exige vérification humaine et supervision.',
role:'Rôle',roles:['Transport sûr chez le vétérinaire ou en accueil','Nourrissage et suivi local','Accueil temporaire après vérification','Remplissage et nettoyage de station','Photo, rédaction et traduction','Coordination et suivi des demandes'],
wilaya:'Wilaya',area:'Commune ou quartier approximatif',areaPh:'Exemple : Ouled Yaich. Sans adresse exacte ni téléphone',
when:'Disponibilité',whens:['En semaine, de jour','Le week-end','En soirée','Urgences de jour uniquement'],
hours:'Temps par semaine',hourOpts:['Une à deux heures','Trois à cinq heures','Plus de cinq heures'],
transport:'Transport',transports:['À pied dans mon quartier','Transport public','Voiture','Aucun transport'],
exp:'Expérience',exps:['Débutant, je veux apprendre','Expérience avec les chats','Expérience avec les chiens','Expérience avec les deux'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier la carte de mission',copied:'Carte de mission copiée',
ready:'Liste de sécurité complète. La carte est prête à copier, mais une vraie mission ne commence qu’après vérification par un superviseur.',
missing:'Il manque encore dans la liste de sécurité',
warn:'N’allez pas seul la nuit dans un lieu inconnu, n’acceptez ni ne transférez d’argent, et ne partagez pas votre adresse exacte. En cas de danger, arrêtez et repartez.',
items:[
['Lieu public et clair','Premier rendez-vous dans un lieu public connu, jamais chez un inconnu'],
['Quelqu’un sait où vous êtes','Dites à une personne de confiance où vous allez et quand vous revenez'],
['Limites claires','Vous savez ce que vous faites et pouvez refuser toute mission au-delà de vos moyens'],
['Matériel propre','Gants, savon et eau, et caisse fermée si la mission est un transport'],
['Sans argent','Ne collectez ni ne transférez d’argent au nom des animaux'],
['Sans adresse exacte','Commune et quartier approximatif suffisent au début'],
['Sécurité de l’animal','Ne coincez pas un animal effrayé ; appelez un vétérinaire si blessure grave'],
['Rapport du résultat','Après la mission, notez le résultat sans photos de personnes ni données privées']]},
en:{title:'Plan a volunteer mission',sub:'Choose the role, wilaya, time and transport, then complete the safety checklist before any real mission. Everything stays on your device; a real mission needs human verification and supervision.',
role:'Role',roles:['Safe transport to a vet or foster','Feeding and local follow-up','Temporary fostering after verification','Refill and clean a feeding station','Photography, writing and translation','Coordination and request follow-up'],
wilaya:'Wilaya',area:'Approximate commune or area',areaPh:'Example: Ouled Yaich. No exact address or phone',
when:'Availability',whens:['Weekdays in daytime','Weekends','Evenings','Daytime emergencies only'],
hours:'Time per week',hourOpts:['One to two hours','Three to five hours','More than five hours'],
transport:'Transport',transports:['On foot in my area','Public transport','Car','No transport'],
exp:'Experience',exps:['New and willing to learn','Experience with cats','Experience with dogs','Experience with both'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy mission card',copied:'Mission card copied',
ready:'Safety checklist complete. The card is ready to copy, but a real mission starts only after a supervisor verifies and agrees the details with you.',
missing:'Still missing from the safety checklist',
warn:'Do not go alone at night to an unknown place, never accept or transfer money, and do not share your exact address. If it feels unsafe, stop and leave.',
items:[
['Public, clear place','First meeting in a known public place, never at a stranger’s home'],
['Someone knows where you are','Tell a trusted person where you are going and roughly when you return'],
['Clear limits','You know what you will and will not do, and can refuse any mission beyond your means'],
['Clean equipment','Gloves, soap and water, and a secure carrier if the mission is transport'],
['No money','Never collect or transfer money in the name of animals'],
['No exact address','Commune and approximate area are enough at first'],
['Animal safety','Do not corner a frightened animal; call a vet for serious injury'],
['Report the outcome','After the mission, note what happened with no photos of people or private data']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{role:s.role|0,wilaya:Math.min(69,Math.max(1,s.wilaya|0||9)),area:String(s.area||'').slice(0,80),when:s.when|0,hours:s.hours|0,transport:s.transport|0,exp:s.exp|0,done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{role:0,wilaya:9,area:'',when:0,hours:0,transport:0,exp:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="vp-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('volplanBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="vp-warn">'+t.warn+'</p>'
 +'<div class="vp-grid">'
 +sel('vpRole',t.role,t.roles,state.role)
 +'<label class="vp-f"><span>'+t.wilaya+'</span><select id="vpWilaya">'+WILAYAS.map(function(w,i){return '<option value="'+(i+1)+'"'+(state.wilaya===i+1?' selected':'')+'>'+String(i+1).padStart(2,'0')+' — '+w+'</option>'}).join('')+'</select></label>'
 +'<label class="vp-f"><span>'+t.area+'</span><input id="vpArea" type="text" maxlength="80" value="'+esc(state.area)+'" placeholder="'+esc(t.areaPh)+'"></label>'
 +sel('vpWhen',t.when,t.whens,state.when)
 +sel('vpHours',t.hours,t.hourOpts,state.hours)
 +sel('vpTransport',t.transport,t.transports,state.transport)
 +sel('vpExp',t.exp,t.exps,state.exp)
 +'</div>'
 +'<div class="vp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="vp-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="vp-list">'+t.items.map(function(it,i){
   return '<label class="vp-item'+(state.done[i]?' vp-done':'')+'"><input type="checkbox" data-vp="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="vp-verdict'+(n===total?' vp-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="vp-actions"><button type="button" class="btn btn-green" id="vpCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="vpReset">'+t.reset+'</button></div>'
 +'<p class="vp-msg" id="vpMsg" role="status" aria-live="polite"></p>';
 [['vpRole','role'],['vpWhen','when'],['vpHours','hours'],['vpTransport','transport'],['vpExp','exp']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('vpWilaya').addEventListener('change',function(e){state.wilaya=Number(e.target.value);save()});
 document.getElementById('vpArea').addEventListener('input',function(e){state.area=e.target.value.slice(0,80);save()});
 host.querySelectorAll('[data-vp]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-vp'))]=c.checked;save();
   var idx=c.getAttribute('data-vp');render();
   var n2=host.querySelector('[data-vp="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('vpReset').addEventListener('click',function(){state={role:0,wilaya:9,area:'',when:0,hours:0,transport:0,exp:0,done:[]};save();render()});
 document.getElementById('vpCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.role+': '+t.roles[state.role],
     t.wilaya+': '+String(state.wilaya).padStart(2,'0')+' '+WILAYAS[state.wilaya-1]+(state.area?' — '+state.area:''),
     t.when+': '+t.whens[state.when],
     t.hours+': '+t.hourOpts[state.hours],
     t.transport+': '+t.transports[state.transport],
     t.exp+': '+t.exps[state.exp],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#volunteers']);
   var txt=lines.join('\n'),msg=document.getElementById('vpMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-volunteers');if(!view||document.getElementById('volplanBox'))return;
 var sec=document.createElement('section');sec.id='volplanBox';sec.className='panel vp-panel';
 var split=view.querySelector('.split');
 if(split)view.insertBefore(sec,split);else view.appendChild(sec);
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
