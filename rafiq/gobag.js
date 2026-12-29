/* Rafiq emergency go-bag planner. Local only, no phone, no exact address, no money, no diagnosis. */
(function(){
'use strict';
var KEY='rafiq-gobag';
var T={
ar:{title:'حقيبة طوارئ الحيوان',sub:'جهز حقيبة خفيفة من قبل باش تخرج بالحيوان بسرعة وبلا فوضى إذا صرات فيضانات ولا حريق ولا زلزال ولا انقطاع طويل. كلش يبقى في جهازك برك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
scenario:'الحالة اللي تجهز ليها',scenarios:['فيضانات ومطر قوي','حريق ولا دخان','زلزال ولا خروج سريع'],
place:'بلاصة الحقيبة',places:['قريب من الباب','في غرفة النوم','في السيارة في الظل'],
pace:'كل قداش تراجع الحقيبة',paces:['كل شهر','كل ثلاثة شهور','قبل الشتاء وقبل الصيف'],
tips:['الفيضانات: الحقيبة في بلاصة عالية وجافة، والأكل والماء في أكياس تغلق مليح، وما تعبرش ماء جاري بالحيوان في يدك.',
'الحريق والدخان: الخروج بسرعة هو الأول، ما ترجعش للداخل على جال الحقيبة، وخلي الحامل قريب من الباب ماشي في غرفة بعيدة.',
'الزلزال والخروج السريع: الحذاء والمصباح قريب منك، والحامل يفتح ويغلق بسرعة، واتفق مع العائلة على بلاصة لقاء عامة من قبل.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. الحقيبة جاهزة، وعاود راجعها في الوقت اللي اخترتو وبدل الماء والأكل قبل ما يفسدو.',
missing:'مازال ناقص في القائمة',
warn:'سلامة الناس أولا: ما تأخرش الخروج وما ترجعش لبلاصة خطيرة على جال الحقيبة. ما تخليش الحيوان مربوط وحدو، وما تعطيه حتى دواء من عندك، وما تحطش دراهم ولا وثائق أصلية في الحقيبة. إذا تعب الحيوان ولا تجرح، روح لأقرب بيطري مباشرة.',
items:[
['حامل سليم قريب','حامل يغلق مليح ومهوى، والحيوان متعود يدخل ليه بلا خوف ولا قوة'],
['ماء وأكل لثلاثة أيام','ماء نظيف في قارورة مغلقة وأكل جاف معلب، وتاريخ الصلاحية يتراجع كل مرة'],
['صحون خفيفة وملعقة','صحون خفيفة للماء والأكل ما تتكسرش، في كيس نظيف وحدها'],
['بطانية وقماش فيه الريحة','بطانية نظيفة وقماش من الدار فيه ريحة مألوفة باش يهدأ الحيوان في بلاصة جديدة'],
['مقود وصدرية احتياط','مقود وصدرية على قياس الحيوان، حتى للقط، باش ما يهربش وقت الخروج'],
['أكياس نظافة ورمل صغير','أكياس للنفايات ومناديل، وللقط كمية صغيرة من الرمل في كيس يغلق مليح'],
['صورة وبطاقة بيطرية منسوخة','صورة واضحة للحيوان ونسخة من بطاقة التلقيح في كيس ضد الماء، بلا عنوان دارك'],
['مصباح ولعبة مألوفة','مصباح صغير ببطارية سليمة ولعبة يعرفها الحيوان، بلا حاجات صغيرة يقدر يبلعها']]},
fr:{title:'Sac d’urgence de l’animal',sub:'Préparez à l’avance un sac léger pour partir vite avec l’animal, sans panique, en cas d’inondation, d’incendie, de séisme ou de longue coupure. Tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
scenario:'Situation préparée',scenarios:['Inondation et forte pluie','Incendie ou fumée','Séisme ou départ rapide'],
place:'Place du sac',places:['Près de la porte','Dans la chambre','Dans la voiture à l’ombre'],
pace:'Fréquence de révision du sac',paces:['Chaque mois','Tous les trois mois','Avant l’hiver et avant l’été'],
tips:['Inondation : sac en hauteur et au sec, nourriture et eau dans des sacs bien fermés, et ne traversez jamais une eau courante avec l’animal dans les bras.',
'Incendie et fumée : partir vite passe d’abord, ne rentrez jamais pour le sac, et gardez la caisse près de la porte, pas dans une pièce éloignée.',
'Séisme et départ rapide : chaussures et lampe près de vous, caisse qui s’ouvre et se ferme vite, et un lieu de rendez-vous public convenu en famille à l’avance.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Le sac est prêt, révisez-le au rythme choisi et remplacez l’eau et la nourriture avant leur date limite.',
missing:'Il manque encore dans la liste',
warn:'La sécurité des personnes d’abord : ne retardez pas le départ et ne retournez jamais dans un endroit dangereux pour le sac. Ne laissez pas l’animal attaché seul, ne donnez aucun médicament de vous-même, et ne mettez ni argent ni documents originaux dans le sac. Si l’animal est blessé ou malade, allez directement chez le vétérinaire le plus proche.',
items:[
['Caisse solide à portée','Caisse qui ferme bien et ventilée, à laquelle l’animal est habitué sans peur ni force'],
['Eau et nourriture pour trois jours','Eau propre en bouteille fermée et nourriture sèche emballée, dates vérifiées à chaque révision'],
['Gamelles légères et cuillère','Gamelles légères incassables pour l’eau et la nourriture, dans un sac propre à part'],
['Couverture et tissu familier','Couverture propre et tissu de la maison avec une odeur familière pour calmer l’animal ailleurs'],
['Laisse et harnais de secours','Laisse et harnais à la taille de l’animal, même pour un chat, pour éviter les fuites au départ'],
['Sacs d’hygiène et un peu de litière','Sacs pour déchets et lingettes, et pour le chat un peu de litière dans un sac bien fermé'],
['Photo et copie du carnet vétérinaire','Photo claire de l’animal et copie du carnet de vaccination dans un sac étanche, sans votre adresse'],
['Lampe et jouet familier','Petite lampe avec pile en bon état et jouet connu de l’animal, sans petits objets à avaler']]},
en:{title:'Animal emergency go-bag',sub:'Prepare a light bag in advance so you can leave quickly with your animal, without panic, in a flood, fire, earthquake or long power cut. Everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
scenario:'Situation you are preparing for',scenarios:['Flood and heavy rain','Fire or smoke','Earthquake or fast exit'],
place:'Where the bag stays',places:['Near the door','In the bedroom','In the car in the shade'],
pace:'How often to check the bag',paces:['Every month','Every three months','Before winter and before summer'],
tips:['Flood: keep the bag high and dry, food and water in well-sealed bags, and never cross flowing water carrying the animal.',
'Fire and smoke: leaving fast comes first, never go back inside for the bag, and keep the carrier near the door, not in a far room.',
'Earthquake and fast exit: shoes and a torch near you, a carrier that opens and closes quickly, and a public family meeting place agreed in advance.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. The bag is ready; check it at the pace you chose and replace water and food before their expiry dates.',
missing:'Still missing from the checklist',
warn:'People’s safety first: do not delay leaving and never return to a dangerous place for the bag. Do not leave the animal tied up alone, do not give any medicine yourself, and do not put money or original documents in the bag. If the animal is hurt or unwell, go straight to the nearest vet.',
items:[
['Sound carrier within reach','A well-closing ventilated carrier the animal is used to entering without fear or force'],
['Water and food for three days','Clean water in a sealed bottle and packaged dry food, with expiry dates checked every time'],
['Light bowls and a spoon','Light unbreakable bowls for water and food, in a clean bag of their own'],
['Blanket and familiar-smell cloth','A clean blanket and a cloth from home with a familiar smell to calm the animal in a new place'],
['Spare lead and harness','A lead and harness fitted to the animal, even for a cat, so it cannot escape while leaving'],
['Hygiene bags and a little litter','Waste bags and wipes, and for a cat a little litter in a well-sealed bag'],
['Photo and copied vet card','A clear photo of the animal and a copy of the vaccination card in a waterproof bag, with no home address'],
['Torch and familiar toy','A small torch with a good battery and a toy the animal knows, with no small parts it can swallow']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),scenario:clamp(s.scenario,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,scenario:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="gb-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('gobagBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="gb-warn">'+t.warn+'</p>'
 +'<div class="gb-grid">'
 +sel('gbSpecies',t.species,t.speciesList,state.species)
 +sel('gbScenario',t.scenario,t.scenarios,state.scenario)
 +sel('gbPlace',t.place,t.places,state.place)
 +sel('gbPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="gb-tip" aria-live="polite">'+esc(t.tips[state.scenario])+'</p>'
 +'<div class="gb-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="gb-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="gb-list">'+t.items.map(function(it,i){
   return '<label class="gb-item'+(state.done[i]?' gb-done':'')+'"><input type="checkbox" data-gb="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="gb-verdict'+(n===total?' gb-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="gb-actions"><button type="button" class="btn btn-green" id="gbCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="gbReset">'+t.reset+'</button></div>'
 +'<p class="gb-msg" id="gbMsg" role="status" aria-live="polite"></p>';
 [['gbSpecies','species'],['gbPlace','place'],['gbPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('gbScenario').addEventListener('change',function(e){state.scenario=Number(e.target.value);save();render();var s=document.getElementById('gbScenario');if(s)s.focus()});
 host.querySelectorAll('[data-gb]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-gb'))]=c.checked;save();
   var idx=c.getAttribute('data-gb');render();
   var n2=host.querySelector('[data-gb="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('gbReset').addEventListener('click',function(){state={species:0,scenario:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('gbCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.scenario+': '+t.scenarios[state.scenario],
     t.place+': '+t.places[state.place],
     t.pace+': '+t.paces[state.pace],'',
     t.tips[state.scenario],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#rescue']);
   var txt=lines.join('\n'),msg=document.getElementById('gbMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-rescue');if(!view||document.getElementById('gobagBox'))return;
 var sec=document.createElement('section');sec.id='gobagBox';sec.className='panel gb-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
