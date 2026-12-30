/* Rafiq safe play and enrichment planner. Local only, no phone, no exact address, no money, no diagnosis, no medicine. */
(function(){
'use strict';
var KEY='rafiq-play';
var T={
ar:{title:'مخطط اللعب والتحفيز الآمن',sub:'حضر لعب يومي آمن يشغل عقل القط ولا الكلب ويقلل الملل والتخريب. كلش يبقى في جهازك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
age:'العمر',ageList:['صغير','بالغ','كبير في السن'],
place:'بلاصة اللعب',places:['داخل الدار','حوش آمن مسكر','برا بمقود'],
pace:'إيقاع الحصص',paces:['قصيرة ومتكررة','مرة طويلة في النهار','حسب طاقتو'],
tips:['صغير: حصص قصيرة بزاف مع راحة ونوم بيناتهم. لعب خفيف يعلمو بلا ما يتعب، وحبس كي يبدا يعض ولا يخربش من الحماس.',
'بالغ: بدل الألعاب كل يومين ولا ثلاثة باش ما يملش، وخلي حصة لعب قبل الأكل ولا قبل النوم باش يفرغ طاقتو بهدوء.',
'كبير في السن: لعب هادئ وقصير على فراش طري، بلا قفز وبلا جري قوي. إذا تعب ولا تنفس بصعوبة حبس وخليه يرتاح، واسأل البيطري.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'خطة اللعب حاضرة. العب معاه بهدوء كل نهار وخليه يختار يكمل ولا يرتاح.',
missing:'مازال ناقص قبل اللعب',
warn:'اللعب بلا عقاب وبلا إجبار: ما تضربش وما تصرخش، وإذا خاف ولا هرب خليه على راحتو. الألعاب بالخيوط والأجزاء الصغيرة تبقى تحت عينيك وتتخبى بعد اللعب. العدوانية ولا الخوف الشديد ولا تبدل مفاجئ في السلوك يحتاج بيطري، وما تعطي حتى دواء من عندك.',
items:[
['ألعاب تتبدل وما تبقاش ديما','خبي نص الألعاب وبدلهم كل يومين ولا ثلاثة، الجديد في عينيه يشغل عقلو أكثر'],
['لعبة بحث على الأكل','خبي حبات أكل قليلة في علبة ولا قماشة وخليه يشم ويلقى، بلا ما تزيد كمية الأكل اليومية'],
['لعبة صيد ولا مطاردة آمنة','عصا بريشة للقط ولا كرة للكلب، وخليه يمسك اللعبة في الأخير باش يحس بالنجاح'],
['بلاصة خدش ولا مضغ مناسبة','عمود خدش للقط ولا لعبة مضغ قوية للكلب، باش يحمي الأثاث والأحذية'],
['حصص قصيرة وحبس قبل التعب','حبس وانتو مازال فرحانين، قبل ما يولي العض والخربشة من كثرة الحماس'],
['مراقبة الخيوط والأجزاء الصغيرة','الخيوط والبلاستيك والأجزاء اللي تتبلع خطيرة: العب بيهم تحت عينيك وخبيهم بعدها'],
['ماء وراحة بعد اللعب','ماء نظيف قريب وبلاصة هادئة يرتاح فيها، خاصة في السخونية'],
['ملاحظة واش يعجبو','اكتب الألعاب اللي يحبها واللي يخاف منها، وبدل الخطة على حسابو ماشي على حسابك']]},
fr:{title:'Planificateur de jeu et d’enrichissement sûr',sub:'Préparez un jeu quotidien sûr qui occupe l’esprit du chat ou du chien et réduit l’ennui et les dégâts. Tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
age:'Âge',ageList:['Jeune','Adulte','Âgé'],
place:'Lieu de jeu',places:['À l’intérieur','Cour sûre et fermée','Dehors en laisse'],
pace:'Rythme des séances',paces:['Courtes et répétées','Une longue par jour','Selon son énergie'],
tips:['Jeune : des séances très courtes avec repos et sommeil entre elles. Un jeu léger lui apprend sans le fatiguer ; arrêtez quand l’excitation le fait mordre ou griffer.',
'Adulte : changez les jouets tous les deux ou trois jours pour éviter l’ennui, et gardez une séance avant le repas ou le coucher pour dépenser son énergie calmement.',
'Âgé : un jeu calme et court sur un couchage doux, sans sauts ni course forte. S’il fatigue ou respire difficilement, arrêtez, laissez-le se reposer et demandez au vétérinaire.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Le plan de jeu est prêt. Jouez calmement chaque jour et laissez-le choisir de continuer ou de se reposer.',
missing:'Il manque encore avant le jeu',
warn:'Le jeu se fait sans punition ni contrainte : ne frappez pas, ne criez pas, et s’il a peur ou s’enfuit, laissez-le tranquille. Les jouets à ficelle et les petites pièces restent sous vos yeux et se rangent après le jeu. L’agressivité, une peur forte ou un changement soudain de comportement demandent un vétérinaire, sans donner de médicament vous-même.',
items:[
['Des jouets qui tournent','Rangez la moitié des jouets et changez-les tous les deux ou trois jours : la nouveauté occupe davantage son esprit'],
['Un jeu de recherche de nourriture','Cachez quelques croquettes dans une boîte ou un tissu et laissez-le flairer et trouver, sans augmenter sa ration du jour'],
['Une chasse ou poursuite sûre','Canne à plume pour le chat ou balle pour le chien, en le laissant attraper le jouet à la fin pour le sentiment de réussite'],
['Un endroit adapté pour griffer ou mâcher','Griffoir pour le chat ou jouet à mâcher solide pour le chien, pour protéger meubles et chaussures'],
['Des séances courtes, arrêt avant la fatigue','Arrêtez pendant que le plaisir est encore là, avant que l’excitation ne devienne morsures et griffures'],
['Surveiller ficelles et petites pièces','Ficelles, plastique et pièces avalables sont dangereux : jouez sous vos yeux et rangez-les ensuite'],
['Eau et repos après le jeu','Eau propre à proximité et endroit calme pour se reposer, surtout quand il fait chaud'],
['Noter ce qu’il aime','Écrivez les jouets qu’il aime et ceux qui lui font peur, et adaptez le plan à lui, pas à vous']]},
en:{title:'Safe play and enrichment planner',sub:'Prepare safe daily play that occupies a cat or dog mind and reduces boredom and damage. Everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
age:'Age',ageList:['Young','Adult','Senior'],
place:'Play place',places:['Indoors','Safe closed yard','Outside on a lead'],
pace:'Session pace',paces:['Short and repeated','One long session a day','By its energy'],
tips:['Young: very short sessions with rest and sleep between them. Light play teaches without tiring; stop when excitement turns into biting or scratching.',
'Adult: rotate toys every two or three days to prevent boredom, and keep a session before food or bedtime so energy is spent calmly.',
'Senior: calm, short play on soft bedding, with no jumping or hard running. If it tires or breathes with difficulty, stop, let it rest and ask the vet.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'The play plan is ready. Play calmly every day and let it choose whether to continue or rest.',
missing:'Still missing before play',
warn:'Play means no punishment and no forcing: do not hit or shout, and if it is scared or runs away, leave it in peace. String toys and small parts stay under your eyes and are put away after play. Aggression, strong fear or a sudden behaviour change needs a vet, and never give any medicine yourself.',
items:[
['Toys that rotate','Put half the toys away and swap them every two or three days: novelty occupies its mind more'],
['A food-search game','Hide a few pieces of food in a box or cloth and let it sniff and find them, without increasing the daily amount'],
['A safe hunt or chase','A feather wand for a cat or a ball for a dog, letting it catch the toy at the end for the feeling of success'],
['A suitable scratching or chewing place','A scratching post for a cat or a strong chew toy for a dog, to protect furniture and shoes'],
['Short sessions, stop before tiredness','Stop while the fun is still there, before excitement becomes biting and scratching'],
['Watch strings and small parts','Strings, plastic and swallowable parts are dangerous: play under your eyes and put them away afterwards'],
['Water and rest after play','Clean water nearby and a calm place to rest, especially in hot weather'],
['Note what it likes','Write down the toys it loves and the ones it fears, and adapt the plan to it, not to you']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),age:clamp(s.age,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,age:1,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="pl-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('playBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="pl-warn">'+t.warn+'</p>'
 +'<div class="pl-grid">'
 +sel('plSpecies',t.species,t.speciesList,state.species)
 +sel('plAge',t.age,t.ageList,state.age)
 +sel('plPlace',t.place,t.places,state.place)
 +sel('plPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="pl-tip" aria-live="polite">'+esc(t.tips[state.age])+'</p>'
 +'<div class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="pl-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="pl-list">'+t.items.map(function(it,i){
   return '<label class="pl-item'+(state.done[i]?' pl-done':'')+'"><input type="checkbox" data-pl="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="pl-verdict'+(n===total?' pl-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="pl-actions"><button type="button" class="btn btn-green" id="plCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="plReset">'+t.reset+'</button></div>'
 +'<p class="pl-msg" id="plMsg" role="status" aria-live="polite"></p>';
 [['plSpecies','species'],['plPlace','place'],['plPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('plAge').addEventListener('change',function(e){state.age=Number(e.target.value);save();render();var s=document.getElementById('plAge');if(s)s.focus()});
 host.querySelectorAll('[data-pl]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-pl'))]=c.checked;save();
   var idx=c.getAttribute('data-pl');render();
   var n2=host.querySelector('[data-pl="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('plReset').addEventListener('click',function(){state={species:0,age:1,place:0,pace:0,done:[]};save();render()});
 document.getElementById('plCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.age+': '+t.ageList[state.age],
     t.place+': '+t.places[state.place],
     t.pace+': '+t.paces[state.pace],'',
     t.tips[state.age],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#behaviour']);
   var txt=lines.join('\n'),msg=document.getElementById('plMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('playBox'))return;
 var sec=document.createElement('section');sec.id='playBox';sec.className='panel pl-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
