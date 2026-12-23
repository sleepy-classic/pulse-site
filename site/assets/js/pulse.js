/* PULSE site core interactions: nav, copy chips, reveal, hero tabs, command explorer. */
(function () {
  'use strict';
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(reduceQuery && reduceQuery.matches); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts); }
  /* Run secondary setup after the first paint so the page shows its final state first. */
  function afterPaint(fn) {
    if (window.requestAnimationFrame) window.requestAnimationFrame(function () { window.setTimeout(fn, 0); });
    else window.setTimeout(fn, 0);
  }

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
  var heroEl = $('.hero');
  function headerScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    /* Hero refraction angle drifts a little with scroll (only the hero layer repaints). */
    if (heroEl) heroEl.style.setProperty('--hero-ang', (((window.scrollY || 0) * 0.06) % 40).toFixed(1) + 'deg');
    scrollTick = false;
  }
  /* Pause decorative CSS animation while the tab is hidden. */
  on(document, 'visibilitychange', function () { rootEl.classList.toggle('is-tab-hidden', !!document.hidden); });
  var scrollIdle = 0;
  /* While the page moves, blur pauses (class on html) so phones and software renderers keep 60 fps;
     full thick glass returns 160 ms after the last scroll event. No layout read in this handler. */
  on(window, 'scroll', function () { document.documentElement.classList.add('is-scrolling'); if (scrollIdle) window.clearTimeout(scrollIdle); scrollIdle = window.setTimeout(function () { document.documentElement.classList.remove('is-scrolling'); scrollIdle = 0; }, 160); if (!scrollTick) { scrollTick = true; window.requestAnimationFrame(headerScroll); } }, { passive: true });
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

  /* Reveal on scroll: one motion path. The feature probe stays, but content is never hidden
     (opacity is 1 in the first paint) and IntersectionObserver adds .is-in once per element.
     The same observer starts bar fills once. The hero never waits for this code. */
  afterPaint(function () {
    var scrollTimelines = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
    var revealEls = $all('.reveal, .reveal-group, .kinetic-scroll, .bars7, .tl-chart, .world-poll, .pc-bars, .g-progress, .weight-track, [data-reveal]');
    if (reduced() || saveData || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -4% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    }
    if (!scrollTimelines) return;
  });

  /* One clock and one live scene. Save-data (or a 2G connection) swaps the background for the still
     WebP image; prefers-reduced-motion freezes it on the still frame. The page prints nothing about it. */
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')));
  var stillQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function liveStateFor() {
    if (saveData) return 'still';
    if (stillQuery && stillQuery.matches) return 'still';
    return 'running';
  }
  var BEAT_KEY = 'pulse-beat';
  var savedBeat = null;
  try { savedBeat = window.localStorage.getItem(BEAT_KEY); } catch (e) { savedBeat = null; }
  var beatOn = savedBeat === 'off' ? false : savedBeat === 'on' ? true : liveStateFor() !== 'still';
  var rootEl = document.documentElement;
  function paintBeat() {
    rootEl.dataset.beat = beatOn ? 'on' : 'off';
    var de = document.body && document.body.getAttribute('data-lang') === 'de';
    $all('[data-beat-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', beatOn ? 'true' : 'false');
      btn.setAttribute('aria-label', beatOn ? (de ? 'Herzschlag ausschalten' : 'Turn the heartbeat off') : (de ? 'Herzschlag einschalten' : 'Turn the heartbeat on'));
      var lab = $('.beat-toggle__label', btn);
      if (lab) lab.textContent = beatOn ? (de ? 'Takt an' : 'Beat on') : (de ? 'Takt aus' : 'Beat off');
    });
  }
  function setBeat(on, persist) {
    beatOn = !!on;
    if (persist) { try { window.localStorage.setItem(BEAT_KEY, beatOn ? 'on' : 'off'); } catch (e) {} }
    paintBeat();
    try { window.dispatchEvent(new CustomEvent('pulsebeat', { detail: { on: beatOn } })); } catch (e) {}
  }
  paintBeat();
  $all('[data-beat-toggle]').forEach(function (btn) {
    on(btn, 'click', function () { setBeat(!beatOn, true); });
  });
  if (saveData || (stillQuery && stillQuery.matches)) rootEl.dataset.bg = 'still';
  if (conn && conn.addEventListener) conn.addEventListener('change', function () {
    saveData = !!(conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));
    if (saveData) { rootEl.dataset.bg = 'still'; rootEl.classList.remove('has-live'); var cv = $('.pulse-field'); if (cv) cv.style.display = 'none'; }
  });
  if (stillQuery && stillQuery.addEventListener) stillQuery.addEventListener('change', function () {
    if (stillQuery.matches) { rootEl.dataset.bg = 'still'; if ((savedBeat || '') !== 'on') { beatOn = false; paintBeat(); } }
  });
  /* Empty states ask for the quiet rhythm: the shared clock slows to 1400 ms there. */
  var cmdEmpty = $('#command-empty');
  if (cmdEmpty) {
    var syncQuiet = function () { rootEl.dataset.quiet = cmdEmpty.hidden ? '' : '1'; };
    if (window.MutationObserver) new MutationObserver(syncQuiet).observe(cmdEmpty, { attributes: true, attributeFilter: ['hidden'] });
    syncQuiet();
  } else { rootEl.dataset.quiet = ''; }
  /* The scene loads in its own chunk after first paint. It samples the same preloaded hero WebP. */
  if (!(saveData || (stillQuery && stillQuery.matches))) {
    afterPaint(function () {
      var sc = document.createElement('script');
      sc.src = '/assets/js/scene.js'; sc.defer = true; sc.async = true;
      sc.onerror = function () { rootEl.dataset.bg = 'still'; };
      document.body.appendChild(sc);
    });
  }

  /* Pointer glow on glass controls: desktop pointer only, at most 12% alpha. */
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    on(document, 'pointermove', function (e) {
      if (reduced() || saveData) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      var target = e.target && e.target.closest ? e.target.closest('.lg-glow') : null;
      if (!target) return;
      var rect = target.getBoundingClientRect();
      var x = (((e.clientX - rect.left) / Math.max(1, rect.width)) * 100).toFixed(1) + '%';
      var y = (((e.clientY - rect.top) / Math.max(1, rect.height)) * 100).toFixed(1) + '%';
      if (target._glowRaf) return;
      target._glowRaf = window.requestAnimationFrame(function () {
        target._glowRaf = 0;
        target.style.setProperty('--gx', x);
        target.style.setProperty('--gy', y);
      });
    }, { passive: true });
  }

  /* Shared thick-glass pointer light: one rAF step per frame, desktop pointer only.
     Touch users keep the fixed soft highlight from CSS; low power and reduced motion stay still. */
  var SPEC_SEL = '.glass,.panel,.g-card,.info-card,.promise,.step,.pixel-badge,.friend-card,.digest-card,.diff-card,.status-card,.log-entry,.faq-item,.wrapped-card,.g-welcome,.g-blocked,.cmd-tile,.demo-card,.demo-depth,.demo-spring,.demo-tier,.docs-panel,.feature-tile,.world-card,.hub-phone,.game-card,.game-history,.charts-shelf,.charts-row,.game-source,.what-changed,.what-changed__item,.charts-notes,.neo-cta,.device,.pc-card,.pc-mock,.pc-state,.pc-depth,.pc-invite,.notfound__card,.vhs,.comic-wrap,.blueprint,.command-card,.roadmap-item,.idea-card,.compare-row,.hist-card,.never-item,.contact-box,.setup-step,.profile-frame,.wall-item,.demo-panel,.quiz-panel,.calc-panel,.builder-form,.profile-preview,.state-card,.radar-card,.note-card,.g-board,.passport-block,.pc-banner,.split-demo__card,.device-wrap,.hub-block,.hub-status,.hub-game,.game-facts > div,.game-id__row,.site-header,.site-footer,.mobile-nav,.btn,.menu-toggle,.beat-toggle,.copy-btn,.lang-switch,.tab,.filter-chip,.option-pill,.search-box,.hub-jump,.hub-dock__btn,.world-ghostbtn,.world-searchbox,.pc-leave-btn,.pc-invite-btn,.jump-nav a,.mini-toc a,.quiz-opt,.g-btn,.link-btn';
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $all(SPEC_SEL).forEach(function (el) { el.classList.add('lgx-spec'); });
    var specTarget = null, specX = 0, specY = 0, specRaf = 0;
    on(document, 'pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (reduced() || saveData) return;
      var t = e.target && e.target.closest ? e.target.closest('.lgx-spec') : null;
      if (!t) return;
      specTarget = t; specX = e.clientX; specY = e.clientY;
      if (specRaf) return;
      specRaf = window.requestAnimationFrame(function () {
        specRaf = 0;
        if (!specTarget) return;
        var rect = specTarget.getBoundingClientRect();
        specTarget.style.setProperty('--spec-x', (Math.max(0, Math.min(1, (specX - rect.left) / Math.max(1, rect.width))) * 100).toFixed(1) + '%');
        specTarget.style.setProperty('--spec-y', (Math.max(0, Math.min(1, (specY - rect.top) / Math.max(1, rect.height))) * 100).toFixed(1) + '%');
        /* Coloured edge refraction turns a little toward the pointer. */
        var edgeAng = Math.atan2(specY - rect.top - rect.height / 2, specX - rect.left - rect.width / 2) * 180 / Math.PI + 90;
        specTarget.style.setProperty('--edge-ang', (((edgeAng % 360) + 360) % 360).toFixed(0) + 'deg');
      });
    }, { passive: true });
  }

  /* Press state + soft glass ripple on buttons: pointer and touch, never in low power. */
  var RIPPLE_SEL = '.btn,.menu-toggle,.beat-toggle,.copy-btn,.tab,.filter-chip,.option-pill,.hub-jump,.hub-dock__btn,.world-ghostbtn,.pc-leave-btn,.pc-invite-btn,.quiz-opt,.g-btn';
  function pressOff(el) { if (el) el.classList.remove('is-pressed'); }
  on(document, 'pointerdown', function (e) {
    if (reduced() || saveData) return;
    var el = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null;
    if (!el || el.disabled) return;
    var rect = el.getBoundingClientRect();
    var x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    var y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    var rip = document.createElement('span');
    rip.className = 'glass-ripple'; rip.setAttribute('aria-hidden', 'true');
    rip.style.setProperty('--ripple-x', Math.round(x) + 'px');
    rip.style.setProperty('--ripple-y', Math.round(y) + 'px');
    el.appendChild(rip);
    el.classList.add('is-pressed');
    window.setTimeout(function () { if (rip.parentNode) rip.parentNode.removeChild(rip); }, 640);
  }, { passive: true });
  on(document, 'pointerup', function (e) { var el = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null; pressOff(el); }, { passive: true });
  on(document, 'pointercancel', function (e) { var el = e.target && e.target.closest ? e.target.closest(RIPPLE_SEL) : null; pressOff(el); }, { passive: true });

  /* 3D tilt with glare: pointer only, never scroll. Returns exactly flat on leave or finger lift.
     Built in an idle step after first paint so it never blocks load. */
  function initTilt() {
  var sd = saveData || !!(navigator.connection && navigator.connection.saveData);
  var tiltEls = $all('[data-tilt], .lg-tilt');
  if (tiltEls.length && !reduced() && !sd && (window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : false)) {
    var TILT_RX = 4, TILT_RY = 6, TILT_TOUCH = 0.45;
    tiltEls.forEach(function (card) {
      card.classList.add('hs-tilt');
      var active = false, raf = 0, lastX = 0, lastY = 0, touch = false;
      function apply() {
        raf = 0;
        if (!active) return;
        var rect = card.getBoundingClientRect();
        var nx = Math.max(-1, Math.min(1, (((lastX - rect.left) / Math.max(1, rect.width)) - 0.5) * 2));
        var ny = Math.max(-1, Math.min(1, (((lastY - rect.top) / Math.max(1, rect.height)) - 0.5) * 2));
        var f = touch ? TILT_TOUCH : 1;
        card.style.setProperty('--rx', (-ny * TILT_RX * f).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (nx * TILT_RY * f).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (50 - nx * 34 * f).toFixed(1) + '%');
        card.style.setProperty('--gy', (50 - ny * 34 * f).toFixed(1) + '%');
        if (touch) card.style.setProperty('--tz', '6px');
      }
      function start(e) {
        touch = e.pointerType === 'touch';
        active = true; lastX = e.clientX; lastY = e.clientY;
        card.classList.add('is-tilting');
        if (!raf) raf = window.requestAnimationFrame(apply);
      }
      function move(e) {
        if (!active) { if (e.pointerType === 'touch') return; start(e); return; }
        lastX = e.clientX; lastY = e.clientY;
        if (!raf) raf = window.requestAnimationFrame(apply);
      }
      function end() {
        if (!active) return;
        active = false;
        if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
        card.classList.remove('is-tilting');
        card.style.removeProperty('--rx'); card.style.removeProperty('--ry');
        card.style.removeProperty('--tz'); card.style.removeProperty('--gx'); card.style.removeProperty('--gy');
      }
      on(card, 'pointerenter', function (e) { if (e.pointerType !== 'touch') start(e); });
      on(card, 'pointermove', move);
      on(card, 'pointerdown', function (e) { if (e.pointerType === 'touch') start(e); });
      on(card, 'pointerleave', end);
      on(card, 'pointerup', end);
      on(card, 'pointercancel', end);
    });
  }
  }
  if (window.requestIdleCallback) window.requestIdleCallback(initTilt, { timeout: 1500 });
  else afterPaint(initTilt);

  /* A number that changes ticks once in 300 to 500 ms and then stops. Nothing counts up on load. */
  function tickNumber(el, to, dur, format) {
    if (!el) return;
    to = Number(to) || 0;
    var from = parseInt(String(el.textContent).replace(/[^0-9-]/g, ''), 10);
    if (isNaN(from)) from = to;
    if (from === to || reduced()) { if (format) el.textContent = format(to); return; }
    if (el._tickRaf) window.cancelAnimationFrame(el._tickRaf);
    var ms = Math.max(300, Math.min(500, dur || 380));
    var startTs = null;
    var step = function (ts) {
      if (startTs === null) startTs = ts;
      var p = Math.min(1, (ts - startTs) / ms);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(from + (to - from) * eased);
      el.textContent = format ? format(val) : String(val);
      if (p < 1) el._tickRaf = window.requestAnimationFrame(step);
      else { el.textContent = format ? format(to) : String(to); el._tickRaf = 0; }
    };
    el._tickRaf = window.requestAnimationFrame(step);
  }
  window.PULSE_TICK = tickNumber;

  /* Numbers count up once, when they enter the viewport. Final text is restored exactly.
     Reduced motion and low power (saveData) never animate a number. */
  function initCountUp() {
    if (reduced() || saveData || rootEl.dataset.bg === 'still' || !('IntersectionObserver' in window)) return;
    var els = $all('[data-countup], .beat-register dd, .g-big').filter(function (el) {
      return !el.children.length && /\d/.test(el.textContent || '') && (el.textContent || '').length <= 18;
    });
    els.forEach(function (el) {
      var full = el.textContent;
      var m = full.match(/^(\D*?)(\d[\d,.]*)(.*)$/);
      if (!m) return;
      var prefix = m[1], raw = m[2], suffix = m[3];
      var target = parseFloat(raw.replace(/,/g, ''));
      if (!isFinite(target) || target <= 0) return;
      var decimals = (raw.split('.')[1] || '').length;
      var grouped = raw.indexOf(',') !== -1;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(el);
          var start = null, dur = 520;
          var step = function (ts) {
            if (start === null) start = ts;
            var p = Math.min(1, (ts - start) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = target * eased;
            var text = decimals ? val.toFixed(decimals) : String(Math.round(val));
            if (grouped) text = Number(text).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
            el.textContent = prefix + text + suffix;
            if (p < 1) window.requestAnimationFrame(step); else el.textContent = full;
          };
          window.requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      io.observe(el);
    });
  }
  afterPaint(function () { if (window.requestIdleCallback) window.requestIdleCallback(initCountUp, { timeout: 1400 }); else initCountUp(); });

  /* Spring replay on the glass demo: press Replay to run press, card and sheet springs again. */
  $all('[data-spring-replay]').forEach(function (btn) {
    var root = btn.closest('[data-springs]') || document;
    var tickEl = $('[data-spring-tick]', root);
    var resetTimer = null;
    on(btn, 'click', function () {
      if (reduced() || saveData) return;
      root.classList.remove('is-replaying');
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () { root.classList.add('is-replaying'); });
      });
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () { root.classList.remove('is-replaying'); }, 640);
      if (tickEl) {
        var cur = parseInt(tickEl.textContent, 10) || 77;
        tickNumber(tickEl, cur === 77 ? 78 : 77, 380);
      }
    });
  });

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
    /* Site 4.6.0: cache the search text and category once, keep a last state key and skip the whole
       pass when nothing changed, and touch only cards whose shown state flips (rules 2171-2180). */
    var cardData = null;
    var lastKey = 'all\u0000';
    function buildCardData() {
      if (cardData) return;
      cardData = cards.map(function (card) {
        return { el: card, cat: card.getAttribute('data-cat'), hay: (card.getAttribute('data-search') || '').toLowerCase(), shown: !card.hidden };
      });
    }
    function tpl(name, fallback, map) {
      var text = (listEl && listEl.getAttribute('data-' + name)) || fallback;
      return text.replace(/\{(\w+)\}/g, function (m, k) { return map[k] !== undefined ? map[k] : m; });
    }
    function apply() {
      var q = searchInput.value.trim().toLowerCase();
      var key = cat + '\u0000' + q;
      if (key === lastKey) return;
      lastKey = key;
      buildCardData();
      var tokens = q.split(/\s+/).filter(Boolean);
      var shown = 0;
      for (var i = 0; i < cardData.length; i++) {
        var c = cardData[i];
        var matchCat = cat === 'all' || c.cat === cat;
        var matchQ = tokens.length === 0 || tokens.every(function (t) { return c.hay.indexOf(t) !== -1; });
        var show = matchCat && matchQ;
        if (show) shown++;
        if (c.shown !== show) { c.el.hidden = !show; c.shown = show; }
      }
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
    /* The server renders all commands with the full count, so the first apply runs on the first
       input or filter click, not on load (rules 2171-2180). */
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
  }

  /* Tutorial stepper: one step at a time, progress line, Back/Next buttons, arrow keys, deep links #step-N.
     Dialog without a modal lock: Skip is always visible, Escape closes the tour, focus moves into each
     step and returns to the page at the end. Without JavaScript all eight steps stay readable. */
  $all('[data-tutorial]').forEach(function (root) {
    var steps = $all('[data-tut-step]', root);
    if (!steps.length) return;
    var back = $('[data-tut-back]', root), next = $('[data-tut-next]', root);
    var controls = $('[data-tut-controls]', root);
    var count = $('[data-tut-count]', root);
    var segs = $all('[data-tut-seg]', root);
    var skip = $('[data-tut-skip]', root);
    var closedMsg = document.querySelector('[data-tut-closed]');
    var total = steps.length;
    var de = document.body && document.body.getAttribute('data-lang') === 'de';
    var cur = 0;
    var opener = document.activeElement;
    function fromHash() {
      var m = (location.hash || '').match(/^#step-(\d+)$/);
      if (!m) return null;
      var n = parseInt(m[1], 10);
      return n >= 1 && n <= total ? n - 1 : null;
    }
    function paint(focus) {
      steps.forEach(function (s, i) {
        s.hidden = i !== cur;
        s.classList.toggle('is-current', i === cur);
      });
      segs.forEach(function (s, i) {
        var on = i <= cur;
        s.classList.toggle('is-on', on);
        s.setAttribute('aria-current', i === cur ? 'step' : 'false');
      });
      if (count) count.textContent = (de ? 'Schritt ' : 'Step ') + (cur + 1) + (de ? ' von ' : ' of ') + total;
      if (back) back.disabled = cur === 0;
      if (next) next.disabled = cur === total - 1;
      if (focus) {
        var h = $('h2', steps[cur]);
        if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
      }
    }
    function go(i, push) {
      var n = Math.max(0, Math.min(total - 1, i));
      if (n === cur && push) return;
      cur = n;
      paint(true);
      if (push) { try { history.replaceState(null, '', '#step-' + (cur + 1)); } catch (e) {} }
      var el = steps[cur];
      var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
      if (r && (r.top < 80 || r.bottom > window.innerHeight)) {
        try { el.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); } catch (e) { el.scrollIntoView(false); }
      }
    }
    function closeTour() {
      if (root.hidden) return;
      root.hidden = true;
      if (closedMsg) closedMsg.hidden = false;
      var target = document.querySelector('[data-tut-return]') || document.querySelector('h1') || opener;
      if (target && target.focus) { try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); } }
    }
    var h0 = fromHash();
    if (h0 !== null) cur = h0;
    paint(true);
    root.classList.add('is-stepper');
    if (controls) controls.hidden = false;
    if (skip) on(skip, 'click', function (e) {
      e.preventDefault();
      if (closedMsg) { root.hidden = true; closedMsg.hidden = false; var t = document.querySelector('[data-tut-return]') || document.querySelector('h1'); if (t && t.focus) { try { t.focus({ preventScroll: true }); } catch (err) { t.focus(); } } }
      else closeTour();
    });
    on(back, 'click', function () { if (cur > 0) go(cur - 1, true); });
    on(next, 'click', function () { if (cur < total - 1) go(cur + 1, true); });
    on(root, 'keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (e.key === 'Escape') { e.preventDefault(); closeTour(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); if (cur < total - 1) go(cur + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); if (cur > 0) go(cur - 1, true); }
    });
    on(document, 'keydown', function (e) {
      if (e.key !== 'Escape' || root.hidden) return;
      var a = document.activeElement;
      if (a && root.contains(a)) { e.preventDefault(); closeTour(); }
    });
    on(window, 'hashchange', function () {
      var h = fromHash();
      if (h !== null && h !== cur) { cur = h; paint(true); }
    });
  });
})();

/* ==========================================================================
   Site 4.1.0 design pass: theme switch, hero stage tilt, day strip fill,
   tutorial demo, compare slider, heading settle, progress bar and back-to-top.
   No network calls except the status.json reader in demos.js. Transform and
   opacity only; reduced motion and save-data stay still.
   ========================================================================== */
(function () {
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts); }
  var root = document.documentElement;
  var reduceQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var isReduced = function () { return !!(reduceQ && reduceQ.matches); };
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var de = (document.body && document.body.getAttribute('data-lang') === 'de') || root.lang === 'de';

  /* 1. Dark / light switch. Defaults to dark, remembers the choice in localStorage. */
  var THEME_KEY = 'pulse-theme';
  function currentTheme() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function paintTheme() {
    var light = currentTheme() === 'light';
    $all('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', light ? 'true' : 'false');
      btn.setAttribute('aria-label', light ? (de ? 'Zum dunklen Design wechseln' : 'Switch to dark theme') : (de ? 'Zum hellen Design wechseln' : 'Switch to light theme'));
      var lab = $('[data-theme-label]', btn);
      if (lab) lab.textContent = light ? (de ? 'Dunkel einschalten' : 'Switch to dark') : (de ? 'Hell einschalten' : 'Switch to light');
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) { const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); if (bg) meta.setAttribute('content', bg); }
  }
  $all('[data-theme-toggle]').forEach(function (btn) {
    on(btn, 'click', function () {
      var next = currentTheme() === 'light' ? 'dark' : 'light';
      if (next === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      paintTheme();
    });
  });
  paintTheme();

  /* 2. Live glass hero stage: sample HUB tilts to the pointer on desktop; on phones only
     when device-tilt permission is already granted (never asks). */
  $all('[data-hero-stage]').forEach(function (stage) {
    var hub = $('[data-hero-hub]', stage);
    if (!hub || isReduced() || saveData) return;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) {
      var raf = 0, px = 0, py = 0;
      function applyTilt() {
        raf = 0;
        var r = stage.getBoundingClientRect();
        var nx = Math.max(-1, Math.min(1, ((px - r.left) / Math.max(1, r.width) - 0.5) * 2));
        var ny = Math.max(-1, Math.min(1, ((py - r.top) / Math.max(1, r.height) - 0.5) * 2));
        hub.style.setProperty('--hx', (-ny * 7).toFixed(2) + 'deg');
        hub.style.setProperty('--hy', (nx * 9).toFixed(2) + 'deg');
      }
      on(stage, 'pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
        px = e.clientX; py = e.clientY; hub.classList.add('is-tilting');
        if (!raf) raf = window.requestAnimationFrame(applyTilt);
      }, { passive: true });
      function resetTilt() {
        if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
        hub.classList.remove('is-tilting');
        hub.style.removeProperty('--hx'); hub.style.removeProperty('--hy');
      }
      on(stage, 'pointerleave', resetTilt);
      on(stage, 'pointercancel', resetTilt);
    } else if (window.DeviceOrientationEvent) {
      var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      var startOrient = function () {
        on(window, 'deviceorientation', function (e) {
          if (typeof e.gamma !== 'number' || typeof e.beta !== 'number') return;
          var gy = Math.max(-1, Math.min(1, e.gamma / 30));
          var bx = Math.max(-1, Math.min(1, (e.beta - 45) / 35));
          hub.style.setProperty('--hy', (gy * 8).toFixed(2) + 'deg');
          hub.style.setProperty('--hx', (-bx * 6).toFixed(2) + 'deg');
        }, { passive: true });
      };
      if (coarse && navigator.permissions && navigator.permissions.query) {
        try {
          navigator.permissions.query({ name: 'accelerometer' }).then(function (p) {
            if (p && p.state === 'granted') startOrient();
          }).catch(function () { /* no permission state: stay still, never ask */ });
        } catch (e) { /* stay still, never ask */ }
      }
    }
  });

  /* 3. How PULSE sees your day: three example cards fill once when they scroll into view. */
  function fmtMin(m) { var n = Math.max(0, Math.round(m)); return Math.floor(n / 60) + ' h ' + ('0' + (n % 60)).slice(-2) + ' min'; }
  $all('[data-day-card]').forEach(function (card) {
    var num = $('[data-day-num]', card);
    if (!num) return;
    var to = parseInt(num.getAttribute('data-to') || '0', 10);
    if (!(to > 0)) return;
    var done = false;
    function fill() {
      if (done) return;
      done = true;
      card.classList.add('is-filled');
      if (isReduced() || saveData) { num.textContent = fmtMin(to); return; }
      var start = 0, dur = 700, t0 = 0;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        num.textContent = fmtMin(start + (to - start) * eased);
        if (p < 1) window.requestAnimationFrame(step); else num.textContent = fmtMin(to);
      }
      window.requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window && !isReduced() && !saveData) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { fill(); io.unobserve(card); } });
      }, { threshold: 0.35 });
      io.observe(card);
    } else { fill(); }
  });

  /* 4. Tutorial step 6 demo: Start, Stop, Rate, Done in any order, one Reset demo, never calls the bot. */
  $all('[data-tut-demo]').forEach(function (demo) {
    var out = $('[data-demo-out]', demo);
    var reset = $('[data-demo-reset]', demo);
    var btns = $all('[data-demo-btn]', demo);
    if (!out || !btns.length) return;
    var intro = out.textContent;
    var lines = de ? {
      start: 'Gestartet um 19:42. Zählt.',
      stop: 'Gestoppt. 28 min gezählt.',
      rate: 'Mit 4 von 5 bewertet. Auf dieser Beispielkarte gespeichert.',
      done: 'Fertig. Karte geschlossen. Nichts wurde an den Bot gesendet.'
    } : {
      start: 'Started at 19:42. Counting.',
      stop: 'Stopped. 28 min counted.',
      rate: 'Rated 4 of 5. Saved on this example card.',
      done: 'Done. Card closed. Nothing was sent to the bot.'
    };
    var order = [];
    function render() {
      out.textContent = order.length ? order.map(function (k) { return lines[k]; }).join('\n') : intro;
      demo.setAttribute('data-demo-state', order.join(','));
    }
    btns.forEach(function (b) {
      on(b, 'click', function () {
        var k = b.getAttribute('data-demo-btn');
        if (!k || !lines[k]) return;
        if (order.indexOf(k) < 0) order.push(k);
        b.setAttribute('aria-pressed', 'true');
        render();
      });
    });
    if (reset) on(reset, 'click', function () {
      order = [];
      btns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      render();
    });
    render();
  });

  /* 5. Compare slider: drag or arrow keys move the divider; text alternative stays below. */
  $all('[data-cmp-slider]').forEach(function (shell) {
    var range = $('[data-cmp-range]', shell);
    if (!range) return;
    function sync() {
      var v = Math.max(0, Math.min(100, parseInt(range.value, 10) || 0));
      shell.style.setProperty('--split', v + '%');
      range.setAttribute('aria-valuetext', de ? ('Regler bei ' + v + ' Prozent') : ('Divider at ' + v + ' percent'));
    }
    on(range, 'input', sync);
    on(range, 'change', sync);
    $all('[data-cmp-step]', shell.parentNode).forEach(function (btn) {
      var inShell = btn.closest('[data-cmp-slider]');
      if (inShell && inShell !== shell) return;
      on(btn, 'click', function () {
        var step = parseInt(btn.getAttribute('data-cmp-step'), 10) || 0;
        var next = Math.max(0, Math.min(100, (parseInt(range.value, 10) || 0) + step));
        range.value = String(next);
        range.dispatchEvent(new Event('input', { bubbles: true }));
        sync();
      });
    });
    sync();
  });

  /* 6. Section headings settle once when they enter view; never re-run on scroll back. */
  var settleEls = $all('main h2[id]').filter(function (h) { return !/^step-/.test(h.id) && !h.closest('.tut-step'); });
  if (settleEls.length) {
    settleEls.forEach(function (h) { h.setAttribute('data-settle', ''); });
    if (isReduced() || saveData || !('IntersectionObserver' in window)) {
      settleEls.forEach(function (h) { h.classList.add('is-settled'); });
    } else {
      root.classList.add('settle-armed');
      var settleIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-settled');
          settleIO.unobserve(en.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      settleEls.forEach(function (h) { settleIO.observe(h); });
    }
  }

  /* 7. Thin progress bar on long pages and back-to-top pill on phones. */
  var progressBar = $('[data-read-progress] span');
  var backTop = $('[data-back-top]');
  var scrollRaf = 0;
  function paintScroll() {
    scrollRaf = 0;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (progressBar) {
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var p = Math.max(0, Math.min(1, y / max));
      progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
    if (backTop) {
      var phone = window.matchMedia ? window.matchMedia('(max-width: 719px)').matches : true;
      backTop.hidden = !(phone && y > 600);
    }
  }
  if (progressBar || backTop) {
    on(window, 'scroll', function () { if (!scrollRaf) scrollRaf = window.requestAnimationFrame(paintScroll); }, { passive: true });
    on(window, 'resize', function () { if (!scrollRaf) scrollRaf = window.requestAnimationFrame(paintScroll); }, { passive: true });
    paintScroll();
  }
})();
