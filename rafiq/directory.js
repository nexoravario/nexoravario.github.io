/* Rafiq tools directory: search and jump to every planner. Reads live titles only, no data collected. */
(function(){
'use strict';
var IDS=['readyBox','handoverBox','profileBox','followupBox','lostBox','aidBox','weatherBox','transportBox','gobagBox','orphanBox','foodSafe','donateBox','stationCareBox','vetkitBox','sterilBox','vaccBox','seniorBox','volplanBox','fosterBox','shiftBox','sitterBox','calmBox','homesafeBox','routineBox','playBox','neighbourBox','noiseBox','moveBox','babyBox','wcBox','groomBox','walkBox','carrierBox','recallBox','aloneBox'];
var T={
ar:{title:'كل أدوات رفيق في بلاصة وحدة',sub:'حوس على أي مخطط بالاسم ولا صفيه حسب القسم، واضغط عليه يديك ليه مباشرة. البحث يخدم في جهازك برك.',
search:'حوس على أداة',ph:'مثال: تبني، بيطري، متطوع، أكل',cat:'القسم',all:'كل الأقسام',clear:'امسح البحث',
count:function(n,total){return n+' من '+total+' أداة'},empty:'ما لقينا حتى أداة بهذا البحث. جرب كلمة أخرى ولا امسح البحث.',open:'افتح الأداة',views:{adoption:'التبني',rescue:'الإنقاذ',food:'الأكل',stations:'المحطات',treatment:'العلاج',volunteers:'التطوع',behaviour:'السلوك'}},
fr:{title:'Tous les outils Rafiq au même endroit',sub:'Cherchez un planificateur par son nom ou filtrez par section, puis touchez-le pour y aller directement. La recherche reste sur votre appareil.',
search:'Chercher un outil',ph:'Exemple : adoption, vétérinaire, bénévole, nourriture',cat:'Section',all:'Toutes les sections',clear:'Effacer la recherche',
count:function(n,total){return n+' outil(s) sur '+total},empty:'Aucun outil ne correspond à cette recherche. Essayez un autre mot ou effacez la recherche.',open:'Ouvrir l’outil',views:{adoption:'Adoption',rescue:'Sauvetage',food:'Nourriture',stations:'Stations',treatment:'Soins',volunteers:'Bénévolat',behaviour:'Comportement'}},
en:{title:'All Rafiq tools in one place',sub:'Search any planner by name or filter by section, then tap it to go straight there. Search works on your device only.',
search:'Search for a tool',ph:'Example: adoption, vet, volunteer, food',cat:'Section',all:'All sections',clear:'Clear search',
count:function(n,total){return n+' of '+total+' tools'},empty:'No tool matches this search. Try another word or clear the search.',open:'Open the tool',views:{adoption:'Adoption',rescue:'Rescue',food:'Food',stations:'Stations',treatment:'Treatment',volunteers:'Volunteer',behaviour:'Behaviour'}}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(v){return String(v||'').toLowerCase().replace(/[ً-ٰٟـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
var query='',cat='';
function tools(){
 return IDS.map(function(id){
  var sec=document.getElementById(id);if(!sec)return null;
  var view=sec.closest('.view');var h=sec.querySelector('h3');
  if(!view||!h)return null;
  var viewId=view.id.replace('view-','');
  var label=T[lang()].views[viewId]||viewId;
  return {id:id,view:viewId,label:label,title:h.textContent.trim()};
 }).filter(Boolean);
}
function render(){
 var t=T[lang()],host=document.getElementById('directoryBox');if(!host)return;
 var all=tools();
 var cats=[];all.forEach(function(x){if(!cats.some(function(c){return c.view===x.view}))cats.push({view:x.view,label:x.label})});
 var q=norm(query);
 var shown=all.filter(function(x){return (!cat||x.view===cat)&&(!q||norm(x.title+' '+x.label).indexOf(q)>-1)});
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p>'
 +'<div class="dr-tools"><label class="dr-f"><span>'+t.search+'</span><input id="drSearch" type="search" value="'+esc(query)+'" placeholder="'+esc(t.ph)+'" autocomplete="off"></label>'
 +'<label class="dr-f"><span>'+t.cat+'</span><select id="drCat"><option value="">'+t.all+'</option>'
 +cats.map(function(c){return '<option value="'+c.view+'"'+(cat===c.view?' selected':'')+'>'+esc(c.label)+'</option>'}).join('')
 +'</select></label>'
 +(query||cat?'<button type="button" class="btn btn-soft" id="drClear">'+t.clear+'</button>':'')
 +'</div>'
 +'<p class="dr-count" aria-live="polite"><b>'+t.count(shown.length,all.length)+'</b></p>'
 +(shown.length?'<div class="dr-grid">'+shown.map(function(x){
   return '<button type="button" class="dr-card" data-dr="'+x.id+'" data-drview="'+x.view+'" aria-label="'+esc(t.open+': '+x.title)+'"><span class="dr-cat">'+esc(x.label)+'</span><b>'+esc(x.title)+'</b></button>';
 }).join('')+'</div>':'<p class="dr-empty" aria-live="polite">'+t.empty+'</p>');
 var input=document.getElementById('drSearch');
 input.addEventListener('input',function(){
  query=input.value;var pos=input.selectionStart;render();
  var n=document.getElementById('drSearch');n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}
 });
 document.getElementById('drCat').addEventListener('change',function(e){cat=e.target.value;render();document.getElementById('drCat').focus()});
 var clear=document.getElementById('drClear');
 if(clear)clear.addEventListener('click',function(){query='';cat='';render();document.getElementById('drSearch').focus()});
 host.querySelectorAll('[data-dr]').forEach(function(b){b.addEventListener('click',function(){
  var viewId=b.getAttribute('data-drview');
  document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('active',v.id==='view-'+viewId)});
  document.querySelectorAll('#bottomNav button').forEach(function(n){n.classList.toggle('active',n.dataset.view===viewId)});
  try{history.replaceState(null,'','#'+viewId)}catch(e){}
  setTimeout(function(){
   var sec=document.getElementById(b.getAttribute('data-dr'));if(!sec)return;
   sec.scrollIntoView({block:'start'});
   sec.classList.add('dr-highlight');setTimeout(function(){sec.classList.remove('dr-highlight')},2400);
   var h=sec.querySelector('h3');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
  },80);
 })});
}
function init(){
 var home=document.getElementById('view-home');if(!home||document.getElementById('directoryBox'))return;
 var sec=document.createElement('section');sec.id='directoryBox';sec.className='panel dr-panel';
 var heads=home.querySelectorAll('.section-head');
 if(heads.length>1)home.insertBefore(sec,heads[1]);else home.appendChild(sec);
 render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,60)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
