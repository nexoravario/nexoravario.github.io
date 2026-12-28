/* Rafiq food-safety checker: general information only, never a diagnosis.
   Local only: the search never leaves the device. */
(function(){
'use strict';
var T={
ar:{title:'هل هذا الأكل آمن؟',sub:'ابحث قبل ما تعطي. هذي معلومات عامة برك، ماشي تشخيص ولا دواء. إذا كلاه الحيوان وتشك، اتصل بالبيطري ذرك وما تستناش الأعراض.',search:'ابحث على أكل',ph:'مثال: شوكولاتة، بصل، عنب',species:'النوع',both:'قط وكلب',cat:'قط',dog:'كلب',all:'الكل',danger:'خطر: ما تعطيهش',caution:'بحذر وبكمية صغيرة',safe:'آمن عموما باعتدال',none:'ما لقينا حتى نتيجة. إذا ما عرفتش، ما تعطيهش واسأل بيطري.',count:'نتيجة'},
fr:{title:'Cet aliment est-il sûr ?',sub:'Cherchez avant de donner. Informations générales seulement, ni diagnostic ni médicament. Si l’animal en a mangé et que vous doutez, appelez un vétérinaire maintenant sans attendre les symptômes.',search:'Chercher un aliment',ph:'Exemple : chocolat, oignon, raisin',species:'Espèce',both:'Chat et chien',cat:'Chat',dog:'Chien',all:'Tous',danger:'Danger : ne pas donner',caution:'Avec prudence, petite quantité',safe:'Généralement sûr, avec modération',none:'Aucun résultat. En cas de doute, ne donnez pas et demandez à un vétérinaire.',count:'résultats'},
en:{title:'Is this food safe?',sub:'Search before you share. General information only, not a diagnosis or medicine advice. If the animal ate it and you are unsure, call a vet now and do not wait for symptoms.',search:'Search a food',ph:'Example: chocolate, onion, grapes',species:'Species',both:'Cat and dog',cat:'Cat',dog:'Dog',all:'All',danger:'Danger: do not give',caution:'Caution, small amounts only',safe:'Generally safe in moderation',none:'No match. If you are unsure, do not give it and ask a vet.',count:'results'}};
/* level: danger | caution | safe ; sp: both | cat | dog */
var ITEMS=[
['danger','both',{ar:'الشوكولاتة والكاكاو',fr:'Chocolat et cacao',en:'Chocolate and cocoa'},{ar:'فيها مادة سامة للقلب والأعصاب، والخطر يكبر مع الشوكولاتة الداكنة',fr:'Toxique pour le cœur et les nerfs, pire en chocolat noir',en:'Toxic to heart and nerves, worse in dark chocolate'}],
['danger','both',{ar:'البصل والثوم والكراث',fr:'Oignon, ail et poireau',en:'Onion, garlic and leek'},{ar:'يضر كريات الدم حتى مطبوخا أو بودرة',fr:'Abîme les globules rouges, même cuit ou en poudre',en:'Damages red blood cells, even cooked or powdered'}],
['danger','both',{ar:'العنب والزبيب',fr:'Raisin et raisins secs',en:'Grapes and raisins'},{ar:'يقدر يضر الكلى بلا كمية آمنة معروفة',fr:'Peut abîmer les reins, aucune quantité sûre connue',en:'Can damage kidneys, no known safe amount'}],
['danger','dog',{ar:'المحلي إكسيليتول',fr:'Édulcorant xylitol',en:'Xylitol sweetener'},{ar:'في بعض العلك والحلويات، يهبط سكر الدم بسرعة عند الكلب',fr:'Dans certains chewing-gums et bonbons, chute rapide du sucre chez le chien',en:'In some gum and sweets, drops a dog’s blood sugar fast'}],
['danger','both',{ar:'العظام المطبوخة',fr:'Os cuits',en:'Cooked bones'},{ar:'تتكسر شظايا حادة تجرح الفم والأمعاء',fr:'Se brisent en éclats qui blessent bouche et intestins',en:'Splinter into sharp pieces that injure mouth and gut'}],
['danger','both',{ar:'الكحول والعجين النيء بالخميرة',fr:'Alcool et pâte crue à la levure',en:'Alcohol and raw yeast dough'},{ar:'تسمم وانتفاخ خطير، ما تخليهش في المتناول',fr:'Intoxication et gonflement graves, à tenir hors de portée',en:'Poisoning and dangerous bloating, keep out of reach'}],
['danger','both',{ar:'القهوة والشاي ومشروبات الطاقة',fr:'Café, thé et boissons énergisantes',en:'Coffee, tea and energy drinks'},{ar:'الكافيين يضر القلب والأعصاب',fr:'La caféine nuit au cœur et aux nerfs',en:'Caffeine harms heart and nerves'}],
['danger','dog',{ar:'جوز المكاديميا',fr:'Noix de macadamia',en:'Macadamia nuts'},{ar:'ضعف ورعشة عند الكلب حتى بكمية صغيرة',fr:'Faiblesse et tremblements chez le chien, même en petite quantité',en:'Weakness and tremors in dogs, even in small amounts'}],
['caution','both',{ar:'الحليب ومشتقاته',fr:'Lait et produits laitiers',en:'Milk and dairy'},{ar:'بزاف حيوانات ما تهضمش اللاكتوز، إسهال وغازات',fr:'Beaucoup d’animaux digèrent mal le lactose',en:'Many animals cannot digest lactose well'}],
['caution','cat',{ar:'التونة المعلبة للبشر',fr:'Thon en boîte pour humains',en:'Canned tuna for humans'},{ar:'ماشي غذاء كامل، والملح والزيت يضروا مع التكرار',fr:'Pas un aliment complet, sel et huile nuisent à la longue',en:'Not a complete food, salt and oil harm over time'}],
['caution','both',{ar:'البيض واللحم النيء',fr:'Œuf et viande crus',en:'Raw egg and raw meat'},{ar:'خطر جراثيم ليك وللحيوان، الطبخ بلا ملح وتوابل أأمن',fr:'Risque de bactéries, cuit sans sel ni épices est plus sûr',en:'Bacteria risk for you and the animal, plain cooked is safer'}],
['caution','both',{ar:'الأكل المالح والمتبل والمقلي',fr:'Aliments salés, épicés et frits',en:'Salty, spiced and fried food'},{ar:'ملح ودهون زايدة تضر الكلى والبنكرياس',fr:'Excès de sel et de gras, reins et pancréas en danger',en:'Extra salt and fat strain kidneys and pancreas'}],
['caution','both',{ar:'بذور التفاح ونوى الفواكه',fr:'Pépins de pomme et noyaux',en:'Apple seeds and fruit pits'},{ar:'نحي البذور والنوى قبل ما تعطي الفاكهة',fr:'Retirez pépins et noyaux avant de donner le fruit',en:'Remove seeds and pits before sharing fruit'}],
['safe','both',{ar:'دجاج مطبوخ بلا عظم وبلا جلد',fr:'Poulet cuit sans os ni peau',en:'Plain cooked chicken, no bone or skin'},{ar:'بلا ملح وتوابل وبكمية معتدلة',fr:'Sans sel ni épices, en quantité modérée',en:'No salt or spices, in moderation'}],
['safe','both',{ar:'الجزر واليقطين المطبوخ',fr:'Carotte et courge cuites',en:'Cooked carrot and pumpkin'},{ar:'قطع صغيرة طرية، مفيدة للهضم باعتدال',fr:'Petits morceaux tendres, bons pour la digestion',en:'Small soft pieces, gentle on digestion'}],
['safe','both',{ar:'الأرز الأبيض المطبوخ',fr:'Riz blanc cuit',en:'Cooked white rice'},{ar:'بلا ملح، كمية صغيرة مع الأكل المعتاد',fr:'Sans sel, petite quantité avec le repas habituel',en:'Unsalted, a small amount with the usual meal'}],
['safe','dog',{ar:'شرائح التفاح بلا بذور',fr:'Tranches de pomme sans pépins',en:'Apple slices without seeds'},{ar:'حلوى خفيفة للكلب باعتدال',fr:'Petite friandise pour chien, avec modération',en:'A light dog treat in moderation'}],
['safe','both',{ar:'الماء النظيف',fr:'Eau propre',en:'Clean water'},{ar:'ديما متوفر ويتبدل كل يوم',fr:'Toujours disponible et changée chaque jour',en:'Always available and changed daily'}]];
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
var state={q:'',sp:'all'};
function render(){
 var t=T[lang()],host=document.getElementById('foodSafe');
 if(!host)return;
 var list=ITEMS.filter(function(it){
  if(state.sp!=='all'&&it[1]!=='both'&&it[1]!==state.sp)return false;
  if(!state.q)return true;
  var hay=norm(it[2].ar+' '+it[2].fr+' '+it[2].en);
  return hay.indexOf(norm(state.q))>-1;
 });
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<div class="fs-tools"><label><span>'+t.search+'</span><input id="fsQ" type="search" autocomplete="off" placeholder="'+t.ph+'"></label>'
 +'<label><span>'+t.species+'</span><select id="fsSp"><option value="all">'+t.all+'</option><option value="cat">'+t.cat+'</option><option value="dog">'+t.dog+'</option></select></label></div>'
 +'<p class="fs-count" aria-live="polite">'+list.length+' '+t.count+'</p>'
 +(list.length?'<div class="fs-grid">'+list.map(function(it){
   return '<article class="fs-card fs-'+it[0]+'"><span class="fs-badge">'+t[it[0]]+'</span><h4>'+it[2][lang()]+'</h4><p class="fs-sp">'+t[it[1]]+'</p><p>'+it[3][lang()]+'</p></article>';
 }).join('')+'</div>':'<div class="empty">'+t.none+'</div>');
 var q=document.getElementById('fsQ'),sp=document.getElementById('fsSp');
 q.value=state.q;sp.value=state.sp;
 q.addEventListener('input',function(){var pos=q.selectionStart;state.q=q.value;render();var n=document.getElementById('fsQ');n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}});
 sp.addEventListener('change',function(){state.sp=sp.value;render()});
}
function init(){
 var view=document.getElementById('view-food');if(!view||document.getElementById('foodSafe'))return;
 var sec=document.createElement('section');sec.id='foodSafe';sec.className='panel fs-panel';
 var grid=document.getElementById('foodGrid');
 if(grid&&grid.nextSibling)view.insertBefore(sec,grid.nextSibling);else view.appendChild(sec);
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
