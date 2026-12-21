/* PULSE site core interactions: nav, copy chips, reveal, hero tabs, command explorer. */
(function () {
  'use strict';
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(reduceQuery && reduceQuery.matches); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts); }

  /* Copy helper with a fallback for browsers without the async clipboard. */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy'); document.body.removeChild(ta);
        if (ok) resolve(); else reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }

  /* Header state + mobile menu */
  var header = $('.site-header');
  var scrollTick = false;
  function headerScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    scrollTick = false;
  }
  on(window, 'scroll', function () { if (!scrollTick) { scrollTick = true; window.requestAnimationFrame(headerScroll); } }, { passive: true });
  headerScroll();

  var menuBtn = $('.menu-toggle'); var mobileNav = $('#mobile-nav');
  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNav.hidden = !open;
    if (open) { var first = $('a, button', mobileNav); if (first) first.focus({ preventScroll: true }); }
  }
  on(menuBtn, 'click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  on(mobileNav, 'click', function (e) { if (e.target.closest('a')) setMenu(false); });
  on(document, 'keydown', function (e) {
    if (e.key === 'Escape' && mobileNav && !mobileNav.hidden) { setMenu(false); if (menuBtn) menuBtn.focus(); }
  });
  on(document, 'click', function (e) {
    if (!mobileNav || mobileNav.hidden) return;
    if (!mobileNav.contains(e.target) && menuBtn && !menuBtn.contains(e.target)) setMenu(false);
  });
  on(window, 'resize', function () { if (window.innerWidth >= 1100 && mobileNav && !mobileNav.hidden) setMenu(false); });

  /* Copy buttons */
  $all('.copy-btn').forEach(function (btn) {
    var original = btn.getAttribute('data-label') || btn.textContent.trim();
    var timer = null;
    on(btn, 'click', function () {
      var text = btn.getAttribute('data-copy') || '';
      if (!text) return;
      var done = function (ok) {
        btn.classList.toggle('is-copied', ok);
        btn.textContent = ok ? (btn.getAttribute('data-copied') || 'Copied') : (btn.getAttribute('data-failed') || 'Select and copy');
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(function () { btn.classList.remove('is-copied'); btn.textContent = original; }, 1800);
        var statusId = btn.getAttribute('data-status');
        var status = statusId ? document.getElementById(statusId) : null;
        if (status) status.textContent = ok ? 'Copied to clipboard.' : 'Copy did not work. Select the text and copy it.';
      };
      copyText(text).then(function () { done(true); }, function () { done(false); });
    });
  });

  /* Reveal on scroll: adds .is-in once per element. Content is visible with no JS. */
  var revealEls = $all('.reveal, .reveal-group, .kinetic-scroll, .bars7, .tl-chart, [data-reveal]');
  if (reduced() || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Hero particles react to scroll with one transform on the layer. */
  var parallaxLayers = $all('[data-parallax]');
  if (parallaxLayers.length && !reduced()) {
    var pTick = false;
    var moveLayers = function () {
      var y = Math.min(window.scrollY || 0, 900);
      parallaxLayers.forEach(function (layer) { layer.style.transform = 'translate3d(0,' + (y * parseFloat(layer.getAttribute('data-parallax') || '0.08')).toFixed(2) + 'px,0)'; });
      pTick = false;
    };
    on(window, 'scroll', function () { if (!pTick) { pTick = true; window.requestAnimationFrame(moveLayers); } }, { passive: true });
    moveLayers();
  }

  /* Small rolling counter (example data), runs once when visible. */
  if (!reduced() && 'IntersectionObserver' in window) {
    var counters = $all('[data-countup]');
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target; cio.unobserve(el);
        var target = parseInt(el.getAttribute('data-countup'), 10) || 0;
        var start = null; var dur = 900;
        var step = function (ts) {
          if (start === null) start = ts;
          var p = Math.min(1, (ts - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) window.requestAnimationFrame(step);
        };
        el.textContent = '0';
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* Pulse Glass 2 card stack tabs */
  $all('[data-card-tabs]').forEach(function (root) {
    var tabs = $all('[role="tab"]', root);
    var panels = $all('[data-card-panel]', root);
    if (!tabs.length) return;
    function activate(name, focus) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-tab') === name;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        if (on && focus) tab.focus();
      });
      panels.forEach(function (panel) {
        var on = panel.getAttribute('data-card-panel') === name;
        panel.classList.toggle('is-active', on);
        panel.setAttribute('aria-hidden', on ? 'false' : 'true');
        if (on) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
      });
    }
    tabs.forEach(function (tab, i) {
      on(tab, 'click', function () {
        var name = tab.getAttribute('data-tab'); activate(name, false);
        try { history.replaceState(null, '', '#demo-' + name); } catch (e) {}
      });
      on(tab, 'keydown', function (e) {
        var idx = i;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') idx = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = tabs.length - 1;
        else return;
        e.preventDefault(); activate(tabs[idx].getAttribute('data-tab'), true);
      });
    });
    function fromHash() {
      var h = (location.hash || '').replace(/^#demo-/, '');
      if (location.hash.indexOf('#demo-') === 0 && tabs.some(function (t) { return t.getAttribute('data-tab') === h; })) activate(h, false);
    }
    fromHash(); on(window, 'hashchange', fromHash);
  });

  /* Command explorer */
  var searchInput = $('#command-search');
  if (searchInput) {
    var cards = $all('[data-command]');
    var chips = $all('[data-filter]');
    var countEl = $('#command-count');
    var emptyEl = $('#command-empty');
    var clearBtn = $('#command-clear');
    var statusEl = $('#command-status');
    var listEl = $('#cmd-list');
    var total = cards.length; var cat = 'all';
    function tpl(name, fallback, map) {
      var text = (listEl && listEl.getAttribute('data-' + name)) || fallback;
      return text.replace(/\{(\w+)\}/g, function (m, k) { return map[k] !== undefined ? map[k] : m; });
    }
    function apply() {
      var q = searchInput.value.trim().toLowerCase();
      var tokens = q.split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (card) {
        var hay = (card.getAttribute('data-search') || '').toLowerCase();
        var matchCat = cat === 'all' || card.getAttribute('data-cat') === cat;
        var matchQ = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        var show = matchCat && matchQ;
        card.hidden = !show; if (show) shown++;
      });
      if (countEl) countEl.textContent = shown === total
        ? tpl('total-label', '{total} live commands', { total: total })
        : tpl('some-label', '{shown} of {total} live commands', { shown: shown, total: total });
      if (emptyEl) emptyEl.hidden = shown !== 0;
      if (clearBtn) clearBtn.hidden = q.length === 0;
      if (statusEl) {
        var line = shown === 1
          ? tpl('one-label', '1 command shown', { shown: 1 })
          : tpl('many-label', '{shown} commands shown', { shown: shown });
        statusEl.textContent = line + (q ? tpl('for-label', ' for "{q}"', { q: searchInput.value.trim() }) : '') + '.';
      }
    }
    on(searchInput, 'input', apply);
    chips.forEach(function (chip) {
      on(chip, 'click', function () {
        cat = chip.getAttribute('data-filter') || 'all';
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        apply();
      });
    });
    on(clearBtn, 'click', function () { searchInput.value = ''; searchInput.focus(); apply(); });
    var emptyReset = $('#command-empty-reset');
    on(emptyReset, 'click', function () {
      searchInput.value = ''; cat = 'all';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === 'all' ? 'true' : 'false'); });
      apply(); searchInput.focus();
    });
    on(document, 'keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault(); searchInput.focus(); searchInput.select();
      } else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault(); searchInput.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        if (searchInput.value) { searchInput.value = ''; apply(); } else { searchInput.blur(); }
      }
    });
    apply();
  }
})();
