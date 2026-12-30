/* Rafiq orphan newborn planner. Local only, no phone, no exact address, no money, no medicine, no diagnosis. Selections only. */
(function(){
'use strict';
var KEY='rafiq-orphan';
var T={
ar:{title:'مخطط إنقاذ الصغار بلا أم',sub:'واش تدير كي تلقى قطط ولا كلاب صغار بزاف بلا أمهم. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق وبلا أسماء.',
species:'الحيوان',speciesList:['قط صغير','كلب صغير'],
issue:'الحالة اللي شفتها',issues:['الأم قريبة وتراقب','الأم ما بانش','الأم مجروحة ولا ما تقدرش ترجع','الصغار في خطر مباشر'],
place:'وين لقيتهم',places:['في الشارع','في حوش ولا حديقة','داخل بناية ولا كراج'],
step:'الخطوة الجاية',steps:['نراقب من بعيد ونستنى الأم','نتصل بالمنسق','نديهم للبيطري بسرعة','نحضر بلاصة دافئة مؤقتة'],
warn:'الصغير اللي يبرد ولا ما يتحركش ولا مجروح ولا يتنفس بصعوبة حالة مستعجلة عند البيطري. ما تعطيهش حليب البقرة ولا أي دواء وما تحمموش وما تفرقوش على خوتو. الأم تقدر تكون راحت تجيب الأكل وترجع، على هذي راقب من بعيد إلا كانو في أمان.',
previewT:'معاينة خطة إنقاذ الصغار',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.issue+': '+t.issues[s.issue],t.place+': '+t.places[s.place],t.step+': '+t.steps[s.step]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة إنقاذ الصغار',copied:'تنسخت خطة إنقاذ الصغار',
ready:'الخطة حاضرة. راقب بهدوء، خليهم دافيين ومع بعض، وخلي البيطري ولا المنسق يقرر الخطوة الجاية.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['راقب من بعيد قبل ما تمس','ابعد شوية وشوف إذا الأم ترجع، بلا ما تخوفها ولا تجمع الناس حول الصغار'],
['الأم تقدر ترجع','إلا كانو نظاف ودافيين وساكتين في بلاصة آمنة، استنى وراقب قبل ما تنقلهم'],
['الدفء قبل الأكل','حطهم على فراش نظيف وجاف في بلاصة هادئة، والبرد خطر كبير على الصغار'],
['ما تعطيش حليب ولا دواء','حليب البقرة والدواء يقدرو يضروهم، والبيطري برك يقول واش ياكلو وكيفاش'],
['يديك نظيفة وبلا عطر قوي','اغسل يديك قبل وبعد، وامسهم غير إلا احتجت تنقلهم من الخطر'],
['صندوق هادئ وآمن','صندوق فيه ثقوب هواء وفراش نظيف، بعيد على الشمس والبرد والكلاب والضجيج'],
['خلي الصغار مع بعض','خواتهم يدفيو بعضهم، وما تفرقهمش وما تعطي حتى واحد بلا متابعة'],
['سجل واتصل بالبيطري','اكتب الوقت والبلاصة العامة وحالة الصغار، واتصل بالبيطري ولا المنسق في نفس النهار']]},
fr:{title:'Planificateur pour les petits sans mère',sub:'Que faire quand vous trouvez de très jeunes chats ou chiens sans leur mère. Tout reste sur votre appareil, sans numéro, sans adresse précise et sans noms.',
species:'Animal',speciesList:['Chaton','Chiot'],
issue:'La situation observée',issues:['La mère est proche et surveille','La mère ne se montre pas','La mère est blessée ou ne peut pas revenir','Les petits sont en danger direct'],
place:'Où vous les avez trouvés',places:['Dans la rue','Dans une cour ou un jardin','Dans un bâtiment ou un garage'],
step:'Prochaine étape',steps:['Observer de loin et attendre la mère','Contacter le coordinateur','Les emmener vite chez le vétérinaire','Préparer un endroit chaud temporaire'],
warn:'Un petit froid, immobile, blessé ou qui respire difficilement est une urgence vétérinaire. Ne lui donnez ni lait de vache ni médicament, ne le baignez pas et ne le séparez pas de ses frères et sœurs. La mère peut être partie chercher de la nourriture et revenir, alors observez de loin s’ils sont en sécurité.',
previewT:'Aperçu du plan pour les petits',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.issue+' : '+t.issues[s.issue],t.place+' : '+t.places[s.place],t.step+' : '+t.steps[s.step]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan pour les petits',copied:'Plan pour les petits copié',
ready:'Le plan est prêt. Observez calmement, gardez-les au chaud et ensemble, et laissez le vétérinaire ou le coordinateur décider de la suite.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Observer de loin avant de toucher','Éloignez-vous un peu et voyez si la mère revient, sans l’effrayer ni rassembler des gens autour des petits'],
['La mère peut revenir','S’ils sont propres, chauds et calmes dans un endroit sûr, attendez et observez avant de les déplacer'],
['La chaleur avant la nourriture','Mettez-les sur une couverture propre et sèche dans un endroit calme, car le froid est très dangereux pour les petits'],
['Ne donner ni lait ni médicament','Le lait de vache et les médicaments peuvent leur nuire, et seul le vétérinaire dit quoi leur donner et comment'],
['Mains propres sans parfum fort','Lavez-vous les mains avant et après, et ne les touchez que si vous devez les éloigner du danger'],
['Une boîte calme et sûre','Une boîte avec des trous d’air et une couverture propre, loin du soleil, du froid, des chiens et du bruit'],
['Garder les petits ensemble','Ils se réchauffent entre eux, alors ne les séparez pas et n’en donnez aucun sans suivi'],
['Noter et appeler le vétérinaire','Notez l’heure, le lieu général et leur état, puis contactez le vétérinaire ou le coordinateur le même jour']]},
en:{title:'Orphan newborn planner',sub:'What to do when you find very young cats or dogs without their mother. Everything stays on your device, with no number, no exact address and no names.',
species:'Animal',speciesList:['Kitten','Puppy'],
issue:'The situation you saw',issues:['The mother is near and watching','The mother has not appeared','The mother is injured or cannot return','The young ones are in direct danger'],
place:'Where you found them',places:['In the street','In a yard or garden','Inside a building or garage'],
step:'Next step',steps:['Watch from far and wait for the mother','Contact the coordinator','Take them quickly to the vet','Prepare a temporary warm place'],
warn:'A young one who is cold, not moving, injured or breathing with difficulty is a vet emergency. Do not give cow milk or any medicine, do not bathe them and do not separate them from their siblings. The mother may have gone to find food and may return, so watch from far if they are safe.',
previewT:'Orphan rescue plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.issue+': '+t.issues[s.issue],t.place+': '+t.places[s.place],t.step+': '+t.steps[s.step]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the orphan rescue plan',copied:'Orphan rescue plan copied',
ready:'The plan is ready. Watch calmly, keep them warm and together, and let the vet or coordinator decide the next step.',
missing:'Still missing before finishing the plan',
items:[
['Watch from far before touching','Step back a little and see if the mother returns, without scaring her or gathering people around the young ones'],
['The mother may return','If they are clean, warm and quiet in a safe place, wait and watch before moving them'],
['Warmth before food','Put them on a clean dry blanket in a quiet place, as cold is very dangerous for the young ones'],
['Give no milk and no medicine','Cow milk and medicine can harm them, and only the vet says what to feed and how'],
['Clean hands with no strong perfume','Wash your hands before and after, and touch them only if you must move them from danger'],
['A quiet safe box','A box with air holes and a clean blanket, away from sun, cold, dogs and noise'],
['Keep the young ones together','They warm each other, so do not separate them and do not give any away without follow-up'],
['Note it and call the vet','Write the time, the general place and their state, then contact the vet or coordinator the same day']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),issue:clamp(s.issue,3),place:clamp(s.place,2),step:clamp(s.step,3),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,issue:0,place:0,step:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="op-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('orphanBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="op-warn">'+t.warn+'</p>'
 +'<div class="op-grid">'
 +sel('opSpecies',t.species,t.speciesList,state.species)
 +sel('opIssue',t.issue,t.issues,state.issue)
 +sel('opPlace',t.place,t.places,state.place)
 +sel('opStep',t.step,t.steps,state.step)
 +'</div>'
 +'<h4>'+t.previewT+'</h4><div class="op-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="op-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="op-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="op-list">'+t.items.map(function(it,i){
   return '<label class="op-item'+(state.done[i]?' op-done':'')+'"><input type="checkbox" data-op="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="op-verdict'+(n===total?' op-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="op-actions"><button type="button" class="btn btn-green" id="opCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="opReset">'+t.reset+'</button></div>'
 +'<p class="op-msg" id="opMsg" role="status" aria-live="polite"></p>';
 [['opSpecies','species'],['opIssue','issue'],['opPlace','place'],['opStep','step']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-op]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-op'))]=c.checked;save();
   var idx=c.getAttribute('data-op');render();
   var n2=host.querySelector('[data-op="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('opReset').addEventListener('click',function(){state={species:0,issue:0,place:0,step:0,done:[]};save();render()});
 document.getElementById('opCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#rescue';
   var msg=document.getElementById('opMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-rescue');if(!view||document.getElementById('orphanBox'))return;
 var sec=document.createElement('section');sec.id='orphanBox';sec.className='panel op-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
