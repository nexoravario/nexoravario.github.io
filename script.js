// NexoraVario — mobile nav toggle + footer year + product filter
(function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') links.classList.remove('open');
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ---------- Product search + category filter (index.html only) ----------
  var searchInput = document.getElementById('productSearch');
  var chipsBox = document.getElementById('productChips');
  var noResults = document.getElementById('noResults');
  var productsSection = document.getElementById('products');
  if (searchInput && chipsBox && productsSection) {
    var cards = Array.prototype.slice.call(productsSection.querySelectorAll('.grid .card'));

    // Category keyword sets, matched against each card's title first,
    // then its full text (title + description).
    var CATEGORIES = [
      { key: 'termux',    re: /termux|لينكس|linux/i },
      { key: 'ai',        re: /ذكاء|برومبت/ },
      { key: 'design',    re: /محتوى|تصميم|كاروسيل|canva|إنستغرام/i },
      { key: 'security',  re: /أمان|احمِ|حماية/ },
      { key: 'freelance', re: /العمل الحر|عمل حر|بيع|ترجمة|خمسات|بريكورام|سيرة ذاتية|ملف أعمال/ }
    ];

    function cardCategory(card) {
      var titleEl = card.querySelector('h3');
      var title = titleEl ? titleEl.textContent : '';
      var i;
      for (i = 0; i < CATEGORIES.length; i++) {
        if (CATEGORIES[i].re.test(title)) return CATEGORIES[i].key;
      }
      var text = card.textContent;
      for (i = 0; i < CATEGORIES.length; i++) {
        if (CATEGORIES[i].re.test(text)) return CATEGORIES[i].key;
      }
      return 'all';
    }

    cards.forEach(function (card) {
      card.setAttribute('data-cat', cardCategory(card));
    });

    var activeCat = 'all';

    // Normalize for search: drop the definite article "ال" after spaces so
    // "ذكاء اصطناعي" also matches "الذكاء الاصطناعي" in card text.
    function norm(s) {
      return s.toLowerCase().replace(/ ال/g, ' ').replace(/\s+/g, ' ');
    }

    function applyFilter() {
      var q = norm(searchInput.value.trim());
      var visible = 0;
      cards.forEach(function (card) {
        var catOk = (activeCat === 'all' || card.getAttribute('data-cat') === activeCat);
        var textOk = (!q || norm(card.textContent).indexOf(q) !== -1);
        var show = catOk && textOk;
        card.hidden = !show;
        if (show) visible++;
      });
      if (noResults) noResults.hidden = (visible !== 0);
    }

    chipsBox.addEventListener('click', function (e) {
      var btn = e.target;
      if (btn.tagName !== 'BUTTON') return;
      var chips = chipsBox.querySelectorAll('.chip');
      for (var i = 0; i < chips.length; i++) chips[i].classList.remove('active');
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cat') || 'all';
      applyFilter();
    });

    searchInput.addEventListener('input', applyFilter);
    applyFilter();
  }
})();
