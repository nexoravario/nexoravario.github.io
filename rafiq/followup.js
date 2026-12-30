/* Rafiq post-adoption follow-up planner. Local only, no phone, no exact address, no money, no diagnosis. Selections only. */
(function(){
'use strict';
var KEY='rafiq-followup';
var T={
ar:{title:'مخطط متابعة ما بعد التبني',sub:'تابع الحيوان بعد التبني بخطوات هادئة وواضحة، باش المشكل الصغير ما يكبرش. كلش يبقى في جهازك، بلا رقم وبلا عنوان دقيق.',
species:'الحيوان',speciesList:['قط','كلب'],
when:'وقت المتابعة',whens:['بعد ثلاثة أيام','بعد أسبوعين','بعد شهر','بعد ثلاثة أشهر'],
state:'الحالة العامة',states:['يتأقلم مليح','مازال خايف شوية','كاين صعوبة لازمة متابعة'],
help:'الدعم اللي يحتاجو',helps:['نصيحة في الروتين','زيارة بيطري للاطمئنان','مساعدة من المنسق','حتى دعم، كلش مليح'],
warn:'المتابعة ماشي تفتيش ولا ضغط على العائلة. ما تطلبش عنوان دقيق ولا صور الدار من الداخل ولا دراهم. الحيوان المريض ولا الخطر الحقيقي يروح للبيطري والمنسق، والرجوع الآمن خير من البيع ولا التخلي.',
previewT:'معاينة ملخص المتابعة',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.when+': '+t.whens[s.when],t.state+': '+t.states[s.state],t.help+': '+t.helps[s.help]]},
progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ ملخص المتابعة',copied:'تنسخ ملخص المتابعة',
ready:'المتابعة حاضرة. ابعث الملخص في القناة المتفق عليها برك، وحدد موعد المتابعة الجاية بهدوء.',
missing:'مازال ناقص قبل إتمام المتابعة',
items:[
['الأكل والشرب','ياكل ويشرب عادي كيما الأيام اللي فاتت، بلا تبديل مفاجئ في الأكل'],
['النوم والراحة','عندو بلاصة هادئة للنوم ويرتاح فيها بلا إزعاج'],
['النظافة والحمام','يستعمل بلاصة الحمام ولا الخروج في الوقت المتفق عليه'],
['اللعب والحركة','يلعب ولا يتحرك شوية كل نهار حسب عمرو وطاقتو'],
['العلاقة مع العائلة','يتقرب من الناس بلا خوف كبير، وبلا إجبار على الحضن'],
['السلامة في الدار','النوافذ والباب مسكرين، وما كاش مواد خطيرة في متناولو'],
['الصحة والبيطري','موعد الاطمئنان عند البيطري محدد، وبلا دواء بلا رأي البيطري'],
['الموعد الجاي متفق عليه','العائلة عارفة وقت المتابعة الجاية، وبلي الرجوع الآمن ممكن بلا لوم']]},
fr:{title:'Planificateur de suivi après adoption',sub:'Suivez l’animal après l’adoption par des étapes calmes et claires, pour qu’un petit souci ne grandisse pas. Tout reste sur votre appareil, sans numéro ni adresse précise.',
species:'Animal',speciesList:['Chat','Chien'],
when:'Moment du suivi',whens:['Après trois jours','Après deux semaines','Après un mois','Après trois mois'],
state:'État général',states:['Il s’adapte bien','Il a encore un peu peur','Une difficulté demande un suivi'],
help:'Aide nécessaire',helps:['Conseil sur la routine','Visite vétérinaire de contrôle','Aide du coordinateur','Aucune aide, tout va bien'],
warn:'Le suivi n’est ni une inspection ni une pression sur la famille. Ne demandez ni adresse précise, ni photos de l’intérieur de la maison, ni argent. Un animal malade ou un danger réel va au vétérinaire et au coordinateur, et un retour sûr vaut mieux qu’une vente ou un abandon.',
previewT:'Aperçu du résumé de suivi',
lines:function(s,t){return [t.title,t.species+' : '+t.speciesList[s.species],t.when+' : '+t.whens[s.when],t.state+' : '+t.states[s.state],t.help+' : '+t.helps[s.help]]},
progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le résumé de suivi',copied:'Résumé de suivi copié',
ready:'Le suivi est prêt. Envoyez le résumé dans le canal convenu seulement, et fixez calmement le prochain suivi.',
missing:'Il manque encore avant de terminer le suivi',
items:[
['La nourriture et l’eau','Il mange et boit normalement comme les jours passés, sans changement brutal de nourriture'],
['Le sommeil et le repos','Il a un coin calme pour dormir et s’y repose sans dérangement'],
['La propreté et les besoins','Il utilise le lieu des besoins ou les sorties au moment convenu'],
['Le jeu et le mouvement','Il joue ou bouge un peu chaque jour selon son âge et son énergie'],
['Le lien avec la famille','Il s’approche des gens sans grande peur, sans être forcé dans les bras'],
['La sécurité à la maison','Fenêtres et porte fermées, et aucun produit dangereux à sa portée'],
['La santé et le vétérinaire','Le contrôle chez le vétérinaire est fixé, sans médicament sans son avis'],
['Le prochain rendez-vous convenu','La famille connaît le prochain suivi, et sait qu’un retour sûr est possible sans reproche']]},
en:{title:'Post-adoption follow-up planner',sub:'Follow the animal after adoption in calm clear steps, so a small problem does not grow. Everything stays on your device, with no number and no exact address.',
species:'Animal',speciesList:['Cat','Dog'],
when:'Follow-up time',whens:['After three days','After two weeks','After one month','After three months'],
state:'General state',states:['Settling in well','Still a little scared','A difficulty needs follow-up'],
help:'Support needed',helps:['Advice on the routine','Vet check-up visit','Help from the coordinator','No help, all is well'],
warn:'Follow-up is not an inspection or pressure on the family. Do not ask for an exact address, indoor home photos or money. A sick animal or real danger goes to the vet and the coordinator, and a safe return is better than selling or abandoning.',
previewT:'Follow-up summary preview',
lines:function(s,t){return [t.title,t.species+': '+t.speciesList[s.species],t.when+': '+t.whens[s.when],t.state+': '+t.states[s.state],t.help+': '+t.helps[s.help]]},
progress:'ready',of:'of',reset:'Start again',copy:'Copy the follow-up summary',copied:'Follow-up summary copied',
ready:'The follow-up is ready. Send the summary in the agreed channel only, and calmly fix the next follow-up.',
missing:'Still missing before finishing the follow-up',
items:[
['Food and water','Eating and drinking normally like the past days, with no sudden food change'],
['Sleep and rest','Has a quiet sleeping place and rests there undisturbed'],
['Cleanliness and toilet','Uses the toilet place or outings at the agreed time'],
['Play and movement','Plays or moves a little every day for its age and energy'],
['Bond with the family','Comes near people without great fear, with no forced holding'],
['Safety at home','Windows and door closed, with no dangerous products within reach'],
['Health and the vet','The vet check-up is fixed, with no medicine without the vet view'],
['Next appointment agreed','The family knows the next follow-up, and that a safe return is possible with no blame']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clamp(v,max){v=Number(v)|0;return Math.min(max,Math.max(0,v))}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{species:clamp(s.species,1),when:clamp(s.when,3),state:clamp(s.state,2),help:clamp(s.help,3),done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[]}}catch(e){}return{species:0,when:0,state:0,help:0,done:[]}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="fu-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('followupBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100);
 var missing=t.items.filter(function(_,i){return !state.done[i]}).map(function(it){return it[0]});
 var preview=t.lines(state,t).join('\n');
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="fu-warn">'+t.warn+'</p>'
 +'<div class="fu-grid">'
 +sel('fuSpecies',t.species,t.speciesList,state.species)
 +sel('fuWhen',t.when,t.whens,state.when)
 +sel('fuState',t.state,t.states,state.state)
 +sel('fuHelp',t.help,t.helps,state.help)
 +'</div>'
 +'<h4>'+t.previewT+'</h4><div class="fu-preview" aria-live="polite">'+esc(preview)+'</div>'
 +'<div class="fu-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="fu-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="fu-list">'+t.items.map(function(it,i){
   return '<label class="fu-item'+(state.done[i]?' fu-done':'')+'"><input type="checkbox" data-fu="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<p class="fu-verdict'+(n===total?' fu-ok':'')+'" aria-live="polite">'+(n===total?t.ready:t.missing+': '+esc(missing.join('، ')))+'</p>'
 +'<div class="fu-actions"><button type="button" class="btn btn-green" id="fuCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="fuReset">'+t.reset+'</button></div>'
 +'<p class="fu-msg" id="fuMsg" role="status" aria-live="polite"></p>';
 [['fuSpecies','species'],['fuWhen','when'],['fuState','state'],['fuHelp','help']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state[p[1]]=Number(e.target.value);save();render();var s=document.getElementById(p[0]);if(s)s.focus()});
 });
 host.querySelectorAll('[data-fu]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-fu'))]=c.checked;save();
   var idx=c.getAttribute('data-fu');render();
   var n2=host.querySelector('[data-fu="'+idx+'"]');if(n2)n2.focus();
 })});
 document.getElementById('fuReset').addEventListener('click',function(){state={species:0,when:0,state:0,help:0,done:[]};save();render()});
 document.getElementById('fuCopy').addEventListener('click',function(){
   var txt=preview+'\n\n'+n+'/'+total+' '+t.progress+'\n'+t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}).join('\n')+'\n\n'+t.warn+'\nhttps://nexoravario.github.io/rafiq/#adoption';
   var msg=document.getElementById('fuMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-adoption');if(!view||document.getElementById('followupBox'))return;
 var sec=document.createElement('section');sec.id='followupBox';sec.className='panel fu-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
