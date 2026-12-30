/* Rafiq honest adoption profile builder. Local only, no phone, no exact address, no money, no fake data. Only what the keeper selects. */
(function(){
'use strict';
var KEY='rafiq-profile';
var T={
ar:{title:'منشئ ملف تبنّي صادق',sub:'ابنِ وصف الحيوان من اختياراتك برك، بلا معلومات مخترعة. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
age:'العمر التقريبي',ageList:['صغير','بالغ','كبير في السن','ما نعرفش العمر'],
temp:'الطبع',temps:['هادئ','نشيط','اجتماعي','خجول في الأول'],
home:'الدار المناسبة',homes:['شقة هادئة','دار بحوش','دار مع حيوانات أخرى','دار بلا أطفال صغار'],
warn:'اكتب غير واش شفت بعينيك: ما تخمنش العمر ولا الصحة ولا الطبع. إذا ما تعرفش، قول ما نعرفش. ما تحطش رقمك ولا عنوانك الدقيق في المنشور، وخلي التواصل عند المنسق ولا في بلاصة عامة. التبنّي بلا بيع وبلا دراهم.',
previewT:'معاينة الوصف',
lines:function(s,t){return [t.speciesList[s.species]+' للتبنّي',t.age+': '+t.ageList[s.age],t.temp+': '+t.temps[s.temp],t.home+': '+t.homes[s.home],t.honest]},
honest:'المعلومات هذي على حساب واش شاف المربي، والباقي يتأكد عند اللقاء وعند البيطري.',
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الوصف',copied:'تنسخ الوصف',
ready:'الملف حاضر للنشر عند المنسق. راجع الصور والوصف مرة أخيرة قبل ما تبعث.',
missing:'مازال ناقص قبل النشر',
items:[
['صور واضحة في ضوء النهار','ثلاث صور على الأقل: الوجه، الجسم كامل، وهو يلعب ولا يرتاح، بلا فلاتر تبدل اللون'],
['الحجم والوزن التقريبي','اكتب الحجم كما هو، وما تصغرش الحيوان في الصورة باش يبان أصغر'],
['الحالة الصحية كما تعرفها','واش دار عند البيطري وواش ما تعرفش، بلا وعود بلي راه سليم إذا ما تفحصش'],
['الأكل والعادات','واش ياكل، وين ينام، وكيفاش يستعمل بلاصة قضاء الحاجة'],
['العلاقة مع الناس والحيوانات','واش جربتو فعلا مع الأطفال والقطط والكلاب، وما تخمنش الباقي'],
['الاحتياجات الخاصة بصراحة','خوف، حساسية، علاج متابع عند البيطري، ولا حتى حاجة خاصة معروفة'],
['سبب التبنّي بلا مبالغة','قول السبب الحقيقي باختصار، بلا قصص مخترعة باش تجلب التعاطف'],
['طريقة تواصل آمنة','عند المنسق ولا لقاء في بلاصة عامة في النهار، بلا رقم ولا عنوان دار في المنشور']]},
fr:{title:'Créateur de profil d’adoption honnête',sub:'Construisez la description de l’animal à partir de vos choix seulement, sans informations inventées. Tout reste sur votre appareil, sans numéro ni adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
age:'Âge approximatif',ageList:['Jeune','Adulte','Âgé','Âge inconnu'],
temp:'Caractère',temps:['Calme','Actif','Sociable','Timide au début'],
home:'Foyer adapté',homes:['Appartement calme','Maison avec cour','Maison avec d’autres animaux','Maison sans jeunes enfants'],
warn:'Écrivez seulement ce que vous avez vu : ne devinez ni l’âge, ni la santé, ni le caractère. Si vous ne savez pas, dites-le. Ne mettez ni votre numéro ni votre adresse précise dans l’annonce, et gardez le contact chez le coordinateur ou dans un lieu public. Adoption sans vente et sans argent.',
previewT:'Aperçu de la description',
lines:function(s,t){return [t.speciesList[s.species]+' à adopter',t.age+' : '+t.ageList[s.age],t.temp+' : '+t.temps[s.temp],t.home+' : '+t.homes[s.home],t.honest]},
honest:'Ces informations viennent de ce que le gardien a observé, le reste se confirme lors de la rencontre et chez le vétérinaire.',
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier la description',copied:'Description copiée',
ready:'Le profil est prêt à publier chez le coordinateur. Vérifiez les photos et la description une dernière fois avant l’envoi.',
missing:'Il manque encore avant la publication',
items:[
['Des photos nettes en plein jour','Au moins trois photos : le visage, le corps entier, et en jeu ou au repos, sans filtre qui change la couleur'],
['La taille et le poids approximatif','Écrivez la taille réelle, sans rapetisser l’animal sur la photo'],
['L’état de santé tel que vous le connaissez','Ce qui a été fait chez le vétérinaire et ce que vous ignorez, sans promettre une bonne santé sans examen'],
['La nourriture et les habitudes','Ce qu’il mange, où il dort, et comment il utilise son coin toilette'],
['La relation avec les gens et les animaux','Ce que vous avez vraiment essayé avec les enfants, les chats et les chiens, sans deviner le reste'],
['Les besoins particuliers en toute honnêteté','Peur, sensibilité, suivi chez le vétérinaire, ou aucun besoin particulier connu'],
['La raison de l’adoption sans exagération','Dites la vraie raison brièvement, sans histoire inventée pour attirer la pitié'],
['Un contact sûr','Chez le coordinateur ou une rencontre dans un lieu public en journée, sans numéro ni adresse de maison dans l’annonce']]},
en:{title:'Honest adoption profile builder',sub:'Build the animal description from your choices only, with no invented information. Everything stays on your device, with no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
age:'Approximate age',ageList:['Young','Adult','Senior','Age unknown'],
temp:'Temperament',temps:['Calm','Active','Social','Shy at first'],
home:'Suitable home',homes:['A calm apartment','A house with a yard','A home with other animals','A home without young children'],
warn:'Write only what you have seen yourself: do not guess age, health or temperament. If you do not know, say so. Do not put your number or exact address in the post, and keep contact with the coordinator or in a public place. Adoption with no sale and no money.',
previewT:'Description preview',
lines:function(s,t){return [t.speciesList[s.species]+' for adoption',t.age+': '+t.ageList[s.age],t.temp+': '+t.temps[s.temp],t.home+': '+t.homes[s.home],t.honest]},
honest:'This information is what the keeper has observed, and the rest is confirmed at the meeting and at the vet.',
progress:'ready',of:'of',reset:'Start again',copy:'Copy the description',copied:'Description copied',
ready:'The profile is ready to publish with the coordinator. Check the photos and description one last time before sending.',
missing:'Still missing before publishing',
items:[
['Clear photos in daylight','At least three photos: the face, the whole body, and playing or resting, with no filter that changes the colour'],
['Approximate size and weight','Write the real size, without making the animal look smaller in the photo'],
['Health state as you know it','What was done at the vet and what you do not know, with no promise of good health without an examination'],
['Food and habits','What it eats, where it sleeps, and how it uses its toilet place'],
['Relation with people and animals','What you have really tried with children, cats and dogs, without guessing the rest'],
['Special needs honestly','Fear, sensitivity, vet follow-up, or no known special need'],
['The adoption reason without exaggeration','State the real reason briefly, with no invented story to attract pity'],
['A safe contact route','With the coordinator or a meeting in a public place in daytime, with no number or home address in the post']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),age:clamp(s.age,3),temp:clamp(s.temp,3),home:clamp(s.home,3),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,age:0,temp:0,home:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="pf-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('profileBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="pf-warn">'+t.warn+'</p>'
 +'<div class="pf-grid">'
 +sel('pfSpecies',t.species,t.speciesList,state.species)
 +sel('pfAge',t.age,t.ageList,state.age)
 +sel('pfTemp',t.temp,t.temps,state.temp)
 +sel('pfHome',t.home,t.homes,state.home)
 +'</div>'
 +'<h4>'+t.previewT+'</h4><div class="pf-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="pf-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="pf-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="pf-list">'+t.items.map(function(it,i){
   return '<label class="pf-item'+(state.done[i]?' pf-done':'')+'"><input type="checkbox" data-pf="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="pf-verdict'+(n===total?' pf-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="pf-actions"><button type="button" class="btn btn-green" id="pfCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="pfReset">'+t.reset+'</button></div>'
 +'<p class="pf-msg" id="pfMsg" role="status" aria-live="polite"></p>';
 [['pfSpecies','species'],['pfAge','age'],['pfTemp','temp'],['pfHome','home']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-pf]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-pf'))]=c.checked;save();
   var idx=c.getAttribute('data-pf');render();
   var n2=host.querySelector('[data-pf="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('pfReset').addEventListener('click',function(){state={species:0,age:0,temp:0,home:0,done:[]};save();render()});
 document.getElementById('pfCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#adoption';
   var msg=document.getElementById('pfMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-adoption');if(!view||document.getElementById('profileBox'))return;
 var sec=document.createElement('section');sec.id='profileBox';sec.className='panel pf-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
