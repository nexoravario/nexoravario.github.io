/* Rafiq world-class module: original implementation, local-only, no fake data */
(function(){
const L=()=>localStorage.getItem('rafiq-lang')||'ar';
const W={
ar:{nav:'أدوات عالمية',title:'أدوات عالمية في رفيق',sub:'طرق مجربة عالميا، بصيغة أصلية وآمنة، وكل شيء يبقى في جهازك',lost:'ملصق مفقود أو موجود',lostP:'اصنع ملصقا واضحا للمشاركة والطباعة. خلي علامة وحدة سرية باش تتأكد من صاحب الحيوان.',kind:'الحالة',lostOpt:'مفقود',foundOpt:'موجود',petName:'اسم الحيوان',species:'النوع',cat:'قط',dog:'كلب',area:'الحي أو البلدية بلا عنوان دقيق',marks:'اللون والعلامات الظاهرة',when:'آخر مرة شوهد',make:'اصنع الملصق',copy:'انسخ النص',print:'اطبع',match:'مطابقة المتبني',matchP:'جاوب بصدق ونقترح الطبع المناسب ودرجة الجاهزية، بلا وعود.',home:'السكن',flat:'شقة',house:'دار مع مساحة',time:'الوقت اليومي',little:'قليل',mid:'متوسط',much:'بزاف',exp:'الخبرة',none:'أول مرة',some:'عندي خبرة',calc:'احسب المطابقة',tnr:'متابعة التعقيم TNR',tnrP:'تابع مجموعة قطط الحي: العدد، المعقمة، وعلامة الأذن، وموعد الإطعام الثابت.',total:'عدد القطط',done:'المعقمة والمطعمة',feed:'وقت الإطعام اليومي',save:'احفظ في الجهاز',shift:'مناوبات المتطوع والحاضن',shiftP:'خطط مناوبتك وسجل ساعاتك في جهازك، مع بديل احتياطي لكل مهمة.',role:'الدور',day:'اليوم',hours:'الساعات',add:'زيد المناوبة',alert:'تنبيه بحث محفوظ',alertP:'احفظ مرشحاتك ويراجعها التطبيق في جهازك عند الفتح. لا إشعارات خادم في النسخة التجريبية.',temp:'الطبع',any:'الكل',calm:'هادئ',active:'نشيط',social:'اجتماعي',id:'بطاقة هوية الحيوان',idP:'بطاقة قابلة للطباعة للطوق أو المحفظة. لا تكتب عنوانا دقيقا.',note:'ملاحظة مهمة للحارس أو البيطري',saved:'تحفظ في جهازك فقط',copied:'تنسخ النص',ready:'الجاهزية',suggest:'الاقتراح',posterFoot:'شارك الملصق في الحي وصفحات المنطقة، وراجع الملاجئ والبياطرة القريبين',tnrLeft:'باقي للتعقيم',shiftTotal:'مجموع الساعات',alertSaved:'تنبيهك محفوظ في هذا الجهاز',clear:'امسح أدواتي المحلية'},
fr:{nav:'Outils mondiaux',title:'Outils mondiaux dans Rafiq',sub:'Méthodes éprouvées, version originale et sûre, tout reste sur votre appareil',lost:'Affiche perdu ou trouvé',lostP:'Créez une affiche claire à partager et imprimer. Gardez un signe secret pour vérifier le propriétaire.',kind:'Situation',lostOpt:'Perdu',foundOpt:'Trouvé',petName:'Nom de l’animal',species:'Espèce',cat:'Chat',dog:'Chien',area:'Quartier ou commune, sans adresse exacte',marks:'Couleur et signes visibles',when:'Vu pour la dernière fois',make:'Créer l’affiche',copy:'Copier le texte',print:'Imprimer',match:'Compatibilité adoptant',matchP:'Répondez honnêtement: tempérament conseillé et niveau de préparation, sans promesse.',home:'Logement',flat:'Appartement',house:'Maison avec espace',time:'Temps chaque jour',little:'Peu',mid:'Moyen',much:'Beaucoup',exp:'Expérience',none:'Première fois',some:'J’ai de l’expérience',calc:'Calculer',tnr:'Suivi stérilisation TNR',tnrP:'Suivez une colonie: nombre, stérilisés, oreille marquée, heure fixe de nourrissage.',total:'Nombre de chats',done:'Stérilisés et vaccinés',feed:'Heure quotidienne de nourrissage',save:'Enregistrer sur l’appareil',shift:'Permanences bénévole et famille d’accueil',shiftP:'Planifiez votre permanence et vos heures sur l’appareil, avec un remplaçant.',role:'Rôle',day:'Jour',hours:'Heures',add:'Ajouter',alert:'Alerte de recherche enregistrée',alertP:'Enregistrez vos filtres, vérifiés sur l’appareil à l’ouverture. Aucune notification serveur en démo.',temp:'Tempérament',any:'Tous',calm:'Calme',active:'Actif',social:'Sociable',id:'Carte d’identité de l’animal',idP:'Carte imprimable pour collier ou portefeuille. Aucune adresse exacte.',note:'Note importante pour gardien ou vétérinaire',saved:'Enregistré sur votre appareil',copied:'Texte copié',ready:'Préparation',suggest:'Conseil',posterFoot:'Partagez dans le quartier et vérifiez refuges et vétérinaires proches',tnrLeft:'Restent à stériliser',shiftTotal:'Total des heures',alertSaved:'Alerte enregistrée sur cet appareil',clear:'Effacer mes outils locaux'},
en:{nav:'World tools',title:'World-class tools in Rafiq',sub:'Proven global methods, original and safe, everything stays on your device',lost:'Lost or found poster',lostP:'Make a clear poster to share and print. Keep one marking secret to verify the owner.',kind:'Status',lostOpt:'Lost',foundOpt:'Found',petName:'Animal name',species:'Species',cat:'Cat',dog:'Dog',area:'Neighbourhood or town, no exact address',marks:'Colour and visible markings',when:'Last seen',make:'Make poster',copy:'Copy text',print:'Print',match:'Adopter matching',matchP:'Answer honestly for a temperament suggestion and readiness score, no promises.',home:'Home',flat:'Flat',house:'House with space',time:'Daily time',little:'Little',mid:'Medium',much:'Plenty',exp:'Experience',none:'First time',some:'I have experience',calc:'Calculate match',tnr:'TNR colony tracker',tnrP:'Track a cat colony: count, sterilised, ear-tip, and a fixed feeding time.',total:'Number of cats',done:'Sterilised and vaccinated',feed:'Daily feeding time',save:'Save on device',shift:'Volunteer and foster shifts',shiftP:'Plan your shift and log hours on your device, with a backup for each task.',role:'Role',day:'Day',hours:'Hours',add:'Add shift',alert:'Saved-search alert',alertP:'Save filters checked on your device when opened. No server notifications in the demo.',temp:'Temperament',any:'All',calm:'Calm',active:'Active',social:'Social',id:'Pet ID card',idP:'Printable card for collar or wallet. Never write an exact address.',note:'Important note for sitter or vet',saved:'Saved on your device only',copied:'Text copied',ready:'Readiness',suggest:'Suggestion',posterFoot:'Share locally and check nearby shelters and vets',tnrLeft:'Still to sterilise',shiftTotal:'Total hours',alertSaved:'Alert saved on this device',clear:'Clear my local tools'}};
const t=k=>(W[L()]||W.ar)[k]||k;
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}localStorage.setItem(k,JSON.stringify(v))}
function render(){
 let sec=document.getElementById('view-world');
 if(!sec){sec=document.createElement('section');sec.id='view-world';sec.className='view';document.querySelector('main').appendChild(sec)}
 const tnr=store('rafiq-world-tnr')||{total:0,done:0,feed:''};
 const shifts=store('rafiq-world-shifts')||[];
 const pct=tnr.total?Math.min(100,Math.round(tnr.done/tnr.total*100)):0;
 sec.innerHTML=`<div class="page-head"><span class="kicker">${t('nav')}</span><h2 class="page-title">${t('title')}</h2><p class="lead">${t('sub')}</p></div>
 <div class="world-grid">
 <article class="world-card"><h3>🔎 ${t('lost')}</h3><p>${t('lostP')}</p>
 <label>${t('kind')}<select id="wKind"><option>${t('lostOpt')}</option><option>${t('foundOpt')}</option></select></label>
 <label>${t('petName')}<input id="wName" autocomplete="off"></label>
 <label>${t('species')}<select id="wSpecies"><option>${t('cat')}</option><option>${t('dog')}</option></select></label>
 <label>${t('area')}<input id="wArea" autocomplete="off"></label>
 <label>${t('marks')}<textarea id="wMarks" rows="2"></textarea></label>
 <label>${t('when')}<input id="wWhen" autocomplete="off"></label>
 <button class="btn btn-primary" id="wMake">${t('make')}</button> <button class="btn btn-soft" id="wCopy">${t('copy')}</button> <button class="btn btn-soft" onclick="window.print()">${t('print')}</button>
 <div class="world-out" id="wPoster" aria-live="polite"></div></article>

 <article class="world-card"><h3>🏠 ${t('match')}</h3><p>${t('matchP')}</p>
 <label>${t('home')}<select id="wHome"><option value="1">${t('flat')}</option><option value="2">${t('house')}</option></select></label>
 <label>${t('time')}<select id="wTime"><option value="0">${t('little')}</option><option value="1">${t('mid')}</option><option value="2">${t('much')}</option></select></label>
 <label>${t('exp')}<select id="wExp"><option value="0">${t('none')}</option><option value="2">${t('some')}</option></select></label>
 <button class="btn btn-primary" id="wCalc">${t('calc')}</button><div class="world-out" id="wMatch" aria-live="polite"></div></article>

 <article class="world-card"><h3>🐱 ${t('tnr')}</h3><p>${t('tnrP')}</p>
 <label>${t('total')}<input id="wTotal" type="number" min="0" value="${esc(tnr.total)}"></label>
 <label>${t('done')}<input id="wDone" type="number" min="0" value="${esc(tnr.done)}"></label>
 <label>${t('feed')}<input id="wFeed" type="time" value="${esc(tnr.feed)}"></label>
 <div class="world-bar"><i style="width:${pct}%"></i></div><b>${pct}%</b> • ${t('tnrLeft')}: ${Math.max(0,tnr.total-tnr.done)}
 <br><button class="btn btn-primary" id="wTnrSave">${t('save')}</button></article>

 <article class="world-card"><h3>🤝 ${t('shift')}</h3><p>${t('shiftP')}</p>
 <label>${t('role')}<input id="wRole" autocomplete="off"></label>
 <label>${t('day')}<input id="wDay" type="date"></label>
 <label>${t('hours')}<input id="wHours" type="number" min="0" step="0.5"></label>
 <button class="btn btn-primary" id="wShiftAdd">${t('add')}</button>
 <div class="world-out">${shifts.map(s=>esc(s.day)+' • '+esc(s.role)+' • '+esc(s.hours)).join('\n')}${shifts.length?'\n':''}${t('shiftTotal')}: ${shifts.reduce((a,s)=>a+(+s.hours||0),0)}</div></article>

 <article class="world-card"><h3>🔔 ${t('alert')}</h3><p>${t('alertP')}</p>
 <label>${t('species')}<select id="wAlertSpecies"><option value="">${t('any')}</option><option value="cat">${t('cat')}</option><option value="dog">${t('dog')}</option></select></label>
 <label>${t('temp')}<select id="wAlertTemp"><option value="">${t('any')}</option><option value="calm">${t('calm')}</option><option value="active">${t('active')}</option><option value="social">${t('social')}</option></select></label>
 <button class="btn btn-primary" id="wAlertSave">${t('save')}</button><div class="world-out" id="wAlertOut" aria-live="polite"></div></article>

 <article class="world-card"><h3>🪪 ${t('id')}</h3><p>${t('idP')}</p>
 <label>${t('petName')}<input id="wIdName" autocomplete="off"></label>
 <label>${t('marks')}<input id="wIdMarks" autocomplete="off"></label>
 <label>${t('note')}<textarea id="wIdNote" rows="2"></textarea></label>
 <button class="btn btn-primary" id="wIdMake">${t('make')}</button>
 <div class="world-out id-card" id="wIdOut" aria-live="polite">🐾 Rafiq</div></article>
 </div>
 <p style="margin-top:18px"><button class="btn btn-soft" id="wClear">${t('clear')}</button></p>`;
 const $=id=>document.getElementById(id);
 $('wMake').onclick=()=>{$('wPoster').textContent=`${$('wKind').value} • ${$('wSpecies').value}\n${t('petName')}: ${$('wName').value}\n${t('area')}: ${$('wArea').value}\n${t('marks')}: ${$('wMarks').value}\n${t('when')}: ${$('wWhen').value}\n${t('posterFoot')}\nhttps://nexoravario.github.io/rafiq/`};
 $('wCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('wPoster').textContent);$('wPoster').textContent+='\n✓ '+t('copied')}catch(e){}};
 $('wCalc').onclick=()=>{const s=+$('wHome').value+ +$('wTime').value+ +$('wExp').value;const temp=s>=5?t('active'):s>=3?t('social'):t('calm');$('wMatch').textContent=`${t('ready')}: ${Math.round(s/6*100)}%\n${t('suggest')}: ${temp}`};
 $('wTnrSave').onclick=()=>{store('rafiq-world-tnr',{total:+$('wTotal').value||0,done:+$('wDone').value||0,feed:$('wFeed').value});render();showWorld()};
 $('wShiftAdd').onclick=()=>{const a=store('rafiq-world-shifts')||[];a.push({role:$('wRole').value,day:$('wDay').value,hours:+$('wHours').value||0});store('rafiq-world-shifts',a);render();showWorld()};
 $('wAlertSave').onclick=()=>{store('rafiq-world-alert',{species:$('wAlertSpecies').value,temp:$('wAlertTemp').value});$('wAlertOut').textContent='✓ '+t('alertSaved')};
 $('wIdMake').onclick=()=>{$('wIdOut').textContent=`🐾 Rafiq\n${$('wIdName').value}\n${$('wIdMarks').value}\n${$('wIdNote').value}\nnexoravario.github.io/rafiq`};
 $('wClear').onclick=()=>{['rafiq-world-tnr','rafiq-world-shifts','rafiq-world-alert'].forEach(k=>localStorage.removeItem(k));render();showWorld()};
}
function showWorld(){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-world'));history.replaceState(null,'','#world');window.scrollTo({top:0,behavior:'smooth'})}
function navBtn(){
 const nav=document.getElementById('bottomNav');if(!nav)return;
 let b=document.getElementById('worldNav');
 if(!b){b=document.createElement('button');b.id='worldNav';nav.appendChild(b)}
 b.innerHTML=`<span>🌍</span>${t('nav')}`;b.onclick=()=>{render();showWorld()};
}
function init(){render();navBtn();if(location.hash==='#world')showWorld();
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{render();navBtn();if(location.hash==='#world')showWorld()},0)));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
