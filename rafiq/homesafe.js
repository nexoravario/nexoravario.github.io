/* Rafiq home safety checker. Local only, no phone, no exact address, no money, no diagnosis. */
(function(){
'use strict';
var KEY='rafiq-homesafe';
var T={
ar:{title:'فحص أمان الدار للحيوان',sub:'دور في دارك بعين الحيوان قبل ما يدخل ولا وهو عايش معاك: نوافذ وخيوط ومواد تنظيف وحاجات صغيرة تقدر تضرو. كلش يبقى في جهازك برك، بلا عنوان وبلا رقم.',
species:'الحيوان',speciesList:['قط','كلب'],
home:'نوع السكن',homes:['شقة','دار','دار بحوش'],
checker:'شكون يدير الفحص',checkers:['أنا وحدي','مع العائلة','مع متطوع معروف'],
pace:'كل قداش تعاود الفحص',paces:['كل أسبوع','كل شهر','بعد كل تغيير في الدار'],
tips:['القط: ركز على النوافذ والشرفة بلا حماية، والخيوط والشرائط، والأماكن العالية اللي يقدر يطيح منها، وغطاء المرحاض وآلة الغسيل قبل التشغيل.',
'الكلب: ركز على الباب والحوش باش ما يهربش، وسلة المهملات وبقايا الأكل، والأحذية والألعاب الصغيرة اللي يقدر يمضغها ويبلع منها.'],
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ الخطة',copied:'تنسخت الخطة',
ready:'القائمة كاملة. دارك أأمن ضرك، وعاود الفحص كي تبدل حاجة في الدار ولا يدخل حيوان جديد.',
missing:'مازال ناقص في القائمة',
warn:'هذا فحص تنظيم ووقاية برك، ماشي تشخيص. ما تعطيش عنوان دارك ولا رقمك، وما تشريش منتجات من شخص مجهول. إذا بلع الحيوان حاجة خطيرة ولا بان عليه تعب، روح لأقرب بيطري مباشرة وما تعطيه حتى دواء من عندك.',
items:[
['نوافذ وشرفة محمية','شبكة ولا حماية ثابتة، وما تخليش الحيوان وحدو في شرفة مفتوحة ولا قريب من نافذة بلا حماية'],
['خيوط وكوابل بعيدة','خيوط الشحن والستائر والأسلاك مخبية ولا مغطاة، بلا أجزاء متدلية يقدر يعضها ولا يتشابك فيها'],
['مواد التنظيف مقفولة','مواد التنظيف والمبيدات والأدوية في بلاصة مقفولة وبعيدة، وما تخلطش حتى مادة في قارورة أكل ولا شرب'],
['حاجات صغيرة مرفوعة','إبر وخيوط خياطة وبطاريات وأكياس بلاستيك وأربطة مطاطية بعيدة على فم الحيوان ورجليه'],
['سلة مهملات بغطاء','السلة بغطاء يغلق مليح وبعيدة، بلا عظام ولا بقايا أكل ولا أكياس يقدر يوصلها'],
['باب وحوش بلا هروب','الباب يغلق مليح، وثقوب الحوش مسدودة، وكل العائلة تعرف ما تخليش الباب مفتوح والحيوان قريب'],
['آلات وبلايص ضيقة تتفحص','قبل آلة الغسيل ولا الفرن ولا غلق الخزانة، تأكد الحيوان ماشي داخل ولا مخبي قريب'],
['بلاصة آمنة للراحة','ركن هادئ بفراش نظيف وماء عذب بعيد على الضجيج والمواد الخطيرة، يقدر يرتاح فيه بلا إزعاج']]},
fr:{title:'Contrôle de sécurité du logement',sub:'Parcourez votre logement avec les yeux de l’animal, avant son arrivée ou pendant sa vie avec vous : fenêtres, fils, produits ménagers et petits objets qui peuvent le blesser. Tout reste sur votre appareil, sans adresse ni numéro.',
species:'Animal',speciesList:['Chat','Chien'],
home:'Type de logement',homes:['Appartement','Maison','Maison avec cour'],
checker:'Qui fait le contrôle',checkers:['Moi seul','Avec la famille','Avec un bénévole connu'],
pace:'Fréquence du contrôle',paces:['Chaque semaine','Chaque mois','Après chaque changement dans le logement'],
tips:['Chat : concentrez-vous sur les fenêtres et le balcon sans protection, les fils et rubans, les endroits élevés d’où il peut tomber, et vérifiez les toilettes et le lave-linge avant usage.',
'Chien : concentrez-vous sur la porte et la cour pour éviter les fugues, la poubelle et les restes de nourriture, et les chaussures et petits jouets qu’il peut mâcher et avaler.'],
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan',copied:'Plan copié',
ready:'Liste complète. Votre logement est plus sûr maintenant, refaites le contrôle après un changement ou l’arrivée d’un nouvel animal.',
missing:'Il manque encore dans la liste',
warn:'Ceci est un contrôle d’organisation et de prévention seulement, pas un diagnostic. Ne donnez ni votre adresse ni votre numéro, et n’achetez pas de produits à un inconnu. Si l’animal avale quelque chose de dangereux ou semble malade, allez directement chez le vétérinaire le plus proche et ne donnez aucun médicament de vous-même.',
items:[
['Fenêtres et balcon protégés','Filet ou protection solide, jamais d’animal seul sur un balcon ouvert ni près d’une fenêtre sans protection'],
['Fils et câbles éloignés','Chargeurs, cordons de rideaux et câbles cachés ou couverts, sans parties pendantes à mordiller ou où s’emmêler'],
['Produits ménagers fermés','Produits ménagers, insecticides et médicaments dans un endroit fermé et éloigné, jamais transvasés dans une bouteille alimentaire'],
['Petits objets rangés','Aiguilles, fils à coudre, piles, sacs plastique et élastiques loin de la bouche et des pattes de l’animal'],
['Poubelle avec couvercle','Poubelle bien fermée et éloignée, sans os, restes de nourriture ni sacs accessibles'],
['Porte et cour sans fuite','Porte qui ferme bien, trous de la cour bouchés, et toute la famille sait ne pas laisser la porte ouverte près de l’animal'],
['Machines et recoins vérifiés','Avant le lave-linge, le four ou la fermeture d’une armoire, vérifiez que l’animal n’est pas dedans ni caché à côté'],
['Coin repos sûr','Coin calme avec couchage propre et eau fraîche, loin du bruit et des produits dangereux, où il peut se reposer sans dérangement']]},
en:{title:'Home safety check for your animal',sub:'Walk through your home with the animal’s eyes, before it arrives or while it lives with you: windows, cords, cleaning products and small objects that can hurt it. Everything stays on your device, with no address and no number.',
species:'Animal',speciesList:['Cat','Dog'],
home:'Home type',homes:['Apartment','House','House with a yard'],
checker:'Who does the check',checkers:['Just me','With the family','With a known volunteer'],
pace:'How often to recheck',paces:['Every week','Every month','After every change at home'],
tips:['Cat: focus on unprotected windows and balcony, cords and ribbons, high places it can fall from, and check the toilet and washing machine before use.',
'Dog: focus on the door and yard so it cannot escape, the bin and food scraps, and shoes and small toys it can chew and swallow pieces of.'],
progress:'ready',of:'of',reset:'Start again',copy:'Copy the plan',copied:'Plan copied',
ready:'Checklist complete. Your home is safer now; recheck after a change at home or when a new animal arrives.',
missing:'Still missing from the checklist',
warn:'This is an organisation and prevention check only, not a diagnosis. Do not give your home address or number, and do not buy products from a stranger. If the animal swallows something dangerous or looks unwell, go straight to the nearest vet and do not give any medicine yourself.',
items:[
['Windows and balcony protected','A firm net or guard, and never leave the animal alone on an open balcony or near an unprotected window'],
['Cords and cables out of reach','Chargers, curtain cords and cables hidden or covered, with no dangling parts to chew or get tangled in'],
['Cleaning products locked away','Cleaning products, insecticides and medicines in a closed place out of reach, never poured into a food or drink bottle'],
['Small objects put away','Needles, sewing thread, batteries, plastic bags and elastic bands away from the animal’s mouth and paws'],
['Bin with a lid','Bin firmly closed and out of reach, with no bones, food scraps or bags the animal can get to'],
['Door and yard escape-proof','Door closes properly, yard gaps blocked, and everyone at home knows not to leave the door open near the animal'],
['Machines and tight spots checked','Before the washing machine, oven or closing a cupboard, check the animal is not inside or hidden nearby'],
['Safe rest corner','A quiet corner with clean bedding and fresh water, away from noise and dangerous products, where it can rest undisturbed']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),home:clamp(s.home,2),checker:clamp(s.checker,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,home:0,checker:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="hs-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('homesafeBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="hs-warn">'+t.warn+'</p>'
 +'<div class="hs-grid">'
 +sel('hsSpecies',t.species,t.speciesList,state.species)
 +sel('hsHome',t.home,t.homes,state.home)
 +sel('hsChecker',t.checker,t.checkers,state.checker)
 +sel('hsPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="hs-tip" aria-live="polite">'+esc(t.tips[state.species])+'</p>'
 +'<div class="hs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="hs-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="hs-list">'+t.items.map(function(it,i){
   return '<label class="hs-item'+(state.done[i]?' hs-done':'')+'"><input type="checkbox" data-hs="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="hs-verdict'+(n===total?' hs-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="hs-actions"><button type="button" class="btn btn-green" id="hsCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="hsReset">'+t.reset+'</button></div>'
 +'<p class="hs-msg" id="hsMsg" role="status" aria-live="polite"></p>';
 [['hsHome','home'],['hsChecker','checker'],['hsPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('hsSpecies').addEventListener('change',function(e){state.species=Number(e.target.value);save();render();var s=document.getElementById('hsSpecies');if(s)s.focus()});
 host.querySelectorAll('[data-hs]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-hs'))]=c.checked;save();
   var idx=c.getAttribute('data-hs');render();
   var n2=host.querySelector('[data-hs="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('hsReset').addEventListener('click',function(){state={species:0,home:0,checker:0,pace:0,done:[]};save();render()});
 document.getElementById('hsCopy').addEventListener('click',function(){
   var lines=[t.title,'',
     t.species+': '+t.speciesList[state.species],
     t.home+': '+t.homes[state.home],
     t.checker+': '+t.checkers[state.checker],
     t.pace+': '+t.paces[state.pace],'',
     t.tips[state.species],'',
     n+'/'+total+' '+t.progress]
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#behaviour']);
   var txt=lines.join('\n'),msg=document.getElementById('hsMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('homesafeBox'))return;
 var sec=document.createElement('section');sec.id='homesafeBox';sec.className='panel hs-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
