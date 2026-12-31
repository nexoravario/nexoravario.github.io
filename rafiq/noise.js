/* Rafiq noise and fireworks calm planner. Local only, no diagnosis, no medicine, no phone, no exact address, no money. Selections only. */
(function(){
'use strict';
var KEY='rafiq-noise';
var T={
ar:{title:'مخطط تهدئة الحيوان من الألعاب النارية والضجيج',sub:'حضر قطك ولا كلبك قبل ليلة الألعاب النارية ولا الرعد ولا الحفلة، باش يفوت الضجيج في أمان. كلش يبقى في جهازك، بلا دواء وبلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
stage:'نوع الضجيج',stages:['ألعاب نارية في الليل','رعد ومطر قوي','حفلة وضيوف في الدار'],
tips:['الألعاب النارية تبدا فجأة في الليل، حضر البلاصة الهادئة قبل المغرب وخلي الحيوان داخل الدار من بكري','مع الرعد، سكر النوافذ والستائر وخلي ضوء خفيف شاعل، وبقى قريب منو حتى تفوت العاصفة','مع الضيوف، حضر غرفة هادئة بعيدة على الحفلة وخليه يختار يقعد فيها، وما تخليش الضيوف يجبدوه بالقوة'],
place:'وين يقعد وقت الضجيج',places:['ركن هادئ داخل الدار','غرفة بعيدة على الضجيج','مع العائلة في بلاصة مغلقة وآمنة'],
pace:'ردة فعلو عادة',paces:['يخاف شوية ويهدأ','يتخبى حتى يفوت الضجيج','يرتجف ويحاول يهرب'],
warn:'هذا المخطط للتهدئة والحماية برك، ماشي تشخيص وماشي دواء. ما تعطيش مهدئ ولا دواء تاع البشر. ما تربطوش برا وما تخليهش في البالكون ولا السطح وقت الضجيج، وما تجبدوش بالقوة من بلاصة التخبية. إذا جرح روحو من الخوف، ولا يتنفس بصعوبة، ولا حبس على الأكل بعد ما فات الضجيج، روح للبيطري.',
previewT:'معاينة خطة التهدئة',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:'، ',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة التهدئة',copied:'تنسخت خطة التهدئة',
ready:'الخطة حاضرة. حضر كلش قبل ما يبدا الضجيج، وبقى هادئ وقريب منو، هو يحس بهدوءك.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['ركن هادئ محضر من قبل','بلاصة نوم طرية في ركن بعيد على النوافذ، يقدر يتخبى فيها بلا ما يحس روحو محبوس'],
['الأبواب والنوافذ مسكرة','سكر كلش قبل الضجيج، والحيوان الخايف يقدر ينقز ويهرب من بلاصة ما تخطرش في البال'],
['الطوق والتعريف في بلاصتهم','طوق مريح ما يضيقش عليه، وخلي صورة حديثة ليه في تلفونك إذا هرب لا قدر الله'],
['الحمام والمشي قبل الضجيج','خرج الكلب ولا بدل رمل القط قبل ما يبدا الضجيج، وما تخرجوش وقت الألعاب النارية'],
['بطانية ولعبة يعرفهم','حاجة فيها ريحتو وريحتك تهديه، وخلي الماء قريب من الركن الهادئ'],
['صوت هادئ في الخلفية','تلفاز ولا راديو بصوت خفيف يغطي شوية على صوت الفرقعات بلا ما يزيد الضجيج'],
['خليه يتخبى بلا عقاب','إذا تخبى خليه، ما تصيحش عليه وما تجبدوش، واقعد قريب واهدر بصوت هادئ'],
['مراجعة بعد ما يفوت الضجيج','شوف إذا كلاه وشرب ورجع لطبيعتو، وإذا بقى خايف بزاف ولا مجروح البيطري يشوفو']]},
fr:{title:'Planificateur de calme contre feux d’artifice et bruits forts',sub:'Préparez votre chat ou votre chien avant une nuit de feux d’artifice, d’orage ou de fête, pour traverser le bruit en sécurité. Tout reste sur votre appareil, sans médicament, sans numéro et sans adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
stage:'Type de bruit',stages:['Feux d’artifice la nuit','Tonnerre et forte pluie','Fête et invités à la maison'],
tips:['Les feux d’artifice commencent soudainement la nuit, préparez le coin calme avant le soir et gardez l’animal à l’intérieur tôt','Avec le tonnerre, fermez fenêtres et rideaux, laissez une lumière douce et restez près de lui jusqu’à la fin de l’orage','Avec les invités, préparez une pièce calme loin de la fête et laissez-le choisir d’y rester, sans que les invités le tirent de force'],
place:'Où il reste pendant le bruit',places:['Un coin calme dans la maison','Une pièce loin du bruit','Avec la famille dans un endroit fermé et sûr'],
pace:'Sa réaction habituelle',paces:['Un peu peur puis il se calme','Il se cache jusqu’à la fin du bruit','Il tremble et essaie de fuir'],
warn:'Ce plan sert seulement à calmer et protéger, ce n’est ni un diagnostic ni un médicament. Ne donnez ni calmant ni médicament humain. Ne l’attachez pas dehors et ne le laissez ni au balcon ni sur le toit pendant le bruit, et ne le tirez pas de force de sa cachette. S’il se blesse de peur, respire difficilement ou arrête de manger après le bruit, allez chez le vétérinaire.',
previewT:'Aperçu du plan de calme',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.stage+' : '+t.stages[s.stage],t.place+' : '+t.places[s.place],t.pace+' : '+t.paces[s.pace]]},
sep:', ',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de calme',copied:'Plan de calme copié',
ready:'Le plan est prêt. Préparez tout avant le bruit, restez calme et proche de lui, il ressent votre calme.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Coin calme préparé à l’avance','Un couchage doux dans un coin loin des fenêtres, où il peut se cacher sans se sentir enfermé'],
['Portes et fenêtres fermées','Fermez tout avant le bruit, un animal effrayé peut sauter et fuir par un endroit inattendu'],
['Collier et identification en place','Un collier confortable qui ne serre pas, et une photo récente de lui dans votre téléphone au cas où il fuirait'],
['Toilette et promenade avant le bruit','Sortez le chien ou changez la litière du chat avant le bruit, et ne le sortez pas pendant les feux d’artifice'],
['Couverture et jouet familiers','Un objet avec son odeur et la vôtre le rassure, et gardez l’eau près du coin calme'],
['Son calme en arrière-plan','Télévision ou radio à faible volume pour couvrir un peu les détonations sans ajouter de bruit'],
['Laissez-le se cacher sans punition','S’il se cache, laissez-le, ne criez pas et ne le tirez pas, restez proche et parlez doucement'],
['Vérification après le bruit','Voyez s’il mange, boit et redevient normal, et s’il reste très effrayé ou blessé, le vétérinaire le voit']]},
en:{title:'Calm planner for fireworks and loud noise',sub:'Prepare your cat or dog before a night of fireworks, thunder or a party, so the noise passes safely. Everything stays on your device, with no medicine, no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
stage:'Noise type',stages:['Fireworks at night','Thunder and heavy rain','Party and guests at home'],
tips:['Fireworks start suddenly at night, prepare the quiet corner before evening and keep the animal indoors early','With thunder, close windows and curtains, leave a soft light on, and stay close until the storm passes','With guests, prepare a quiet room away from the party and let them choose to stay there, without guests pulling them out by force'],
place:'Where they stay during the noise',places:['A quiet corner inside the home','A room away from the noise','With the family in a closed safe place'],
pace:'Their usual reaction',paces:['A little scared then settles','Hides until the noise passes','Trembles and tries to escape'],
warn:'This plan is only for calming and protection, it is not a diagnosis and not medicine. Do not give sedatives or human medicine. Do not tie them outside or leave them on a balcony or roof during the noise, and do not pull them by force from a hiding place. If they injure themselves from fear, breathe with difficulty, or stop eating after the noise, go to the vet.',
previewT:'Calm plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.stage+': '+t.stages[s.stage],t.place+': '+t.places[s.place],t.pace+': '+t.paces[s.pace]]},
sep:', ',progress:'ready',of:'of',reset:'Start again',copy:'Copy the calm plan',copied:'Calm plan copied',
ready:'The plan is ready. Prepare everything before the noise starts, stay calm and close, they feel your calm.',
missing:'Still missing before finishing the plan',
items:[
['Quiet corner prepared in advance','A soft bed in a corner away from windows, where they can hide without feeling trapped'],
['Doors and windows closed','Close everything before the noise, a frightened animal can jump and escape from an unexpected place'],
['Collar and identification in place','A comfortable collar that does not tighten, and a recent photo of them on your phone in case they escape'],
['Toilet and walk before the noise','Walk the dog or change the cat litter before the noise starts, and do not take them out during fireworks'],
['Familiar blanket and toy','Something with their smell and yours reassures them, and keep water near the quiet corner'],
['Calm background sound','Television or radio at low volume covers some of the bangs without adding noise'],
['Let them hide with no punishment','If they hide, leave them, do not shout or pull them, stay close and speak in a calm voice'],
['Check after the noise passes','See if they eat, drink and return to normal, and if they stay very frightened or injured, the vet sees them']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),stage:clamp(s.stage,2),place:clamp(s.place,2),pace:clamp(s.pace,2),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,stage:0,place:0,pace:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="nz-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('noiseBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="nz-warn">'+t.warn+'</p>'
 +'<div class="nz-grid">'
 +sel('nzSpecies',t.species,t.speciesList,state.species)
 +sel('nzStage',t.stage,t.stages,state.stage)
 +sel('nzPlace',t.place,t.places,state.place)
 +sel('nzPace',t.pace,t.paces,state.pace)
 +'</div>'
 +'<p class="nz-tip" aria-live="polite">'+esc(t.tips[state.stage])+'</p>'
 +'<h4>'+t.previewT+'</h4><div class="nz-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="nz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="nz-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="nz-list">'+t.items.map(function(it,i){
   return '<label class="nz-item'+(state.done[i]?' nz-done':'')+'"><input type="checkbox" data-nz="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="nz-verdict'+(n===total?' nz-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join(t.sep)))+'</p>'
 +'<div class="nz-actions"><button type="button" class="btn btn-green" id="nzCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="nzReset">'+t.reset+'</button></div>'
 +'<p class="nz-msg" id="nzMsg" role="status" aria-live="polite"></p>';
 [['nzSpecies','species'],['nzStage','stage'],['nzPlace','place'],['nzPace','pace']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-nz]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-nz'))]=c.checked;save();
   var idx=c.getAttribute('data-nz');render();
   var n2=host.querySelector('[data-nz="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('nzReset').addEventListener('click',function(){state={species:0,stage:0,place:0,pace:0,done:[]};save();render()});
 document.getElementById('nzCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('nzMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('noiseBox'))return;
 var sec=document.createElement('section');sec.id='noiseBox';sec.className='panel nz-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
