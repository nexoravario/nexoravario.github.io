/* Rafiq lost/found poster builder. Local only: no phone, no exact address, no sending. */
(function(){
'use strict';
var KEY='rafiq-lost-draft';
var T={
ar:{title:'إعلان حيوان ضائع ولا ملقى',sub:'عمّر غير المعلومات العامة وانسخ إعلان واضح للنشر. ما تكتبش رقمك ولا عنوانك الدقيق هنا، وخلي علامة وحدة سرية باش تتأكد من صاحب الحيوان الحقيقي.',
kind:'الحالة',lost:'ضائع: نحوس عليه',found:'ملقى: لقيتو ونحوس على صاحبو',species:'النوع',cat:'قط',dog:'كلب',
name:'الاسم إذا معروف',namePh:'مثال: مينو',colour:'اللون والعلامات الظاهرة',colourPh:'مثال: أبيض وبني، بقعة سوداء في الأذن اليسرى',
wilaya:'الولاية',chooseWilaya:'اختر الولاية',area:'البلدية ولا الحي العام برك',areaPh:'مثال: أولاد يعيش، بلا رقم دار ولا زنقة دقيقة',
date:'نهار الضياع ولا اللقية',collar:'الطوق',collarYes:'لابس طوق',collarNo:'بلا طوق',collarUnknown:'ما نعرفش',
temp:'الطبع',calm:'هادئ ويقرب',shy:'خائف ويهرب',unknown:'ما نعرفش',
preview:'معاينة الإعلان',copy:'انسخ الإعلان',share:'شارك الإعلان',reset:'امسح المسودة',copied:'تنسخ الإعلان، الصقو وين تحب',
empty:'عمّر اللون والولاية والبلدية باش يخرج إعلان كامل',
warn:'للأمان: قابل في مكان عام، ما تبعثش دراهم للي يقول لقاه، واطلب من المدعي يوصف العلامة السرية ولا يوري تصاور قديمة قبل التسليم.',
posterLost:'حيوان ضائع، عاونونا نلقاوه',posterFound:'حيوان ملقى، نحوسو على صاحبو',
labels:{species:'النوع',name:'الاسم',colour:'اللون والعلامات',place:'البلاصة العامة',date:'النهار',collar:'الطوق',temp:'الطبع'},
foot:'إذا شفتو ما تجريش وراه، صورو من بعيد وبلغ صاحب الإعلان. إعلان تحضر برفيق: https://nexoravario.github.io/rafiq/#rescue'},
fr:{title:'Affiche animal perdu ou trouvé',sub:'Remplissez seulement des informations générales et copiez une annonce claire. N’écrivez ni téléphone ni adresse exacte ici, et gardez un signe secret pour vérifier le vrai propriétaire.',
kind:'Situation',lost:'Perdu : je le cherche',found:'Trouvé : je cherche son propriétaire',species:'Espèce',cat:'Chat',dog:'Chien',
name:'Nom si connu',namePh:'Exemple : Minou',colour:'Couleur et signes visibles',colourPh:'Exemple : blanc et marron, tache noire sur l’oreille gauche',
wilaya:'Wilaya',chooseWilaya:'Choisissez la wilaya',area:'Commune ou quartier général seulement',areaPh:'Exemple : Ouled Yaich, sans numéro ni rue exacte',
date:'Jour de la perte ou de la trouvaille',collar:'Collier',collarYes:'Porte un collier',collarNo:'Sans collier',collarUnknown:'Je ne sais pas',
temp:'Caractère',calm:'Calme et approche',shy:'Craintif et fuit',unknown:'Je ne sais pas',
preview:'Aperçu de l’annonce',copy:'Copier l’annonce',share:'Partager l’annonce',reset:'Effacer le brouillon',copied:'Annonce copiée, collez-la où vous voulez',
empty:'Remplissez couleur, wilaya et commune pour une annonce complète',
warn:'Sécurité : rencontrez-vous dans un lieu public, n’envoyez pas d’argent à qui dit l’avoir trouvé, et demandez le signe secret ou d’anciennes photos avant de le remettre.',
posterLost:'Animal perdu, aidez-nous à le retrouver',posterFound:'Animal trouvé, nous cherchons son propriétaire',
labels:{species:'Espèce',name:'Nom',colour:'Couleur et signes',place:'Lieu général',date:'Jour',collar:'Collier',temp:'Caractère'},
foot:'Si vous le voyez, ne courez pas après lui : photographiez de loin et prévenez l’auteur. Annonce préparée avec Rafiq : https://nexoravario.github.io/rafiq/#rescue'},
en:{title:'Lost or found animal poster',sub:'Fill in general details only and copy a clear notice to publish. Do not write your phone or exact address here, and keep one marking secret to verify the real owner.',
kind:'Situation',lost:'Lost: I am looking for it',found:'Found: looking for its owner',species:'Species',cat:'Cat',dog:'Dog',
name:'Name if known',namePh:'Example: Minou',colour:'Colour and visible markings',colourPh:'Example: white and brown, black patch on the left ear',
wilaya:'Wilaya',chooseWilaya:'Choose the wilaya',area:'Commune or general neighbourhood only',areaPh:'Example: Ouled Yaich, no house number or exact street',
date:'Day lost or found',collar:'Collar',collarYes:'Wearing a collar',collarNo:'No collar',collarUnknown:'I do not know',
temp:'Temperament',calm:'Calm and approaches',shy:'Fearful and runs away',unknown:'I do not know',
preview:'Notice preview',copy:'Copy the notice',share:'Share the notice',reset:'Clear the draft',copied:'Notice copied, paste it wherever you like',
empty:'Fill in colour, wilaya and commune for a complete notice',
warn:'Safety: meet in a public place, send no money to anyone claiming to have found it, and ask the claimant for the secret marking or old photos before handing it over.',
posterLost:'Lost animal, please help us find it',posterFound:'Found animal, looking for its owner',
labels:{species:'Species',name:'Name',colour:'Colour and markings',place:'General area',date:'Day',collar:'Collar',temp:'Temperament'},
foot:'If you see it, do not chase it: take a photo from a distance and tell the poster. Notice prepared with Rafiq: https://nexoravario.github.io/rafiq/#rescue'}
};
function lang(){var l=localStorage.getItem('rafiq-lang');return T[l]?l:'ar'}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')return s}catch(e){}return{}}
var state=Object.assign({kind:'lost',species:'cat',name:'',colour:'',wilaya:'',area:'',date:'',collar:'unknown',temp:'unknown'},load());
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function wilayas(){
 var sel=document.getElementById('animalWilaya'),out=[];
 if(sel){Array.prototype.forEach.call(sel.options,function(o){if(o.value)out.push(o.textContent.replace(/^\d+\s*—\s*/,''))})}
 return out;
}
function posterText(t){
 var lines=[state.kind==='lost'?t.posterLost:t.posterFound,''];
 lines.push(t.labels.species+': '+(state.species==='dog'?t.dog:t.cat));
 if(state.name.trim())lines.push(t.labels.name+': '+state.name.trim());
 if(state.colour.trim())lines.push(t.labels.colour+': '+state.colour.trim());
 var place=[state.area.trim(),state.wilaya].filter(Boolean).join('، ');
 if(place)lines.push(t.labels.place+': '+place);
 if(state.date)lines.push(t.labels.date+': '+state.date);
 lines.push(t.labels.collar+': '+(state.collar==='yes'?t.collarYes:state.collar==='no'?t.collarNo:t.collarUnknown));
 lines.push(t.labels.temp+': '+(state.temp==='calm'?t.calm:state.temp==='shy'?t.shy:t.unknown));
 lines.push('',t.foot);
 return lines.join('\n');
}
function field(id,label,inner){return '<label class="lf-field"><span>'+label+'</span>'+inner+'</label>'}
function render(keepFocus){
 var t=T[lang()],host=document.getElementById('lostBox');if(!host)return;
 var activeId=keepFocus&&document.activeElement?document.activeElement.id:'';
 var wOpts='<option value="">'+t.chooseWilaya+'</option>'+wilayas().map(function(w){
   return '<option value="'+esc(w)+'"'+(state.wilaya===w?' selected':'')+'>'+esc(w)+'</option>'}).join('');
 function opts(pairs,val){return pairs.map(function(p){return '<option value="'+p[0]+'"'+(val===p[0]?' selected':'')+'>'+p[1]+'</option>'}).join('')}
 var complete=state.colour.trim()&&state.wilaya&&state.area.trim();
 host.innerHTML='<h3>'+t.title+'</h3><p>'+t.sub+'</p><div class="lf-grid">'
 +field('lfKind',t.kind,'<select id="lfKind">'+opts([['lost',t.lost],['found',t.found]],state.kind)+'</select>')
 +field('lfSpecies',t.species,'<select id="lfSpecies">'+opts([['cat',t.cat],['dog',t.dog]],state.species)+'</select>')
 +field('lfName',t.name,'<input id="lfName" type="text" maxlength="40" placeholder="'+esc(t.namePh)+'" value="'+esc(state.name)+'">')
 +field('lfColour',t.colour,'<input id="lfColour" type="text" maxlength="120" placeholder="'+esc(t.colourPh)+'" value="'+esc(state.colour)+'">')
 +field('lfWilaya',t.wilaya,'<select id="lfWilaya">'+wOpts+'</select>')
 +field('lfArea',t.area,'<input id="lfArea" type="text" maxlength="80" placeholder="'+esc(t.areaPh)+'" value="'+esc(state.area)+'">')
 +field('lfDate',t.date,'<input id="lfDate" type="date" value="'+esc(state.date)+'">')
 +field('lfCollar',t.collar,'<select id="lfCollar">'+opts([['yes',t.collarYes],['no',t.collarNo],['unknown',t.collarUnknown]],state.collar)+'</select>')
 +field('lfTemp',t.temp,'<select id="lfTemp">'+opts([['calm',t.calm],['shy',t.shy],['unknown',t.unknown]],state.temp)+'</select>')
 +'</div><h4>'+t.preview+'</h4>'
 +'<article class="lf-poster" aria-live="polite"><div class="lf-paw" aria-hidden="true">'+(state.species==='dog'?'🐶':'🐱')+'</div><pre>'+esc(posterText(t))+'</pre></article>'
 +(complete?'':'<p class="lf-empty">'+t.empty+'</p>')
 +'<p class="lf-warn">'+t.warn+'</p>'
 +'<div class="lf-actions"><button type="button" class="btn btn-green" id="lfCopy">'+t.copy+'</button>'
 +(navigator.share?'<button type="button" class="btn btn-soft" id="lfShare">'+t.share+'</button>':'')
 +'<button type="button" class="btn btn-soft" id="lfReset">'+t.reset+'</button></div>'
 +'<p class="lf-msg" id="lfMsg" role="status" aria-live="polite"></p>';
 [['lfKind','kind'],['lfSpecies','species'],['lfName','name'],['lfColour','colour'],['lfWilaya','wilaya'],['lfArea','area'],['lfDate','date'],['lfCollar','collar'],['lfTemp','temp']].forEach(function(pair){
   var el=document.getElementById(pair[0]);if(!el)return;
   el.addEventListener(el.tagName==='SELECT'?'change':'input',function(){
     state[pair[1]]=el.value;save();
     if(el.tagName==='SELECT')render(true);
     else{var pre=host.querySelector('.lf-poster pre');if(pre)pre.textContent=posterText(T[lang()]);
       var paw=host.querySelector('.lf-paw');if(paw)paw.textContent=state.species==='dog'?'🐶':'🐱';}
   });
 });
 document.getElementById('lfReset').addEventListener('click',function(){
   state={kind:'lost',species:'cat',name:'',colour:'',wilaya:'',area:'',date:'',collar:'unknown',temp:'unknown'};save();render();});
 document.getElementById('lfCopy').addEventListener('click',function(){
   var txt=posterText(T[lang()]),msg=document.getElementById('lfMsg');
   function ok(){msg.textContent=T[lang()].copied}
   function fallback(){var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){}ta.remove()}
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fallback);else fallback();
 });
 var sh=document.getElementById('lfShare');
 if(sh)sh.addEventListener('click',function(){navigator.share({text:posterText(T[lang()])}).catch(function(){})});
 if(activeId){var a=document.getElementById(activeId);if(a)a.focus()}
}
function init(){
 var view=document.getElementById('view-rescue');if(!view||document.getElementById('lostBox'))return;
 var sec=document.createElement('section');sec.id='lostBox';sec.className='panel lf-panel';
 view.appendChild(sec);render();
 document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
