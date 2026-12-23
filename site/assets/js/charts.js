/* PULSE site 4.8.5: Charts freshness line.
   Words are computed from the exported epoch seconds and an explicit IANA time zone.
   Never uses build time and never prints a naive local time. */
(function () {
  function update(scope) {
    var root = scope && scope.querySelectorAll ? scope : document;
    var lines = root.querySelectorAll('[data-fresh-line]');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var lang = (line.getAttribute('data-fresh-lang') || document.documentElement.getAttribute('lang') || 'en');
      var de = /^de/i.test(lang);
      var missing = de ? 'Noch keine Daten' : 'No data yet';
      var atRaw = line.getAttribute('data-fresh-at');
      var zone = line.getAttribute('data-fresh-zone');
      var listsRaw = line.getAttribute('data-fresh-lists');
      var totalRaw = line.getAttribute('data-fresh-total');
      var bad = !/^\d+$/.test(String(atRaw || '')) || !/^\d+$/.test(String(listsRaw || '')) || !/^\d+$/.test(String(totalRaw || '')) || !zone;
      var at = bad ? 0 : Number(atRaw);
      var lists = bad ? 0 : Number(listsRaw);
      var total = bad ? 0 : Number(totalRaw);
      var timeText = '';
      if (!bad) {
        try {
          timeText = new Intl.DateTimeFormat(de ? 'de-DE' : 'en-GB', {
            timeZone: zone,
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23'
          }).format(new Date(at * 1000));
        } catch (e) {
          bad = true;
        }
      }
      if (bad || at <= 0 || lists <= 0 || total <= 0 || lists > total) {
        line.textContent = missing;
        line.setAttribute('data-fresh-state', 'missing');
        line.removeAttribute('title');
        continue;
      }
      var now = Math.floor(Date.now() / 1000);
      var ageSec = Math.max(0, now - at);
      var mins = Math.floor(ageSec / 60);
      var ageWords;
      if (mins < 1) ageWords = de ? 'gerade gelesen' : 'read just now';
      else if (mins === 1) ageWords = de ? 'vor 1 Min. gelesen' : 'read 1 min ago';
      else ageWords = de ? 'vor ' + mins + ' Min. gelesen' : 'read ' + mins + ' min ago';
      var listsWords = lists === total
        ? (de ? lists + ' von ' + total + ' Listen' : lists + ' of ' + total + ' lists')
        : (de ? lists + ' von ' + total + ' Listen gelesen' : lists + ' of ' + total + ' lists read');
      var stale = ageSec >= 20 * 60;
      line.textContent = '';
      line.appendChild(document.createTextNode(ageWords + ' · ' + listsWords));
      if (stale) {
        line.appendChild(document.createTextNode(' · '));
        var staleWord = document.createElement('span');
        staleWord.className = 'charts-fresh__stale';
        staleWord.setAttribute('data-fresh-stale', '');
        staleWord.textContent = de ? 'veraltet' : 'stale';
        line.appendChild(staleWord);
      }
      line.setAttribute('data-fresh-state', stale ? 'stale' : (lists < total ? 'short' : 'fresh'));
      var zoneName = zone === 'Europe/Berlin' ? 'Berlin' : zone;
      line.setAttribute('title', de ? 'Gelesen um ' + timeText + ' ' + zoneName : 'Read at ' + timeText + ' ' + zoneName);
    }
  }
  window.pulseFreshUpdate = update;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { update(); });
  else update();
})();
