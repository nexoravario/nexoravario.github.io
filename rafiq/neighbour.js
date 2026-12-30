/* Rafiq neighbour coexistence planner. Local only, no phone, no exact address, no money, no threats. Selections only. */
(function(){
'use strict';
var KEY='rafiq-neighbour';
var T={
ar:{title:'مخطط التعايش مع الجيران',sub:'حل المشكل مع الجار بهدوء قبل ما يكبر ويضر الحيوان. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق وبلا أسماء.',
species:'الحيوان',speciesList:['قط','كلب'],
issue:'المشكل اللي تضايق منو الجار',issues:['الضجيج في الليل','الريحة ولا الوسخ','بلاصة الإطعام قريبة من الدار','الحيوان يدخل لبلاصة الجار'],
place:'وين يعيش الحيوان',places:['في الدار','في الحوش','في الشارع قريب من الحومة'],
step:'الخطوة الجاية',steps:['نهدر مع الجار بهدوء','نبدل بلاصة الإطعام ولا النوم','نطلب مساعدة المنسق','نراجع الحل بعد أسبوع'],
warn:'ما تهددش وما تعايرش وما تصورش الجار ولا دارو. ما تحطش السم وما تضربش الحيوان وما تحبسوش في بلاصة ضيقة. الخطر الحقيقي ولا التهديد بالسم يتبلغ للمنسق والجهات المختصة، والحيوان يبعد على الخطر بلا ما تعرض روحك للخطر.',
previewT:'معاينة خطة التعايش',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.issue+': '+t.issues[s.issue],t.place+': '+t.places[s.place],t.step+': '+t.steps[s.step]]},
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ خطة التعايش',copied:'تنسخت خطة التعايش',
ready:'الخطة حاضرة. ابدأ بالهدرة الهادئة والحل العملي، وراجع النتيجة بعد أسبوع بلا ضغط.',
missing:'مازال ناقص قبل إتمام الخطة',
items:[
['اسمع قبل ما تجاوب','خلي الجار يكمل كلامو، واعرف واش يضايقو بالضبط بلا مقاطعة'],
['اعترف بالمشكل الحقيقي','إلا كان الوسخ ولا الضجيج صح، قول بلي راح تصلحو بلا ما تلوم الحيوان'],
['بلاصة إطعام بعيدة ونظيفة','حط الأكل والماء بعيد على باب الجار، ونظف البلاصة بعد كل إطعام'],
['ما تخليش الأكل يبات','ارفع بقايا الأكل في نفس النهار باش ما تجيش الريحة والحشرات'],
['النوم والضجيج في الليل','وفر بلاصة نوم هادئة، والعب مع الحيوان في النهار باش يرقد في الليل'],
['الحدود بلا حبس','سد المنافذ الخطيرة برك، بلا ما تحبس الحيوان في بلاصة ضيقة ولا تربطو طول النهار'],
['التعقيم والمتابعة عند البيطري','اسأل البيطري على التعقيم والتطعيم، خاطر ينقصو الصراخ والتجوال بزاف'],
['راجع الحل مع الجار','بعد أسبوع اسأل بهدوء إذا تحسن الحال، وبدل الحل إلا ما نفعش بلا خصام']]},
fr:{title:'Planificateur de coexistence avec les voisins',sub:'Résolvez le souci avec le voisin calmement avant qu’il ne grandisse et nuise à l’animal. Tout reste sur votre appareil, sans numéro, sans adresse précise et sans noms.',
species:'Animal',speciesList:['Chat','Chien'],
issue:'Le souci du voisin',issues:['Le bruit la nuit','L’odeur ou la saleté','Le lieu de nourrissage près de la maison','L’animal entre chez le voisin'],
place:'Où vit l’animal',places:['À la maison','Dans la cour','Dans la rue près du quartier'],
step:'Prochaine étape',steps:['Parler calmement au voisin','Changer le lieu de nourriture ou de sommeil','Demander l’aide du coordinateur','Revoir la solution après une semaine'],
warn:'Ne menacez pas, n’insultez pas et ne filmez ni le voisin ni sa maison. Ne mettez pas de poison, ne frappez pas l’animal et ne l’enfermez pas dans un petit espace. Un danger réel ou une menace de poison se signale au coordinateur et aux autorités compétentes, et l’animal est éloigné du danger sans vous exposer.',
previewT:'Aperçu du plan de coexistence',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.issue+' : '+t.issues[s.issue],t.place+' : '+t.places[s.place],t.step+' : '+t.steps[s.step]]},
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le plan de coexistence',copied:'Plan de coexistence copié',
ready:'Le plan est prêt. Commencez par la parole calme et la solution pratique, puis revoyez le résultat après une semaine sans pression.',
missing:'Il manque encore avant de terminer le plan',
items:[
['Écouter avant de répondre','Laissez le voisin finir, et comprenez ce qui le gêne exactement sans l’interrompre'],
['Reconnaître le vrai problème','Si la saleté ou le bruit sont réels, dites que vous allez corriger sans blâmer l’animal'],
['Un lieu de nourriture loin et propre','Mettez nourriture et eau loin de la porte du voisin, et nettoyez après chaque repas'],
['Ne pas laisser la nourriture la nuit','Retirez les restes le même jour pour éviter odeurs et insectes'],
['Le sommeil et le bruit la nuit','Offrez un coin de sommeil calme, et jouez avec l’animal le jour pour qu’il dorme la nuit'],
['Des limites sans enfermement','Fermez seulement les passages dangereux, sans enfermer l’animal dans un petit espace ni l’attacher toute la journée'],
['Stérilisation et suivi vétérinaire','Demandez au vétérinaire la stérilisation et les vaccins, car ils réduisent beaucoup les cris et les fugues'],
['Revoir la solution avec le voisin','Après une semaine, demandez calmement si cela va mieux, et changez la solution sans dispute si besoin']]},
en:{title:'Neighbour coexistence planner',sub:'Solve the problem with the neighbour calmly before it grows and harms the animal. Everything stays on your device, with no number, no exact address and no names.',
species:'Animal',speciesList:['Cat','Dog'],
issue:'The neighbour concern',issues:['Noise at night','Smell or dirt','Feeding place near the home','The animal enters the neighbour place'],
place:'Where the animal lives',places:['At home','In the yard','In the street near the neighbourhood'],
step:'Next step',steps:['Talk calmly with the neighbour','Move the feeding or sleeping place','Ask the coordinator for help','Review the solution after a week'],
warn:'Do not threaten, insult or film the neighbour or their home. Do not put poison, hit the animal or lock it in a small space. Real danger or a poison threat is reported to the coordinator and the competent authorities, and the animal is moved away from danger without exposing yourself.',
previewT:'Coexistence plan preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.issue+': '+t.issues[s.issue],t.place+': '+t.places[s.place],t.step+': '+t.steps[s.step]]},
progress:'ready',of:'of',reset:'Start again',copy:'Copy the coexistence plan',copied:'Coexistence plan copied',
ready:'The plan is ready. Start with calm words and the practical fix, then review the result after a week with no pressure.',
missing:'Still missing before finishing the plan',
items:[
['Listen before answering','Let the neighbour finish, and learn exactly what bothers them without interrupting'],
['Admit the real problem','If dirt or noise is real, say you will fix it without blaming the animal'],
['A distant clean feeding place','Put food and water away from the neighbour door, and clean the place after every feeding'],
['Do not leave food overnight','Remove leftovers the same day so smell and insects do not come'],
['Sleep and night noise','Give a quiet sleeping place, and play with the animal in the day so it sleeps at night'],
['Limits without locking in','Close only dangerous passages, without locking the animal in a small space or tying it all day'],
['Sterilisation and vet follow-up','Ask the vet about sterilisation and vaccines, as they greatly reduce crying and roaming'],
['Review the solution with the neighbour','After a week, calmly ask if it is better, and change the solution without a quarrel if needed']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),issue:clamp(s.issue,3),place:clamp(s.place,2),step:clamp(s.step,3),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,issue:0,place:0,step:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="nb-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('neighbourBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="nb-warn">'+t.warn+'</p>'
 +'<div class="nb-grid">'
 +sel('nbSpecies',t.species,t.speciesList,state.species)
 +sel('nbIssue',t.issue,t.issues,state.issue)
 +sel('nbPlace',t.place,t.places,state.place)
 +sel('nbStep',t.step,t.steps,state.step)
 +'</div>'
 +'<h4>'+t.previewT+'</h4><div class="nb-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="nb-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="nb-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="nb-list">'+t.items.map(function(it,i){
   return '<label class="nb-item'+(state.done[i]?' nb-done':'')+'"><input type="checkbox" data-nb="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="nb-verdict'+(n===total?' nb-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="nb-actions"><button type="button" class="btn btn-green" id="nbCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="nbReset">'+t.reset+'</button></div>'
 +'<p class="nb-msg" id="nbMsg" role="status" aria-live="polite"></p>';
 [['nbSpecies','species'],['nbIssue','issue'],['nbPlace','place'],['nbStep','step']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-nb]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-nb'))]=c.checked;save();
   var idx=c.getAttribute('data-nb');render();
   var n2=host.querySelector('[data-nb="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('nbReset').addEventListener('click',function(){state={species:0,issue:0,place:0,step:0,done:[]};save();render()});
 document.getElementById('nbCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#behaviour';
   var msg=document.getElementById('nbMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-behaviour');if(!view||document.getElementById('neighbourBox'))return;
 var sec=document.createElement('section');sec.id='neighbourBox';sec.className='panel nb-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
