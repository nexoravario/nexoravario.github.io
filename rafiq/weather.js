/* Rafiq weather safety planner. Local only, no diagnosis, no medicine, no phone, no exact address. */
(function(){
'use strict';
var KEY='rafiq-weather';
var T={
ar:{title:'خطة سلامة الحيوان في الطقس الصعب',sub:'حضر روحك قبل السخونية القوية ولا البرد ولا المطر القوي، سواء الحيوان في الشارع ولا عندك مؤقتا. كلش يبقى في جهازك برك، وما تجبر حتى حيوان يقرب منك.',
species:'الحيوان',speciesOpts:['قط','كلب'],
condition:'حالة الطقس',conditions:['سخونية قوية','برد قوي','مطر قوي وريح'],
place:'وين راه الحيوان',places:['نقطة إطعام في الشارع','حوش ولا بالكون','صندوق نقل في الطريق','مأوى مؤقت'],
when:'وقت المراقبة',whens:['الصباح','وسط النهار','الليل'],
tips:['في السخونية: الظل والماء أهم من الأكل. بدل الماء مرتين في النهار، وما تخليش الحيوان في بلاصة مسكرة تسخن، وخلي المشي واللعب للصباح ولا للعشية.',
'في البرد: المأوى الجاف المرفوع على الأرض أهم من الغطاء برك. بدل الفراش إذا تبلل، وخلي فتحة المأوى بعيدة على الريح، وراقب الصغار والكبار في السن أكثر.',
'في المطر والريح: ثبت المأوى والأواني باش ما يطيروش، وارفع الأكل والماء على الأرض، وبعد على مجاري الماء والبلايص اللي تغرق، وما تدخلش في ماء ما تعرفش عمقو.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. راقب من بعيد، وبدل الماء والفراش في وقتهم، وإذا شفت علامة تقلق اتصل بالبيطري بلا ما تستنى.',
missing:'مازال ناقص في القائمة',
warn:'هذي خطة مراقبة وحماية برك، ماشي تشخيص وماشي دواء. ما تعطي حتى دواء من عندك، وما تحطش ثلج ولا ماء سخون على الحيوان. إذا كان يلهث بزاف ولا يرجف وما يوقفش ولا ما يتحركش، اتصل بالبيطري ولا بجمعية معروفة في أقرب وقت.',
items:[
['ماء نظيف قريب','إناء ثابت ما يطيحش، ماء يتبدل مرتين في النهار، وفي الظل إذا كانت سخونية'],
['ظل ولا مأوى جاف','بلاصة محمية من الشمس والمطر والريح، مرفوعة شوية على الأرض، والحيوان يقدر يخرج منها وحدو'],
['ما كاش بلاصة مسكرة تسخن ولا تبرد','ما تخليش الحيوان في سيارة مسكرة ولا صندوق في الشمس ولا بلاصة بلا هواء، حتى لدقائق برك'],
['أرضية آمنة على رجليه','شوف الأرض إذا سخونة ولا مبللة ولا فيها زجاج ولا مواد كيميائية، وخلي طريق نظيف للماء والمأوى'],
['أكل محمي ويتبدل','الأكل بعيد على المطر والشمس والنمل، ونحي اللي فسد ولا تبلل، وما تخليش عظام مطبوخة'],
['فراش جاف','غطاء ولا كرتون جاف يتبدل كي يتبلل، بلا خيوط ولا بلاستيك يقدر يخنق ولا يتاكل'],
['مراقبة من بعيد','شوف التنفس والحركة والشهية من بعيد بلا ما تمسو، واكتب الوقت إذا لاحظت تبدل يقلق'],
['خطة بديلة معروفة','شخص ولا جمعية معروفة تقدر تعاون إذا زاد الطقس سوء، بالحي العام برك وبلا عنوان دار وبلا فلوس']]},
fr:{title:'Plan de sécurité animale par temps difficile',sub:'Préparez-vous avant une forte chaleur, un grand froid ou de fortes pluies, que l’animal soit dans la rue ou temporairement chez vous. Tout reste sur votre appareil, et ne forcez jamais un animal à s’approcher.',
species:'Animal',speciesOpts:['Chat','Chien'],
condition:'Météo',conditions:['Forte chaleur','Grand froid','Fortes pluies et vent'],
place:'Où se trouve l’animal',places:['Point de nourrissage dans la rue','Cour ou balcon','Caisse de transport en route','Abri temporaire'],
when:'Moment de contrôle',whens:['Le matin','En milieu de journée','La nuit'],
tips:['Par forte chaleur : l’ombre et l’eau comptent plus que la nourriture. Changez l’eau deux fois par jour, ne laissez pas l’animal dans un endroit fermé qui chauffe, et gardez promenades et jeux pour le matin ou le soir.',
'Par grand froid : un abri sec surélevé compte plus qu’une simple couverture. Changez la litière si elle est mouillée, tournez l’entrée de l’abri dos au vent, et surveillez davantage les petits et les âgés.',
'Sous la pluie et le vent : fixez l’abri et les gamelles pour qu’ils ne s’envolent pas, surélevez nourriture et eau, évitez les écoulements et les zones inondables, et n’entrez jamais dans une eau dont vous ignorez la profondeur.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Observez de loin, changez l’eau et la litière à temps, et si un signe vous inquiète, appelez un vétérinaire sans attendre.',
missing:'Il manque encore dans la liste',
warn:'Ceci est un plan d’observation et de protection seulement, pas un diagnostic ni un traitement. Ne donnez aucun médicament de vous-même, et ne mettez ni glace ni eau chaude sur l’animal. S’il halète beaucoup, tremble sans s’arrêter ou ne bouge plus, contactez vite un vétérinaire ou une association connue.',
items:[
['Eau propre à proximité','Récipient stable qui ne se renverse pas, eau changée deux fois par jour, à l’ombre en cas de chaleur'],
['Ombre ou abri sec','Endroit protégé du soleil, de la pluie et du vent, légèrement surélevé, d’où l’animal peut sortir seul'],
['Aucun endroit fermé qui chauffe ou refroidit','Ne laissez jamais l’animal dans une voiture fermée, une caisse au soleil ou un lieu sans air, même quelques minutes'],
['Sol sûr pour ses pattes','Vérifiez si le sol est brûlant, mouillé, plein de verre ou de produits chimiques, et gardez un passage propre vers l’eau et l’abri'],
['Nourriture protégée et renouvelée','Nourriture à l’abri de la pluie, du soleil et des fourmis ; retirez ce qui est avarié ou mouillé, sans os cuits'],
['Litière sèche','Couverture ou carton sec à changer dès qu’il est mouillé, sans fils ni plastique pouvant étrangler ou être avalé'],
['Observation de loin','Observez respiration, mouvement et appétit de loin sans le toucher, et notez l’heure si un changement vous inquiète'],
['Solution de secours connue','Une personne ou une association connue pouvant aider si le temps empire, avec le quartier général seulement, sans adresse de domicile et sans argent']]},
en:{title:'Animal weather safety plan',sub:'Prepare before strong heat, severe cold or heavy rain, whether the animal is on the street or temporarily with you. Everything stays on your device, and never force an animal to approach.',
species:'Animal',speciesOpts:['Cat','Dog'],
condition:'Weather',conditions:['Strong heat','Severe cold','Heavy rain and wind'],
place:'Where the animal is',places:['Street feeding point','Yard or balcony','Carrier on the way','Temporary shelter'],
when:'Check time',whens:['Morning','Midday','Night'],
tips:['In strong heat: shade and water matter more than food. Change the water twice a day, never leave the animal in a closed place that heats up, and keep walks and play for morning or evening.',
'In severe cold: a dry raised shelter matters more than a blanket alone. Change bedding if it gets wet, face the shelter entrance away from the wind, and watch the young and the old more closely.',
'In rain and wind: secure the shelter and bowls so they do not blow away, raise food and water off the ground, avoid water channels and flood-prone spots, and never step into water of unknown depth.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Observe from a distance, change water and bedding on time, and if a sign worries you, call a vet without waiting.',
missing:'Still missing from the checklist',
warn:'This is an observation and protection plan only, not a diagnosis or treatment. Give no medicine of your own, and put neither ice nor hot water on the animal. If it pants heavily, shivers without stopping or does not move, contact a vet or a known association quickly.',
items:[
['Clean water nearby','A stable container that does not tip over, water changed twice a day, in shade during heat'],
['Shade or dry shelter','A place protected from sun, rain and wind, slightly raised off the ground, that the animal can leave on its own'],
['No closed place that heats or chills','Never leave the animal in a closed car, a carrier in the sun or a place without air, even for minutes'],
['Ground safe for paws','Check whether the ground is hot, wet, full of glass or chemicals, and keep a clean path to water and shelter'],
['Food protected and refreshed','Food away from rain, sun and ants; remove anything spoiled or soaked, with no cooked bones'],
['Dry bedding','A dry blanket or cardboard changed as soon as it gets wet, with no strings or plastic that could choke or be eaten'],
['Observation from a distance','Watch breathing, movement and appetite from afar without touching, and note the time if a change worries you'],
['Known backup plan','A person or known association who can help if the weather worsens, with the general neighbourhood only, no home address and no money']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),condition:clamp(s.condition,2),place:clamp(s.place,3),when:clamp(s.when,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,condition:0,place:0,when:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="wx-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('weatherBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="wx-warn">'+t.warn+'</p>'
 +'<div class="wx-grid">'
 +sel('wxSpecies',t.species,t.speciesOpts,state.species)
 +sel('wxCondition',t.condition,t.conditions,state.condition)
 +sel('wxPlace',t.place,t.places,state.place)
 +sel('wxWhen',t.when,t.whens,state.when)
 +'</div>'
 +'<p class="wx-tip" aria-live="polite">'+esc(t.tips[state.condition])+'</p>'
 +'<div class="wx-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="wx-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="wx-list">'+t.items.map(function(it,i){
   return '<label class="wx-item'+(state.done[i]?' wx-done':'')+'"><input type="checkbox" data-wx="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="wx-verdict'+(n===total?' wx-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="wx-actions"><button type="button" class="btn btn-green" id="wxCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="wxReset">'+t.reset+'</button></div>'
 +'<p class="wx-msg" id="wxMsg" role="status" aria-live="polite"></p>';
 [['wxSpecies','species'],['wxPlace','place'],['wxWhen','when']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('wxCondition').addEventListener('change',function(e){state.condition=Number(e.target.value);save();render();var s=document.getElementById('wxCondition');if(s)s.focus()});
 host.querySelectorAll('[data-wx]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-wx'))]=c.checked;save();
   var idx=c.getAttribute('data-wx');render();
   var n2=host.querySelector('[data-wx="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('wxReset').addEventListener('click',function(){state={species:0,condition:0,place:0,when:0,done:[]};save();render()});
 document.getElementById('wxCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesOpts[state.species],
     t.condition+': '+t.conditions[state.condition],
     t.place+': '+t.places[state.place],
     t.when+': '+t.whens[state.when],'',
     t.tips[state.condition],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#rescue']);
   var txt=lines.join('\n'),msg=document.getElementById('wxMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-rescue');if(!view||document.getElementById('weatherBox'))return;
 var sec=document.createElement('section');sec.id='weatherBox';sec.className='panel wx-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
