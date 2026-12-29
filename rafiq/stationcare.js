/* Rafiq feeding station care planner. Local only, no money, no phone, no exact address. */
(function(){
'use strict';
var KEY='rafiq-stationcare';
var T={
ar:{title:'خطة العناية بمحطة الإطعام',sub:'نظم التعبئة والتنظيف والمراقبة تاع محطة الإطعام باش الحيوانات تلقى أكل وماء نظيفين ديما، وبلا ما تفسد البلاصة. كلش يبقى في جهازك برك، وبالحي العام برك بلا عنوان دار.',
kind:'نوع المحطة',kinds:['محطة ذكية بالطاقة الشمسية','نقطة إطعام بسيطة','نقطة ماء برك'],
freq:'شحال من مرة تراقب',freqs:['كل نهار','نهار بنهار','مرتين في السمانة'],
time:'وقت المراقبة',times:['الصباح بكري','العشية','قبل المغرب'],
backup:'إذا غبت شكون يعوضك',backups:['جار ولا متطوع معروف','جمعية معروفة','مازال ما لقيتش بديل'],
tips:['المحطة الذكية: شوف مستوى الأكل والماء والبطارية واللوح الشمسي نظيف ولا لا، وسجل أي عطل بلا ما تفتح أجزاء كهربائية ما تعرفهاش.',
'النقطة البسيطة: الأواني ثابتة ومرفوعة شوية على الأرض، والأكل يتحط بكمية صغيرة تخلص في النهار باش ما يفسدش وما يجلبش الحشرات.',
'نقطة الماء برك: الماء هو الأهم، يتبدل كل نهار، والإناء يتغسل ويتحط في الظل، وما يتحطش أكل حداه إذا البلاصة ماشي مهيأة ليه.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. خلي المحطة نظيفة، وراقب في وقتك، وإذا لاحظت حيوان مريض ولا محطة مكسرة بلغ جمعية معروفة ولا البلدية.',
missing:'مازال ناقص في القائمة',
warn:'هذي خطة عناية وتنظيم برك. ما تجمعش فلوس باسم المحطة، وما تحطش دواء في الأكل ولا في الماء، وما تمسش حيوان ما تعرفوش. إذا لقيت حيوان مجروح ولا مريض بزاف، اتصل بالبيطري ولا بجمعية معروفة.',
items:[
['ماء نظيف يتبدل','الماء يتبدل في كل مراقبة، والإناء يتغسل قبل ما يتعمر، وفي الظل إذا كانت سخونية'],
['أكل بكمية مناسبة','كمية تخلص في النهار، بلا عظام مطبوخة وبلا أكل فاسد ولا مالح بزاف، والباقي يتنحى'],
['تنظيف البلاصة','نحي الأكل القديم والأوساخ والزجاج من حول المحطة، وخلي البلاصة نظيفة على الجيران'],
['أواني ثابتة وآمنة','أواني ما تطيحش وما تجرحش، بلا حواف حادة وبلا بلاستيك مكسور، ومرفوعة شوية على الأرض'],
['مراقبة الحيوانات من بعيد','شوف شكون ياكل وشكون ما يقربش ولا يبان مريض، واكتب الوقت بلا ما تمس حتى حيوان'],
['حماية من الشمس والمطر','المحطة في الظل ومحمية من المطر والريح، والأكل والماء ما يفسدوش بالسخونية ولا بالماء'],
['سلامة الناس والجيران','المحطة بعيدة على طريق السيارات ومداخل الديار، وما تعيقش المارة وما تجلبش الروائح'],
['سجل وبديل معروف','اكتب وقت كل تعبئة وتنظيف، وخلي شخص ولا جمعية معروفة تعوضك إذا غبت، بلا فلوس وبلا عنوان دار']]},
fr:{title:'Plan d’entretien du point de nourrissage',sub:'Organisez le remplissage, le nettoyage et la surveillance du point de nourrissage pour que les animaux trouvent toujours nourriture et eau propres, sans salir le lieu. Tout reste sur votre appareil, avec le quartier général seulement, sans adresse de domicile.',
kind:'Type de point',kinds:['Station intelligente solaire','Point de nourrissage simple','Point d’eau seulement'],
freq:'Fréquence de contrôle',freqs:['Chaque jour','Un jour sur deux','Deux fois par semaine'],
time:'Moment du contrôle',times:['Tôt le matin','En fin d’après-midi','Avant le coucher du soleil'],
backup:'Qui vous remplace en cas d’absence',backups:['Un voisin ou un bénévole connu','Une association connue','Pas encore de remplaçant'],
tips:['Station intelligente : vérifiez le niveau de nourriture et d’eau, la batterie et la propreté du panneau solaire, et notez toute panne sans ouvrir les parties électriques que vous ne connaissez pas.',
'Point simple : gamelles stables et légèrement surélevées, nourriture en petite quantité consommée dans la journée pour éviter qu’elle ne s’abîme et n’attire les insectes.',
'Point d’eau seulement : l’eau compte le plus, elle se change chaque jour, le récipient se lave et reste à l’ombre, sans nourriture à côté si le lieu n’est pas prévu pour cela.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Gardez le point propre, contrôlez à votre heure, et si vous voyez un animal malade ou une station cassée, prévenez une association connue ou la commune.',
missing:'Il manque encore dans la liste',
warn:'Ceci est un plan d’entretien et d’organisation seulement. Ne collectez pas d’argent au nom du point, ne mettez aucun médicament dans la nourriture ou l’eau, et ne touchez pas un animal que vous ne connaissez pas. Si un animal est blessé ou très malade, contactez un vétérinaire ou une association connue.',
items:[
['Eau propre renouvelée','Eau changée à chaque contrôle, récipient lavé avant remplissage, à l’ombre en cas de chaleur'],
['Nourriture en quantité adaptée','Quantité consommée dans la journée, sans os cuits ni nourriture avariée ou trop salée, restes retirés'],
['Nettoyage du lieu','Retirez ancienne nourriture, saletés et verre autour du point, et gardez le lieu propre pour les voisins'],
['Gamelles stables et sûres','Gamelles qui ne se renversent pas et ne blessent pas, sans bords coupants ni plastique cassé, légèrement surélevées'],
['Observation des animaux de loin','Regardez qui mange, qui ne s’approche pas ou semble malade, et notez l’heure sans toucher aucun animal'],
['Protection du soleil et de la pluie','Point à l’ombre et protégé de la pluie et du vent, nourriture et eau à l’abri de la chaleur et de l’eau'],
['Sécurité des gens et des voisins','Point loin de la route et des entrées de maisons, sans gêner les passants ni attirer les odeurs'],
['Registre et remplaçant connu','Notez l’heure de chaque remplissage et nettoyage, et prévoyez une personne ou une association connue pour vous remplacer, sans argent et sans adresse de domicile']]},
en:{title:'Feeding station care plan',sub:'Organise refilling, cleaning and checking the feeding station so animals always find clean food and water, without spoiling the place. Everything stays on your device, with the general neighbourhood only, no home address.',
kind:'Station type',kinds:['Smart solar station','Simple feeding point','Water point only'],
freq:'How often you check',freqs:['Every day','Every other day','Twice a week'],
time:'Check time',times:['Early morning','Late afternoon','Before sunset'],
backup:'Who covers for you if you are away',backups:['A neighbour or known volunteer','A known association','No backup found yet'],
tips:['Smart station: check food and water levels, the battery and whether the solar panel is clean, and note any fault without opening electrical parts you do not know.',
'Simple point: stable bowls slightly raised off the ground, food in a small amount finished within the day so it does not spoil or attract insects.',
'Water point only: water matters most, changed every day, the container washed and kept in shade, with no food beside it if the place is not set up for that.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Keep the station clean, check at your time, and if you notice a sick animal or a broken station, tell a known association or the municipality.',
missing:'Still missing from the checklist',
warn:'This is a care and organisation plan only. Collect no money in the station’s name, put no medicine in food or water, and do not touch an animal you do not know. If an animal is injured or very sick, contact a vet or a known association.',
items:[
['Clean water refreshed','Water changed at every check, container washed before refilling, in shade during heat'],
['Food in the right amount','An amount finished within the day, with no cooked bones and no spoiled or very salty food, leftovers removed'],
['Place cleaned','Remove old food, dirt and glass around the station, and keep the place clean for neighbours'],
['Stable safe bowls','Bowls that do not tip over or injure, with no sharp edges or broken plastic, slightly raised off the ground'],
['Animals observed from a distance','Watch who eats, who does not approach or looks sick, and note the time without touching any animal'],
['Protection from sun and rain','Station in shade and protected from rain and wind, food and water kept from spoiling in heat or water'],
['Safety for people and neighbours','Station away from roads and house entrances, not blocking passers-by and not attracting smells'],
['Log and known backup','Note the time of each refill and cleaning, and have a person or known association cover for you, with no money and no home address']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{kind:clamp(s.kind,2),freq:clamp(s.freq,2),time:clamp(s.time,2),backup:clamp(s.backup,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{kind:0,freq:0,time:0,backup:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="sc-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('stationCareBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="sc-warn">'+t.warn+'</p>'
 +'<div class="sc-grid">'
 +sel('scKind',t.kind,t.kinds,state.kind)
 +sel('scFreq',t.freq,t.freqs,state.freq)
 +sel('scTime',t.time,t.times,state.time)
 +sel('scBackup',t.backup,t.backups,state.backup)
 +'</div>'
 +'<p class="sc-tip" aria-live="polite">'+esc(t.tips[state.kind])+'</p>'
 +'<div class="sc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="sc-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="sc-list">'+t.items.map(function(it,i){
   return '<label class="sc-item'+(state.done[i]?' sc-done':'')+'"><input type="checkbox" data-sc="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="sc-verdict'+(n===total?' sc-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="sc-actions"><button type="button" class="btn btn-green" id="scCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="scReset">'+t.reset+'</button></div>'
 +'<p class="sc-msg" id="scMsg" role="status" aria-live="polite"></p>';
 [['scFreq','freq'],['scTime','time'],['scBackup','backup']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('scKind').addEventListener('change',function(e){state.kind=Number(e.target.value);save();render();var s=document.getElementById('scKind');if(s)s.focus()});
 host.querySelectorAll('[data-sc]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-sc'))]=c.checked;save();
   var idx=c.getAttribute('data-sc');render();
   var n2=host.querySelector('[data-sc="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('scReset').addEventListener('click',function(){state={kind:0,freq:0,time:0,backup:0,done:[]};save();render()});
 document.getElementById('scCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.kind+': '+t.kinds[state.kind],
     t.freq+': '+t.freqs[state.freq],
     t.time+': '+t.times[state.time],
     t.backup+': '+t.backups[state.backup],'',
     t.tips[state.kind],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#stations']);
   var txt=lines.join('\n'),msg=document.getElementById('scMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-stations');if(!view||document.getElementById('stationCareBox'))return;
 var sec=document.createElement('section');sec.id='stationCareBox';sec.className='panel sc-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
