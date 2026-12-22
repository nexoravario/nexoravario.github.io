// NexoraVario magazine: featured rotation, reveal, local site search
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var slides=[].slice.call(document.querySelectorAll('.feature-slide'));
  var buttons=[].slice.call(document.querySelectorAll('.slide-btn'));
  var current=0,timer=null;
  function show(i){current=(i+slides.length)%slides.length;slides.forEach(function(s,n){s.classList.toggle('active',n===current);s.hidden=n!==current;});buttons.forEach(function(b,n){b.setAttribute('aria-current',n===current?'true':'false');});}
  function start(){if(reduced||slides.length<2)return;clearInterval(timer);timer=setInterval(function(){show(current+1);},6000);}
  buttons.forEach(function(b,i){b.addEventListener('click',function(){show(i);start();});});
  if(slides.length){show(0);start();var card=document.querySelector('.feature-card');card.addEventListener('mouseenter',function(){clearInterval(timer);});card.addEventListener('mouseleave',start);card.addEventListener('focusin',function(){clearInterval(timer);});}
  var cards=[].slice.call(document.querySelectorAll('main .card, main .link-card'));
  if('IntersectionObserver' in window&&!reduced){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});},{rootMargin:'60px'});cards.forEach(function(c){c.classList.add('reveal');io.observe(c);});}
  var form=document.getElementById('siteSearch'),input=document.getElementById('siteSearchInput'),status=document.getElementById('searchStatus');
  function norm(s){return s.toLowerCase().replace(/[\u064b-\u0652]/g,'').replace(/\s+/g,' ').trim();}
  function filter(){var q=norm(input.value);var n=0;cards.forEach(function(c){var ok=!q||norm(c.textContent).indexOf(q)>-1;c.hidden=!ok;if(ok)n++;});
    document.querySelectorAll('main section.block').forEach(function(s){var any=[].slice.call(s.querySelectorAll('.card,.link-card,.faq-item')).some(function(c){return !c.hidden;});s.hidden=!!q&&!any;});
    status.textContent=q?('نتائج البحث عن «'+input.value.trim()+'»: '+n+' — امسح البحث لعرض كل الموقع'):'';status.hidden=!q;}
  if(form){form.addEventListener('submit',function(e){e.preventDefault();filter();document.querySelector('main').scrollIntoView({behavior:reduced?'auto':'smooth'});});input.addEventListener('input',filter);}
  var d=document.getElementById('today');
  function today(lang){if(d)d.textContent=new Intl.DateTimeFormat(lang==='fr'?'fr-DZ':'ar-DZ',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());}
  today(new URLSearchParams(location.search).get('lang')||localStorage.getItem('nexora-lang')||'ar');
  window.addEventListener('nexora-lang',function(e){today(e.detail);});
})();
