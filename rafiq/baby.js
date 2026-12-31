/* Rafiq new baby planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-baby';
var T={
ar:{title:'مخطط استقبال مولود جديد مع القط ولا الكلب',sub:'حضر حيوانك قبل ما يوصل المولود الجديد للدار، باش يبقى هادئ وآمن وما يحسش بلي تبدل كلش عليه في نهار واحد. كلش يبقى في جهازك، بلا دواء وبلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
stage:'مرحلة المولود',stages:['المولود مازال ما وصلش','المولود وصل جديد للدار','المولود بدا يحبي ويتحرك'],
tips:['قبل ما يوصل المولود هو الوقت الأحسن، عود حيوانك على الأصوات والروائح الجديدة بالتدريج وبالمكافأة','كي يوصل المولود، خلي اللقاءات الأولى قصيرة وهادئة وبعيد شوية، وما تجبرش الحيوان يقرب','كي يبدا يحبي، الخطر يتبدل، المولود هو اللي يقرب للحيوان، لازم بلاصة هروب آمنة للحيوان وباب يقدر يتسكر'],
place:'بلاصة الحيوان في الدار',places:['عندو غرفة ولا ركن خاص بيه','يشارك نفس الغرف مع العائلة','ينام في نفس غرفة النوم'],
pace:'رد فعل الحيوان عادة',paces:['هادئ ومتعود على الناس','يخاف من الأصوات والحركات المفاجئة','يحرس حوايجو ولا بلاصتو'],
warn:'هذا المخطط للتحضير والحماية برك، ماشي تشخيص وماشي دواء. ما تخليش المولود ولا الطفل الصغير وحدو مع الحيوان أبدا، حتى لو كان هادئ. ما تعاقبش الحيوان إذا خاف ولا هرب، عطيه بلاصة آمنة يبعد ليها. إذا شفت عدوانية ولا خوف كبير ما ينقصش، روح للبيطري ولا مختص سلوك الحيوانات.',
previewT:'معاينة خطة الاستقبال',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة الاستقبال',copied:'تنسخت خطة الاستقبال',
ready:'الخطة حاضرة. اللقاءات الأولى تكون قصيرة وهادئة ومعاك دايما، وبلاصة الحيوان الآمنة تبقى محترمة.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['فحص عند البيطري قبل وصول المولود','تلقيح وطفيليات وصحة عامة عند البيطري، هو اللي يقرر واش يحتاج، بلا دواء من عندك'],
['تعويد بالتدريج على الأصوات الجديدة','أصوات مولود خفيفة من بعيد مع مكافأة، وزيد في القوة غير كي يبقى هادئ'],
['رائحة المولود قبل اللقاء','حوايج فيها رائحة المولود تخلي الحيوان يشمها بهدوء وهو بعيد، بلا إجبار'],
['بلاصة هروب آمنة للحيوان','ركن عالي ولا غرفة يقدر يروح ليها وحدو، والطفل ما يتبعوش ليها أبدا'],
['الأكل والرمل بعيد على المولود','صحون الأكل والماء وصندوق الرمل في بلاصة ما يوصلهاش الطفل كي يبدا يحبي'],
['الروتين يبقى قريب من العادة','أوقات الأكل واللعب والخرجة ما تتبدلش كامل في نهار واحد، التبديل المفاجئ يخوفو'],
['نوم منفصل وآمن','المولود ينام في سريره وحدو، والحيوان ما ينامش معاه في نفس السرير أبدا'],
['العائلة كامل متفقة على القواعد','حتى واحد ما يخلي الطفل وحدو مع الحيوان، وحتى واحد ما يجبر الحيوان يقرب ولا يتصور مع المولود']]},
fr:{title:'Planificateur d’arrivée d’un nouveau-né avec votre animal',sub:'Préparez votre animal avant l’arrivée du nouveau-né à la maison, pour qu’il reste calme et en sécurité sans que tout change pour lui en un seul jour. Tout reste sur votre appareil, sans médicament, sans numéro et sans adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
stage:'Étape du nouveau-né',stages:['Le nouveau-né n’est pas encore arrivé','Le nouveau-né vient d’arriver à la maison','Le bébé commence à ramper et à bouger'],
tips:['Avant l’arrivée du nouveau-né, c’est le meilleur moment, habituez votre animal aux nouveaux bruits et odeurs progressivement avec des récompenses','Quand le nouveau-né arrive, gardez les premières rencontres courtes et calmes, à distance, sans forcer l’animal à approcher','Quand le bébé rampe, le risque change, c’est le bébé qui approche l’animal, il faut une retraite sûre pour l’animal et une porte qui peut se fermer'],
place:'Place de l’animal dans la maison',places:['Il a sa propre pièce ou son coin','Il partage les mêmes pièces que la famille','Il dort dans la même chambre'],
pace:'Réaction habituelle de l’animal',paces:['Calme et habitué aux gens','Il craint les bruits et les mouvements brusques','Il garde ses affaires ou sa place'],
warn:'Ce plan sert seulement à préparer et protéger, ce n’est ni un diagnostic ni un médicament. Ne laissez jamais le nouveau-né ou le petit enfant seul avec l’animal, même s’il est calme. Ne punissez pas l’animal s’il a peur ou s’éloigne, donnez-lui un endroit sûr où se retirer. Si vous voyez une agressivité ou une grande peur qui ne diminue pas, allez chez le vétérinaire ou un spécialiste du comportement animal.',
previewT:'Aperçu du plan d’accueil',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan d’accueil',copied:'Plan d’accueil copié',
ready:'Le plan est prêt. Les premières rencontres seront courtes et calmes, toujours avec vous, et la retraite sûre de l’animal reste respectée.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Visite chez le vétérinaire avant l’arrivée','Vaccination, parasites et santé générale chez le vétérinaire, c’est lui qui décide de ce qu’il faut, sans médicament de votre part'],
['Habituation progressive aux nouveaux bruits','Bruits de nouveau-né légers, de loin, avec récompense, et augmentez seulement s’il reste calme'],
['Odeur du nouveau-né avant la rencontre','Des affaires portant l’odeur du nouveau-né à renifler calmement, à distance, sans forcer'],
['Retraite sûre pour l’animal','Un coin en hauteur ou une pièce où il peut aller seul, et l’enfant ne le suit jamais là'],
['Nourriture et litière loin du bébé','Gamelles d’eau et de nourriture et bac à litière dans un endroit inaccessible quand le bébé rampe'],
['Routine proche de l’habitude','Heures de repas, de jeu et de sortie ne changent pas toutes en un seul jour, le changement brusque l’effraie'],
['Sommeil séparé et sûr','Le nouveau-né dort seul dans son lit, et l’animal ne dort jamais dans le même lit que lui'],
['Toute la famille d’accord sur les règles','Personne ne laisse l’enfant seul avec l’animal, et personne ne force l’animal à approcher ou à poser avec le nouveau-né']]},
en:{title:'New baby planner with your cat or dog',sub:'Prepare your animal before the newborn arrives home, so they stay calm and safe without everything changing for them in one single day. Everything stays on your device, with no medicine, no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
stage:'Newborn stage',stages:['The newborn has not arrived yet','The newborn has just arrived home','The baby is starting to crawl and move'],
tips:['Before the newborn arrives is the best time, get your animal used to new sounds and smells gradually with rewards','When the newborn arrives, keep the first meetings short and calm, at a distance, and do not force the animal to come closer','When the baby crawls, the risk changes, the baby is the one approaching the animal, so the animal needs a safe retreat and a door that can close'],
place:'The animal place in the home',places:['They have their own room or corner','They share the same rooms as the family','They sleep in the same bedroom'],
pace:'Usual animal reaction',paces:['Calm and used to people','Afraid of sounds and sudden movements','Guards their things or their place'],
warn:'This plan is only for preparation and protection, it is not a diagnosis and not medicine. Never leave the newborn or small child alone with the animal, even if they are calm. Do not punish the animal if they are afraid or move away, give them a safe place to retreat to. If you see aggression or great fear that does not lessen, go to the vet or an animal behaviour specialist.',
previewT:'Welcome plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the welcome plan',copied:'Welcome plan copied',
ready:'The plan is ready. The first meetings will be short and calm, always with you, and the animal safe retreat stays respected.',
missing:'Still missing before finishing the plan',
items:[
['Vet check before the newborn arrives','Vaccination, parasites and general health at the vet, they decide what is needed, with no medicine from you'],
['Gradual habit to new sounds','Soft newborn sounds from far with a reward, and raise them only while they stay calm'],
['Newborn smell before meeting','Things carrying the newborn smell to sniff calmly, at a distance, with no forcing'],
['Safe retreat for the animal','A high corner or a room they can go to alone, and the child never follows them there'],
['Food and litter far from the baby','Food and water bowls and the litter box in a place the baby cannot reach when crawling'],
['Routine stays close to usual','Meal, play and outing times do not all change in one single day, sudden change frightens them'],
['Separate and safe sleep','The newborn sleeps alone in their own bed, and the animal never sleeps in the same bed'],
['Whole family agrees on the rules','Nobody leaves the child alone with the animal, and nobody forces the animal to approach or pose with the newborn']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="bb-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('babyBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="bb-warn">'+t.warn+'</p>'
 +'<div class="bb-grid">'
 +sel('bbSpecies',t.species,t.speciesList,state.species)
 +sel('bbStage',t.stage,t.stages,state.stage)
 +sel('bbPlace',t.place,t.places,state.place)
 +sel('bbPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="bb-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="bb-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="bb-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="bb-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="bb-list">'+t.items.map(function(it,i){
   return '<label class="bb-item'+(state.done[i]?' bb-done':'')+'"><input type="checkbox" data-bb="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="bb-verdict'+(n===total?' bb-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="bb-actions"><button type="button" class="btn btn-green" id="bbCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="bbReset">'+t.reset+'</button></div>'
 +'<p class="bb-msg" id="bbMsg" role="status" aria-live="polite"></p>';
 [['bbSpecies','species'],['bbStage','stage'],['bbPlace','place'],['bbPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-bb]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-bb'))]=c.checked;save();
   var idx=c.getAttribute('data-bb');render();
   var n2=host.querySelector('[data-bb="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('bbReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('bbCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('bbMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('babyBox'))return;
 var sec=document.createElement('section');sec.id='babyBox';sec.className='panel bb-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
