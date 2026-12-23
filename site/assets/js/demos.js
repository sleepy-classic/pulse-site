/* PULSE site interactions: score calculator, timeline, heatmap, profile builder, quiz, status.json. */
(function () {
  'use strict';
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(reduceQuery && reduceQuery.matches); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function hhmm(min) { if (!min) return '0m'; var h = Math.floor(min / 60), m = Math.round(min % 60); return (h ? h + 'h ' : '') + pad(m) + 'm'; }
  function readJson(id, fallback) {
    var el = document.getElementById(id);
    if (!el) return fallback;
    try { return JSON.parse(el.textContent); } catch (e) { return fallback; }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(function () { return legacy(text); });
    return legacy(text);
  }
  function legacy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy'); document.body.removeChild(ta); if (ok) resolve(); else reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }

  /* ---------------------------------------------------------------- */
  /* Pulse Score calculator: real formula from src/core/pulse-score.js */
  /* ---------------------------------------------------------------- */
  var scoreRoot = $('#score-calc');
  if (scoreRoot) {
    var DE = scoreRoot.getAttribute('data-lang') === 'de';
    var inTime = $('#score-time'), inDays = $('#score-days'), inGames = $('#score-games');
    var outTime = $('#val-time'), outDays = $('#val-days'), outGames = $('#val-games');
    var gaugeFill = $('#score-gauge-fill'), scoreNum = $('#score-num'), scoreBand = $('#score-band');
    var formulaLive = $('#formula-live'), tipEl = $('#calc-tip'), announce = $('#score-announce');
    var bandRows = $all('.band-row');
    var C = 2 * Math.PI * 52;
    var EXAMPLE = { time: 5, days: 5, games: 5 };
    function bandFor(score) {
      if (DE) {
        if (score <= 24) return 'Eine ruhige Woche bisher';
        if (score <= 49) return 'Ein gleichmäßiger Rhythmus entsteht';
        if (score <= 74) return 'Eine starke Spielwoche';
        if (score <= 99) return 'Sehr aktive Spielwoche';
        return 'Eine volle Spielwoche';
      }
      if (score <= 24) return 'A quiet week so far';
      if (score <= 49) return 'Steady pace is building';
      if (score <= 74) return 'A strong play week';
      if (score <= 99) return 'Very active play week';
      return 'A full play week';
    }
    function num(v) { return DE ? v.toFixed(2).replace('.', ',') : v.toFixed(2); }
    function fill(input) {
      var min = parseFloat(input.min), max = parseFloat(input.max), v = parseFloat(input.value);
      var pct = ((v - min) / (max - min)) * 100;
      input.style.setProperty('--fill', pct.toFixed(1) + '%');
    }
    function render(animate) {
      var hours = parseFloat(inTime.value), days = parseInt(inDays.value, 10), games = parseInt(inGames.value, 10);
      var minutes = hours * 60, weeklyCap = 420, dailyCap = 120;
      var capped = days <= 0 ? 0 : Math.min(minutes, days * dailyCap, weeklyCap);
      var timeRatio = Math.min(1, capped / weeklyCap);
      var daysRatio = Math.min(1, days / 7);
      var gamesRatio = Math.min(1, games / 5);
      var timePts = 50 * timeRatio, daysPts = 30 * daysRatio, gamesPts = 20 * gamesRatio;
      var score = Math.max(0, Math.min(100, Math.round(timePts + daysPts + gamesPts)));
      var band = bandFor(score);
      outTime.textContent = hhmm(minutes) + (capped < minutes ? (DE ? ' (begrenzt auf ' + hhmm(capped) + ')' : ' (capped to ' + hhmm(capped) + ')') : '');
      outDays.textContent = days + (DE ? (days === 1 ? ' Tag' : ' Tage') : (days === 1 ? ' day' : ' days'));
      outGames.textContent = games + (DE ? (games === 1 ? ' Spiel' : ' Spiele') : (games === 1 ? ' game' : ' games'));
      inTime.setAttribute('aria-valuetext', DE ? hours + ' Stunden gezählte Spielzeit diese Woche' : hours + ' hours of counted play this week');
      inDays.setAttribute('aria-valuetext', DE ? days + ' aktive Tage' : days + ' active days');
      inGames.setAttribute('aria-valuetext', DE ? games + ' verschiedene Spiele' : games + ' different games');
      [inTime, inDays, inGames].forEach(fill);
      if (animate === true && window.PULSE_TICK) window.PULSE_TICK(scoreNum, score, 380, String); else scoreNum.textContent = String(score);
      scoreBand.textContent = band;
      gaugeFill.style.strokeDasharray = C.toFixed(2);
      gaugeFill.style.strokeDashoffset = (C * (1 - score / 100)).toFixed(2);
      $('#part-time-pts').textContent = num(timePts) + ' / 50';
      $('#part-days-pts').textContent = num(daysPts) + ' / 30';
      $('#part-games-pts').textContent = num(gamesPts) + ' / 20';
      $('#part-time-bar').style.setProperty('--ratio', timeRatio.toFixed(4));
      $('#part-days-bar').style.setProperty('--ratio', daysRatio.toFixed(4));
      $('#part-games-bar').style.setProperty('--ratio', gamesRatio.toFixed(4));
      if (formulaLive) {
        formulaLive.innerHTML = '<span class="m">round(</span> 50 × ' + Math.round(capped) + ' / 420 <span class="m">+</span> 30 × ' + days + ' / 7 <span class="m">+</span> 20 × ' + Math.min(games, 5) + ' / 5 <span class="m">)</span><br><span class="m">= round(</span>' + num(timePts) + ' + ' + num(daysPts) + ' + ' + num(gamesPts) + '<span class="m">) =</span> ' + score;
      }
      bandRows.forEach(function (row) { row.classList.toggle('is-current', row.getAttribute('data-band') === band); });
      if (tipEl) {
        var tip = '';
        if (DE) {
          if (timeRatio >= 1 && daysRatio >= 1 && gamesRatio >= 1) tip = '<b>Alle drei Teile sind voll.</b> 7 gezählte Stunden, 7 aktive Tage und 5 Spiele ergeben in diesem Beispiel volle 100.';
          else if (days <= 0) tip = '<b>Zeit braucht einen aktiven Tag.</b> Bei 0 aktiven Tagen hat gezählte Spielzeit keinen Platz. Füge einen Tag hinzu, um den Zeitanteil zu sehen.';
          else if (timeRatio <= daysRatio && timeRatio <= gamesRatio) tip = '<b>Zeit ist der leichteste Teil.</b> Pro aktivem Tag zählen bis zu 2h, bis die Wochengrenze von 7h erreicht ist.';
          else if (daysRatio <= gamesRatio) tip = '<b>Beständigkeit ist der leichteste Teil.</b> Ein weiterer aktiver Tag bringt ' + num(30 / 7) + ' Punkte, bis 7 Tage.';
          else tip = '<b>Vielfalt ist der leichteste Teil.</b> Ein weiteres anderes Spiel bringt 4,00 Punkte, bis 5 Spiele.';
        } else {
          if (timeRatio >= 1 && daysRatio >= 1 && gamesRatio >= 1) tip = '<b>All three parts are full.</b> 7 counted hours, 7 active days and 5 games make a full 100 in this example.';
          else if (days <= 0) tip = '<b>Time needs an active day.</b> With 0 active days, counted play has nowhere to land. Add a day to see the time part move.';
          else if (timeRatio <= daysRatio && timeRatio <= gamesRatio) tip = '<b>Time is the lightest part.</b> Up to 2h per active day counts, until the 7h weekly cap is reached.';
          else if (daysRatio <= gamesRatio) tip = '<b>Consistency is the lightest part.</b> One more active day adds ' + num(30 / 7) + ' points, up to 7 days.';
          else tip = '<b>Variety is the lightest part.</b> One more different game adds 4.00 points, up to 5 games.';
        }
        tipEl.innerHTML = tip;
      }
      if (announce) announce.textContent = DE ? ('Pulse Score ' + score + ' von 100. ' + band + '.') : ('Pulse Score ' + score + ' out of 100. ' + band + '.');
    }
    [inTime, inDays, inGames].forEach(function (input) { on(input, 'input', function () { render(true); }); });
    var exampleBtn = $('#score-example');
    on(exampleBtn, 'click', function () { inTime.value = EXAMPLE.time; inDays.value = EXAMPLE.days; inGames.value = EXAMPLE.games; render(true); if (inTime.focus) inTime.focus({ preventScroll: true }); });
    render(false);
  }

  /* ---------------------------------------------------------------- */
  /* Timeline demo                                                     */
  /* ---------------------------------------------------------------- */
  var tlChart = $('#tl-chart');
  if (tlChart) {
    var TL = readJson('timeline-data', []);
    var tlButtons = $all('.tl-day', tlChart);
    var fields = {
      title: $('#tl-day-title'), total: $('#tl-total'), sessions: $('#tl-sessions'), quick: $('#tl-quick'),
      top: $('#tl-top'), note: $('#tl-note'), open: $('#tl-open')
    };
    function selectDay(idx, focus) {
      var t = TL[idx]; if (!t) return;
      tlButtons.forEach(function (b) { var sel = parseInt(b.getAttribute('data-index'), 10) === idx; b.setAttribute('aria-pressed', sel ? 'true' : 'false'); if (sel && focus) b.focus(); });
      fields.title.textContent = t.long;
      fields.total.textContent = t.minutes ? hhmm(t.minutes) : '0m';
      fields.sessions.textContent = String(t.sessions);
      fields.quick.textContent = String(t.quickLooks);
      fields.top.textContent = t.top;
      fields.note.textContent = t.note;
      if (fields.open) {
        fields.open.hidden = !t.open;
        fields.open.textContent = t.open ? 'Open play: ' + t.open + 'm in an open session. Not counted yet.' : '';
      }
    }
    tlButtons.forEach(function (btn, i) {
      on(btn, 'click', function () { selectDay(parseInt(btn.getAttribute('data-index'), 10), false); });
      on(btn, 'keydown', function (e) {
        var idx = parseInt(btn.getAttribute('data-index'), 10);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); selectDay((idx + 1) % tlButtons.length, true); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); selectDay((idx - 1 + tlButtons.length) % tlButtons.length, true); }
        else if (e.key === 'Home') { e.preventDefault(); selectDay(0, true); }
        else if (e.key === 'End') { e.preventDefault(); selectDay(tlButtons.length - 1, true); }
      });
    });
    var initialTl = TL.findIndex(function (t) { return t.day === 'Sat'; });
    selectDay(initialTl >= 0 ? initialTl : 0, false);
  }

  /* ---------------------------------------------------------------- */
  /* Heatmap demo (transposed grid: hour rows x weekday columns)       */
  /* ---------------------------------------------------------------- */
  var hmRoot = $('#heatmap-demo');
  if (hmRoot) {
    var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    var cells = $all('.hm-cell', hmRoot);
    var slotEl = $('#hm-slot'), minsEl = $('#hm-mins'), noteEl = $('#hm-note');
    var active = cells.find(function (c) { return parseInt(c.getAttribute('data-d'), 10) === 5 && parseInt(c.getAttribute('data-h'), 10) === 20; }) || cells[0];
    function findCell(d, h) { return hmRoot.querySelector('.hm-cell[data-d="' + d + '"][data-h="' + h + '"]'); }
    function describe(cell, setActive) {
      var d = parseInt(cell.getAttribute('data-d'), 10), h = parseInt(cell.getAttribute('data-h'), 10), v = parseInt(cell.getAttribute('data-v'), 10);
      slotEl.textContent = DAYS[d] + ' · ' + pad(h) + ':00';
      minsEl.textContent = v + ' min in this slot over 8 weeks';
      noteEl.textContent = v === 0 ? 'No sample play in this slot. Zero means zero; PULSE never guesses.' : 'Example data: ' + v + ' sample minutes across 8 weeks. Busiest slot: Saturday 20:00 with 54 min.';
      if (setActive) {
        cells.forEach(function (c) { c.classList.toggle('is-active', c === cell); c.tabIndex = c === cell ? 0 : -1; });
        active = cell;
      }
    }
    cells.forEach(function (cell) {
      on(cell, 'click', function () { describe(cell, true); });
      on(cell, 'focus', function () { describe(cell, true); });
      on(cell, 'pointerenter', function () { if (window.matchMedia && window.matchMedia('(hover:hover)').matches) describe(cell, false); });
      on(cell, 'keydown', function (e) {
        var d = parseInt(cell.getAttribute('data-d'), 10), h = parseInt(cell.getAttribute('data-h'), 10), nd = d, nh = h;
        if (e.key === 'ArrowRight') nd = (d + 1) % 7;
        else if (e.key === 'ArrowLeft') nd = (d + 6) % 7;
        else if (e.key === 'ArrowDown') nh = (h + 1) % 24;
        else if (e.key === 'ArrowUp') nh = (h + 23) % 24;
        else if (e.key === 'Home') { nd = 0; nh = 0; }
        else if (e.key === 'End') { nd = 6; nh = 23; }
        else return;
        e.preventDefault();
        var target = findCell(nd, nh);
        if (target) { describe(target, true); target.focus(); }
      });
    });
    cells.forEach(function (c) { c.tabIndex = -1; c.classList.remove('is-active'); });
    if (active) describe(active, true);
  }

  /* ---------------------------------------------------------------- */
  /* Profile builder demo                                              */
  /* ---------------------------------------------------------------- */
  var pbForm = $('#pb-form');
  if (pbForm) {
    var pData = readJson('profile-data', { games: [], achievements: [] });
    var nameIn = $('#pb-name'), bioIn = $('#pb-bio'), bioCount = $('#pb-bio-count');
    var gameIns = [$('#pb-game-1'), $('#pb-game-2'), $('#pb-game-3')];
    var pvName = $('#pv-name'), pvInitial = $('#pv-initial'), pvBio = $('#pv-bio'), pvBanner = $('#pv-banner');
    var pvGames = $('#pv-games'), pvBadges = $('#pv-badges'), pbStatus = $('#pb-status');
    var shares = [60, 26, 14];
    function renderProfile() {
      var name = (nameIn.value || '').trim() || 'Unnamed player';
      var bio = (bioIn.value || '').trim();
      var banner = (pbForm.querySelector('input[name="pb-banner"]:checked') || {}).value || 'mesh';
      pvName.textContent = name;
      pvInitial.textContent = (name.match(/[A-Za-z0-9]/) || ['E'])[0].toUpperCase();
      pvBio.textContent = bio || 'No bio yet. Add one to see it here.';
      bioCount.textContent = bioIn.value.length + ' / 150';
      pvBanner.setAttribute('data-banner', banner);
      var seen = {}; var picks = [];
      gameIns.forEach(function (ins) {
        var val = ins.value;
        if (val && !seen[val]) { seen[val] = true; picks.push(val); }
      });
      pvGames.textContent = '';
      for (var i = 0; i < 3; i++) {
        var row = document.createElement('div'); row.className = 'profile-game';
        var rank = document.createElement('span'); rank.className = 'profile-game__rank'; rank.textContent = '0' + (i + 1);
        var game = document.createElement('span'); game.className = 'profile-game__name'; game.textContent = picks[i] || 'Pick another game';
        var bar = document.createElement('span'); bar.className = 'profile-game__bar'; var fill = document.createElement('span'); fill.style.width = (picks[i] ? shares[i] : 0) + '%'; bar.appendChild(fill);
        var val = document.createElement('span'); val.className = 'profile-game__val'; val.textContent = picks[i] ? shares[i] + '%' : '—';
        row.appendChild(rank); row.appendChild(game); row.appendChild(bar); row.appendChild(val); pvGames.appendChild(row);
      }
      var checked = $all('input[name="pb-badge"]:checked', pbForm).map(function (cb) { return cb.value; });
      pvBadges.textContent = '';
      pData.achievements.forEach(function (a) {
        if (checked.indexOf(a.id) === -1) return;
        var b = document.createElement('span'); b.className = 'profile-badge'; b.textContent = a.name; pvBadges.appendChild(b);
      });
      if (!checked.length) { var none = document.createElement('span'); none.className = 'profile-badge'; none.textContent = 'No badges picked'; pvBadges.appendChild(none); }
    }
    on(pbForm, 'input', renderProfile);
    on(pbForm, 'change', renderProfile);
    on(pbForm, 'submit', function (e) { e.preventDefault(); });
    on($('#pb-reset'), 'click', function () {
      pbForm.reset(); renderProfile(); if (pbStatus) pbStatus.textContent = 'Example profile reset.';
    });
    on($('#pb-copy'), 'click', function () {
      var picks = gameIns.map(function (i) { return i.value; }).filter(Boolean);
      var badges = $all('input[name="pb-badge"]:checked', pbForm).map(function (cb) { return (pData.achievements.find(function (a) { return a.id === cb.value; }) || {}).name || cb.value; });
      var text = 'PULSE example profile\nName: ' + (pvName.textContent) + '\nBio: ' + (bioIn.value.trim() || '(no bio)') + '\nTop 3: ' + (picks.join(', ') || '(none)') + '\nBanner: ' + ((pbForm.querySelector('input[name="pb-banner"]:checked') || {}).value || 'mesh') + '\nBadges: ' + (badges.join(', ') || '(none)') + '\n(Example data only)';
      copyText(text).then(function () { if (pbStatus) pbStatus.textContent = 'Example profile copied.'; }, function () { if (pbStatus) pbStatus.textContent = 'Copy did not work. Select the preview text and copy it.'; });
    });
    renderProfile();
  }

  /* ---------------------------------------------------------------- */
  /* Player-type quiz                                                  */
  /* ---------------------------------------------------------------- */
  var quizForm = $('#quiz-form');
  if (quizForm) {
    var quiz = readJson('quiz-data', null);
    var qError = $('#quiz-error'), qResult = $('#quiz-result'), qReset = $('#quiz-reset');
    function labelFor(type) { return type === 'builder' ? 'The Steady Builder' : type === 'hopper' ? 'The Curious Hopper' : type === 'marathoner' ? 'The Weekend Marathoner' : 'The All-Rounder'; }
    on(quizForm, 'change', function () { if (qError) qError.hidden = true; });
    on(quizForm, 'submit', function (e) {
      e.preventDefault();
      if (!quiz) return;
      var answers = []; var firstMissing = null;
      quiz.questions.forEach(function (q) {
        var picked = quizForm.querySelector('input[name="' + q.id + '"]:checked');
        if (picked) answers.push(picked.value); else if (!firstMissing) firstMissing = quizForm.querySelector('input[name="' + q.id + '"]');
      });
      if (answers.length < quiz.questions.length) {
        if (qError) { qError.hidden = false; qError.textContent = '▲ Pick one answer to each of the 3 questions to see your sample result.'; }
        if (qResult) qResult.hidden = true;
        if (firstMissing) firstMissing.focus();
        return;
      }
      var counts = { builder: 0, hopper: 0, marathoner: 0 };
      answers.forEach(function (a) { if (counts[a] !== undefined) counts[a]++; });
      var max = Math.max(counts.builder, counts.hopper, counts.marathoner);
      var winners = Object.keys(counts).filter(function (k) { return counts[k] === max; });
      var type = winners.length === 1 ? winners[0] : 'allrounder';
      var res = quiz.results[type];
      if (qError) qError.hidden = true;
      $('#quiz-title').textContent = res.title;
      $('#quiz-tag').textContent = res.tag;
      $('#quiz-text').textContent = res.text;
      $('#quiz-knows').textContent = 'PULSE knows for real: it reads your finished counted sessions, not a quiz. "' + res.title + '" is a sample result from your 3 answers.';
      qResult.hidden = false;
      if (!reduced() && qResult.scrollIntoView) qResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    on(qReset, 'click', function () {
      quizForm.reset();
      if (qResult) qResult.hidden = true;
      if (qError) qError.hidden = true;
      var first = quizForm.querySelector('input[type="radio"]'); if (first) first.focus();
    });
  }

  /* ---------------------------------------------------------------- */
  /* Status refresh: delayed wait, minimum show, 8 s abort, retry     */
  /* Site 4.8.0 rules: no indicator under 300 ms; once shown, keep it */
  /* at least 300 ms; old numbers stay; failure names the next step.  */
  /* ---------------------------------------------------------------- */
  var WAIT_SHOW_MS = 350;
  var WAIT_MIN_SHOW_MS = 300;
  var WAIT_ABORT_MS = 8000;
  var statusRoot = $('[data-status-root]');
  if (statusRoot) {
    var clockEl = $('[data-status-clock]', statusRoot);
    var waitEl = $('[data-wait-indicator="status"]', statusRoot);
    var failEl = $('[data-status-fail]', statusRoot);
    var failText = $('[data-status-fail-text]', statusRoot);
    var retryBtn = $('[data-status-retry]', statusRoot);
    var isDe = document.documentElement.lang === 'de' || (document.body && document.body.getAttribute('data-lang') === 'de');
    var loadedAt = 0;
    var ticker = 0;
    var inflight = false;
    var shownAt = 0;
    var showTimer = 0;
    var hideTimer = 0;
    function paintClock() {
      if (!clockEl) return;
      if (!loadedAt) { clockEl.textContent = isDe ? 'Beim Build geprüft.' : 'Checked at build time.'; return; }
      var mins = Math.floor((Date.now() - loadedAt) / 60000);
      clockEl.textContent = isDe ? (mins < 1 ? 'Stand: gerade eben.' : 'Stand: vor ' + mins + ' Min.') : (mins < 1 ? 'As of just now.' : 'As of ' + mins + ' min ago.');
    }
    function showWait() {
      showTimer = 0;
      if (!waitEl || !inflight) return;
      shownAt = Date.now();
      waitEl.hidden = false;
    }
    function hideWait(done) {
      if (showTimer) { clearTimeout(showTimer); showTimer = 0; }
      if (!waitEl || waitEl.hidden) { done(); return; }
      var left = Math.max(0, WAIT_MIN_SHOW_MS - (Date.now() - shownAt));
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(function () { hideTimer = 0; waitEl.hidden = true; shownAt = 0; done(); }, left);
    }
    function setFail(on, timedOut) {
      if (failEl) failEl.hidden = !on;
      if (on && failText) {
        failText.textContent = timedOut
          ? (isDe ? 'Der Abruf von /status.json hat zu lange gedauert. Die Fakten oben stammen aus dem letzten Build. Prüfe deine Verbindung und drück dann Erneut versuchen.' : 'Reading /status.json took too long. The facts above are from the last build. Check your connection, then press Retry.')
          : (isDe ? 'Konnte /status.json nicht laden. Die Fakten oben stammen aus dem letzten Build. Prüfe deine Verbindung und drück dann Erneut versuchen.' : 'Could not load /status.json. The facts above are from the last build. Check your connection, then press Retry.');
      }
      if (retryBtn) retryBtn.disabled = false;
    }
    function loadStatus() {
      if (inflight) return;
      inflight = true;
      setFail(false, false);
      if (showTimer) clearTimeout(showTimer);
      showTimer = setTimeout(showWait, WAIT_SHOW_MS);
      var ctrl = window.AbortController ? new AbortController() : null;
      var timedOut = false;
      var abortTimer = 0;
      if (ctrl) abortTimer = setTimeout(function () { timedOut = true; ctrl.abort(); }, WAIT_ABORT_MS);
      var opts = { cache: 'no-store' };
      if (ctrl) opts.signal = ctrl.signal;
      fetch('/status.json', opts).then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        return r.json();
      }).then(function (data) {
        if (abortTimer) clearTimeout(abortTimer);
        if (!data || typeof data !== 'object') throw new Error('status data');
        var allowed = ['botVersion', 'botStateLabel', 'statusLabel', 'lastRelease', 'cardSystem', 'next', 'note', 'siteVersion'];
        allowed.forEach(function (key) {
          if (typeof data[key] !== 'string') return;
          $all('[data-status="' + key + '"]', statusRoot).forEach(function (el) { el.textContent = data[key]; });
        });
        if (typeof data.botState === 'string') statusRoot.setAttribute('data-bot-state', data.botState);
        var poll = Number(data.pollIntervalSeconds);
        if (isFinite(poll) && poll > 0) {
          statusRoot.style.setProperty('--beat-interval', poll + 's');
          $all('[data-status-beat]', statusRoot).forEach(function (el) {
            el.setAttribute('data-poll-seconds', String(poll));
            el.textContent = isDe ? ('alle ' + poll + ' s') : ('every ' + poll + ' s');
          });
        }
        loadedAt = Date.now();
        paintClock();
        if (ticker) clearInterval(ticker);
        ticker = setInterval(paintClock, 60000);
        inflight = false;
        hideWait(function () {});
      }).catch(function () {
        if (abortTimer) clearTimeout(abortTimer);
        inflight = false;
        hideWait(function () { paintClock(); setFail(true, timedOut); });
      });
    }
    on(retryBtn, 'click', function () { if (retryBtn) retryBtn.disabled = true; loadStatus(); });
    paintClock();
    loadStatus();
  }
})();
