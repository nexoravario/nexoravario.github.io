/* Rafiq vet-visit preparation kit. Local only, no diagnosis, no medicine, no personal data. */
(function(){
'use strict';
var KEY='rafiq-vetkit';
var T={
ar:{title:'حضر زيارة البيطري',sub:'قائمة عملية وملخص ملاحظات تعاون البيطري يفهم الحالة بسرعة. كلش يبقى في جهازك برك، وهذا التحضير ماشي تشخيص ولا دواء ولا بديل على البيطري.',
species:'الحيوان',cat:'قط',dog:'كلب',progress:'حاضر',of:'من',reset:'ابدأ من جديد',copy:'انسخ ملخص البيطري',copied:'تنسخ الملخص',
obsT:'ملاحظاتك قبل الزيارة',since:'من وقتاش بدات العلامة؟',sinceOpts:['اليوم','من يومين ولا ثلاثة','من أسبوع ولا أكثر','ما نعرفش'],
eat:'الأكل',drink:'الشرب',toilet:'قضاء الحاجة',energy:'النشاط',
lvl:['عادي كيما العادة','نقص شوية','نقص بزاف ولا وقف','ما لاحظتش'],
note:'ملاحظة قصيرة للبيطري',notePh:'مثال: يختبئ أكثر من العادة من البارح. بلا رقم هاتف ولا عنوان دقيق',
warn:'إذا بان صعوبة تنفس ولا انهيار ولا نزيف كبير، ما تستناش تكمل القائمة: اتصل ببيطري طوارئ ذرك وروح بأمان.',
items:[
['نقل آمن','صندوق نقل مغلق مليح للقط، ولا مقود وحزام للكلب، وما تخليهش حر في السيارة'],
['بطانية مألوفة','بطانية ولا قماش فيه ريحة الدار باش ينقص التوتر في الطريق'],
['دفتر ولا أوراق','دفتر التلقيح ولا أي ورقة بيطرية عندك، إذا موجودة'],
['ملاحظات مكتوبة','وقتاش بدات العلامة، والأكل والشرب وقضاء الحاجة والنشاط'],
['صورة ولا فيديو','إذا العلامة تبان وتروح، صورة قصيرة من بعيد بلا ما تعرض روحك ولا الحيوان للخطر'],
['سؤال الصيام','اسأل البيطري قبل الزيارة إذا لازم صيام، وما تصوموش وحدك'],
['طريق ووقت','تعرف العنوان العام للعيادة ووقت الوصول، وعندك حل نقل للرجوع'],
['أسئلة جاهزة','حضر أسئلتك: واش نراقب في الدار، وقتاش نرجع، وواش العلامات اللي تستعجل']]},
fr:{title:'Préparer la visite vétérinaire',sub:'Une liste pratique et un résumé d’observations pour aider le vétérinaire. Tout reste sur votre appareil ; ce n’est ni un diagnostic, ni un médicament, ni un remplacement du vétérinaire.',
species:'Animal',cat:'Chat',dog:'Chien',progress:'prêt',of:'sur',reset:'Recommencer',copy:'Copier le résumé vétérinaire',copied:'Résumé copié',
obsT:'Vos observations avant la visite',since:'Depuis quand le signe a-t-il commencé ?',sinceOpts:['Aujourd’hui','Depuis deux ou trois jours','Depuis une semaine ou plus','Je ne sais pas'],
eat:'Appétit',drink:'Boisson',toilet:'Besoins',energy:'Énergie',
lvl:['Normal comme d’habitude','Un peu diminué','Très diminué ou arrêté','Non observé'],
note:'Note courte pour le vétérinaire',notePh:'Exemple : se cache plus que d’habitude depuis hier. Sans téléphone ni adresse exacte',
warn:'Difficulté à respirer, effondrement ou gros saignement : n’attendez pas la liste, appelez un vétérinaire d’urgence maintenant.',
items:[
['Transport sûr','Caisse bien fermée pour un chat, laisse et harnais pour un chien, jamais libre dans la voiture'],
['Couverture familière','Une couverture avec l’odeur de la maison pour réduire le stress'],
['Carnet ou papiers','Carnet de vaccination ou papiers vétérinaires, si vous en avez'],
['Observations écrites','Début du signe, appétit, boisson, besoins et énergie'],
['Photo ou vidéo','Si le signe va et vient, une courte image de loin sans danger'],
['Question du jeûne','Demandez au vétérinaire avant la visite si un jeûne est nécessaire, ne décidez pas seul'],
['Trajet et horaire','Adresse générale de la clinique, heure d’arrivée et transport du retour'],
['Questions prêtes','Que surveiller à la maison, quand revenir, quels signes sont urgents']]},
en:{title:'Prepare the vet visit',sub:'A practical checklist and observation summary to help the vet understand quickly. Everything stays on your device; this is not a diagnosis, medicine, or a substitute for a vet.',
species:'Animal',cat:'Cat',dog:'Dog',progress:'ready',of:'of',reset:'Start again',copy:'Copy vet summary',copied:'Summary copied',
obsT:'Your observations before the visit',since:'When did the sign start?',sinceOpts:['Today','Two or three days ago','A week or more ago','I do not know'],
eat:'Eating',drink:'Drinking',toilet:'Toilet',energy:'Energy',
lvl:['Normal as usual','A little less','Much less or stopped','Not observed'],
note:'Short note for the vet',notePh:'Example: hiding more than usual since yesterday. No phone or exact address',
warn:'Breathing difficulty, collapse or heavy bleeding: do not finish the list, call an emergency vet now and travel safely.',
items:[
['Safe transport','Secure carrier for a cat, lead and harness for a dog, never loose in the car'],
['Familiar blanket','A blanket with the smell of home to reduce travel stress'],
['Booklet or papers','Vaccination booklet or vet papers, if you have them'],
['Written observations','When the sign started, eating, drinking, toilet and energy'],
['Photo or video','If the sign comes and goes, a short safe image from a distance'],
['Fasting question','Ask the vet before the visit whether fasting is needed; do not decide alone'],
['Route and timing','General clinic location, arrival time and transport back'],
['Questions ready','What to watch at home, when to return, and which signs are urgent']]}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)return{sp:s.sp==='dog'?'dog':'cat',done:Array.isArray(s.done)?s.done.slice(0,8).map(Boolean):[],obs:(s.obs&&typeof s.obs==='object')?s.obs:{}}}catch(e){}return{sp:'cat',done:[],obs:{}}}
var state=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function sel(id,label,opts,val){return '<label class="vk-f"><span>'+label+'</span><select id="'+id+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(Number(val||0)===i?' selected':'')+'>'+o+'</option>'}).join('')+'</select></label>'}
function render(){
 var t=T[lang()],host=document.getElementById('vetkitBox');if(!host)return;
 var n=state.done.filter(Boolean).length,total=t.items.length,pct=Math.round(n/total*100),o=state.obs||{};
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<p class="vk-warn">'+t.warn+'</p>'
 +'<label class="vk-f vk-sp"><span>'+t.species+'</span><select id="vkSp"><option value="cat">'+t.cat+'</option><option value="dog">'+t.dog+'</option></select></label>'
 +'<div class="vk-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'" aria-label="'+t.progress+'"><i style="width:'+pct+'%"></i></div>'
 +'<p class="vk-count" aria-live="polite"><b>'+n+' '+t.of+' '+total+'</b> '+t.progress+' — '+pct+'%</p>'
 +'<div class="vk-list">'+t.items.map(function(it,i){
   return '<label class="vk-item'+(state.done[i]?' vk-done':'')+'"><input type="checkbox" data-vk="'+i+'"'+(state.done[i]?' checked':'')+'><span><b>'+it[0]+'</b><small>'+it[1]+'</small></span></label>';
 }).join('')+'</div>'
 +'<h4>'+t.obsT+'</h4><div class="vk-obs">'
 +sel('vkSince',t.since,t.sinceOpts,o.since)
 +sel('vkEat',t.eat,t.lvl,o.eat)+sel('vkDrink',t.drink,t.lvl,o.drink)
 +sel('vkToilet',t.toilet,t.lvl,o.toilet)+sel('vkEnergy',t.energy,t.lvl,o.energy)
 +'</div>'
 +'<label class="vk-f"><span>'+t.note+'</span><textarea id="vkNote" rows="3" maxlength="300" placeholder="'+esc(t.notePh)+'">'+esc(o.note||'')+'</textarea></label>'
 +'<div class="vk-actions"><button type="button" class="btn btn-green" id="vkCopy">'+t.copy+'</button>'
 +'<button type="button" class="btn btn-soft" id="vkReset">'+t.reset+'</button></div>'
 +'<p class="vk-msg" id="vkMsg" role="status" aria-live="polite"></p>';
 var sp=document.getElementById('vkSp');sp.value=state.sp;
 sp.addEventListener('change',function(){state.sp=sp.value;save();render();document.getElementById('vkSp').focus()});
 host.querySelectorAll('[data-vk]').forEach(function(c){c.addEventListener('change',function(){
   state.done[Number(c.getAttribute('data-vk'))]=c.checked;save();
   var idx=c.getAttribute('data-vk');render();
   var n2=host.querySelector('[data-vk="'+idx+'"]');if(n2)n2.focus();
 })});
 [['vkSince','since'],['vkEat','eat'],['vkDrink','drink'],['vkToilet','toilet'],['vkEnergy','energy']].forEach(function(p){
   document.getElementById(p[0]).addEventListener('change',function(e){state.obs[p[1]]=Number(e.target.value);save()});
 });
 document.getElementById('vkNote').addEventListener('input',function(e){state.obs.note=e.target.value.slice(0,300);save()});
 document.getElementById('vkReset').addEventListener('click',function(){state.done=[];state.obs={};save();render()});
 document.getElementById('vkCopy').addEventListener('click',function(){
   var oo=state.obs||{};
   var lines=[t.title+' — '+(state.sp==='dog'?t.dog:t.cat),'',
     t.since+' '+t.sinceOpts[oo.since||0],
     t.eat+': '+t.lvl[oo.eat||0],t.drink+': '+t.lvl[oo.drink||0],
     t.toilet+': '+t.lvl[oo.toilet||0],t.energy+': '+t.lvl[oo.energy||0]];
   if(oo.note)lines.push(t.note+': '+oo.note);
   lines=lines.concat(['',n+'/'+total+' '+t.progress])
     .concat(t.items.map(function(it,i){return (state.done[i]?'[x] ':'[ ] ')+it[0]}))
     .concat(['',t.warn,'https://nexoravario.github.io/rafiq/#treatment']);
   var txt=lines.join('\n'),msg=document.getElementById('vkMsg');
   function ok(){msg.textContent=t.copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,fallback)}else fallback();
 });
}
function init(){
 var view=document.getElementById('view-treatment');if(!view||document.getElementById('vetkitBox'))return;
 var sec=document.createElement('section');sec.id='vetkitBox';sec.className='panel vk-panel';
 var grid=document.getElementById('treatmentGrid');
 if(grid)view.insertBefore(sec,grid);else view.appendChild(sec);
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
