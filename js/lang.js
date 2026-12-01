(function () {
  var STORAGE_KEY = 'radice_lang';

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'fr') return saved;
    } catch (e) {}
    return 'fr';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function applyLang(lang, persist) {
    var isAr = (lang === 'ar');
    if (persist !== false) {
      saveLang(isAr ? 'ar' : 'fr');
    }

    document.documentElement.lang = isAr ? 'ar' : 'fr';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    if (document.body) {
      document.body.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    }

    var titleEl = document.querySelector('title[data-fr]');
    if (titleEl) {
      document.title = isAr ? (titleEl.dataset.ar || titleEl.dataset.fr) : titleEl.dataset.fr;
    }

    var langBtn = document.getElementById('lang');
    if (langBtn) {
      langBtn.textContent = isAr ? 'FR' : 'AR';
      langBtn.setAttribute('aria-label', isAr ? 'Passer le site en français' : 'تغيير اللغة إلى العربية');
    }

    document.querySelectorAll('[data-fr]').forEach(function (el) {
      if (el.tagName === 'TITLE') return;
      var nextVal = isAr ? el.dataset.ar : el.dataset.fr;
      if (typeof nextVal !== 'string') return;

      if (el.tagName === 'OPTION') {
        el.textContent = nextVal;
        return;
      }

      if (el.dataset.html === 'true' || nextVal.indexOf('<br') !== -1 || nextVal.indexOf('<span') !== -1) {
        el.innerHTML = nextVal;
      } else {
        el.textContent = nextVal;
      }
    });

    document.querySelectorAll('[data-placeholder-fr]').forEach(function (el) {
      el.placeholder = isAr ? (el.dataset.placeholderAr || '') : (el.dataset.placeholderFr || '');
    });

    document.querySelectorAll('[data-title-fr]').forEach(function (el) {
      el.title = isAr ? (el.dataset.titleAr || '') : (el.dataset.titleFr || '');
    });

    document.querySelectorAll('[data-aria-fr]').forEach(function (el) {
      el.setAttribute('aria-label', isAr ? (el.dataset.ariaAr || '') : (el.dataset.ariaFr || ''));
    });

    document.querySelectorAll('[data-alt-fr]').forEach(function (el) {
      el.alt = isAr ? (el.dataset.altAr || '') : (el.dataset.altFr || '');
    });

    if (typeof window.__refreshHeroLang === 'function') {
      window.__refreshHeroLang(isAr);
    }
    if (typeof window.__refreshLibertePlans === 'function') {
      window.__refreshLibertePlans();
    }
    if (typeof window.__refreshRenaissancePlans === 'function') {
      window.__refreshRenaissancePlans();
    }

    document.documentElement.classList.remove('i18n-pending');
  }

  window.getRadiceLang = function () {
    return document.documentElement.dir === 'rtl' ? 'ar' : 'fr';
  };

  window.setRadiceLang = function (lang) {
    applyLang(lang === 'ar' ? 'ar' : 'fr', true);
  };

  function initLang() {
    var current = getSavedLang();
    applyLang(current, false);

    var langBtn = document.getElementById('lang');
    if (langBtn && !langBtn.dataset.langBound) {
      langBtn.dataset.langBound = 'true';
      langBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var next = (window.getRadiceLang() === 'ar') ? 'fr' : 'ar';
        applyLang(next, true);
      });
    }
  }

  // Execute immediately at the end of <body> before first paint (with DOMContentLoaded fallback if ever placed in <head>)
  if (document.getElementById('lang') || document.body) {
    initLang();
  } else {
    document.addEventListener('DOMContentLoaded', initLang);
  }

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY && (e.newValue === 'ar' || e.newValue === 'fr')) {
      applyLang(e.newValue, false);
    }
  });
})();
