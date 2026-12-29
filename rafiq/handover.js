/* Rafiq safe adoption handover planner. Local only, no money, no phone, no exact address, no ID copies. */
(function(){
'use strict';
var KEY='rafiq-handover';
var T={
ar:{title:'خطة تسليم آمن للتبني',sub:'حضر لقاء التسليم بين صاحب الحيوان والمتبني في مكان عام وبالنهار، بلا فلوس وبلا عنوان دار وبلا نسخ وثائق. كلش يبقى في جهازك برك، وتقدر توقف في أي لحظة إذا ما عجبكش الحال.',
species:'الحيوان',speciesOpts:['قط','كلب'],
place:'مكان اللقاء',places:['مكان عام مفتوح بالنهار','قدام عيادة بيطرية','مقر جمعية معروفة','مكان عام فيه ناس بالنهار'],
companion:'شكون يروح معاك',companions:['شخص كبير تثق فيه','زوج أشخاص مع بعض','متطوع من جمعية معروفة'],
trial:'فترة التجربة',trials:['لقاء أول بلا تسليم','تجربة أسبوع واحد','تجربة أسبوعين'],
follow:'المتابعة بعد التسليم',follows:['صورة وتحديث كل أسبوع','زيارة متفق عليها من قبل','رسائل متفق عليها من قبل'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. قابل في مكان عام بالنهار، وخلي الحيوان يختار يقرب، وما تسلم حتى تكون مرتاح مية بالمية.',
missing:'مازال ناقص في القائمة',
warn:'ما تخلص حتى دينار: لا عربون، لا مصاريف نقل، لا تحويل قبل اللقاء. ما تبعثش صور وثائق الهوية، وما تعطيش عنوان دارك، وما تشاركش حتى كود. إذا ضغط عليك الطرف الآخر ولا بدل المكان لبلاصة خالية، وقف اللقاء وروح.',
items:[
['مكان عام وبالنهار','اللقاء في بلاصة مفتوحة فيها ناس، ماشي في دار ولا في زنقة خالية ولا بالليل'],
['شخص يعرف وين راك','روح مع شخص تثق فيه، ولا خلي واحد يعرف وقت اللقاء والمكان العام ويرجع يتصل بيك بعدو'],
['شوف الحيوان بنفسك','تأكد بلي هو نفس الحيوان في الصور، وشوف صحتو وسلوكو من قريب بلا ما تجبرو يقرب'],
['ورق الصحة يتشاف برك','دفتر التلقيح ولا ورق البيطري يتشاف ويتصور للمتابعة، بلا ما تعطي ولا تاخذ نسخ وثائق هوية'],
['اتفاق مكتوب واضح','اكتبو شكون ياخذ الحيوان، فترة التجربة، وشنو يصرا إذا ما قدرش يكمل: يرجع لصاحبو ماشي يتباع ولا يترمى'],
['أغراض الانتقال','شوية من أكلو المعتاد وغطاء بريحتو وصندوق نقل آمن، باش يتبدل عليه المكان بشوية'],
['فحص بيطري قريب','اتفقو على فحص عند بيطري في الأيام الأولى، والتلقيح والتعقيم يتناقشو مع البيطري ماشي بالوعود برك'],
['متابعة وطريق رجوع','اتفقو على صورة وتحديث وطريق واضح للرجوع إذا فشلت التجربة، بلا فلوس وبلا ضغط']]},
fr:{title:'Plan de remise d’adoption en sécurité',sub:'Préparez la remise entre la personne qui confie l’animal et l’adoptant, dans un lieu public et en journée, sans argent, sans adresse de domicile et sans copies de documents. Tout reste sur votre appareil, et vous pouvez arrêter à tout moment.',
species:'Animal',speciesOpts:['Chat','Chien'],
place:'Lieu de rencontre',places:['Lieu public ouvert en journée','Devant une clinique vétérinaire','Local d’une association connue','Lieu public fréquenté en journée'],
companion:'Qui vous accompagne',companions:['Un adulte de confiance','Deux personnes ensemble','Un bénévole d’une association connue'],
trial:'Période d’essai',trials:['Première rencontre sans remise','Essai d’une semaine','Essai de deux semaines'],
follow:'Suivi après la remise',follows:['Photo et nouvelles chaque semaine','Visite convenue à l’avance','Messages convenus à l’avance'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Rencontrez-vous dans un lieu public en journée, laissez l’animal choisir de s’approcher, et ne remettez rien avant d’être entièrement rassuré.',
missing:'Il manque encore dans la liste',
warn:'Ne payez rien : ni acompte, ni frais de transport, ni virement avant la rencontre. N’envoyez pas de photos de documents d’identité, ne donnez pas votre adresse et ne partagez aucun code. Si l’autre partie met la pression ou change pour un lieu isolé, arrêtez la rencontre et partez.',
items:[
['Lieu public en journée','Rencontre dans un endroit ouvert et fréquenté, jamais à domicile, dans une ruelle vide ou la nuit'],
['Quelqu’un sait où vous êtes','Venez accompagné d’une personne de confiance, ou prévenez quelqu’un de l’heure et du lieu public, avec un appel après'],
['Voir l’animal soi-même','Vérifiez que c’est bien l’animal des photos, et observez sa santé et son comportement de près sans le forcer'],
['Papiers de santé à voir seulement','Carnet de vaccination ou papiers vétérinaires à consulter pour le suivi, sans donner ni prendre de copies de documents d’identité'],
['Accord écrit clair','Écrivez qui prend l’animal, la durée d’essai et ce qui se passe si cela ne marche pas : retour chez la personne qui l’a confié, jamais vente ni abandon'],
['Affaires de transition','Un peu de sa nourriture habituelle, une couverture avec son odeur et une caisse de transport sûre, pour un changement en douceur'],
['Visite vétérinaire proche','Convenez d’un contrôle chez un vétérinaire dans les premiers jours ; vaccination et stérilisation se discutent avec le vétérinaire, pas sur des promesses'],
['Suivi et voie de retour','Convenez de photos, de nouvelles et d’un retour clair si l’essai échoue, sans argent et sans pression']]},
en:{title:'Safe adoption handover plan',sub:'Prepare the handover between the person rehoming the animal and the adopter, in a public place in daytime, with no money, no home address and no document copies. Everything stays on your device, and you can stop at any moment.',
species:'Animal',speciesOpts:['Cat','Dog'],
place:'Meeting place',places:['Open public place in daytime','Outside a veterinary clinic','Premises of a known association','Busy public place in daytime'],
companion:'Who comes with you',companions:['A trusted adult','Two people together','A volunteer from a known association'],
trial:'Trial period',trials:['First meeting, no handover','One-week trial','Two-week trial'],
follow:'Follow-up after handover',follows:['Photo and update every week','Visit agreed in advance','Messages agreed in advance'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Meet in a public place in daytime, let the animal choose whether to approach, and hand over nothing until you feel fully comfortable.',
missing:'Still missing from the checklist',
warn:'Pay nothing: no deposit, no transport fees, no transfer before meeting. Do not send photos of identity documents, do not give your home address, and share no codes. If the other side pressures you or switches to an isolated place, stop the meeting and leave.',
items:[
['Public place in daytime','Meet somewhere open with people around, never at a home, in an empty alley or at night'],
['Someone knows where you are','Bring a trusted person, or tell someone the time and public place and arrange a call afterwards'],
['See the animal yourself','Check it is the same animal as in the photos, and observe its health and behaviour up close without forcing it'],
['Health papers to view only','Vaccination booklet or vet papers to look at for follow-up, without giving or taking identity document copies'],
['Clear written agreement','Write down who takes the animal, the trial length, and what happens if it does not work: return to the person who rehomed it, never sale or abandonment'],
['Transition items','Some of its usual food, a blanket with its scent and a safe carrier, so the change of place is gentle'],
['Vet check soon','Agree a vet check in the first days; vaccination and neutering are discussed with the vet, not on promises alone'],
['Follow-up and return route','Agree photos, updates and a clear return route if the trial fails, with no money and no pressure']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),place:clamp(s.place,3),companion:clamp(s.companion,2),trial:clamp(s.trial,2),follow:clamp(s.follow,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,place:0,companion:0,trial:0,follow:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="ho-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('handoverBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="ho-warn">'+t.warn+'</p>'
 +'<div class="ho-grid">'
 +sel('hoSpecies',t.species,t.speciesOpts,state.species)
 +sel('hoPlace',t.place,t.places,state.place)
 +sel('hoCompanion',t.companion,t.companions,state.companion)
 +sel('hoTrial',t.trial,t.trials,state.trial)
 +sel('hoFollow',t.follow,t.follows,state.follow)
 +'</div>'
 +'<div class="ho-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="ho-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="ho-list">'+t.items.map(function(it,i){
   return '<label class="ho-item'+(state.done[i]?' ho-done':'')+'"><input type="checkbox" data-ho="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="ho-verdict'+(n===total?' ho-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="ho-actions"><button type="button" class="btn btn-green" id="hoCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="hoReset">'+t.reset+'</button></div>'
 +'<p class="ho-msg" id="hoMsg" role="status" aria-live="polite"></p>';
 [['hoSpecies','species'],['hoPlace','place'],['hoCompanion','companion'],['hoTrial','trial'],['hoFollow','follow']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 host.querySelectorAll('[data-ho]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-ho'))]=c.checked;save();
   var idx=c.getAttribute('data-ho');render();
   var n2=host.querySelector('[data-ho="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('hoReset').addEventListener('click',function(){state={species:0,place:0,companion:0,trial:0,follow:0,done:[]};save();render()});
 document.getElementById('hoCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesOpts[state.species],
     t.place+': '+t.places[state.place],
     t.companion+': '+t.companions[state.companion],
     t.trial+': '+t.trials[state.trial],
     t.follow+': '+t.follows[state.follow],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#adoption']);
   var txt=lines.join('\n'),msg=document.getElementById('hoMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-adoption');if(!view||document.getElementById('handoverBox'))return;
 var sec=document.createElement('section');sec.id='handoverBox';sec.className='panel ho-panel';
 var ready=document.getElementById('readyBox');
 if(ready&&ready.nextSibling)view.insertBefore(sec,ready.nextSibling);
 else if(ready)view.appendChild(sec);
 else{var bar=view.querySelector('.toolbar');if(bar)view.insertBefore(sec,bar);else view.appendChild(sec)}
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
