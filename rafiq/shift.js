/* Rafiq volunteer shift handover planner. Local only, no phone, no exact address, no money, no diagnosis. Selections only. */
(function(){
'use strict';
var KEY='rafiq-shift';
var T={
ar:{title:'مخطط تسليم وردية المتطوعين',sub:'سلّم الوردية للفريق اللي بعدك بلا ما تضيع حتى معلومة. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق.',
shift:'الوردية',shifts:['صباح','مساء','ليل'],
place:'بلاصة الخدمة',places:['محطة إطعام','دار احتضان مؤقت','نقطة إنقاذ','مشوار للبيطري'],
status:'الحالة العامة',statuses:['كلش هادئ','كاين متابعة لازمة','كاين أمر عاجل عند المنسق'],
next:'الوردية الجاية',nexts:['بعد ساعات','غدوة في نفس الوقت','مازال ما تحددتش'],
warn:'ما تكتبش عنوان دقيق ولا رقم هاتف ولا أسماء ناس في ملخص التسليم. الأمر العاجل ولا الحيوان المريض يروح للمنسق والبيطري مباشرة، ماشي يبقى في ورقة. ما كاش دراهم ولا تبرعات مالية في الوردية.',
previewT:'معاينة ملخص التسليم',
lines:function(s,t){return [t.title,t.shift+': '+t.shifts[s.shift],t.place+': '+t.places[s.place],t.status+': '+t.statuses[s.status],t.next+': '+t.nexts[s.next]]},
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ ملخص التسليم',copied:'تنسخ ملخص التسليم',
ready:'التسليم حاضر. ابعث الملخص للمنسق ولا للفريق اللي بعدك في القناة المتفق عليها برك.',
missing:'مازال ناقص قبل التسليم',
items:[
['عدد الحيوانات اللي شفتها','عدّ القطط والكلاب اللي كانوا حاضرين، ولاحظ اللي غابوا على العادة بلا ما تخمن السبب'],
['الماء والأكل','الماء نظيف ومبدل، والأكل محطوط بالقدر المتفق عليه، بلا دواء مخلط في الأكل'],
['النظافة والبلاصة','نقيت الأواني والبلاصة وخليتها آمنة، بلا مواد تنظيف قريبة من الأكل والماء'],
['المؤونة اللي بقات','قول واش بقى وواش قرب يخلص، باش الوردية الجاية تجيب الناقص بلا مفاجأة'],
['الملاحظات بلا عنوان دقيق','اكتب واش شفت بعينيك بصفة عامة، بلا عنوان دار ولا رقم ولا أسماء ناس'],
['الصور تبقى خاصة','صور الحيوانات للفريق والمنسق برك، ما تنشرش صور الناس ولا الديار ولا لوحات السيارات'],
['الأمر العاجل عند المنسق','حيوان مريض ولا خطر ولا مشكل مع الجيران يوصل للمنسق والبيطري في الحين'],
['المفاتيح والمسؤولية تسلمت','رجعت المفاتيح ولا سلمتها للمسؤول، وما خليت حتى حيوان وحدو في بلاصة مسكرة']]},
fr:{title:'Planificateur de passation de quart des bénévoles',sub:'Transmettez le quart à l’équipe suivante sans perdre aucune information. Tout reste sur votre appareil, sans numéro ni adresse précise.',
shift:'Quart',shifts:['Matin','Soir','Nuit'],
place:'Lieu du service',places:['Station de nourrissage','Foyer d’accueil temporaire','Point de sauvetage','Trajet chez le vétérinaire'],
status:'État général',statuses:['Tout est calme','Un suivi est nécessaire','Une urgence est chez le coordinateur'],
next:'Quart suivant',nexts:['Dans quelques heures','Demain à la même heure','Pas encore fixé'],
warn:'N’écrivez ni adresse précise, ni numéro de téléphone, ni noms de personnes dans le résumé de passation. Une urgence ou un animal malade va directement au coordinateur et au vétérinaire, pas sur un papier. Aucun argent ni don financier pendant le quart.',
previewT:'Aperçu du résumé de passation',
lines:function(s,t){return [t.title,t.shift+' : '+t.shifts[s.shift],t.place+' : '+t.places[s.place],t.status+' : '+t.statuses[s.status],t.next+' : '+t.nexts[s.next]]},
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le résumé de passation',copied:'Résumé de passation copié',
ready:'La passation est prête. Envoyez le résumé au coordinateur ou à l’équipe suivante dans le canal convenu seulement.',
missing:'Il manque encore avant la passation',
items:[
['Le nombre d’animaux vus','Comptez les chats et les chiens présents, et notez les absents habituels sans deviner la raison'],
['L’eau et la nourriture','Eau propre et changée, nourriture en quantité convenue, sans médicament mélangé dans la nourriture'],
['La propreté et le lieu','Gamelles et lieu nettoyés et laissés sûrs, sans produit de nettoyage près de la nourriture et de l’eau'],
['Les provisions restantes','Dites ce qui reste et ce qui va manquer, pour que le quart suivant apporte le nécessaire sans surprise'],
['Les notes sans adresse précise','Écrivez ce que vous avez vu de façon générale, sans adresse de maison, numéro ni noms de personnes'],
['Les photos restent privées','Les photos des animaux sont pour l’équipe et le coordinateur seulement, sans publier les gens, les maisons ni les plaques'],
['L’urgence chez le coordinateur','Un animal malade, un danger ou un problème avec les voisins arrive tout de suite au coordinateur et au vétérinaire'],
['Les clés et la responsabilité transmises','Clés rendues ou transmises au responsable, et aucun animal laissé seul dans un lieu fermé']]},
en:{title:'Volunteer shift handover planner',sub:'Hand the shift to the next team without losing any information. Everything stays on your device, with no number and no exact address.',
shift:'Shift',shifts:['Morning','Evening','Night'],
place:'Service place',places:['Feeding station','Temporary foster home','Rescue point','Trip to the vet'],
status:'General state',statuses:['All is calm','Follow-up is needed','An urgent matter is with the coordinator'],
next:'Next shift',nexts:['In a few hours','Tomorrow at the same time','Not fixed yet'],
warn:'Do not write an exact address, a phone number or people names in the handover summary. An urgent matter or a sick animal goes straight to the coordinator and the vet, not onto paper. No money and no financial donations during the shift.',
previewT:'Handover summary preview',
lines:function(s,t){return [t.title,t.shift+': '+t.shifts[s.shift],t.place+': '+t.places[s.place],t.status+': '+t.statuses[s.status],t.next+': '+t.nexts[s.next]]},
progress:'ready',of:'of',reset:'Start again',copy:'Copy the handover summary',copied:'Handover summary copied',
ready:'The handover is ready. Send the summary to the coordinator or the next team in the agreed channel only.',
missing:'Still missing before the handover',
items:[
['The number of animals seen','Count the cats and dogs present, and note the usual ones missing without guessing the reason'],
['Water and food','Clean changed water, food in the agreed amount, with no medicine mixed into the food'],
['Cleanliness and the place','Bowls and place cleaned and left safe, with no cleaning product near the food and water'],
['Supplies left','Say what is left and what is about to run out, so the next shift brings what is needed with no surprise'],
['Notes with no exact address','Write what you saw in general terms, with no home address, number or people names'],
['Photos stay private','Animal photos are for the team and coordinator only, with no publishing of people, homes or plates'],
['The urgent matter with the coordinator','A sick animal, a danger or a neighbour problem reaches the coordinator and the vet at once'],
['Keys and responsibility handed over','Keys returned or handed to the person in charge, and no animal left alone in a closed place']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{shift:clamp(s.shift,2),place:clamp(s.place,3),status:clamp(s.status,2),next:clamp(s.next,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{shift:0,place:0,status:0,next:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="sh-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('shiftBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="sh-warn">'+t.warn+'</p>'
 +'<div class="sh-grid">'
 +sel('shShift',t.shift,t.shifts,state.shift)
 +sel('shPlace',t.place,t.places,state.place)
 +sel('shStatus',t.status,t.statuses,state.status)
 +sel('shNext',t.next,t.nexts,state.next)
 +'</div>'
 +'<h4>'+t.previewT+'</h4><div class="sh-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="sh-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="sh-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="sh-list">'+t.items.map(function(it,i){
   return '<label class="sh-item'+(state.done[i]?' sh-done':'')+'"><input type="checkbox" data-sh="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="sh-verdict'+(n===total?' sh-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="sh-actions"><button type="button" class="btn btn-green" id="shCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="shReset">'+t.reset+'</button></div>'
 +'<p class="sh-msg" id="shMsg" role="status" aria-live="polite"></p>';
 [['shShift','shift'],['shPlace','place'],['shStatus','status'],['shNext','next']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-sh]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-sh'))]=c.checked;save();
   var idx=c.getAttribute('data-sh');render();
   var n2=host.querySelector('[data-sh="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('shReset').addEventListener('click',function(){state={shift:0,place:0,status:0,next:0,done:[]};save();render()});
 document.getElementById('shCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#volunteers';
   var msg=document.getElementById('shMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-volunteers');if(!view||document.getElementById('shiftBox'))return;
 var sec=document.createElement('section');sec.id='shiftBox';sec.className='panel sh-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
