/* Rafiq gentle grooming planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-groom';
var T={ar:{title:'مخطط العناية اللطيفة بالفراء والأظافر والأذنين',sub:'فراء نظيف وأظافر قصيرة وأذنان سليمتان يخليو حيوانك مرتاح. امش بهدوء وبلا قوة، وإذا تعب ولا خاف حبس وكمل مرة أخرى. كلش يبقى في جهازك.',species:'الحيوان',speciesList:['قط','كلب'],
stage:'نوع الفراء',stages:['قصير وناعم','طويل ويتشابك بسرعة','كثيف بطبقتين','يتساقط بزاف هذه الأيام'],
tips:['الفراء القصير يحتاج تمشيطا خفيفا مرة في الأسبوع باش يروح الشعر الميت وتشوف الجلد مليح','الفراء الطويل يتشابك بسرعة، مشط بشوية كل يومين وفك العقد بصوابعك قبل المشط، وما تقصش العقدة القريبة من الجلد','الفراء الكثيف بطبقتين ما يتحلقش، الحلاقة تخرب حمايتو من السخونية والبرد، المشط المناسب هو الحل','التساقط الكثير في موسمو عادي عند بزاف حيوانات، زيد التمشيط، وإذا بان جلد عار ولا حكة قوية روح للبيطري'],
place:'وين تدير العناية',places:['في الدار في بلاصة هادئة','في الحوش ولا الشرفة','عند مختص معروف في الحي'],
pace:'تقبل الحيوان للمس',paces:['يحب اللمس ويقعد هادئ','يتحمل شوية ومن بعد يمل','يخاف ولا يهرب من المشط'],
warn:'هذا المخطط للعناية اليومية برك، ماشي تشخيص وماشي دواء. ما تدخل حتى حاجة داخل الأذن، وما تستعملش منتجات البشر، وما تقصش الأظافر حتى للحم. إذا شفت جرح، ريحة قوية من الأذن، حكة ما تحبسش، ولا الحيوان يوجعو اللمس، حبس وروح للبيطري.',
previewT:'معاينة خطة العناية',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة العناية',copied:'تنسخت خطة العناية',
ready:'الخطة حاضرة. ابدأ بجلسة قصيرة وهادئة، وكافئ حيوانك، وحبس قبل ما يتعب.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['مشط مناسب بلا أسنان حادة','اختار مشطا ولا فرشاة على حساب الفراء، وجربها على يدك أولا، إذا وجعاتك توجعو هو ثاني'],
['تمشيط مع اتجاه الشعر وبهدوء','ابدأ من الرقبة والظهر، بشوية، وفك العقد بصوابعك، وما تجبدش الشعر المتشابك بالقوة'],
['شوف الجلد وانت تمشط','دور على جروح، قشرة، ولا بلايص عارية، وصورها للبيطري إذا شكيت، بلا ما تحط عليها حتى منتج'],
['الأظافر: قص الطرف برك','قص غير الطرف الأبيض بمقص خاص، بعيد على الجزء الوردي اللي فيه الدم، وإذا ما كنتش متأكد خليها للبيطري ولا مختص'],
['الأذنان: شوف من برا برك','الأذن السليمة نظيفة وبلا ريحة، امسح غير البرا بقماش ناشف، وما تدخل لا عود لا ماء لا زيت داخل الأذن'],
['الحمام غير عند الحاجة','أغلب القطط تنظف روحها وحدها، وإذا احتاج الكلب حماما استعمل ماء دافئ وشامبو خاص بالحيوانات، ونشفو مليح قبل ما يخرج للبرد'],
['بلا منتجات بشر وبلا عطور قوية','شامبو البشر والعطور والزيوت العطرية تقدر تضر جلدو وأنفو، خلي غير المنتجات الخاصة بالحيوانات'],
['جلسة قصيرة ومكافأة وحبس عند الخوف','خمس دقائق هادئة خير من ساعة بالقوة، كافئو، وإذا هرب ولا عض حبس وكمل غدوة']]},
fr:{title:'Planificateur de toilettage doux : pelage, griffes et oreilles',sub:'Un pelage propre, des griffes courtes et des oreilles saines gardent votre animal à l’aise. Allez-y doucement et sans force, et s’il fatigue ou a peur, arrêtez et continuez une autre fois. Tout reste sur votre appareil.',species:'Animal',speciesList:['Chat','Chien'],
stage:'Type de pelage',stages:['Court et lisse','Long et qui s’emmêle vite','Épais en deux couches','Perte de poils importante ces jours-ci'],
tips:['Le pelage court demande un brossage léger une fois par semaine pour enlever les poils morts et bien voir la peau','Le pelage long s’emmêle vite, brossez doucement tous les deux jours et défaites les nœuds aux doigts avant la brosse, sans couper un nœud près de la peau','Le pelage épais en deux couches ne se rase pas, le rasage détruit sa protection contre la chaleur et le froid, la bonne brosse est la solution','Une perte importante en saison est normale chez beaucoup d’animaux, brossez plus souvent, et si la peau paraît nue ou si les démangeaisons sont fortes, allez chez le vétérinaire'],
place:'Où faire le toilettage',places:['À la maison dans un endroit calme','Dans la cour ou sur le balcon','Chez un spécialiste connu du quartier'],
pace:'Acceptation du contact',paces:['Aime le contact et reste calme','Supporte un peu puis se lasse','A peur ou fuit la brosse'],
warn:'Ce plan sert seulement aux soins quotidiens, ce n’est ni un diagnostic ni un médicament. Ne mettez rien dans l’oreille, n’utilisez pas de produits pour humains, et ne coupez pas les griffes jusqu’à la chair. Si vous voyez une plaie, une forte odeur d’oreille, des démangeaisons sans fin, ou si le contact lui fait mal, arrêtez et allez chez le vétérinaire.',
previewT:'Aperçu du plan de toilettage',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de toilettage',copied:'Plan de toilettage copié',
ready:'Le plan est prêt. Commencez par une séance courte et calme, récompensez votre animal, et arrêtez avant qu’il fatigue.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Brosse adaptée sans dents pointues','Choisissez une brosse ou un peigne selon le pelage, et essayez-la d’abord sur votre main, si elle vous fait mal, elle lui fera mal aussi'],
['Brosser dans le sens du poil, doucement','Commencez par le cou et le dos, lentement, défaites les nœuds aux doigts, et ne tirez jamais fort sur les poils emmêlés'],
['Regarder la peau en brossant','Cherchez plaies, croûtes ou zones nues, et photographiez-les pour le vétérinaire en cas de doute, sans rien mettre dessus'],
['Griffes : couper seulement la pointe','Coupez seulement la pointe blanche avec un coupe-griffes spécial, loin de la partie rose qui contient le sang, et en cas de doute, laissez cela au vétérinaire ou à un spécialiste'],
['Oreilles : regarder seulement de l’extérieur','Une oreille saine est propre et sans odeur, essuyez seulement l’extérieur avec un tissu sec, sans mettre ni coton-tige, ni eau, ni huile dans l’oreille'],
['Bain seulement en cas de besoin','La plupart des chats se nettoient seuls, et si le chien a besoin d’un bain, utilisez une eau tiède et un shampoing spécial animaux, puis séchez-le bien avant le froid'],
['Sans produits pour humains et sans parfums forts','Le shampoing pour humains, les parfums et les huiles parfumées peuvent abîmer sa peau et son nez, gardez seulement les produits spéciaux animaux'],
['Séance courte, récompense, arrêt en cas de peur','Cinq minutes calmes valent mieux qu’une heure de force, récompensez-le, et s’il fuit ou mord, arrêtez et continuez demain']]},
en:{title:'Gentle grooming planner: coat, nails and ears',sub:'A clean coat, short nails and healthy ears keep your animal comfortable. Go gently and without force, and if they tire or get scared, stop and continue another time. Everything stays on your device.',species:'Animal',speciesList:['Cat','Dog'],
stage:'Coat type',stages:['Short and smooth','Long and tangles quickly','Thick with two layers','Shedding a lot these days'],
tips:['A short coat needs a light brushing once a week to remove dead hair and see the skin well','A long coat tangles quickly, brush gently every two days and undo knots with your fingers before the brush, and never cut a knot close to the skin','A thick two-layer coat must not be shaved, shaving destroys its protection from heat and cold, the right brush is the answer','Heavy shedding in season is normal for many animals, brush more often, and if bare skin appears or itching is strong, see a vet'],
place:'Where grooming happens',places:['At home in a quiet place','In the yard or on the balcony','At a known specialist in the neighbourhood'],
pace:'How the animal accepts touch',paces:['Loves touch and stays calm','Tolerates a little then gets bored','Scared or runs from the brush'],
warn:'This plan is only for daily care, it is not a diagnosis and not medicine. Never put anything inside the ear, never use human products, and never cut nails into the flesh. If you see a wound, a strong ear smell, endless itching, or touch hurts them, stop and see a vet.',
previewT:'Grooming plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the grooming plan',copied:'Grooming plan copied',
ready:'The plan is ready. Start with a short calm session, reward your animal, and stop before they tire.',
missing:'Still missing before finishing the plan',
items:[
['Suitable brush with no sharp teeth','Choose a brush or comb for the coat, and try it on your own hand first, if it hurts you it will hurt them too'],
['Brush with the hair, gently','Start from the neck and back, slowly, undo knots with your fingers, and never pull tangled hair by force'],
['Look at the skin while brushing','Look for wounds, crusts or bare patches, and photograph them for the vet if unsure, putting nothing on them'],
['Nails: cut only the tip','Cut only the white tip with special clippers, far from the pink part that holds blood, and if unsure leave it to a vet or specialist'],
['Ears: look from outside only','A healthy ear is clean with no smell, wipe only the outside with a dry cloth, and put no cotton bud, water or oil inside the ear'],
['Bath only when needed','Most cats clean themselves, and if a dog needs a bath use warm water and animal shampoo, then dry them well before the cold'],
['No human products and no strong perfumes','Human shampoo, perfumes and scented oils can harm their skin and nose, keep only animal products'],
['Short session, reward, stop if scared','Five calm minutes beat an hour of force, reward them, and if they run or bite, stop and continue tomorrow']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,3),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="gr-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('groomBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="gr-warn">'+t.warn+'</p>'
 +'<div class="gr-grid">'
 +sel('grSpecies',t.species,t.speciesList,state.species)
 +sel('grStage',t.stage,t.stages,state.stage)
 +sel('grPlace',t.place,t.places,state.place)
 +sel('grPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="gr-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="gr-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="gr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="gr-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="gr-list">'+t.items.map(function(it,i){
   return '<label class="gr-item'+(state.done[i]?' gr-done':'')+'"><input type="checkbox" data-gr="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="gr-verdict'+(n===total?' gr-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="gr-actions"><button type="button" class="btn btn-green" id="grCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="grReset">'+t.reset+'</button></div>'
 +'<p class="gr-msg" id="grMsg" role="status" aria-live="polite"></p>';
 [['grSpecies','species'],['grStage','stage'],['grPlace','place'],['grPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-gr]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-gr'))]=c.checked;save();
   var idx=c.getAttribute('data-gr');render();
   var n2=host.querySelector('[data-gr="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('grReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('grCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#treatment';
   var msg=document.getElementById('grMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-treatment');if(!view||document.getElementById('groomBox'))return;
 var sec=document.createElement('section');sec.id='groomBox';sec.className='panel gr-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
