/* German twin pages for the English info pages: Vergleich, Änderungsprotokoll, Über PULSE,
   Releasestatus and Roadmap. Same structure, classes and facts as scripts/pages/info.mjs. */
import { CONFIG, DE_PAGES, CHANGELOG, SITE_VERSION, BOT_FACTS, PAGES } from '../data.mjs';
const ALL_PAGE_COUNT_DE = PAGES.length + DE_PAGES.length;
const SLOTS_OPEN_DE = BOT_FACTS.slotsMax - BOT_FACTS.slotsUsed;
import { glyphTag } from '../glyphs.mjs';
import { esc, att, layout, pageHero, crumbs, chips, linkArrow, ctaSection, DE_CHROME, routeFor } from '../ui.mjs';

const metaFor = (key) => DE_PAGES.find((p) => p.key === key);
const D = (key) => routeFor(key, 'de');

/* ---------------------------------------------------------------- */
/* VERGLEICH                                                         */
/* ---------------------------------------------------------------- */
const COMPARE_ROWS_DE = [
  ["Roblox-Passwort", "Nie gefragt. Öffentliche Roblox-Abfragen brauchen keine Anmeldung; ein optionales Konto-Cookie deckt die Spielzeit ab.", "Du gibst dein Roblox-Passwort an Dritte weiter."],
  ["Cookie", "Optionales eigenes Konto-Cookie in einem privaten Ablauf. Im Ruhezustand mit AES-256-GCM verschlüsselt. Nie gezeigt, protokolliert oder exportiert.", "Einmal eingefügt, aus der Hand. Du siehst nicht, wie es gespeichert wird."],
  ["Roblox-Aktionen", "Keine. Eine Allowlist, reine GET-Abfragen plus ein fester Presence-POST. Kein Kaufen, Handeln, Beitreten, Nachrichten senden oder Freundschaften hinzufügen.", "Hängt vom Bot-Code ab. Der Zugriff könnte weit über Lesen hinausgehen."],
  ["Wer es nutzen kann", `PULSE ${CONFIG.botVersion} ist für Mitglieder des Discord-Servers des Bots live, mit 16+-Prüfung, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und ${BOT_FACTS.tests} Tests.`, "Wen der Bot-Besitzer hereinlässt. Regeln variieren."],
  ["KI-Antworten", `/ask ist privat, sendet nur kompakte verfolgte Fakten und fällt auf eine einfache Datenantwort zurück. ${CONFIG.botVersion} bringt keine neuen KI-Aufrufe.`, "Hängt vom Bot ab. Deine Daten könnten zum Training oder an unbekannte Dienste gehen."],
  ["Deine Daten", "/mydata listet, was gespeichert ist, entfernt dein Cookie, exportiert pulse-data.json und löscht alles. Drei Teilen-Schalter liegen in /settings. Rohe Sitzungen bleiben 24 Monate; Spielzeilen bleiben 365 Tage und sind auf 40.000 begrenzt.", "Oft unklar, wo Daten liegen oder wie man sie löscht."],
  ["Freunde", "Standardmäßig privat: Nichts wird geteilt, bis das Mitglied es einschaltet. Freundesliste, ein Board mit einem Wert und einem Zeitfenster, Vergleich in Worten, Verlassen per Druck.", "Freundeslisten und Nachrichten könnten offenliegen oder für Adds genutzt werden."],
  ["Diese Website", "Zeigt nur Beispieldaten. Nie den Live-Roblox-Status oder Spielverlauf einer anderen Person.", "Keine Website; deine Daten gehen an den Bot-Besitzer."],
];

const CMP_PLAIN_DE = [
  ['Passwort', 'Nie gefragt.'], ['Cookie', 'Optional, verschlüsselt.'], ['Roblox-Aktionen', 'Keine. Nur Lesen.'], ['Wer es nutzt', 'Eingeladene, 16+.'], ['Deine Daten', 'Liste, Export, Löschen.'],
];
const CMP_CARD_DE = [['Heute', '1 h 40 min'], ['Woche', '5 h 00 min'], ['Bestwerte', '3 h 10 min'], ['Top-Spiel', 'Harbor Builder'], ['Schutz', 'Nur Lesen an']];
const CMP_ALT_DE = [
  ['Einfache Liste', [
    'Passwort: nie gefragt. Öffentliche Roblox-Abfragen brauchen keine Anmeldung; ein optionales Konto-Cookie deckt die Spielzeit ab.',
    'Cookie: optionales eigenes Cookie in einem privaten Ablauf, im Ruhezustand mit AES-256-GCM verschlüsselt.',
    'Roblox-Aktionen: keine. Eine Allowlist, GET-Abfragen plus ein fester Presence-POST.',
    'Wer es nutzen kann: eingeladene Mitglieder des Discord-Servers des Bots mit 16+-Prüfung.',
    'Deine Daten: /mydata listet, exportiert und löscht; drei Teilen-Schalter liegen in /settings.',
  ]],
  ['PULSE-Kartenansicht (Beispieldaten)', [
    'Heute: 1 h 40 min gezählt, Beispieldaten.',
    'Woche: 5 h 00 min an 5 aktiven Tagen, Beispieldaten.',
    'Bestwerte: bester Tag 3 h 10 min, Tage in Folge 18 Tage und ein 12-Monats-Bestwert, Beispieldaten.',
    'Top-Spiel: Harbor Builder, 9 h 20 min, Beispieldaten.',
    'Schutz: nur Lesen. Kein Kaufen, Handeln, Beitreten, keine Roblox-Nachrichten oder Freundschafts-Adds.',
  ]],
];
function compareSliderDe() {
  return `<section class="section section--tight" id="slider" aria-labelledby="cmp-slider-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Regler · einfache Liste und Karte</span><h2 id="cmp-slider-title" data-settle>Eine Reihe, zwei Ansichten. Zieh den Regler.</h2></div>
      <div class="section-head__more"><p class="lead">Links steht eine einfache Liste, rechts die PULSE-Kartenansicht. Zieh den Griff, fokussiere ihn und nutze die Pfeiltasten, oder nutze die Schrittknöpfe. Beide Seiten nutzen Beispieldaten.</p><span class="example-tag">Beispieldaten</span></div>
    </div>
    <div class="cmp-legend"><span>${glyphTag('stamp', 'pglyph--cmp')} Einfache Liste</span><span>${glyphTag('seal', 'pglyph--cmp')} PULSE-Karte</span></div>
    <div class="cmp-shell glass lg-glow" data-cmp-slider style="--split:50%">
      <div class="cmp-pane cmp-pane--plain" aria-hidden="true">
        <div class="cmp-pane__box"><span class="cmp-pane__k">${glyphTag('stamp', 'pglyph--cmp')} Einfache Liste</span><ul class="cmp-list">${CMP_PLAIN_DE.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ul></div>
      </div>
      <div class="cmp-pane cmp-pane--card" aria-hidden="true">
        <div class="cmp-pane__box"><span class="cmp-pane__k">${glyphTag('seal', 'pglyph--cmp')} PULSE-Karte</span><div class="cmp-card"><div class="cmp-card__head"><span>Beispieldaten</span><span>Heute</span></div>${CMP_CARD_DE.map(([k, v]) => `<div class="cmp-card__row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div></div>
      </div>
      <div class="cmp-divider" aria-hidden="true"></div>
      <span class="cmp-handle" aria-hidden="true">↔</span>
      <input class="cmp-range" type="range" min="0" max="100" step="1" value="50" aria-label="Regler zwischen einfacher Liste und PULSE-Karte verschieben" aria-valuetext="Regler bei 50 Prozent" data-cmp-range>
    </div>
    <div class="cmp-steps" role="group" aria-label="Regler schrittweise bewegen">
      <button type="button" class="cmp-step" data-cmp-step="-5"><span aria-hidden="true">←</span> Nach links</button>
      <button type="button" class="cmp-step" data-cmp-step="5"><span aria-hidden="true">→</span> Nach rechts</button>
    </div>
    <p class="cmp-hint">Zieh den Griff oder fokussiere ihn und nutze die Pfeiltasten. Auf dem Handy helfen die Schrittknöpfe. <span class="tag tag--ghost">Touch und Tastatur</span></p>
    <div class="cmp-alt" data-cmp-alt>
      <h3>Textalternative</h3>
      <div class="cmp-alt__cols">${CMP_ALT_DE.map(([h, rows]) => `<div><h4>${glyphTag(h.startsWith('Einfache') ? 'stamp' : 'seal', 'pglyph--cmp')} ${esc(h)}</h4><ul>${rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
  </div>
</section>`;
}

export function deCompare() {
  const meta = metaFor('compare');
  const body = `
${pageHero({
    eyebrow: 'Ehrlicher Vergleich', title: 'Nur lesend by design, nicht nur als Versprechen.',
    lead: 'PULSE macht eine Sache: Roblox-Daten lesen und klar in Discord zeigen. Hier steht, was das neben einem generischen Passwort-Tracker bedeutet. Kein Wettbewerber wird genannt, kein Fremdprodukt gemessen.',
    crumbs: crumbs([['Start', '/de/'], ['Vergleich', '/de/compare']]),
    extra: `<div class="tag-row"><span class="tag">Spalte 1: live ${CONFIG.botVersion}</span><span class="tag tag--ghost">Spalte 2: generisches Passwort-Bot-Muster</span><span class="tag tag--ghost">Beispieldaten in Demos</span></div>`,
  })}
${compareSliderDe()}
<section class="section section--tight" aria-label="Vergleichstabelle">
  <div class="wrap">
    <div class="compare-grid compare-grid--two">
      <article class="compare-col compare-col--pulse">
        <div class="compare-col__head"><span class="tag">Heute live · ${CONFIG.botVersion}</span><h2>PULSE ${CONFIG.botVersion}</h2><p>Live für den Discord-Server des Bots. ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlsplätzen (${BOT_FACTS.commands} Befehle), ${BOT_FACTS.tests} Tests, Roblox' eigene Chart-Regale unter /charts (das Radar liest sie jetzt), die deutsche Befehlsliste für alle Befehle, /game mit Suche bei ähnlichem Namen, Bildern von Roblox und öffentlichen Serverzeilen vollste zuerst mit Ping (niedriger ist besser), /privacy, /foryou, /demo mit Beispieldaten, Profil, Freunde, Verlauf, /mydata, eigene Statuskarte und Privatmodus.</p></div>
        ${COMPARE_ROWS_DE.map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[1])}</span></div>`).join('\n        ')}
      </article>
      <article class="compare-col compare-col--danger">
        <div class="compare-col__head"><span class="tag tag--ghost">Generisches Muster</span><h2>Ein Passwort-Tracker</h2><p>So funktioniert dieses Design im Allgemeinen. Keine Aussage über ein bestimmtes Produkt.</p></div>
        ${COMPARE_ROWS_DE.map((r) => `<div class="compare-row"><span class="compare-row__label">${esc(r[0])}</span><span class="compare-row__val">${esc(r[2])}</span></div>`).join('\n        ')}
      </article>
    </div>
    <p class="compare-foot">Hinweis zur zweiten Spalte: Ein Passwort-Bot braucht deine Roblox-Zugangsdaten oder ein Sitzungs-Cookie und könnte deshalb weit mehr als lesen. Das ist ein Designrisiko, keine Aussage, dass ein genanntes Bot-Produkt Schaden angerichtet hat. PULSEs Versprechen ruht auf einer Nur-Lese-Allowlist im Code, und jede Aussage auf dieser Seite ist an die Live-Bot-Version ${CONFIG.botVersion} oder ein gekennzeichnetes Beispiel gebunden.</p>
    <div class="note-card mt-16"><b>Suchst du den Unterschied zwischen Bots?</b> Diese Seite vergleicht PULSE in klaren Worten mit Statistik-, Prüf-, Umsatz- und Server-Bots. Keine Logos, kein Schlechtmachen. <a href="${D('privacy')}">Lies das Nur-Lese-Versprechen</a></div>
  </div>
</section>

<section class="section section--deep" aria-labelledby="guard-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Die fünf Nie-Liste</span><h2 id="guard-title">Fünf Aktionen, die PULSE nie ausführt.</h2></div>
      <div class="section-head__more"><p class="lead">Das sind keine Einstellungen, die du ausschaltest. Sie liegen außerhalb der Allowlist, der Code hat keinen Weg zu ihnen.</p><a class="link-arrow" href="${D('privacy')}">Details zum Datenschutz lesen <span class="arr" aria-hidden="true">→</span></a></div>
    </div>
    <div class="two-col">
      <div class="info-card">
        <ul class="clean-list clean-list--x">
          <li><b>Kein Kaufen.</b> Es gibt nie Robux aus und kauft keine Pässe, Items oder Währung.</li>
          <li><b>Kein Handeln.</b> Es startet oder akzeptiert nie einen Handel.</li>
          <li><b>Kein Spiel-Beitritt.</b> Es startet, betritt oder verlässt nie ein Roblox-Spiel.</li>
          <li><b>Keine Roblox-Nachrichten.</b> Es sendet nie Chats, Direktnachrichten oder Einladungen.</li>
          <li><b>Keine Freundschafts-Adds.</b> Es sendet, akzeptiert oder entfernt nie Roblox-Freunde.</li>
        </ul>
      </div>
      <div class="big-callout">
        <p>„Wenn ein Feature einen Schreibaufruf braucht, wird es nicht ausgeliefert.“</p>
        <cite>PULSE-Designregel · Nur-Lese-Schutz</cite>
      </div>
    </div>
    <div class="grid grid--3 reveal-group" style="margin-top:16px">
      <article class="info-card"><h3>Eine Allowlist</h3><p>Jede Roblox-Anfrage durchläuft dieselbe Allowlist. URLs außerhalb der Liste erreichen fetch nie, und kein anderes Modul kann einen Schreibaufruf hinzufügen.</p></article>
      <article class="info-card"><h3>GET-Lesen + ein öffentlicher POST</h3><p>Lesen nutzt GET. Presence braucht einen festen POST an Roblox. Das Cookie wird nur dorthin gesendet und vor jedem Log oder jeder Karte unkenntlich gemacht.</p></article>
      <article class="info-card"><h3>Es sagen, wenn es scheitert</h3><p>Wenn Roblox ablehnt, nennen Karten den Grund und zeigen einen neuen Versuch. PULSE macht aus einer fehlgeschlagenen Abfrage nie eine erfundene Null.</p></article>
    </div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'compare', chrome: DE_CHROME });
}

/* ---------------------------------------------------------------- */
/* ÄNDERUNGSPROTOKOLL                                                */
/* ---------------------------------------------------------------- */
const CHANGELOG_DE = {
  '2.48.0': { title: 'Tages-Digest, Erholung nach verpassten Alarmen, lesbarer 30-Tage-Streifen und ein Build, der sich selbst testet',
    groups: [
      { key: 'added', label: 'Neu', text: 'Ein Tages-Digest: eine Karte pro Tag standardmäßig um 20:00 Berlin, Ruhezeiten 23:00–08:00, höchstens ein Digest am Tag, und er pingt niemanden.' },
      { key: 'changed', label: 'Geändert', text: 'Der 30-Tage-Streifen hat jetzt eine Legende und lesbare Marken in jedem Modus, sodass sich ein verpasster Tag und ein unbekannter Tag ohne Farbe unterscheiden.' },
      { key: 'fixed', label: 'Behoben', text: 'War PULSE aus, sagt die nächste Karte jetzt in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und sie beschuldigt nie Roblox.' },
      { key: 'security', label: 'Sicherheit', text: 'Der Build testet sich jetzt selbst so wie der Server läuft, sodass ein Release nicht mit einem roten Testlauf rausgehen kann.' },
    ],
    notDone: ['Es pingt niemanden.', 'Es beschuldigt Roblox nicht, wenn PULSE aus war.', 'Es behandelt einen Tag, den PULSE nicht gesehen hat, nicht als verpassten Tag.'],
    items: ['Befehlsplätze: 45 von 45 belegt, 1216 Tests in 114 Testdateien, 12 Symbole. Kein neuer Befehl, kein neuer Speicher, kein neuer Dienst und keine neue Abhängigkeit.'] },
  '2.47.0': { title: 'Radar-Board-News und eine kurze KI-Zeile, ohne neuen Befehl', items: [
    'Das Radar-Board ergänzt die drei neuesten offiziellen Roblox-Newsbeiträge und eine kurze KI-Zeile nur aus Radar-Zahlen, als von KI geschrieben markiert. Kein neuer Befehl, kein neuer Speicher, kein neuer Dienst und keine neue Abhängigkeit.',
  ] },
  '2.46.0': { title: '30-Tage-Streifen in /records, deutsche Abzeichen und Stück 66: 45 von 45 Plätzen belegt', items: [
    '/records zeigt jetzt unter der aktuellen Serie einen 30-Tage-Streifen: ein Zeichen pro Tag, der älteste links und heute rechts. ● ist ein gespielter Tag, ○ ein verpasster Tag und ▒ ein unbekannter Tag; ein Tag, den PULSE nicht gesehen hat, wird als ▒ gezeichnet und nie als ○. Eine Sitzung von null Sekunden zählt trotzdem als gespielt. Der Streifen bleibt als eine kurze Zeile in der Karte, solange er passt, und wird bei 45 Zeichen geteilt. Nichts Neues beobachtet etwas: Der Streifen liest dieselben gespeicherten Tage.',
    'Unter dem Streifen stehen die Fensterzeile "30 days to 24 Dec" und die Abdeckungszeile "Seen 27 of 30 days" oder "Seen all 30 days"; auf Deutsch "Nur 27 von 30 Tagen gesehen" oder "Alle 30 Tage gesehen". /badges ergänzt deutsche Namen für Errungenschaften und kurze Zeilen „Neu: ...“, jede unter 45 Zeichen. Stück 66 ergänzt eine Prüfung auf 45 Zeichen pro Kartenzeile, gefaltete Radar-Zeilen, deutsche Erholungstexte und ein gemeinsames Bearbeitungsbudget mit Untergrenzen von 30 und 120 Sekunden, entfernte tote Fehlercodes und Strafen bei 429.',
    'Befehlsplätze: 45 von 45 belegt. Es ist kein Platz mehr frei, und es wird kein 46. Befehl angeboten. 45 Befehle (28 lesend und 17 schreibend), 1129 Tests in 112 Testdateien, 12 Symbole. Kein neuer Befehl, kein neuer Beobachter, kein neuer Speicher und keine neue Abhängigkeit. /privacy, /forget und die Aufbewahrungsfristen bleiben gleich.',
  ] },
  '2.45.5': {
    title: 'Unbekannte Tage: Ein Tag, an dem Roblox nicht antwortet, ist unbekannt, nie verpasst; 45 von 45 Plätzen belegt',
    items: [
      'Ein Tag, an dem Roblox nicht antwortet, ist jetzt ein dritter Zustand: unbekannt. Ein Präsenz-Abruf, der fehlschlägt oder nichts liefert, speichert einen unbekannten Zeitraum mit Start, Ende und Minuten, nie einen verpassten Tag. Ein unbekannter Zeitraum bricht nie einen Lauf, beendet nie eine Serie und senkt nie einen Bestlauf. Ein Tag mit einem gespielten Abruf ist ein gespielter Tag; ein Tag mit nur unbekannten Abrufen wird unbekannt mit der Blockmarke ▒ gezeichnet, nicht als verpasster Tag.',
      'Solange der unbekannte Zeitraum in den letzten 24 Stunden endete, zeigen /status und /records eine kurze Zeile: „Roblox hat 4 Minuten lang nicht geantwortet“, ab zwei Stunden „Wir konnten Roblox 2 Stunden lang nicht sehen“. PULSE sagt nie „Roblox ist down“, weil es den Status von Roblox nicht kennt. /help ergänzt einen Satz: „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“ Die Bestwerte-Erholung nutzt jetzt zwei kurze Zeilen: „Du hast vor 2 Tagen gespielt.“ und „Ein Spiel heute startet einen neuen Lauf.“ /badges bleibt unverändert.',
      'Befehlsplätze: 45 von 45 belegt. Es ist kein Platz mehr frei, und es wird kein 46. Befehl angeboten. 45 Befehle (28 lesend und 17 schreibend), 1122 Tests in 111 Testdateien, 12 Symbole. Kein neuer Befehl, kein neuer Speicher und keine neue Abhängigkeit. /privacy, /forget und die Aufbewahrungsfristen bleiben gleich.',
    ],
  },
  '2.45.4': {
    title: 'Bestwerte- und Abzeichen-Karten nur für den Inhaber: 45 von 45 Plätzen belegt, kein Platz mehr frei',
    items: [
      '/records ist jetzt eine Karte nur für den Inhaber mit zwei Ansichten: Diese Woche und Allzeit. Sie zeigt die aktuelle Serie als größten Text, sieben Mo–So-Marken als gezeichnete Symbole (gefüllt gespielt, hohl verpasst, gepunktet heute offen), eine flache Zeile mit Bestwert, Gesamttagen und Stunden, die nächste Marke aus 1, 3, 7, 14, 30, 60, 100 und 365 und genau zwei Knöpfe, die die Ansicht wechseln und nichts ändern. /badges ist eine Karte nur für den Inhaber mit verdienten Meilenstein-Abzeichen und dem nächsten ausgegraut, aber lesbar. Beide sind nur aus dem gespeicherten Cache gebaut, ohne Roblox-Aufruf, und fügen keinen Speicher, keine Datenbank und keine Abhängigkeit hinzu.',
      '/collection ergänzt eine schlichte Schutzzeile: „PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts.“',
      'Befehlsplätze: 45 von 45 belegt. Es ist kein Platz mehr frei, und es wird kein 46. Befehl angeboten. 45 Befehle (28 lesend und 17 schreibend), 1064 Tests in 110 Testdateien, 12 Symbole. Kein neuer Speicher und keine neue Abhängigkeit.',
    ],
  },
  '2.45.3': {
    title: 'Board-Warten und Radar-Karte zum Aufklappen: Ein Board bewegt sich nur, wenn es muss',
    items: [
      'Ein Board wartet jetzt, wenn Discord Bearbeitungen bremst. Discord bremst Bearbeitungen an Nachrichten, die älter als eine Stunde sind, und antwortet mit „try again later“. PULSE wartet einmal, versucht dasselbe Board noch einmal und postet nur dann ein neues Board, wenn es in derselben Stunde zweimal abgelehnt wird. Wird es dreimal abgelehnt, bleibt es still, bis die Stunde vorbei ist. Ein Board bewegt sich nur, wenn es muss.',
      'Die Radar-Karte faltet sich. Sie zeigt fünf Zeilen; der Rest steht hinter einer geschlossenen Zeile „Alle N Zeilen“. Ein langer Spielname wird bei 60 Zeichen gekürzt, und wenn Zeilen weggelassen werden, sagt die Karte, wie viele.',
      'Langlebige Boards aus 2.45.2 bleiben: Ein Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat, eine alte Nachricht bekommt einmal ein neues Board, die 200 Befehls-Erstellungen des Tages werden einmal pro Start protokolliert, und PULSE liest nur auf dem Roblox-Konto des Betreibers. 44 von 45 Befehlsplätzen belegt, 1050 Tests in 109 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Radar-Fakten: alle 10 Minuten, Spielergrenze 500, eine Runde von etwa 0,4 s und etwa 152 KB. Englisch und Deutsch gleich.',
    ],
  },
  '2.45.2': {
    title: 'Langlebige Boards: Bearbeiten nur bei Änderung, einmal ein neues Board und ein Befehlsbudget beim Start',
    items: [
      'Ein Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat. Wenn sich nichts geändert hat, sendet PULSE nichts.',
      'Verweigert Discord die Bearbeitung, weil die Nachricht alt ist, postet PULSE einmal ein neues Board und behält das alte, wenn es älter als 14 Tage ist. Die numerische Log-Bremse ist entfernt. PULSE liest nur auf dem Roblox-Konto des Betreibers.',
      'PULSE schreibt eine Zeile pro Start, wie viele der 200 Befehls-Erstellungen des Tages es genutzt hat, und lässt den ganzen Satz aus, wenn der Tag verbraucht ist. Die alten Befehle funktionieren weiter. 44 von 45 Befehlsplätzen belegt, 1021 Tests in 107 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Radar-Fakten: alle 10 Minuten, Spielergrenze 500, eine Runde von etwa 0,4 s und etwa 152 KB. Englisch und Deutsch gleich.',
    ],
  },
  '2.45.1': {
    title: 'Kartengrenzen: Text zählen, Kürzungszeile und Lesezeit in der Fußzeile',
    items: [
      'PULSE zählt jetzt jede Karte, bevor sie sie sendet. Discord zählt alle Wörter einer Karte zusammen und setzt eine Grenze, deshalb wird eine Karte zuerst gemessen. Ist eine Karte zu lang, behält sie die ersten Zeilen und endet mit einer Zeile, die sagt, wie viele Zeilen weggelassen wurden.',
      'Ein Spielname wird an einer Wortgrenze gekürzt und nie mitten im Wort. Eine Karte darf nicht mehr als 25 Zeilen tragen, und ein Board nimmt nie mehr als das auf, selbst wenn noch Platz ist. Knöpfe und IDs bestehen ihre eigene Grenzprüfung.',
      'Die Lesezeit steht jetzt unten auf der Karte, in der Fußzeile, nicht im Karteninhalt. 44 von 45 Befehlsplätzen belegt, 996 Tests in 104 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Radar-Fakten: alle 10 Minuten, Spielergrenze 500, eine Runde von etwa 0,4 s und etwa 152 KB. Englisch und Deutsch gleich.',
    ],
  },
  '2.45.0': {
    title: 'Frische-Zeile: Lesezeit, veraltet-Wort und Brüche',
    items: [
      'Jede Radar-Karte, die Chart-Karte und die exportierten Chart-Daten tragen jetzt eine kleine Frische-Zeile aus einem gespeicherten Feld. Sie zeigt, wann die Daten gelesen wurden, nie wann die Karte gezeichnet wurde, zum Beispiel vor 4 Min. gelesen · 5 von 5 Listen. Die Zeile nutzt Epoch-Sekunden und eine ausdrückliche Zeitzone.',
      'Daten, die älter als 20 Minuten sind, ergänzen das Wort „veraltet“ neben der Zeile, als Wort, nie als Ausblenden oder hellere Farbe. 19 Minuten sind frisch; 20 und 21 Minuten zeigen „veraltet“. Eine kurze Runde sagt, wie viel zurückkam (vor 4 Min. gelesen · 3 von 5 Listen gelesen), und der Rest der Charts wird weiter gezeichnet. Eine fehlende Zahl heißt „Noch keine Daten“, verschieden von 0 spielend, und wird nie 0. Ein fehlender Punkt in einem Chart ist ein Bruch in der Linie, mit einer gestrichelten Lücke und „keine Daten“, nie ein Null-Balken oder ein Null-Punkt.',
      '44 von 45 Befehlsplätzen belegt, 976 Tests in 101 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Englisch und Deutsch gleich.',
    ],
  },
  '2.44.0': {
    title: 'Klare Spielnamen: saubere Titel, Umbenennungsverlauf und ehrliche Sprung-Alarme',
    items: [
      'Karten und Alarme zeigen jetzt den klaren Spielnamen. Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien, nie in den Titel. Ein Titel mit 50 oder mehr Zeichen wird an einer Wortgrenze gekürzt, nie mitten in einem Wort oder einem Emoji.',
      'Wenn ein Spiel sich umbenennt und dieselbe ID behält, behandelt PULSE es als dasselbe Spiel: Der Kernname bleibt, es ist nie ein Alarm und erscheint nie als neues Spiel, und eine Zeile Umbenennungsverlauf bleibt erhalten. Suche, /game, /settings watch und die Auswahl in den Einstellungen passen auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein.',
      'Der Sprung-Alarm sagt jetzt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, und sagt nie „new“. 44 von 45 Befehlsplätzen belegt, 966 Tests in 101 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Englisch und Deutsch gleich.',
    ],
  },
  '2.43.0': {
    title: 'Radar-Alarme, die nicht spammen: eine Regel, eine Obergrenze und eine Regal-Ansicht',
    items: [
      'Ein Radar-Alarm kommt jetzt nur, wenn ein Spiel neu ist (in den letzten 24 Stunden auf keiner Liste), auf oder über der Spielergrenze liegt (Standard 500, der Betreiber kann sie mit /radar shelves floor ändern) und auf zwei oder mehr Regalen steht. Ein Spiel, das schon auf einer Liste steht und seit dem letzten Lesen um mehr als 50% steigt, alarmiert als eigener Typ radar_jump.',
      'Höchstens 3 Radar-Alarme pro Server und Stunde und höchstens 1 Sprung. Der Rest wird zurückgehalten und erscheint im Digest als Zahl („and 4 more new games“); ein zurückgehaltener Alarm, der unter der Grenze liegt oder bis zur Digest-Zeit von allen Listen verschwunden ist, wird verworfen. Ein Spiel, das 30 Minuten auf keinem Regal steht, verlässt das Board und wird nie angekündigt, und das 24-Stunden-Seen-Set bleibt, deshalb wird ein Spiel, das nach einer Pause zurückkehrt, als „back on the list“ markiert und nicht als „new“.',
      `Die Regal-Ansicht (Deutsch /entdecken listen) hat jetzt eine Kopfzeile mit Lesezeit, zurückgemeldeten Regalen, Zeilen, eindeutigen Spielen und wie viele auf mehreren Listen stehen. Ein Spiel auf 3 oder mehr Regalen bekommt die stärkste Marke, ein gezeichnetes Symbol ohne Emoji, und ein Block „Movers this hour“ zeigt bis zu 3 Steiger und 3 Faller mit vorzeichenbehafteten Zahlen oder sagt, dass das letzte Lesen zu alt ist, und zeigt nichts. Eine Radar-Logzeile pro Tag um 00:05 Berliner Zeit hält eindeutige, auf mehreren Regalen stehende, verschwundene und neue Spiele fest; /status ergänzt eine Radar-Wechselzeile mit gewonnenen und verlorenen Spielen pro Regal; der Betreiber bekommt eine einzelne DM nach einer ganzen Woche ohne neues Spiel über der Grenze auf zwei oder mehr Regalen. 44 von 45 Befehlsplätzen belegt, 956 Tests in 101 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Englisch und Deutsch gleich.`,
    ],
  },
  '2.42.0': {
    title: 'Chart-Radar: ein Board, zusammengeführte Listen, Neu-Marken und ein pausierter Zustand',
    items: [
      'Das Chart-Radar liest Roblox\' fünf öffentliche Chart-Regale einmal beim Start und danach alle 10 Minuten, mit 5 Abfragen pro Runde und nie dem Login einer Person. Top im Trend ist der schnellste Anstieg bei täglichen Spielern in dieser Woche, und Top jetzt gespielt richtet sich nach aktuellen Spielern.',
      'Steht ein Spiel auf mehr als einem Regal, werden die Zeilen zu einer zusammengeführt und als auf mehreren Listen markiert. Gesponserte Spiele sind als Werbung markiert und zählen nie als steigend. Spiele unter 500 aktuellen Spielern bleiben aus dem Board und aus Alarmen heraus; der Betreiber kann diese Zahl ändern. „Neu im Radar“ bedeutet: Ein Spiel stand in den letzten 24 Stunden auf keiner Liste. Das Board zeigt die Spielerzahlen aus den Charts, während eine Spielseite eine Live-Zahl von Roblox zeigen kann, die sich unterscheidet.',
      `Wenn ein Regal ausfällt, bleibt die letzte gute Liste mit ihrem Alter, und nach drei fehlgeschlagenen Runden in Folge zeigt das Radar einen pausierten Zustand. Diese Listen sind öffentliche Spieldaten; es werden keine Personendaten genutzt. 44 von 45 Befehlsplätzen belegt, 940 Tests in 100 Testdateien, 12 Symbole. 27 Befehle laufen ohne Server: 26 Lese-Befehle und /forget in der Bot-DM; 17 Schreib- und Team-Befehle bleiben nur im Server. Englisch und Deutsch gleich.`,
    ],
  },
  '2.38.0': {
    title: 'PULSE in deinen DMs: 25 Lese-Befehle ohne Server',
    items: [
      '25 Lese-Befehle laufen jetzt auf deinem eigenen Discord-Konto: in der Bot-DM, in Gruppen-DMs und in jedem Server, ohne Admin und ohne Einladung. Antworten sind privat, nur du siehst die Karte, in deiner gespeicherten Sprache, sonst Englisch. Der Nutzerlink ist dieselbe App mit integration_type=1 und nur dem Bereich applications.commands.',
      '19 Schreib- und Team-Befehle bleiben nur im Server. Ohne Server antworten sie mit einer kurzen Zeile mit dem Einladungslink und ändern nichts. /help ergänzt eine Konto-Zeile mit dem Nutzerlink.',
      '44 von 45 Befehlsplätzen belegt, 887 Tests in 94 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.',
    ],
  },
  '2.37.0': {
    title: 'Wöchentliches Freundes-Board: Spielzeit, Sitzungen und längster Tag',
    items: [
      '/friends öffnet jetzt auf einem wöchentlichen Freundes-Board, nicht auf einer Namensliste. Drei Boards: Spielzeit, Sitzungen und längster Tag. Deine eigene Zeile erscheint immer, markiert, mit dem Abstand zur Zeile darüber; bis zu 5 Zeilen über und 5 unter dir stehen darum herum, danach kommt das ganze Board.',
      'Die Woche beginnt am Montag um 00:00 Berliner Zeit, und die Karte zeigt, wann sie zurückgesetzt wird. Nur Freunde, die angenommen haben und Statistiken teilen, erscheinen; blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl. Dauern zeigen höchstens zwei Teile; vergangene Zeit wird abgerundet, verbleibende Zeit aufgerundet.',
      '44 von 45 Befehlsplätzen belegt, 878 Tests in 93 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.',
    ],
  },
  '2.36.0': {
    title: 'Bestwerte-Ansicht und ein kompakter Bestwerte-Block auf sieben Karten',
    items: [
      '/records ist jetzt eine Ansicht. /today, /stats, /achievements, /goals, /streak und /pulse zeigen einen kompakten Bestwerte-Block mit dem Knopf „See all records“. Die Bestwerte-Ansicht zeigt deinen besten Tag, Tage in Folge, die beste Woche und einen 12-Monats-Bestwert, jeden mit dem Datum, an dem er aufgestellt wurde; eine neue Marke bleibt 7 Tage lang als neu markiert.',
      '44 von 45 Befehlsplätzen belegt, 868 Tests in 93 Testdateien. Es kam kein neuer Befehl dazu.',
    ],
  },
  '2.32.0': {
    title: 'Behält nur, was es braucht, und löscht auf Wunsch',
    items: [
      'PULSE behält jetzt nur, was es braucht, löscht alles auf Wunsch, und eine alte Sicherung kann ein gelöschtes Konto nicht zurückbringen. 44 von 45 Befehlsplätzen belegt, 876 Tests bei jenem Release.',
    ],
  },
  '2.31.0': {
    title: 'Paktkarten in privaten Threads, mit Kanal-Fallback',
    items: [
      'Eine Spielpakt-Karte liegt jetzt in einem eigenen privaten Thread, wenn der Server Threads erlaubt; Serverpersonal kann diesen Thread lesen. Erlaubt der Server keine Threads, bleibt die Karte im Kanal und die Antwort sagt es. 44 von 45 Befehlsplätzen belegt, 866 Tests bei jenem Release.',
    ],
  },
  '2.30.0': {
    title: 'Einladung mit sechs Rechten und eine klare Rechte-Fehlermeldung',
    items: [
      'Die Einladung fragt nur nach sechs kleinen Rechten (117824), nie Administrator. Fehlt ein Recht, nennt eine Zeile es und den Schritt in den Servereinstellungen. Kann PULSE keine Embeds senden, sendet es einmal eine reine Textantwort.',
    ],
  },
  '2.29.0': {
    title: 'KI-Zeilen sagen, wer sie geschrieben hat',
    items: [
      'KI-Zeilen sagen jetzt von KI geschrieben, mit Fakten von Roblox. Zusammenfassung von KI geschrieben. darunter. Fünf Sekunden Zeitlimit, ein Versuch pro Anbieter und eine Quellenprüfung, die Zahlen oder Namen verwirft, die die Quelle nicht stützt.',
    ],
  },
  '2.28.0': {
    title: 'Spielpakt: eine Karte für zwei, nur Flags',
    items: [
      'Spielpakt: eine Karte für zwei Personen. Beide drücken Beitreten, und die Karte zeigt nur Flags: Ihr habt diese Woche an 3 Tagen gespielt, und Ihr habt beide {game} gespielt, wenn beide das Teilen von Spielen eingeschaltet haben. Sie zeigt nie Spielzeit, die Zahlen einer Person oder eine Rangliste.',
      'Jede Seite kann gehen, dann wird die Karte für beide gelöscht. Verfolgt eine Seite nicht, sagt die Karte Eine Seite verfolgt gerade nicht, deshalb wartet diese Karte. 44 von 45 Befehlsplätzen belegt, 839 Tests.',
    ],
  },
  '2.26.0': {
    title: 'Bilder und Server: /game zeigt beides',
    items: [
      'Spielbilder: /game kann Bilder eines Spiels zeigen, und jedes Bild kommt von Roblox.',
      'Serverliste: /game zeigt öffentliche Server mit Spielern, fps und Ping, vollste zuerst. Ping ist die Verzögerung zum Server: niedriger ist besser. Ein Server braucht keine Seitenblätterung, und ohne öffentliche Server erscheint eine klare Zeile.',
    ],
  },
  '2.23.0': {
    title: 'Spielsuche: /game findet ein Spiel auch bei einem ähnlichen Namen',
    items: [
      'Spielsuche: /game findet ein Spiel auch bei einem ähnlichen Namen.',
    ],
  },
  '2.22.0': {
    title: 'Charts: Das Radar liest jetzt Roblox’ eigene Charts',
    items: [
      'Das Radar liest jetzt Roblox’ eigene Charts.',
    ],
  },
  '2.21.0': {
    title: 'Deutsche Befehlsliste für alle 43 Befehle',
    items: [
      'Deutsche Befehlsliste: Alle 43 Befehle, 38 Unterbefehle, 63 Optionen und 30 Auswahlwerte tragen deutsche Namen und Beschreibungen. Befehlsnamen bleiben klein, jede deutsche Beschreibung bleibt 1 bis 100 Zeichen lang und ist nie eine Kopie des Englischen; Auswahlwerte bleiben unverändert.',
      'Lesesprache: Antworten folgen der Sprache der Interaktion. de und de-DE erhalten Deutsch, alle anderen Sprachen Englisch; eine mit /settings language gespeicherte Sprache schlägt die Locale.',
      'Fallback und Hilfe: Fehlt ein deutscher Schlüssel, erscheint der englische Text und eine Debug-Zeile pro Schlüssel wird geschrieben. /help zeigt Befehle, Beschreibungen, Themen, Überschriften, Menü und Fußzeile in der Lesesprache.',
      'Kein neuer Befehl: PULSE bleibt bei 43 Live-Befehlen und 43 von 45 Slash-Befehlsplätzen; die /game-Karte bleibt unverändert.',
    ],
  },
  '2.20.3': {
    title: 'Reparierte Besuchszeile, echtes Icon und echte Stimmen auf /game',
    items: [
      'Besuchszeile repariert: /game druckt Besuche mit dem einfachen Zahlenformat (40.3M total visits). Der Dauer-Expander liest das große M in 40.3M nicht mehr als Minuten, und der Klartext-Test bestätigt, dass kein Zeitformat eine Besuchszahl sieht.',
      'Echtes Icon: /game ruft die öffentliche Icon-Route einmal ab, gleicht Zeilen über targetId ab und akzeptiert nur ein fertiges Bild auf tr.rbxcdn.com. Fehlt das Icon, erscheint kein Bild.',
      'Echte Stimmen: /game zeigt den Up-/Down-Anteil mit der genauen Gesamtzahl erst ab 20 Stimmen. Unter 20 Stimmen erscheint keine Stimmenzeile, und ein leeres Ergebnis druckt nie 0 up oder 0 down.',
      'Cache und Grenzen: Icons werden 1 Tag, Stimmen 10 Minuten zwischengespeichert. Details, Stimmen und Icon sind höchstens drei Faktenabfragen; die Nur-Lese-Allowlist bekommt den Votes-GET.',
    ],
  },
  '2.20.0': {
    title: 'Echte Spielseite: /game ist der 43. Befehl',
    items: [
      '/game ist der 43. Befehl. Die eine Pflichtoption nimmt Spielname, ID oder Roblox-Link und bietet Autovervollständigung aus gespielten Spielen und dem Radar-Cache.',
      'Ein öffentlicher Spielabruf füllt Icon, Name, Creator mit Typ, genre_l1, gerade aktiv mit Abrufzeit, Besuche als Zahl, maximale Spieler pro Server, Erstell- und Änderungsdatum, Favoriten und Stimmen. Unter 20 Stimmen erscheint kein Prozentwert.',
      'Der Besitzer-Verlauf kommt aus dem Speicher: gezählte Sitzungen liefern Gesamtzeit, Sitzungszahl, zuerst und zuletzt gespielt. Höchstens zwei Jump-in-Knöpfe.',
      'Die Nur-Lese-Allowlist bekommt den Place-to-Universe-GET. PULSE bleibt nur lesend und bringt keine neue Abhängigkeit.',
    ],
  },
  '2.6.0': {
    title: 'Jump-in-Links, öffentliche Spielersuche, eigener Status und Privatmodus',
    items: [
      'Jump-in-Links: Ein Helfer baut nur https://www.roblox.com/games/start?placeId=<rootPlaceId>. Keine roblox://-Links, keine Spielinstanz, keine privaten Server-Links und kein Auto-Beitritt. Knöpfe mit der Beschriftung „Jump in“ (deutsch „Losspielen“) erscheinen auf jeder Karte, die Spiele zeigt.',
      '/search player <name>: sucht einen öffentlichen Roblox-Benutzernamen oder Anzeigenamen und zeigt nur Benutzername, Anzeigename, Nutzer-ID, Beitrittsdatum, Verifiziert-Abzeichen, eine kurze Beschreibungszeile und das Kopfbild. Ergebnisse werden eine Stunde zwischengespeichert, mit ehrlicher Abrufzeit, Cache-Alter und bei 429 oder fehlgeschlagenem Abruf älteren Daten. PULSE zeigt nie den Online-, Im-Spiel- oder Offline-Status einer anderen Person, Spielzeit, Spielverlauf, Freunde oder Inventar; eine Aktivitätsabfrage antwortet mit einer klaren Zeile auf Englisch und Deutsch.',
      'Eigene Statuskarte: /privacy status, der Knopf „Meinen Status zeigen“ und ein synthetischer /status-Alias zeigen den Zustand des verfolgten Besitzers aus dem Tracker: in einem Spiel mit Spielname und Losspielen, online, in Studio, offline oder noch kein Update, dazu die letzte Aktualisierung in Berliner Zeit. Mit Privatmodus an oder für alle außer dem Besitzer steht dort Privat und sonst nichts.',
      'Privatmodus: /privacy mode on|off und /privacy show mit den Knöpfen „Privatmodus an/aus“ und „Meinen Status zeigen“, pro Person gespeichert und standardmäßig aus. Ist er an, sagen die Statuskarte und jede Karte, die Live-Aktivität zeigen würde, Privat; Wochenberichte und Bestwerte lassen Live-Präsenzzeilen weg, alle Zahlen bleiben. /stats, /history und /records funktionieren weiter.',
      'Befehlsumfang und Tests: /search (Unterbefehl player, Option name) und /privacy (Unterbefehle mode, show, status) kommen zur Befehlsspezifikation, beide private Mitglieder-Befehle. Die volle Suite läuft mit 502 Tests durch (486 bestehende plus 16 neue); 33 von 35 Slash-Befehlen genutzt (unter Discords 100); Version 2.6.0 in Paketdateien, Lock, Konstanten, Hilfe und Fußzeilen. Der HUB ist nicht Teil dieses Releases.',
    ],
  },
  '2.5.0': {
    title: 'Ruhetage, erste Male, Montags-Wochenkarte, /foryou und Muster',
    items: [
      'Serien-Frierer: Jeder 7. gespielte Tag in einer laufenden Serie verdient einen Frierer, bis 2 gesammelt. Ein verpasster Tag verbraucht automatisch einen und die Serie läuft weiter; ein verpasster Tag mit leerem Vorrat beendet die Serie. Die Serienkarte nennt es in einer Zeile, /records behält verdient, verbraucht und übrig, geprüft mit der Zeitzone des Mitglieds.',
      'Erstmals-Karten: Ein Spiel wird in /history, /week und den Wochenkarten als NEU DIESE WOCHE markiert, sobald seine gezählte Zeit im eigenen Verlauf 10 Minuten erreicht. /alerts records on|off (Standard aus) sendet eine private DM-Karte pro Spiel mit Knopf „Meinen Verlauf zeigen“; nie in einem öffentlichen Kanal.',
      'Montags-Wochenkarte: /alerts week on|off (Standard aus) sendet eine private Karte am Montag ab 08:00 in der eigenen Zeitzone, respektiert Ruhezeiten und Ruhemodus und wird nie in derselben Woche wiederholt. Sie zeigt diese gegen letzte Woche, gespielte Tage, besten Tag, längste Sitzung, Top-Spiel und Serie mit Frierern.',
      '/foryou wählt drei Spiele per festem Round-Robin über die meistgespielten Genres des Mitglieds in diesem Monat, nur aus eigener gezählter Spielzeit. Jede Zeile zeigt Name, Spieler jetzt, Altersfreigabe und eine Warum-Zeile, gesponserte Zeilen bleiben markiert. Jede Sortierung wird 15 Minuten zwischengespeichert, zeigt Abrufzeit und Bedeutung und behält bei 429 oder fehlgeschlagenem Abruf ältere Daten mit klarer Zeile.',
      'Die Musterkarte in /stats zeigt meistgespielten Wochentag und Tagesabschnitt, längste Sitzungen am Wochenende gegen Werktag und übliche Startstunde, nur aus eigenen Spielzeiten. Unter 4 Wochen Verlauf oder 5 gezählten Sitzungen steht eine Zeile: Noch nicht genug Daten.',
      '/alerts week on|off und /alerts records on|off kommen mit deutschen Übersetzungen in die Spezifikation; alle neuen Kartentexte, Knöpfe, Hinweise und Labels liegen in src/i18n.js mit en- und de-Einträgen. Jede Karte bleibt lesbar und nur lesend.',
      'Tests und Doku: test/pulse-250.test.js deckt Serien-Frierer, Erstmals-Karten und Knöpfe, Montagsplan und Ruhezeiten, den For-you-Cache, 429-Altbestand und Sponsoren-Markierung sowie Musterschwellen ab. Die volle Suite läuft mit 486 Tests durch; 31 von 35 Slash-Befehlen genutzt (unter Discords 100); Version 2.5.0 in Paketdateien, Lock, Konstanten, Hilfe und Fußzeilen; README, CHANGELOG, FEATURES und /help aktualisiert.',
    ],
  },
  '2.4.1': {
    title: 'Repository- und CI-Größenkorrektur',
    items: [
      'Generierte Vorschauen werden nicht mehr versioniert; CI rendert 90 Karten und 180 Screenshots und lädt sie als Workflow-Artefakt hoch.',
      'Version 2.4.1 ändert kein Bot-Feature. Die volle Suite bleibt bei 478 Tests.',
    ],
  },
  '2.4.0': {
    title: 'Deutsch neben Englisch, eine Streak-Warnung und ein Teilen-Kanal',
    items: [
      'Bot 2.4.0 stellt Deutsch neben Englisch. Eine gespeicherte Sprache pro Mitglied liegt in /settings: English oder Deutsch. Befehlsnamen bleiben englisch; Beschreibungen, Optionen und Auswahlwerte sind übersetzt, und ein fehlender deutscher Schlüssel fällt auf Englisch zurück.',
      'Zahlen und Datum folgen der gewählten Sprache: de-DE zeigt 1.234,5, das Datum erscheint als TT.MM.JJJJ und die Uhrzeit läuft im 24-Stunden-Format. Die Bestätigungskarte kommt in der neuen Sprache. Mitglieder ändern in /settings nur die Sprache.',
      'Karten sind für mehr Menschen lesbar: Jede Karte hat eine einzeilige Textfassung mit ihrer Hauptzahl, jedes hochgeladene Bild eine Bildbeschreibung mit seiner Hauptzahl, Einheiten werden ausgeschrieben, Knopfbeschriftungen beginnen mit einem Verb und bleiben unter 38 Zeichen, ein Primary pro Zeile, und jede Optionsbeschreibung bleibt einzeilig unter 100 Zeichen.',
      'Die Beitritts-Begrüßung ist genau eine Nachricht mit zwei Knöpfen: Try it (primär) und Setup (sekundär, endet in drei Schritten mit einer echten Karte). Sonst wird beim Beitritt nichts gepostet, ein Neustart postet die Begrüßung nie erneut, und ein Server ohne beschreibbaren Textkanal bekommt stattdessen eine Besitzer-DM-Zeile.',
      '/profile settings speichert einen Teilen-Kanal und /profile share postet die Teilen-PNG(s) dort mit der bestehenden Bildunterschrift und Bildbeschreibung. Ist der Kanal weg oder nicht beschreibbar, kommt eine private Auswahlzeile mit neuer Kanalauswahl. share erzeugt die zwei PNGs weiterhin nur auf Knopfdruck.',
      '/alerts streak on|off bringt eine nächtliche Warnung bei gefährdeter Serie: standardmäßig aus, höchstens einmal am Tag, gesendet nach 18:00 Ortszeit, nur wenn mindestens 2 Stunden bis Mitternacht bleiben und heute keine gezählte Spielzeit da ist. Sie hat einen Knopf „Zeige meine Serie“. /help und die Setup-Karte verlinken die Live-Demo.',
      'listing.json teilt die Listungsworte: Pitch, Langbeschreibung, fünf Tags, Einladungslink mit Rechten 19456 und fünf Listing-Bilder unter 600 KB mit Bildtexten. Die Testsuite läuft mit 478 Tests; PULSE bleibt nur lesend und bringt keine neue Abhängigkeit.',
    ],
  },
  '2.3.0': {
    title: 'Der 30. Befehl /demo, mehr Optionen und eine kürzere Begrüßung',
    items: [
      'Bot 2.3.0 bringt den 30. Slash-Befehl: /demo. Er zeigt Beispielkarten mit klarem Hinweis „Beispieldaten“, damit sich ein neues Mitglied umsehen kann, bevor es etwas verknüpft. PULSE nutzt jetzt 30 von 30 Befehlsplätzen.',
      'Mehr Optionen für bestehende Befehle: /pulse [view day|7d|28d] [compact], /goals [weekly_hours] [daily_minutes] [game] [game_hours] [clear_game], /profile [share] und /alerts on|off|time|test|quiet.',
      'Eine Begrüßungsnachricht beim Beitritt mit zwei Knöpfen: Try it und Setup. Sonst wird nichts gepostet, wenn PULSE einem Server beitritt.',
      'Eine Einrichtung in drei Schritten endet mit einer echten Karte. Jeder Schritt braucht die wenigsten Worte, die noch Sinn ergeben, mit einem primären Knopf.',
      'Teilen-PNGs sind kleiner: 112 KB und 183 KB, weiter unter 900 KB mit der Fußzeile „Your numbers only.“.',
      'PULSE bleibt nur lesend: Es kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu, und es sendet keine DM, wenn die Person nicht danach fragt.',
    ],
  },
  '2.2.0': {
    title: 'Profilkarte mit Bildern, Freunde und Boards und drei Teilen-Schalter',
    items: [
      '/profile ist jetzt eine Karte: der echte Roblox-Headshot des Mitglieds (420x420) und der Ganzkörper-Avatar, ein Banner aus Level, Serie und bester Stunde, eine Abzeichen-Leiste mit bis zu sechs gezeichneten Symbolen plus „+N mehr“, die Zahlen (Level, PULSE Score, Spielzeit gesamt, aktuelle Serie, bester Tag, Lieblingsspiel, erster verfolgter Tag) und eine Tagline bis 60 Zeichen.',
      'Teilen erzeugt nur auf Knopfdruck zwei PNGs: 1200x630 und 1080x1350. Beide enden mit der Fußzeile „Your numbers only.“ und bleiben unter 900 KB.',
      '/settings hat drei Teilen-Schalter, einen pro geteilter Sache: Headshot zeigen (standardmäßig an), Serie mit dem Server teilen (aus) und Tagline zeigen (aus). Es gibt keinen Hauptschalter.',
      'Freunde und Boards sind standardmäßig privat. Kein Mitglied erscheint in einer Liste, einem Board oder einem Vergleich, bis es zustimmt. Ein Board zeigt einen Wert über ein Zeitfenster, etwa verfolgte Tage oder die letzten 7 Tage, und jeder Rang trägt die eigene Änderung des Mitglieds zur Vorwoche. Wer nicht zugestimmt hat, erscheint nie in einem Board, auch nicht als leere Zeile oder in einer Zahl.',
      'Vergleichszeilen stehen in Worten, etwa „1,4 Stunden mehr als letzte Woche“. Ein Board zu verlassen ist ein Druck, ohne Begründung, sofort wirksam. Eine verborgene Zahl lässt sich nie aus gezeigten Zahlen ableiten.',
      'Bilder kommen nur aus Roblox-Thumbnails. Ein gezeichneter Initialen-Platzhalter in PULSE-Farben erscheint, solange ein Bild lädt oder verborgen ist. PULSE bleibt nur lesend und bringt keine neuen KI-Aufrufe.',
    ],
  },
  '2.1.0': {
    title: 'Schnellere Karten, fünf klare Zustände und eine Wochennotiz für den Besitzer',
    items: [
      'Karten antworten jetzt innerhalb von Discords 3-Sekunden-Fenster. Ein Antwort-Schutz hält jede Antwort im Zeitrahmen, und Karten folgen harten Budgets: Titel bis 60 Zeichen, drei Felder, zusammen bis 6.000 Zeichen, ein Telefon-Stapel-Test, eine einfache Ersatzzeile über jeder Karte und keine leeren Strings.',
      'Jedes Panel zeigt einen von fünf geschriebenen Zuständen: Laden, leer beim ersten Mal, kein Treffer, fehlgeschlagen und fertig. Ein leeres Panel sagt, was als Nächstes zu tun ist, und sagt nie „Keine Daten“.',
      'Lange Karten zeigen höchstens vier Aktionen: Aktualisieren, Diagramm, Überblick und Zeitfenster. Diagramme nennen ihr Zeitfenster in Worten, etwa „letzte 7 Tage“. Zeigt eine Karte einen Schnitt, stehen der 7-Tage- und der 28-Tage-Schnitt zusammen.',
      'Ein kleines Nutzungslog hält nur fünf Ereignisse fest. Es ist so geschrieben, dass ein fehlgeschlagenes Log nie einen Befehl bricht.',
      '„Deine drei Zahlen“: eine private Wochen-DM an den Besitzer, jeden Montag nach 09:00 Berliner Zeit. Sie zeigt aktive Mitglieder, Befehle, die als Teilen funktionierten, den häufigsten Fehler nach Befehlsnamen und einen Ruhezeiten-Wert. Jede Zeile sagt „noch nicht genug Daten“, wenn zu wenig da ist, und nennt nie ein Mitglied beim Namen.',
      'PULSE bleibt nur lesend: Es kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu. 29 Slash-Befehle bleiben live, und es kamen keine neuen KI-Aufrufe dazu.',
    ],
  },
  '2.0.0': {
    title: 'Profil, Freunde und Verlauf kommen',
    items: [
      'Version 2.0.0 bringt vier neue Slash-Befehle: /collection, /mydata, /friends und /history. Mit /radar und /recap aus 1.0.0 hat der Bot jetzt 29 Live-Slash-Befehle (29 von 30).',
      '/profile ist jetzt dein PULSE-Profil: eine Held-Karte mit Banner, Name, Bio, angepinntem Lieblingsspiel, Level-Leiste, Top-3-Spielen, Kontolateralter, Abzeichen und Meilensteinen, ein Bearbeiten-Modal und ein Teilen-Bild (720 px, pulse-profile.png).',
      '/collection sortiert gespielte Spiele in eigene Kategorien, und der Aktivitätskalender zeigt einen Berliner Monat pro Ansicht mit Zurück und Weiter.',
      '/mydata listet, was PULSE für dich speichert, gibt sieben Datenschutz-Schalter, entfernt dein Cookie, exportiert pulse-data.json privat oder löscht alle deine Daten. Ein Profil ist standardmäßig nur für Freunde sichtbar.',
      '/friends ist ein privater Hub mit Überblick, Bestenliste, Entdecken, Gruppen und Anfragen. Verbindungen brauchen Zustimmung von beiden Seiten; ein Freund sieht nur, was du erlaubst; Blockieren versteckt in beide Richtungen und sagt niemandem etwas.',
      'Freundesvergleich zeigt zwei 28-Tage-Heatmaps, gemeinsame Spiele, Rekordduelle und gemeinsame Meilensteine. Freundesherausforderungen vergleichen echte vergangene Statistiken und laufen sauber mit eingefrorenem Ergebnis aus. Anfeuern ist ein manuelles Anfeuern pro Tag, wenn ein Freund es einschaltet.',
      '/history bringt neun Unterbereiche: Sitzungen, Sitzungsnotizen, Zeitkapseln, Sitzungs-DNA, PULSE-Epochen, Paar-Finder, Rätselwert, Rotationsrad und Kalender. Sitzungsnotizen bleiben nur für dich sichtbar.',
      'Außerdem neu: PULSE Wrapped mit Teilen-Bild, eine Live-Sitzungskarte, Spielseiten, An diesem Tag, Früheres Ich, Pulse Quest, Was dein Score braucht, JSON-Export und 26 Profil-Meilensteine.',
      'PULSE bleibt nur lesend. Keine Käufe, kein Handeln, keine Roblox-Beitritte, keine Roblox-Nachrichten, keine Roblox-Freundschafts-Adds und keine Vorhersagen künftiger Aktivität. Keine neuen KI-Aufrufe in 2.0.',
    ],
  },
  '1.0.0': {
    title: 'Erste Vollversion: Radar, Alarme und Wochenrückblick',
    items: [
      'Bringt /radar mit Ansichten für Trends, kommende, bewertete und Stichwort-Spiele: bis zu 5 Spiele pro Seite mit Spielerzahlen, Bewertung und 10-Minuten-Cache.',
      'Mitglieder-Alarme 2.0 (/alerts on, off, time, test) mit nur zwei Alarmarten, einer optionalen Karte pro Tag, drei pro Woche, Ruhezeiten und einem Sende-Log, damit Wiederholungen nie doppelt senden.',
      '/recap preview zeigt den Wochenrückblick privat: ein Belegsatz, 3 bis 5 Was-hat-sich-geändert-Punkte und ein Knopf „Meine Woche öffnen“.',
      '25 Slash-Befehle live zum Release. Jeder frühere Befehl funktioniert weiter. Keine neuen KI-Aufrufe.',
    ],
  },
  '0.13.0': {
    title: 'Alerts 2.0 und der Wochenrückblick',
    items: [
      'Mitglieder-Alarme über /alerts mit on, off, time und test. Nur zwei Alarmarten, mit harten Grenzen und Ruhezeiten.',
      'Wochenrückblick-Karte mit Belegzahl, Was-hat-sich-geändert-Punkten und privater /recap-Vorschau.',
    ],
  },
  '0.12.0': {
    title: 'Radar kommt',
    items: [
      '/radar mit Trends, kommenden Spielen, Top-Bewertungen und Stichwortsuche, fünf Spiele pro Seite und 10-Minuten-Cache. Echte öffentliche Roblox-Daten ohne Cookie.',
      'Eine optionale KI-Zeile dazu, was sich diese Woche geändert hat, nur aus Zahlen.',
    ],
  },
  '0.11.0': {
    title: 'Bestwerte, Abzeichen, Ziele und Serie kommen',
    items: [
      'Vier neue Slash-Befehle: /records, /achievements, /goals und /streak. Der Bot hatte bei diesem Release 23 Live-Slash-Befehle.',
      '/records zeigt persönliche Bestwerte mit dem Datum, an dem sie aufgestellt wurden: längste Sitzung, bester Tag, beste Serie und Top-Spiel.',
      '/achievements zeigt Abzeichen-Fortschritt (3 von 7 im Beispiel) und die Gesamtzahl von 24 Abzeichen im Katalog, verdient nur aus gezählten Sitzungen.',
      '/goals zeigt Tages- und Wochenziele mit der restlichen Zeit dieser Woche (2h 10m im Beispiel) und keine Strafe für einen verpassten Tag.',
      '/streak zeigt die aktuelle und die beste Serie mit einer 14-Tage-Markierungszeile im Beispiel. Heute zählt, solange heute noch heute ist.',
    ],
  },
  '0.10.0': {
    title: 'Pulse-Glass-2-Karten kommen',
    items: [
      'Neue private Pulse-Glass-2-Karten: /pulse, /timeline und /heatmap, alle auf der Pulse-Core-Engine gebaut.',
      'Jede Karte nutzt einen gemeinsamen Container, einen blauen Akzent, einen gezeichneten Symbol-Kopf, 1–3 kurze Textzeilen und eine Fußzeile „Nur Lesen.“.',
      '19 Slash-Befehle registriert. Die Suite läuft mit 248 Tests. Keine neuen KI-Aufrufe.',
    ],
  },
  '0.9.0': {
    title: 'Pulse-Core-Engine unter der Haube',
    items: [
      'Reine Engine für Zeitachse, Heatmap, Serien, Bestwerte, den Pulse Score (50/30/20), Ziele und den Abzeichen-Katalog.',
      'Im Hintergrund ausgeliefert, ohne neue Befehle oder Kartenänderungen in dieser Version.',
    ],
  },
  '0.8.2.1': {
    title: 'KI-Anbieter-Fix beim ersten Aufruf',
    items: [
      'Ein Anbieter mit Schlüssel und ohne aktives Sperrfenster wird beim ersten Aufruf versucht.',
      'Ein abgelehnter Anbieter wird nur für sein 10-Minuten-Sperrfenster übersprungen.',
    ],
  },
  '0.8.2': {
    title: 'NVIDIA Nemotron wird erster KI-Anbieter',
    items: [
      'Anbieterreihenfolge: NVIDIA, dann Gemini, dann der kostenlose öffentliche Endpunkt, dann die einfache Datenantwort.',
      'Gemini-Standard wechselt zu gemini-3.5-flash-lite; /health zeigt eine KI-Zeile ohne Schlüsseltext.',
    ],
  },
  '0.8.1': {
    title: 'KI-Anbieter-Wiederherstellungsfixes',
    items: [
      'Der schlüsselfreie Endpunkt pausiert nach einer Freilimit-Antwort oder HTTP 429; abgelehnte Gemini-Schlüssel werden 10 Minuten übersprungen.',
      'Wenn die KI beschäftigt ist, zeigt /ask trotzdem deine Datenzusammenfassung.',
    ],
  },
  '0.8.0': {
    title: 'KI fragen, volle Review-Karte, PULSE-Symbole',
    items: [
      'Neuer privater /ask-KI-Chat nur aus deinen verfolgten Fakten, mit einem Modal „Noch einmal fragen“.',
      'Neue nur für Besitzer sichtbare /review-Karte mit jedem nichtleeren Abschnitt und einem Knopf „Die KI dazu fragen“.',
      'PULSEs eigener kleiner Unicode-Symbolsatz ersetzt Emoji auf Karten.',
    ],
  },
  '0.7.1': {
    title: 'Presence-Wiederherstellung und der Name PULSE',
    items: [
      'Presence-Fehlerkarten erscheinen jetzt nur, solange Presence scheitert, und eine verpasste Prüfung zeigt eine leise Wiederholungszeile.',
      'Der Bot-Name wechselt auf jeder Karte, Fehlerzeile und Doku von Lantern zu PULSE.',
    ],
  },
  '0.7.0': {
    title: 'Liquid-Glass-Karten und der Nur-Lese-Schutz',
    items: [
      'Glas-Karten-Überholung mit breiten Bannern, kräftigen Titeln, dünnen Trennern, Symbol-Akzenten, Code-Pillen und Link-Knöpfen.',
      'Harter Nur-Lese-Roblox-Schutz: eine Allowlist, reine GET-Abfragen, ein fester Presence-POST, Cookie nie gezeigt.',
    ],
  },
  '0.6.0': {
    title: 'Monatsrückblick, CSV-Export, Rekord-Alarme',
    items: [
      'Monatsrückblick-Karte, CSV-Export aus /settings, Alarme für neue persönliche Bestwerte und 7/30-Tage-Serienmeilensteine.',
      'Der Plan mit 50 neuen Features und 50 Verbesserungen ist abgeschlossen.',
    ],
  },
  '0.5.0': {
    title: 'Beobachtungsliste, Alarm-Steuerung und Wochenrückblick',
    items: [
      'Spiele für öffentliche Update- und Besuchsmeilensteine beobachten; Alarmarten, DM-Alarme, Pause und Testalarme umschalten.',
      'Der Wochenrückblick erscheint am Sonntag zur Digest-Zeit, wenn Alarme an sind.',
    ],
  },
  '0.4.0': {
    title: 'News-Filter und Profil-Verlauf',
    items: [
      '/news bekommt Kategorie- und Stichwortfilter.',
      '/profile ergänzt Kontolateralter, nächsten Jahrestag und gruppierte Änderungsprotokolle für Namen, Zahlen, Avatar und Gruppen.',
    ],
  },
  '0.3.0': {
    title: 'Ziele, Gewohnheiten und der Einstellungs-Hub',
    items: [
      'Tägliche und wöchentliche Spielziele mit Fortschrittsbalken und einem Alarm bei erreichtem Ziel.',
      'Statistik-Ansicht für dieses Jahr, Gewohnheits-Zusammenfassungen, Spielvergleich, Trend-Verlauf und der Besitzer-Hub /settings.',
    ],
  },
  '0.2.0': {
    title: 'Das blaue Puls-Glas-Design und /help',
    items: [
      'Tiefes Navy, Cyan-Blau-Akzent und glasige Panels auf Karten, Menüs und Vorschauen.',
      '/help-Hub, Level und XP, Serie, Bestwerte, Monats-Scheinwerfer und Klartext-Balken.',
    ],
  },
  '0.1.2': {
    title: 'Hosting-Checkliste',
    items: ['Kurze Checkliste für einen kostenlosen 256-MB-Node-Host, plus Env-Namensaliase für Anwendungs- und Alarmkanal.'],
  },
  '0.1.1': {
    title: 'Presence-Cookie-Unterstützung',
    items: ['Optionales Besitzer-Cookie für die eine Presence-Abfrage, klare Cookie-Meldungen und Cookie-Bereinigung vor Logs oder Karten.'],
  },
  '0.1.0': {
    title: 'Erste Version',
    items: ['Privater Tracker für einen Roblox-Spieler: 12 Slash-Befehle, Presence-Abfragen alle 60 Sekunden, Sitzungsaufbau, JSON-Zustand, optionale Alarme und ein erstes Kartensystem.'],
  },
};

const TAG_DE = { 'Current live version': 'Aktuelle Live-Version' };
const KIND_DE = { Fixed: 'Behoben', Docs: 'Doku' };

export function deChangelog() {
  const meta = metaFor('changelog');
  const body = `
${pageHero({
    eyebrow: 'Änderungsprotokoll', title: 'Echte Versionen. Gruppiert nach dem, was du siehst.',
    lead: `${CHANGELOG.length} Bot-Versionen, neueste zuerst. Aktuelle Bot-Version: ${CHANGELOG[0].version}. Echte Release-Hinweise für Nutzer des Bots, gruppiert nach dem, was sich geändert hat.`,
    crumbs: crumbs([['Start', '/de/'], ['Änderungsprotokoll', '/de/changelog']]),
    extra: `<div class="tag-row"><span class="tag">Aktuell: ${CHANGELOG[0].version}</span><span class="tag tag--ghost">Pulse Glass 2</span><span class="tag tag--ghost">${BOT_FACTS.commands} Live-Befehle</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen</span><span class="tag tag--ghost">${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien</span>${linkArrow('/de/status', 'Releasestatus prüfen')}</div><p class="small muted" style="max-width:62ch">Die Versionsdaten kommen aus den Release-Hinweisen des Bots. Aktuell bringt Bot 2.48.0 einen Tages-Digest standardmäßig um 20:00 Berlin, Ruhezeiten 23:00–08:00, höchstens ein Digest am Tag, und er pingt niemanden. Erholung nach verpassten Alarmen: War PULSE aus, sagt die nächste Karte in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und sie beschuldigt nie Roblox. Der 30-Tage-Streifen hat jetzt eine Legende und lesbare Marken in jedem Modus, sodass sich ein verpasster Tag und ein unbekannter Tag ohne Farbe unterscheiden. Der Build testet sich jetzt selbst so wie der Server läuft, sodass ein Release nicht mit einem roten Testlauf rausgehen kann. Version 2.48.0 liefert 45 Live-Befehle (28 lesend und 17 schreibend), 45 von 45 Plätzen, 1216 Tests in 114 Testdateien und 12 Symbole. Keine Commit-Hashes und keine Dateinamen stehen in diesen Hinweisen. <a href="/de/status">Die Live-Fakten stehen in status.json</a>.</p>`,
  })}
<section class="section section--tight" aria-label="Bot-Versionen">
  <div class="wrap wrap--narrow">
    <div class="log">
      ${CHANGELOG.map((v, i) => {
    const tr = CHANGELOG_DE[v.version] || { title: v.title, items: v.items };
    const tag = v.tag ? (TAG_DE[v.tag] || v.tag) : '';
    const kind = v.kind ? (KIND_DE[v.kind] || v.kind) : '';
    if (v.groups) {
      const groups = tr.groups || v.groups;
      const notDone = tr.notDone || v.notDone;
      return `<article class="log-entry log-entry--current release-notes" data-release="${esc(v.version)}">
        <div class="log-entry__head">
          <span class="log-version">v${esc(v.version)}</span>
          <span class="log-date">${esc(v.date)}</span>
          ${tag ? `<span class="tag">${esc(tag)}</span>` : ''}
        </div>
        <h3>${esc(tr.title)}</h3>
        <div class="release-groups">${groups.map((g) => `<div class="release-group" data-release-group="${esc(g.key)}"><h4>${esc(g.label)}</h4><p>${esc(g.text)}</p></div>`).join('')}</div>
        ${notDone ? `<div class="release-notdone" data-release-notdone><h4>Was dieses Release nicht tut</h4><ul>${notDone.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        ${tr.items && tr.items.length ? `<ul class="log-list">${tr.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>` : ''}
      </article>`;
    }
    return `<article class="log-entry${i === 0 ? ' log-entry--current' : ''}">
        <div class="log-entry__head">
          <span class="log-version">v${esc(v.version)}</span>
          <span class="log-date">${esc(v.date)}</span>
          ${tag ? `<span class="tag">${esc(tag)}</span>` : ''}
          ${kind ? `<span class="tag tag--preview">${esc(kind)}</span>` : ''}
        </div>
        <h3>${esc(tr.title)}</h3>
        <ul class="log-list">${tr.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </article>`;
  }).join('\n      ')}
      <div class="site-log-note"><b>Seite v4.10.0 · 2026-12-24.</b> Die Bot-Fakten passen jetzt zu Bot 2.48.0: Commit 4a1c126, 45 Live-Befehle (28 lesend und 17 schreibend), 45 von 45 Befehlsplätzen belegt, 1216 Tests in 114 Testdateien, 12 Symbole. Das Änderungsprotokoll ist jetzt echte Release-Hinweise: ein Abschnitt für 2.48.0 vom 2026-12-24, Änderungen gruppiert als Neu, Geändert, Behoben und Sicherheit, je ein Satz, für Nutzer des Bots geschrieben, ohne Commit-Hashes und ohne Dateinamen, dazu ein Block Was dieses Release nicht tut mit drei kurzen ehrlichen Zeilen und ältere Versionen in kurzen Abschnitten darunter. Neue Seiten /limits und /de/limits nennen die bekannten Grenzen in kurzen Zeilen: PULSE sieht keine Zeit, die es nicht beobachtet hat (unbekannt ist nicht Leerlauf), liest ein Roblox-Konto pro Person, zeigt nie die Zahlen einer Person einer anderen und nennt offene Betreiber-Punkte (Roblox-Anmeldefreigabe, Discord-Verzeichnisprüfung, Impressumsangaben) als wartend. Neue Seiten /alerts und /de/alerts nennen die Digest-Zeit 20:00 Berlin als Standard, Ruhezeiten 23:00–08:00, die Befehle /alerts time und /alerts quiet, nie @everyone und die Erholungszeile. Die Seite /demo zeigt eine markierte Beispiel-Digest-Karte mit ihrer einzeiligen Erholungsnotiz. Die FAQ ergänzt Wann kommt der Tages-Digest? (35 Antworten je Sprache). Die Roadmap nimmt 2.48.0 als live auf. Die CSS- und Font-Links tragen einen ?v=4.10.0-Token; HTML und /status.json behalten max-age=0 mit ETag. Screenshots liegen in screenshots/v4100. Neununddreißigste Veröffentlichung von pulse-site. 83 Seiten auf Englisch und Deutsch, 82 Sitemap-URLs.</div>
      <div class="site-log-note"><b>Seite v4.9.5 · 2026-12-24.</b> Die Bot-Fakten passen jetzt zu Bot 2.46.0: Commit 7660f34, 45 Live-Befehle (28 lesend und 17 schreibend), 45 von 45 Befehlsplätzen belegt mit keinem freien Platz mehr, 1129 Tests in 112 Testdateien, 12 Symbole. Bot 2.46.0 ergänzt den 30-Tage-Streifen auf /records ohne neuen Befehl: ein Zeichen pro Tag, der älteste links und heute rechts, ● gespielt, ○ verpasst und ▒ unbekannt; ein Tag, den PULSE nicht gesehen hat, wird als ▒ gezeichnet und nie als ○; eine Sitzung von null Sekunden zählt trotzdem als gespielt; der Streifen liest dieselben gespeicherten Tage, nichts Neues beobachtet also etwas. Unter dem Streifen stehen die Fensterzeile "30 days to 24 Dec" und die Abdeckungszeile "Nur 27 von 30 Tagen gesehen" / "Alle 30 Tage gesehen". /badges ergänzt deutsche Namen für Errungenschaften und kurze Zeilen „Neu: ...“; Stück 66 ergänzt eine Prüfung auf 45 Zeichen pro Kartenzeile, gefaltete Radar-Zeilen, deutsche Erholungstexte und ein gemeinsames Bearbeitungsbudget. Neu auf /charts und /de/charts neben dem Abschnitt zum unbekannten Tag: Der Abschnitt Ein Monat auf einen Blick unter der neuen ID #day-strip zeigt den echten 30-Zeichen-Beispielstreifen als Text, eine Legende mit drei Marken, die sich in der Form unterscheiden, die Abdeckungszeile und die Fensterzeile, ohne neue Seite. Die FAQ ergänzt eine Frage: Warum zeigt ein Tag ▒? (34 Antworten je Sprache). Das Änderungsprotokoll ergänzt 2.46.0 und diesen 4.9.5-Eintrag, und die Roadmap nimmt den 2.46.0-Eintrag als live auf und nennt den nächsten Schritt: der Ausbau von Radar- und News-Texten, die erste von neun Ideen darüber hinaus. Die CSS- und Font-Links tragen einen ?v=4.9.5-Token; die Cache-Header-Regel, die Probe-Datei und die nicht versionierten JS- und Bild-Links bleiben wie in 4.8.5. HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Screenshots liegen in screenshots/v495. Achtunddreißigste Veröffentlichung von pulse-site.</div>
      <div class="site-log-note"><b>Seite v4.9.4 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.45.5: Commit 27445a0, 45 Live-Befehle (28 lesend und 17 schreibend), 45 von 45 Befehlsplätzen belegt mit keinem freien Platz mehr, 1122 Tests in 111 Testdateien, 12 Symbole. Bot 2.45.5 ergänzt den Zustand unbekannter Tag ohne neuen Befehl: Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, nie als verpasst; ein unbekannter Zeitraum bricht nie einen Lauf, beendet nie eine Serie und senkt nie einen Bestlauf; ein Tag mit einem gespielten Abruf ist gespielt, ein Tag mit nur unbekannten Abrufen wird unbekannt mit der Blockmarke ▒ gezeichnet, nicht als verpasster Tag; /status und /records zeigen nur eine kurze Zeile, solange der Zeitraum in 24 Stunden endete, „Roblox hat 4 Minuten lang nicht geantwortet“, ab zwei Stunden „Wir konnten Roblox 2 Stunden lang nicht sehen“; PULSE sagt nie „Roblox ist down“; /help ergänzt „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“; die Bestwerte-Erholung besteht aus zwei kurzen Zeilen, „Du hast vor 2 Tagen gespielt.“ und „Ein Spiel heute startet einen neuen Lauf.“ Neu auf /charts und /de/charts: Der Abschnitt Ein Tag, der unbekannt ist behält dieselbe ID #unknown-day und nennt die drei Zustände, die Blockmarke ▒ und die Regel ohne Schuld in vier kurzen Sätzen plus einer Beispielzeile, ohne neue Seite. Die FAQ ergänzt eine Frage: Was passiert, wenn Roblox nicht antwortet? (33 Antworten je Sprache). Die Datenschutzseite nennt jeden Dienst außerhalb, der Daten erhält, aus dem Bot-Repo: Roblox, Discord, Bot-Hosting.net, NVIDIA, Google Gemini und den schlüsselfreien Pollinations-Endpunkt text.pollinations.ai, jeweils mit dem, was er erhält, und der Aufbewahrungsdauer; die fünf Fristen bleiben 24 Monate, 365 Tage, 30 Tage, 24 Stunden und 1 Stunde. Das Änderungsprotokoll ergänzt 2.45.5 und diesen 4.9.4-Eintrag, und die Roadmap markiert die Unbekannt-Tag-Idee als erledigt und listet acht Ideen darüber hinaus. Die CSS- und Font-Links tragen einen ?v=4.9.4-Token; die Cache-Header-Regel, die Probe-Datei und die nicht versionierten JS- und Bild-Links bleiben wie in 4.8.5. HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Screenshots liegen in screenshots/v494. Siebenunddreißigste Veröffentlichung von pulse-site.</div>
      <div class="site-log-note"><b>Seite v4.9.3 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.45.4: Commit 7341678, 45 Live-Befehle (28 lesend und 17 schreibend), 45 von 45 Befehlsplätzen belegt mit keinem freien Platz mehr, 1064 Tests in 110 Testdateien, 12 Symbole. Bot 2.45.4 ergänzt /records (Karte nur für den Inhaber mit den Ansichten Diese Woche und Allzeit) und /badges (Meilenstein-Abzeichen nur für den Inhaber) ohne neuen Speicher, ohne Datenbank und ohne Abhängigkeit, und /collection druckt eine schlichte Schutzzeile: PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts. Dieselbe Schutzzeile steht auf /commands und /de/commands. Neu auf /charts und /de/charts, unter dem Abschnitt zur gefalteten Karte, sind zwei Doku-Abschnitte auf Englisch und Deutsch mit schlichten Regelkarten und ohne Bilder: Was PULSE nicht wissen kann sagt, dass Roblox keinen maschinenlesbaren Status-Feed veröffentlicht, die Statusseite von einem Menschen geschrieben wird und die üblichen API-Pfade mit 404 antworten, deshalb kann PULSE nie sagen Roblox ist down; es kann nur sagen, was es selbst gesehen hat, zum Beispiel Roblox hat 2 Minuten lang nicht geantwortet; ein Zeitraum, in dem unsere eigenen Prüfungen fehlschlugen, wird als unbekannt markiert, nie als verpasster Tag, und ein unbekannter Zeitraum bricht nie eine Serie; PULSE berichtet die eigene Sicht, nicht die von Roblox. Ein Tag, der unbekannt ist sagt, dass es drei Markenarten gibt: gespielt, verpasst und unbekannt; ein unbekannter Tag wird anders gezeichnet und zählt nie als verpasster Tag; eine Zeile sagt, dass die nächste Version das auf die Karten bringt. Das Änderungsprotokoll ergänzt 2.45.4 (Bestwerte- und Abzeichen-Karten, die Schutzzeile, 45 von 45 Plätzen) und diesen 4.9.3-Eintrag. Die Roadmap ergänzt die neue erste Idee: Ein Tag ohne Antwort von Roblox: unbekannte Marken, stille Alarme. Die FAQ ergänzt eine Frage: Warum kann PULSE mir nicht sagen, dass Roblox down ist? Die CSS- und Font-Links tragen einen ?v=4.9.3-Token; die Cache-Header-Regel, die Probe-Datei und die nicht versionierten JS- und Bild-Links bleiben wie in 4.8.5. HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Screenshots liegen in screenshots/v493. Sechsunddreißigste Veröffentlichung von pulse-site.</div>
      <div class="site-log-note"><b>Seite v4.9.2 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.45.3: Commit e68776f, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 1050 Tests in 109 Testdateien, 12 Symbole. Radar-Fakten: alle 10 Minuten, Spielergrenze 500, eine Runde von etwa 0,4 s und etwa 152 KB. Bot 2.45.3 lässt ein Board warten und sich nur bewegen, wenn es muss, und die Website sagt das auf /charts und /de/charts in zwei neuen Doku-Abschnitten unter dem Board-Leben, Warum ein Board wartet und Eine Karte, die sich faltet: Discord bremst Bearbeitungen an Nachrichten, die älter als eine Stunde sind, und antwortet mit „try again later“; PULSE wartet einmal, versucht dasselbe Board noch einmal und postet nur dann ein neues Board, wenn es in derselben Stunde zweimal abgelehnt wird; wird es dreimal abgelehnt, bleibt es still, bis die Stunde vorbei ist; die Radar-Karte zeigt fünf Zeilen, der Rest steht hinter einer geschlossenen Zeile „Alle N Zeilen“, ein langer Spielname wird bei 60 Zeichen gekürzt, und wenn Zeilen weggelassen werden, sagt die Karte, wie viele. Jeder neue Abschnitt hat drei Regelkarten und keine Bilder. Das Änderungsprotokoll ergänzt 2.45.3 (Board-Warten und ein Board, das sich nur bewegt, wenn es muss, Radar-Karte zum Aufklappen) und diesen 4.9.2-Eintrag. Die Roadmap markiert das Aufklappen als erledigt und nennt den nächsten Schritt: die Profilkarte mit einem kleinen Gesicht und gefalteten Zahlen. Die FAQ ergänzt eine Frage: Warum sehe ich nicht alle Spiele in der Radar-Karte? Die CSS- und Font-Links tragen einen ?v=4.9.2-Token; die Cache-Header-Regel, die Probe-Datei und die nicht versionierten JS- und Bild-Links bleiben wie in 4.8.5. HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Screenshots liegen in screenshots/v492. Fünfunddreißigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.9.1 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.45.2: Commit 1f1fc8f, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 1021 Tests in 107 Testdateien, 12 Symbole. Radar-Fakten: alle 10 Minuten, Spielergrenze 500, eine Runde von etwa 0,4 s und etwa 152 KB. Bot 2.45.2 hält langlebige Boards am Leben, und die Website sagt das auf /charts und /de/charts in einem neuen Doku-Abschnitt unter dem zu den Kartengrenzen, Ein Board, das die Stunde überlebt: Ein Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat, und wenn sich nichts geändert hat, sendet PULSE nichts; verweigert Discord die Bearbeitung, weil die Nachricht alt ist, postet PULSE einmal ein neues Board und behält das alte, wenn es älter als 14 Tage ist; PULSE schreibt eine Zeile pro Start, wie viele der 200 Befehls-Erstellungen des Tages es genutzt hat, und lässt den ganzen Satz aus, wenn der Tag verbraucht ist, während die alten Befehle weiter funktionieren. Der neue Abschnitt hat drei Regelkarten und keine Bilder, und eine Zeile im selben Doku-Abschnitt sagt, dass PULSE nur auf dem Roblox-Konto des Betreibers liest. Das Änderungsprotokoll ergänzt 2.45.2 (Boards, die am Leben bleiben, die entfernte numerische Log-Bremse, das Befehlsbudget beim Start) und diesen 4.9.1-Eintrag. Die Roadmap markiert langlebige Boards als erledigt und nennt den nächsten Schritt: ein kurzes Aufklapp-Feld „Alle Zeilen“ auf der Radar-Karte statt eines langen Schwanzes. Die FAQ ergänzt eine Frage: Warum bekommt ein Board manchmal eine neue Nachricht? Die CSS- und Font-Links tragen einen ?v=4.9.1-Token; die Cache-Header-Regel, die Probe-Datei und die nicht versionierten JS- und Bild-Links bleiben wie in 4.8.5. HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Screenshots liegen in screenshots/v491. Vierunddreißigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.9.0 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.45.1: Commit 5ea7920, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 996 Tests in 104 Testdateien, 12 Symbole. Radar-Fakten: alle 10 Minuten, Spielergrenze 500, eine Runde von etwa 0,4 s und etwa 152 KB. Bot 2.45.1 hält Karten in ihren Grenzen, und die Website sagt das auf /charts und /de/charts in einem neuen Doku-Abschnitt, Wie eine Karte in ihren Grenzen bleibt: Discord zählt alle Wörter einer Karte zusammen und setzt eine Grenze, deshalb zählt PULSE jede Karte, bevor sie sie sendet; ist eine Karte zu lang, behält sie die ersten Zeilen und endet mit einer Zeile, die sagt, wie viele Zeilen weggelassen wurden; ein Spielname wird an einer Wortgrenze gekürzt und nie mitten im Wort; eine Karte darf nicht mehr als 25 Zeilen tragen, und ein Board nimmt nie mehr als das auf, selbst wenn noch Platz ist. Dieselben Doku-Seiten sagen, dass die Lesezeit jetzt unten auf der Karte steht, in der Fußzeile, nicht im Karteninhalt. Das Änderungsprotokoll ergänzt 2.45.1 (Kartentext zählen und Kürzungszeile, Prüfung von Knopf- und ID-Grenzen, Lesezeit in der Karten-Fußzeile) und diesen 4.9.0-Eintrag. Die Roadmap markiert die Karten-Sicherheitsarbeit als erledigt und ergänzt eine Zeile: Das nächste Bot-Stück hält langlebige Boards am Leben, wenn Discord Bearbeitungen alter Nachrichten begrenzt. Die CSS- und Font-Links tragen einen ?v=4.9.0-Token; die Cache-Header-Regel, die Probe-Datei und die nicht versionierten JS- und Bild-Links bleiben wie in 4.8.5. HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Screenshots liegen in screenshots/v490. Dreiunddreißigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.8.5 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.45.0: Commit 8bc11aa, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 976 Tests in 101 Testdateien, 12 Symbole. Bot 2.45.0 bringt die Frische-Zeile, und die Website zeigt sie auf /charts und /de/charts als kleine Zeile über dem ersten Chart, mit einem markierten Beispiel: vor 4 Min. gelesen · 5 von 5 Listen zeigt die Lesezeit, nie die Build-Zeit; fehlende Daten sagen „Noch keine Daten“ und nie 0; Daten älter als 20 Minuten ergänzen das Wort „veraltet“ neben der Zeile, als Wort, nie als Ausblenden oder hellere Farbe; eine kurze Runde sagt „3 von 5 Listen gelesen“ und der Rest der Charts wird weiter gezeichnet; ein fehlender Punkt ist ein Bruch in der Linie, nie eine Null. Das Seitenskript berechnet die Wörter aus exportierten Epoch-Sekunden und einer ausdrücklichen Zeitzone (Europe/Berlin). /charts und /de/charts ergänzen einen kurzen Abschnitt zur Frische-Zeile und eine markierte Beispielkarte mit einem gezeichneten gestrichelten Chart-Bruch. Die CSS- und Font-Links tragen einen ?v=4.8.5-Token, HTML und /status.json behalten max-age=0 mit ETag, und die Site-Prüfung liest vier Cache-Header. Die Radar-Fakten bleiben: alle 10 Minuten, 5 Abfragen pro Runde, Spielergrenze 500, leise Alarme und Movers this hour. Nur öffentliche Spieldaten, keine erfundenen Zahlen und keine Bilder. Screenshots liegen in screenshots/v485. Zweiunddreißigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.8.4 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.44.0: Commit 1bfa340, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 966 Tests in 101 Testdateien, 12 Symbole. Bot 2.44.0 bringt klare Spielnamen, und die Website sagt das auf /charts und /de/charts, im Änderungsprotokoll, auf der Roadmap, in der FAQ und in den Befehlsdokumenten: Karten und Alarme zeigen den klaren Spielnamen; ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile in der Reihenfolge, in der es erschien, nie in den Titel; ein Titel mit 50 oder mehr Zeichen wird an einer Wortgrenze gekürzt, nie mitten in einem Wort oder einem Emoji; ein Spiel, das sich umbenennt und dieselbe ID behält, bleibt dasselbe Spiel, der Kernname bleibt, nie ein Alarm und nie neu, und eine Zeile Umbenennungsverlauf bleibt erhalten; Suche, /game, /settings watch und die Auswahl in den Einstellungen passen auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein; der Sprung-Alarm sagt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, und sagt nie „new“. Ein markierter Beispielblock zeigt eine Klammer-Tag-Zeile und einen Umbenennungsfall, mit gezeichneten Symbolen auf der dunklen roten Palette und ohne Bilder. Die Radar-Fakten bleiben: alle 10 Minuten, 5 Abfragen pro Runde, Spielergrenze 500 änderbar mit /radar shelves floor, leise Alarme und Movers this hour. Nur öffentliche Spieldaten, keine erfundenen Zahlen und keine Bilder. Screenshots liegen in screenshots/v484. Einunddreißigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.8.3 · 2026-12-23.</b> Die Bot-Fakten passen jetzt zu Bot 2.43.0: Commit e5048f5, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 956 Tests in 101 Testdateien, 12 Symbole. Bot 2.43.0 macht Radar-Alarme leise, und die Website sagt das auf /charts und /de/charts, im Änderungsprotokoll, auf der Roadmap und in der FAQ. Ein Radar-Alarm kommt nur, wenn ein Spiel neu ist (in den letzten 24 Stunden auf keiner Liste), auf oder über der Spielergrenze liegt (Standard 500, änderbar mit /radar shelves floor) und auf zwei oder mehr Regalen steht; ein gelistetes Spiel, das seit dem letzten Lesen um mehr als 50% steigt, alarmiert als radar_jump. Höchstens 3 Radar-Alarme pro Server und Stunde und 1 Sprung; der Rest wird zurückgehalten und erscheint im Digest als Zahl („and 4 more new games“), und ein zurückgehaltener Alarm unter der Grenze oder von allen Listen verschwunden wird verworfen. Ein Spiel, das 30 Minuten auf keinem Regal steht, verlässt das Board und wird nie angekündigt; das 24-Stunden-Seen-Set bleibt, deshalb wird ein zurückkehrendes Spiel als „back on the list“ markiert und nicht als „new“. /radar shelves (auf Deutsch /entdecken listen) bekommt eine Kopfzeile mit Lesezeit, zurückgemeldeten Regalen, Zeilen, eindeutigen Spielen und wie viele auf mehreren Listen stehen, die stärkste gezeichnete Marke für 3 oder mehr Regale und einen Block „Movers this hour“ mit bis zu 3 Steigern und 3 Fallern mit vorzeichenbehafteten Zahlen oder einem Hinweis, dass das letzte Lesen zu alt ist. Eine Radar-Logzeile pro Tag um 00:05 Berliner Zeit, eine Radar-Wechselzeile in /status und eine DM an den Betreiber nach einer ganzen Woche ohne neues Spiel über der Grenze auf zwei oder mehr Regalen. Das Chart-Radar aus 2.42.0 sowie /privacy und /forget bleiben live. Nur öffentliche Spieldaten, keine Beispielzeilen, keine erfundenen Zahlen und keine Bilder. Screenshots liegen in screenshots/v483. Dreißigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.8.2 · 2026-12-23.</b> Die Bot-Fakten wurden auf den damals live geschalteten Bot aktualisiert: 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 12 Symbole. Die Seiten /charts und /de/charts beschrieben das echte Chart-Radar: PULSE liest die fünf öffentlichen Roblox-Regale einmal beim Start und danach alle 10 Minuten, führt Spiele auf mehreren Regalen zusammen und markiert sie als auf mehreren Listen, markiert Werbung und zählt sie nie als steigend, lässt Spiele unter 500 aktuellen Spielern aus dem Board und aus Alarmen heraus (der Betreiber kann diese Zahl ändern), markiert ein Spiel als neu im Radar, wenn es in den letzten 24 Stunden auf keiner Liste stand, behält bei einem Ausfall eines Regals die letzte gute Liste mit ihrem Alter, zeigt nach drei fehlgeschlagenen Runden in Folge einen pausierten Zustand und nennt dazu, dass sich Chart-Spielerzahlen von einer Live-Zahl von Roblox auf einer Spielseite unterscheiden können. Nur öffentliche Spieldaten, keine Beispielzeilen, keine erfundenen Zahlen und keine Bilder. Charts bleibt ein kleiner Link in der Footer-Navigation, und beide Seiten bleiben in Sitemap und IndexNow. /privacy und /forget blieben live. Screenshots liegen in screenshots/v482. Neunundzwanzigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.8.1 · 2026-12-23.</b> Die Bot-Fakten wurden auf den damals live geschalteten Bot aktualisiert: 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 12 Symbole. Die kurzen Seiten /charts und /de/charts ersetzten die alten Beispielregale durch reine Fakten: fünf öffentliche Roblox-Regale, 5 Abfragen pro Runde alle 10 Minuten und nie mit dem Login einer Person, gesponserte Spiele als Werbung markiert und nie als steigend gezählt, Spiele unter 500 aktuellen Spielern nicht in Radar-Alarmen, die letzte gute Liste mit ihrem Alter bei einem Fehler und öffentliche Spieldaten ohne Personendaten. Diese Seiten tragen keine erfundenen Zahlen, keine erfundenen Diagramme und keine Beispieldaten. Charts ist ein kleiner Link in der Footer-Navigation, und beide Seiten bleiben in Sitemap und IndexNow. /privacy und /forget blieben live. Screenshots liegen in screenshots/v481. Achtundzwanzigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.8.0 · 2026-12-23.</b> Wartezustände folgen jetzt gemessenen Regeln. Nichts unter 300 ms zeigt einen Lader. Der Abruf auf /status und /de/status wartet 350 ms, bevor er eine kleine Lese-Zeile zeigt, hält diese Zeile mindestens 300 ms, bricht nach 8 s ab und zeigt dann eine klare Meldung mit dem Knopf Erneut versuchen, während die alten Fakten stehen bleiben. Eine kleine Stand-Zeile hält die Zahlen ehrlich, und kein Text verspricht eine Ladezeit. Der Ladezustand im Playground ist ein Spinner auf einer Karte, ohne Skelett-Balkenreihe. Jedes Inhaltsbild hat einen Satz Alternativtext in der Seitensprache und eine sichtbare Textfassung neben den fünf Listungs-Bildern, den zwei Profil-Teilen-Bildern, den zwei Teilen-Karten und der Beispiel-Spielkachel. Diagramme nennen ihre Kernzahlen in Text daneben: Die Trendkarte listet 18 Spieltage, 7 Nulltage, 3 Lücken und eine Spitze am 7. Dez. 2026; die Heatmap-Karte nennt das vollste Feld Samstag 20:00 mit 54 min; Zeitleiste, Serienreihe, Wochenstreifen und Score-Anzeige machen dasselbe. Reine Symbol-Knöpfe der Heatmap tragen aria-label, und Fokusringe bleiben auf dunklem Grund bei 390 px sichtbar. Screenshots liegen in screenshots/v480. Siebenundzwanzigste Veröffentlichung von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.7.0 · 2026-12-23.</b> Die Website sagte die Wahrheit über den Bot jenes Releases: 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 12 Symbole, 27 Befehle ohne Server. Die Datenschutzseiten /privacy und /de/datenschutz sind echt und ehrlich: Verantwortlicher und Hoster mit Log-Aufbewahrung (Bot-Hosting.net, Sicherheitsprotokolle 12 Monate, Host-IPs 90 Tage, Edge-Proxy ohne Zugriffsprotokolle), fünf Gespeichert-Zeilen mit Zweck und genauen Fristen (rohe Sitzungen 24 Monate, Spielzeilen 365 Tage, Nutzungsereignisse 30 Tage, Lösch-Tombstones 24 Stunden, Exporte 1 Stunde), was PULSE nie sieht, ein klarer Rechtsgrund-Satz pro Zweck, deine Rechte und ein eigener Abschnitt zum Widerspruch nach Art. 21 (4). Dazu der Löschblock: /forget in einer DM, ein Bestätigungsknopf, was entfernt wird und was bleibt (nur Sammelzahlen ohne Nutzer-ID und der 24-Stunden-Tombstone). Die fünf Fristen stehen in scripts/retention.mjs und werden gegen die Seite geprüft. Das Impressum zeigt klar, dass die Betreiberangaben noch nicht eingetragen sind, und der Build schlägt fehl, wenn ein Platzhalter als echt ausgeliefert wird. /privacy und /forget sind neue Befehle, der alte Löschbefehl ist entfernt; 27 Befehle laufen ohne Server (26 Lese-Befehle und /forget in der Bot-DM), 17 Schreib- und Team-Befehle bleiben nur im Server. Der Befehls-Explorer markiert /forget mit „Funktioniert in der Bot-DM“. Der Tempo-Test deckt jetzt auch /privacy ab, und screenshots/v470 zeigt die Rechtsseiten bei 390 und 1280 px. Sechsundzwanzigstes Release von pulse-site.</div>
      <div class="site-log-note"><b>Seite v4.6.0 · 2026-12-23.</b> Die Website sagt die Wahrheit über Bot 2.38.0: 2.38.0, Commit 7b39ad9, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 887 Tests in 94 Testdateien, 12 Symbole. Neue Seiten /dm und /de/dm, „PULSE in deinen DMs“, zeigen, was ohne Server geht: 25 Lese-Befehle laufen auf deinem eigenen Discord-Konto, in der Bot-DM, in Gruppen-DMs und in jedem Server, ohne Admin und ohne Einladung. Antworten sind privat, in deiner gespeicherten Sprache, sonst Englisch. Die 19 Schreib- und Team-Befehle bleiben nur im Server und antworten ohne Server mit einer kurzen Zeile mit dem Einladungslink. Die Seite hat eine Anleitung in zwei Schritten (Nutzerlink mit integration_type=1 und nur dem Bereich applications.commands, dann /today tippen), alle 25 Lese-Befehle in vier Gruppen in klaren Worten und eine markierte Beispielkarte bei 390 px in dunklem Glas mit rotem Balken links und gezeichneten Symbolen. Der Befehls-Explorer markiert jeden Lese-Befehl mit „Funktioniert in deinen DMs“ und jeden Schreib-Befehl mit „Nur im Server“, und eine Build-Prüfung schlägt fehl, wenn eine Befehlsseite DM-Unterstützung für einen Schreib-Befehl behauptet. /help-Text und Tutorial-Schritt 2 ergänzen die Zeile zum Nutzerlink. Ein Handy-Tempo-Test in scripts/perf.mjs hält LCP 2,5 s, INP 200 ms und CLS 0,1 bei 390 px auf /, /dm, /friends und /commands; nur Transform und Opacity laufen animiert; kein langer Task über 50 ms aus unseren eigenen Skripten. Fünfundzwanzigstes Release von pulse-site.</div>\n      <div class="site-log-note"><b>Seite v4.5.0 · 2026-12-23.</b> Die Website zeigt jetzt das wöchentliche Freundes-Board, das in Bot 2.37.0 live ist, und sagt die Wahrheit über den Bot: 2.37.0, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 878 Tests in 93 Testdateien, 12 Symbole. Ein neuer Abschnitt auf /friends und /de/friends, „Das wöchentliche Freundes-Board“, erklärt die drei Boards (Spielzeit, Sitzungen und längster Tag), die markierte eigene Zeile mit dem Abstand zur Zeile darüber, bis zu 5 Zeilen über und 5 unter dir und danach das ganze Board, den Start am Montag um 00:00 Berliner Zeit mit der Rücksetzzeit auf der Karte und wer erscheint: nur Freunde, die angenommen haben und Statistiken teilen. Blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl. Dauern zeigen höchstens zwei Teile; vergangene Zeit wird abgerundet, verbleibende Zeit aufgerundet. Eine beschriftete Beispiel-Board-Karte steht bei 390 px auf Englisch und Deutsch, neben einem kurzen Block „Warum ein Board, keine Liste“. Vierundzwanzigste Veröffentlichung von pulse-site.</div>
      <div class="site-log-note"><b>Seite v4.4.0 · 2026-12-23.</b> Die Website sagte die Wahrheit über Bot 2.36.0. Alle Fakten kamen aus einer Stelle: Bot 2.36.0, 44 Live-Befehle, 44 von 45 Befehlsplätzen belegt, 868 Tests in 93 Testdateien. /records stand als Ansicht in der Liste, und /today, /stats, /achievements, /goals, /streak und /pulse zeigen einen kompakten Bestwerte-Block mit dem Knopf „See all records“: bester Tag, Tage in Folge, beste Woche, ein 12-Monats-Bestwert und eine neue Marke für 7 Tage. Bildkarten sind weg: Jedes Kartenbeispiel ist jetzt eine Textkarte mit dunkler Fläche, dünnem rotem Balken links, einem kleinen gezeichneten Symbol vor der Überschrift, Zeilen mit Bezeichnung und Wert und einer Fußzeile mit Quelle und Berliner Zeit. Ein neuer Abschnitt „Karten bei 390 px“ auf /features und /de/features zeigt acht Beispiele in Handybreite, mit zwei inneren Spalten pro Zeile, nie einer und nie drei. Dreiundzwanzigste Veröffentlichung von pulse-site.</div>
      <div class="site-log-note"><b>Seite v4.3.1 · 2026-12-22.</b> Die Farben Rot und Schwarz sind gleich geblieben, und der Text ist auf dem Handy jetzt leicht zu lesen. Zweiundzwanzigste Veröffentlichung von pulse-site, für Bot 2.32.0 / 44 Befehle. Überschriften sind im dunklen Thema fast weiß, Rot ist nur ein kleiner Akzent, und hinter Buchstaben liegt kein Schein und kein Textschatten. Der Schleier im Hero ist weg, Sekundärtext hält 4.5:1, Versions-Plaketten sind wieder lesbar, und jede Überschrift und jede rote Beschriftung wurde bei 390 px in Dunkel und Hell auf Kontrast geprüft.</div>
      <div class="site-log-note"><b>Seite v4.3.0 · 2026-12-22.</b> Die Website ist jetzt rot und schwarz, mit denselben kleinen gezeichneten Symbolen wie der Bot. Einundzwanzigste Veröffentlichung von pulse-site, für Bot 2.32.0 / 44 Befehle. Die Palette ist Tinte, Rot, Tiefrot, Hellrot, Grau, Text und Nebentext; eine Theme-Datei enthält jede Farbe und die alten vier Akzentfarben sind entfernt. Die zwölf PULSE-Symbole (Beat, Gate, Arc, Rhythm, Peak, Stamp, Shelf, Radar, Trio, Dusk, Seal, Break) sind auf einem 24-px-Raster mit 2-px-Strich und runden Enden gezeichnet und stehen neben jeder Abschnittsüberschrift, jeder Statistik-Kachel, jeder Tageskarte, jedem Tutorial-Schritt, jeder Vergleichsbeschriftung und jedem leeren Zustand, jedes mit seinem Wort. Die Fakten stehen auf Bot 2.32.0: 876 Tests und 44 von 45 Befehlsplätzen belegt.</div>\n      <div class="site-log-note"><b>Seite v4.2.0 · 2026-12-22.</b> Zwanzigste Veröffentlichung von pulse-site, für Bot 2.31.0 / 44 Befehle. Die Fakten passen jetzt zu PULSE 2.31.0: 866 Tests und neue Änderungsprotokoll-Zeilen für 2.29.0, 2.30.0 und 2.31.0, und /de/pacts sagt, dass eine Paktkarte in einem eigenen privaten Thread liegen kann, im Kanal bleibt, wenn der Server keine Threads erlaubt, und vor Serverpersonal nie verborgen ist. Der Block „Ehrliche Berechtigungen“ zeigt nur sechs kleine Berechtigungen (117824), nie Administrator. Die Website funktioniert in iPhone Safari: erster Bildschirm 100svh mit 100vh darüber, 100lvh Hintergrund, 100dvh Shell, kein festes Element in einem gefilterten oder transformierten Vorfahren, kein Backdrop-Blur auf der Kopfzeile, Safe-Area-Abstand beim Nach-oben-Knopf und der Kopfzeile, keine SVG-Verschiebungsbrechung und ein Glas-aus-Modus ohne Layoutverschiebung. WCAG 2.2 AA: Der Vergleichsregler behält Ziehen und Pfeiltasten plus ein Paar Schrittknöpfe, Scroll-Padding passt zur Kopfzeile, 24-px-Ziele und 44 px bei Tutorial- und Hero-Knöpfen, Hilfe-Link an derselben Stelle auf jeder Seite, keine doppelte Frage, kein Feld blockiert Einfügen, ein 2-px-Fokusring bei 3:1 nie abgeschnitten, ein reiner Tastatur-Durchlauf jeder Seite und ein sichtbarer Sprunglink. Eine neue Handy-Prüfung läuft bei 402x874 als eigene Größe mit Glas-aus, Tastatur-Durchlauf und 402-Bildschirmfotos, und die Release-Checkliste nennt 2.4.11, 2.5.7, 2.5.8 und 3.2.6.</div>\n      <div class="site-log-note"><b>Seite v4.1.0 · 2026-12-22.</b> Neunzehnte Veröffentlichung von pulse-site, ein Design-Schliff auf dem Redesign für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Lesbares, weiches Glas: eine Glasschicht pro Ebene, Weichzeichner 12 px oder weniger, feste Tinte hinter Text und langen Listen, Beschriftungen auf Glas mit 4.5:1 oder mehr gegen den hellsten Hintergrund, reduzierte Transparenz und mehr Kontrast schalten Glas auf fest, und ein helles Design mit eigenen Glas-Tönen neben dem dunklen. Neu: eine lebendige Glas-Bühne im Hero mit einer Beispiel-HUB-Karte, die sich zum Zeiger neigt (Gerät nur, wenn die Erlaubnis schon erteilt ist), und eine Aqua-Pulslinie, die einmal einzeichnet; ein Streifen „Wie PULSE deinen Tag sieht“ mit drei Beispielkarten, die beim Scrollen füllen; eine Demo mit Start, Stopp, Bewerten und Fertig in Tutorial-Schritt 6 mit einem Demo-zurücksetzen-Knopf und ohne Bot-Aufruf; Überspringen immer sichtbar und Escape zum Schließen, Fokus wandert in jeden Schritt und am Ende zurück auf die Seite, und eine echte Einladung in Schritt 8; ein Vergleichsregler mit Textalternative auf /de/compare; Seitenakzente aus Aqua, Violett, Schiefer und Bernstein mit Zeichen und Wort; Zeiger-Randglühen aus auf Touch und bei reduzierter Bewegung; Abschnittsüberschriften, die einmal einschwingen; eine dünne Fortschrittslinie auf Tutorial, Funktionen und Änderungsprotokoll plus ein Nach-oben-Knopf auf Handys; ein Status-Punkt, der im echten 10-Sekunden-Takt aus status.json schlägt; ein Hell/Dunkel-Schalter, der den Glas-Look behält und die Wahl merkt; eine Karte „Nächste Seite“ am Ende jeder Seite; eine Glas-404 mit Karte der vier Hauptseiten; und der Bildblock auf /game als unsere eigenen gezeichneten Beispielkacheln. Jeder Fuß sagt „Nicht mit Roblox oder Discord verbunden.“ und der Buildscheitert bei einem Roblox-CDN-Host oder einer Roblox-Logodatei. Fakten bleiben: Bot ${CONFIG.botVersion}, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.tests} Tests, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen, ${ALL_PAGE_COUNT_DE} Seiten, 76 Sitemap-URLs.</div>\n      <div class="site-log-note"><b>Seite v4.0.0 · 2026-12-22.</b> Achtzehnte Veröffentlichung von pulse-site, ein vollständiges neues Design für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Ordnung: Das obere Menü hat fünf einfache Punkte (Start, Tutorial, Funktionen, Sicherheit, Status) plus einen Knopf „Zu Discord hinzufügen“; der Fuß hat drei kurze Gruppen (Nutzen, Vertrauen, Über) mit je einer Zeile und einer Tutorial-Karte; die Startseite hat ein Übersichtsraster, in dem jede lebende Seite einen Tipp entfernt ist; jede Seite endet mit einer Reihe „Nächster Schritt“. Neue Seiten /tutorial und /de/tutorial führen in acht Schritten mit Fortschrittslinie, Zurück- und Weiter-Knöpfen, Tastaturbedienung, Deep-Links wie /de/tutorial#step-3 und je einer gezeichneten Beispielkarte, mit den Ehrlichkeitszeilen und der Einladung mit den wenigsten Rechten. Kleine Seiten gehen in Elternseiten auf: /de/first-minute führt zu /de/tutorial#step-2, /de/different zu /de/compare, die englischen Zwillinge auch, alle mit 301-Weiterleitung. Mehr flüssiges Glas: dickere Milchglas-Schichten mit Sättigung, klare helle Oberkante, Innenschatten, weiche farbige Kantenbrechung, die sich mit Zeiger und Scrollen leicht bewegt, weichere Schatten, ein ruhigerer Live-Hintergrund mit treibenden Farbfeldern, Kaustik-Schimmer und Parallaxe, pausiert bei verborgenem Tab und als Standbild bei reduzierter Bewegung und Datensparmodus. Alle ${PAGES.length + DE_PAGES.length} gebauten Seiten (${PAGES.filter((p) => !p.noindex).length + DE_PAGES.length} in der Sitemap) auf Englisch und Deutsch, ${PAGES.length + DE_PAGES.length} OG-Bilder und ein Startseiten-Budget unter 200 KB gzip für HTML+CSS+JS. Bot-Fakten bleiben ${BOT_FACTS.version}, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen und ${BOT_FACTS.tests} Tests. Die Vertrauensseiten und die Ehrlichkeitszeile bleiben. Jede Demo nutzt feste Beispieldaten und sagt das.</div>\n      <div class="site-log-note"><b>Seite v3.7.0 · 2026-12-22.</b> Siebzehnte Veröffentlichung von pulse-site, für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Ergänzt /pacts und /de/pacts im Glas-Look: was ein Spielpakt ist, eine Beispielkarte mit den vier Zeilen und zwei gezeichneten Knöpfen, ein zweiter Zustand, in dem eine Seite nicht verfolgt, ein Block „Warum nur Flags“ und der Satz zu den gespeicherten Daten. Links stehen auf dem Hub, der Funktionsseite und im Footer. Für Suchmaschinen kommen eine IndexNow-Schlüsseldatei im Wurzelverzeichnis, Bauzeiten pro Seite in sitemap.xml ohne changefreq und priority und eine robots.txt-Prüfung dazu. Bot-Fakten: 2.28.0, 839 Tests, 44 von 45 Plätzen; 79 Seiten auf Englisch und Deutsch und 79 OG-Bilder. Keine alten Sitemap-Ping-URLs. Die Herzschlag-Welt, die Vertrauensseiten und die Ehrlichkeitszeile bleiben. Jedes Modell nutzt feste Beispieldaten und sagt das.</div>\n      <div class="site-log-note"><b>Seite v3.6.0 · 2026-12-22.</b> Sechzehnte Veröffentlichung von pulse-site, für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Ergänzt die Blöcke Bilder und Server auf /game und /de/game auf Englisch und Deutsch: drei gezeichnete Beispielbilder in einem Glas-Bilderrahmen mit Alt-Text wie „Crossroads, Bild 1 von 7“, die Zeile „3 von 7 Bildern werden gezeigt“ und einen Hinweis, dass Bilder von Roblox kommen, dazu Beispiel-Serverzeilen, vollste zuerst, mit Spielern, fps und Ping, die Kopfzeile „Vollste zuerst · Stand 14:22 · 3 Server“, die Zeile, dass niedriger Ping besser ist, und zwei Randkarten für einen Server und keine öffentlichen Server. Jeder Wert ist als Beispieldaten markiert. Die Bot-Fakten kommen aus site.config.json auf ${BOT_FACTS.version}, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und ${BOT_FACTS.tests} Tests; der oberste Changelog-Eintrag ist 2.26.0 und alle 77 OG-Bilder werden mit dem Datum 22. Dezember 2026 neu gebaut. Keine neuen Seiten. Die Herzschlag-Welt, die Vertrauensseiten und die Ehrlichkeitszeile bleiben. Jedes Modell nutzt feste Beispieldaten und sagt das.</div>\n      <div class="site-log-note"><b>Seite v3.5.0 · 2026-12-22.</b> Fünfzehnte Veröffentlichung von pulse-site, für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Hebt jede Seite auf dickes flüssiges Glas (geschichteter Blur mit Sättigung, helle Oberkante, inneres Leuchten, dunkle Unterkante, geschichteter schwebender Schatten und Zeiger-Glanz), eine tiefere lebendige Szene (langsame Parallaxe-Lichtschichten, wandernder Lichtstrahl und Farbverschiebung beim Scrollen), weichere Bewegung (eine gemeinsame Kurve für Reveals und Zeigerlicht, ein Bewegungsweg pro Element, federndes Anheben, klarer Druckzustand und sanfte Glaswelle, Zahlen und Balken laufen einmal), Bewegung reduzieren und Energiesparen sowie eine Scroll-Bildzeit-Prüfung in den Seitenprüfungen. Alle Fakten bleiben: ${BOT_FACTS.version}, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und ${BOT_FACTS.tests} Tests; ${ALL_PAGE_COUNT_DE} Seiten auf Englisch und Deutsch, die Herzschlag-Welt, die Vertrauensseiten und die Ehrlichkeitszeile bleiben. Jedes Modell nutzt feste Beispieldaten und sagt das auch.</div>\n      <div class="site-log-note"><b>Seite v3.4.0 · 2026-12-22.</b> Vierzehnte Veröffentlichung von pulse-site, für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Fügt den Block „Wenn der Name ähnlich, nicht exakt ist“ auf /game und /de/game hinzu (erst Verlauf, dann exakter Name, dann Roblox-Suche; bis zu 5 ähnliche Spiele zur Auswahl; gesponserte Spiele markiert), eine neue FAQ-Frage auf Deutsch und Englisch und den obersten Changelog-Eintrag 2.23.0: Spielsuche. Die Bot-Fakten kommen aus site.config.json auf ${BOT_FACTS.version}, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und ${BOT_FACTS.tests} Tests; alle 77 OG-Bilder werden mit dem Datum 22. Dezember 2026 neu gebaut. Die Herzschlag-Welt, die Vertrauensseiten und die Ehrlichkeitszeile bleiben. Jede Demo nutzt feste Beispieldaten und sagt das.</div>\n      <div class="site-log-note"><b>Seite v3.3.1 · 2026-12-22.</b> Dreizehnte Veröffentlichung von pulse-site, für Bot ${CONFIG.botVersion} / ${BOT_FACTS.commands} Befehle. Ergänzt die /charts-Beispielseite auf Englisch und Deutsch: die fünf Roblox-Chart-Regale, die der Bot liest (Im Kommen, Top wiederbesucht, Spaß mit Freunden, Top jetzt gespielt, Top im Trend), sechs gekennzeichnete Beispielzeilen pro Regal mit Spielname, Spielern jetzt, Besuchen als Zahl, Up-Stimmenanteil ab 20 Stimmen und sichtbaren Gesponsert-Marken, einen Hinweis „global, nicht persönlich“ und Links in beide Richtungen zu /game. Die Bot-Fakten kommen aus site.config.json: ${BOT_FACTS.version}, ${BOT_FACTS.commands} Befehle, ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen und ${BOT_FACTS.tests} Tests; Bot 2.22.0 lässt das Radar Roblox' eigene Charts lesen, und jedes OG-Bild wird mit dem Datum 22. Dez. 2026 neu gebaut. Herzschlag-Welt, Vertrauensseiten und Ehrlichkeitszeile bleiben. Jedes Modell nutzt feste Beispieldaten und sagt das auch.</div>\n      <div class="site-log-note"><b>Seite v3.3.0 · 2026-12-22.</b> Zwölfte Veröffentlichung von pulse-site, für Bot 2.21.0 / 43 Befehle. Ergänzt die /game-Beispielseite auf Englisch und Deutsch (Crossroads, 512 × 512 Icon mit echtem Alt-Text, öffentliche Fakten, Stimmenanteil ab 20 Stimmen, klar gekennzeichnete Beispiel-Verlaufsdaten, Jump in) und einen kurzen Streifen „Was sich geändert hat“ auf der Startseite mit drei echten Änderungen: die neue Spielseite, die deutsche Befehlsliste und die reparierte Besuchszeile. Die Bot-Fakten kamen aus site.config.json: 2.21.0, 43 Befehle, 43 von 45 Befehlsplätzen und 682 Tests; Website-Version und Befehlszahl lassen Build und Prüfung bei Abweichung fehlschlagen. Herzschlag-Welt, Vertrauensseiten und Ehrlichkeitszeile bleiben. Jedes Modell nutzt feste Beispieldaten und sagt das auch.</div>\n      <div class="site-log-note"><b>Seite v3.2.1 · 2026-12-21.</b> Stabilitätspass auf Website 3.2.0, für Bot 2.6.0 zu jener Zeit. Beide Schriften werden vorgeladen und nie nach dem ersten Malen getauscht, späte Schriften verschieben also keinen Text. Die Takt-Zeile behält ihren Platz, Bilder und Medienkästen behalten feste Größe, und Bewegung bleibt auf transform und opacity. Die klebende Kopfzeile malt keinen Backdrop-Blur, und lange Links, Überschriften und Rasterzellen brechen innerhalb von 320 px um, statt abzuschneiden. Keine neuen Seiten, keine neuen Funktionen, keine Designänderungen. Die Bot-Fakten blieben zu jener Zeit bei 2.6.0: 33 von 35 Befehlsplätzen belegt und 502 Tests, keine Tracker.</div>
      <div class="site-log-note"><b>Seite v3.2 · 2026-12-21.</b> Zehnte Veröffentlichung von pulse-site, für Bot 2.6.0: Die PULSE-Welt bekommt ihre Seiten. Website 3.2.0 lässt die Herzschlag-Welt aus 3.1.0 genau so (warmer Obsidian, Knochenschrift, karmesinrotes Licht, Glasherz, Taktuhr, Stufen, Tempozahlen) und ergänzt sieben Seiten auf Englisch und Deutsch: Hub, Portal, Freunde, Quests, Passport, Suche und Creator. Der HUB ist eine echte HTML/CSS-Karte in Handybreite mit Beispieldaten; Jump in öffnet einen Roblox-Startlink und tritt nie einem Spiel bei; Freunde sehen nie deine Spielzeit; Quests haben keine Bestenlisten, kein Kaufen und kein Nörgeln; /pause streak stoppt den Zähler ohne Verlust. Der Home-Hero ergänzt den Hub neben „PULSE hinzufügen“ im gleichen fetten Stil, neue Befehlskarten kommen dazu, und Navigation sowie Footer listen die sieben Seiten in derselben Reihenfolge in beiden Sprachen. Alle Fakten, ${ALL_PAGE_COUNT_DE} Seiten, beide Sprachen, die Vertrauensseiten (Impressum, Datenschutz, AGB, Barrierefreiheit, Was PULSE nie tut) und die Ehrlichkeitszeile bleiben; die Bot-Fakten lagen bei jenem Release bei 2.6.0 mit 33 von 35 Befehlsplätzen belegt und 502 Tests, keine Tracker. Jedes Modell nutzt feste Beispieldaten und sagt das auch.</div>
      <div class="site-log-note"><b>Früher: Website v3.1 · 2026-12-21.</b> Neunte Veröffentlichung von pulse-site, für Bot 2.4.0: die Welt des lebendigen Herzschlags. Website 3.1.0 ersetzte den blauen Glas-Look durch warmen Obsidian und ein realistisches Glasherz: ein Vollbild-Canvas und eine Uhr mit 900 ms Ruhe, die in ruhigen Abschnitten und leeren Zuständen auf 1400 ms fällt, ein gemerkter Takt-Schalter, kinetische Überschriften, gefederte Kartenneigung, Seitenübergänge, Tiefenparallaxe und hochzählende Zahlen. Alle Fakten, die Vertrauensseiten und die Ehrlichkeitszeile blieben.</div>
    </div>
    <p class="small muted mt-16">Willst du die Details jeder Befehlsänderung? <a href="/de/commands">Durchsuche den Live-Befehls-Explorer</a> oder lies die <a href="/de/roadmap">Roadmap</a> für das, was als Nächstes kommt.</p>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'changelog', chrome: DE_CHROME });
}

/* ---------------------------------------------------------------- */
/* ÜBER PULSE                                                        */
/* ---------------------------------------------------------------- */
export function deAbout() {
  const meta = metaFor('about');
  const body = `
${pageHero({
    eyebrow: 'Über PULSE', title: 'Gebaut von einem Entwickler. Offen geteilt.',
    lead: 'PULSE ist ein privater Nur-Lese-Roblox-Tracker für Discord, gebaut von sleepy-classic. Keine falsche Team-Seite, keine Stockfotos, keine erfundenen Stimmen und keine Nutzerzahlen.',
    crumbs: crumbs([['Start', '/de/'], ['Über PULSE', '/de/about']]),
    extra: `<div class="tag-row"><span class="tag">Bauer: sleepy-classic</span><span class="tag tag--ghost">Keine Tracker auf dieser Seite</span><span class="tag tag--ghost">Keine Emoji</span><span class="tag tag--ghost">Beispieldaten gekennzeichnet</span></div>`,
  })}
<section class="section section--tight">
  <div class="wrap">
    <div class="two-col">
      <article class="info-card prose">
        <span class="eyebrow">Warum es PULSE gibt</span>
        <h2>Roblox-Statistiken, ohne ein Passwort herzugeben.</h2>
        <p>Manche Roblox-Tracker fragen nach einem Roblox-Passwort oder bieten Aktionen, die ein Konto in Schwierigkeiten bringen können. PULSE nimmt den anderen Weg. Es liest, es handelt nie, und es zeigt das Ergebnis als klare Karte, die auf einem Telefon gut lesbar ist.</p>
        <p>Der Bot begann als privater Tracker für einen Besitzer. Version ${CONFIG.botVersion} bringt einen Tages-Digest standardmäßig um 20:00 Berlin, Ruhezeiten 23:00–08:00, höchstens ein Digest am Tag, und er pingt niemanden; war PULSE aus, sagt die nächste Karte in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und beschuldigt nie Roblox; der 30-Tage-Streifen hat eine Legende und lesbare Marken in jedem Modus; und der Build testet sich selbst so wie der Server läuft. Version ${CONFIG.botVersion} lässt 28 Befehle ohne Server laufen: 27 Lese-Befehle in deinen eigenen DMs, Gruppen-DMs und jedem Server, dazu /forget in der Bot-DM; Antworten sind privat und nutzen deine gespeicherte Sprache, sonst Englisch. Die anderen 17 Schreib- und Team-Befehle bleiben nur im Server. Vorher öffnete /friends ein wöchentliches Freundes-Board: Spielzeit, Sitzungen und längster Tag, mit deiner markierten eigenen Zeile und dem Abstand zur Zeile darüber, bis zu 5 Zeilen über und 5 unter dir, einer Woche, die am Montag um 00:00 Berliner Zeit beginnt, und nur Freunden, die angenommen haben und Statistiken teilen. Blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl. Die /records-Karte nur für den Inhaber mit den Ansichten Diese Woche und Allzeit, die /badges-Karte nur für den Inhaber und der kompakte Bestwerte-Block mit dem Knopf „See all records“ bleiben live, und /collection druckt eine schlichte Schutzzeile: PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts. Bot-Version ${CONFIG.botVersion} ist für Mitglieder des Discord-Servers des Bots live, mit ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlsplätzen (${BOT_FACTS.commands} Befehle), ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien, ${BOT_FACTS.glyphs} gezeichneten Symbolen und Pulse-Glass-2-Karten: die PULSE-Profilkarte mit echtem Roblox-Headshot und zwei Teilen-PNGs mit 112 KB und 183 KB, /collection, freigegebene Freunde, neun Verlaufsansichten, /mydata und /demo mit klar beschrifteten Beispieldaten. Version 2.28.0 bringt den Spielpakt: eine Karte für zwei Personen, bei der beide auf Beitreten drücken und die nur Flags teilt. Jede Seite kann gehen, dann wird die Karte für beide gelöscht. Version 2.26.0 brachte Bilder und Server auf /game: Spielbilder von Roblox in einem Glasrahmen, jedes mit eigenem Alt-Text, und öffentliche Server, vollste zuerst, mit Spielern, fps und Ping (niedriger ist besser). Version 2.23.0 brachte die Spielsuche: /game findet ein Spiel auch bei einem ähnlichen Namen, über Roblox' eigene Suche, mit bis zu 5 ähnlichen Spielen zur Auswahl und Gesponsert-Marken auf gesponserten Zeilen. 2.22.0 brachte /charts: Das Radar liest jetzt Roblox' eigene Charts. 2.21.0 brachte die deutsche Befehlsliste für alle Befehle, 2.20.3 reparierte die /game-Besuchszeile, 2.20.0 brachte /game, und 2.6.0 brachte Jump-in-Links, /search player, die eigene Statuskarte des Besitzers und den Privatmodus, dazu Serien-Frierer, Erstmals-Karten, die Montags-Wochenkarte, /foryou und die Musterkarte aus 2.5.0. 2.4.0 stellte Deutsch neben Englisch in /settings, brachte /alerts streak on|off, /profile settings und /profile share, lesbare Karten mit einzeiliger Textfassung und die eine Willkommenskarte beim Beitritt mit zwei Knöpfen, Try it und Setup. Sonst wird beim Beitritt nichts gepostet.</p>
        <p>Auf dieser Seite stehen keine falschen Behauptungen: keine erfundenen Nutzerzahlen, keine ausgedachten Bewertungen, keine echten Kontodaten. Jede Demo nutzt feste Beispieldaten und sagt das auch.</p>
      </article>
      <div class="stack" style="gap:14px">
        <div class="big-callout">
          <p>„Wenn ein Feature einen Schreibaufruf braucht, wird es nicht ausgeliefert.“</p>
          <cite>PULSE-Designregel</cite>
        </div>
        <div class="info-card">
          <h3>Was du prüfen kannst</h3>
          <ul class="clean-list clean-list--arrow mt-8">
            <li><a href="/de/score">Der Pulse-Score-Rechner</a> nutzt die echte Funktion, Zeile für Zeile.</li>
            <li><a href="/de/commands">Der Befehls-Explorer</a> listet alle ${BOT_FACTS.commands} Live-Befehle aus Bot ${CONFIG.botVersion}.</li>
            <li><a href="/de/changelog">Das Änderungsprotokoll</a> listet echte Bot-Versionen.</li>
            <li><a href="/de/status">Die Statusseite</a> liest eine einfache status.json-Datei.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--deep" id="site" aria-labelledby="site-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Wie diese Seite gemacht ist</span><h2 id="site-title">Vier Regeln prägten jede Seite.</h2></div>
      <div class="section-head__more"><p class="lead">Die Seite folgt den PULSE-Handwerksregeln: ein lebendiger Herzschlag-Rhythmus, ein als Shader gebautes Glasherz, eine warme Farbfamilie und eine Rauchglas-Basis halten alles zu einem Produkt.</p></div>
    </div>
    <div class="grid grid--4 reveal-group">
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">›</span><h3 class="mt-12">Statisch und schnell</h3><p>Ein abhängigkeitsfreies Node-Build-Skript schreibt klares HTML aus geteilten Daten. Eine CSS-Datei wird aus Teilen zusammengesetzt. JavaScript ist klein, lokal und progressiv: Jede Seite bleibt auch ohne lesbar.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">▦</span><h3 class="mt-12">Eine Farbfamilie</h3><p>Warmer Obsidian und ein signalroter Akzent. Jede Fläche, vom Glasherz und Live-Canvas bis zu Karten, Tabellen und Footer, bleibt in denselben warmen Tokens.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><h3 class="mt-12">Standardmäßig leise</h3><p>Keine externen Schriften, kein CDN, keine Analytik, keine Cookies, keine Tracker. Familjen Grotesk und Anybody sind lokale WOFF2-Dateien. Gezeichnete Textzeichen ersetzen überall Emoji, auch in Bildern.</p></article>
      <article class="info-card holo"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">✓</span><h3 class="mt-12">Beispieldaten, gekennzeichnet</h3><p>Kartenbilder und OG-Bilder sind lokale WebP-Dateien der eigenen HTML/CSS-Attrappen dieser Seite. Die echten Vorschauen aus dem Bot-Repo werden nirgends genutzt, weil sie ein echtes Konto enthalten.</p></article>
    </div>
    <div class="two-col mt-16">
      <div class="info-card">
        <h3>Eine Welt, zusammengehalten</h3>
        <p>Ein lebendiges Glasherz in einem Fragment-Shader, eine Takt-Uhr mit 900 ms Ruhe, die in ruhigen Abschnitten auf 1400 ms fällt, kinetische Überschriftwörter, gefederte Kartenneigung, scrollgesteuerte Parallaxe und ein einziges Vollbild-Canvas. Jede Seite und jede Sprache nutzt dieselben warmen Tokens, dieselben zwei lokalen Schriften und denselben Rhythmus.</p>
      </div>
      <div class="info-card">
        <h3>17 Handwerksregeln</h3>
        <p>Meta-Tags und ein OG-Bild auf jeder Seite, kanonische Links, Sitemap und robots, ein echter 404-Status, einzeilige Knöpfe, durchgestrichene Nullen in Code, ein sichtbarer Fokusring, 4,5:1 Kontrast, kein seitliches Scrollen bei 320, 390 oder 1280, svh-volle Bildschirme, Bewegung nur per Transform, ein Stillbild bei reduzierter Bewegung, warm getönte Schatten, hängende Anführungszeichen und weniger Ausrichtungslinien.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="contact-title">
  <div class="wrap">
    <div class="contact-box">
      <div>
        <span class="eyebrow">Kontakt</span>
        <h2 id="contact-title" class="mt-8" style="font-size:clamp(1.5rem,3vw,2rem)">Fehler, Tippfehler oder falsche Aussage gefunden?</h2>
        <p class="mt-8">Öffne ein Issue im öffentlichen Seiten-Repo. Die Seitendateien liegen in <span class="mono">sleepy-classic/pulse-site</span>. Das Bot-Repo bleibt vorerst privat, weil es die echte Konto-ID und Konfiguration des Besitzers enthält.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn--primary btn--sm" href="${att(CONFIG.issuesUrl)}" target="_blank" rel="noopener">Issue öffnen <span class="arr" aria-hidden="true">↗</span></a>
        <a class="btn btn--ghost btn--sm" href="${att(CONFIG.githubRepo)}" target="_blank" rel="noopener">Seiten-Repo ansehen <span class="arr" aria-hidden="true">↗</span></a>
      </div>
    </div>
    <p class="small muted mt-12">Es ist noch keine Support-E-Mail veröffentlicht. Issues sind der ehrliche, offene Kanal. Konten leben nur in Discord; diese Website hat keinen Login.</p>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'about', chrome: DE_CHROME });
}

/* ---------------------------------------------------------------- */
/* STATUS                                                            */
/* ---------------------------------------------------------------- */
export function deStatus() {
  const meta = metaFor('status');
  const body = `
${pageHero({
    eyebrow: 'Releasestatus', title: 'Release-Fakten aus einer kleinen Datei.',
    lead: 'Diese Seite zeigt die aktuellen Bot- und Seiten-Fakten und lädt dann /status.json, wenn JavaScript an ist. Schlägt der Abruf fehl, bleiben die Fakten oben stehen und eine kurze Zeile sagt, was du als Nächstes tust, mit dem Knopf Erneut versuchen. Kein vorgetäuschter Live-Ping, keine erfundene Uptime-Prozentzahl.',
    crumbs: crumbs([['Start', '/de/'], ['Status', '/de/status']]),
    extra: `<div class="tag-row"><span class="tag">Statischer Status</span><span class="tag tag--ghost">Mit jedem Release aktualisiert</span><span class="tag tag--ghost">Keine Uptime-Aussagen</span></div>`,
  })}
<section class="section section--tight" aria-label="Aktueller Status">
  <div class="wrap wrap--narrow" data-status-root>
    <div class="status-card">
      <div class="status-top">
        <div><span class="eyebrow">PULSE · aktuelles Release</span><h2 style="font-size:clamp(1.8rem,4vw,2.5rem);margin-top:8px">Version ${CONFIG.botVersion} ist live.</h2></div>
        <span class="status-state"><span class="status-dot status-dot--beat" aria-hidden="true"></span><span class="status-live">live</span><span class="status-cadence" data-status-beat data-poll-seconds="10">alle 10 s</span><span data-status="statusLabel">Live im privaten Modus</span></span>
      </div>
      <div class="status-grid">
        <div class="status-kv"><span>Bot-Version</span><b data-status="botVersion">${CONFIG.botVersion}</b><small>Pulse Glass 2 · ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlsplätzen belegt · ${BOT_FACTS.commands} Befehle · ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien</small></div>
        <div class="status-kv"><span>Bot-Zustand</span><b data-status="botStateLabel">Privates Release</b><small>Live für Mitglieder des Discord-Servers des Bots; 28 Befehle laufen auch ohne Server auf deinem eigenen Discord-Konto; noch nicht öffentlich gelistet</small></div>
        <div class="status-kv"><span>Kartensystem</span><b data-status="cardSystem">Pulse Glass 2</b><small>Fünf geschriebene Zustände · höchstens vier Aktionen · Zeitfenster in Worten · 7-Tage- und 28-Tage-Schnitt zusammen</small></div>
        <div class="status-kv"><span>Letztes Release</span><b data-status="lastRelease">${CONFIG.botReleaseDate} · v${CONFIG.botVersion}</b><small>Neu: Tages-Digest um 20:00 Berlin, Erholung nach verpassten Alarmen, lesbarer 30-Tage-Streifen, Build testet wie der Server · ${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien · ${BOT_FACTS.glyphs} Symbole</small></div>
        <div class="status-kv"><span>Befehlsplätze</span><b data-status="next">${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Befehlsplätzen belegt</b><small>Kein Platz mehr frei · unter Discords 100 · kein 46. Befehl angeboten</small></div>
        <div class="status-kv"><span>Diese Seite</span><b data-status="siteVersion">${SITE_VERSION} · statischer Mehrseiten-Build</b><small>${ALL_PAGE_COUNT_DE} Seiten in Englisch und Deutsch · Teilen-PNGs 112 KB und 183 KB · keine Tracker, keine echten Nutzerdaten, lokale WebP-Bilder</small></div>
      </div>
      <div class="status-fresh">
        <span data-status-clock>Beim Build geprüft.</span>
        <span class="status-wait" data-wait-indicator="status" role="status" hidden><span class="status-wait__dot" aria-hidden="true"></span>Liest /status.json für neuere Zahlen.</span>
      </div>
      <p class="status-fail" data-status-fail role="alert" hidden><span data-status-fail-text>Konnte /status.json nicht laden. Die Fakten oben stammen aus dem letzten Build. Prüfe deine Verbindung und drück dann Erneut versuchen.</span><button type="button" class="btn btn--ghost btn--sm" data-status-retry>Erneut versuchen</button></p>
      <p class="status-updated"><b>Was diese Seite nicht tut:</b> Sie pingt weder Discord noch Roblox und hält keine Uptime-Prozentzahl. <span data-status="note">Ein Release aktualisiert status.json; nichts hier behauptet eine Live-Verbindung.</span></p>
    </div>
    <div class="grid grid--3 mt-16">
      <article class="info-card"><h3>Statisch, nicht vorgetäuscht live</h3><p>Die Seite lädt /status.json ohne Cache und schreibt nur bekannte Textfelder. Fehlt die Datei oder ist sie kaputt, bleiben die oben serverseitig gerenderten Fakten genau so stehen und eine kurze Meldung nennt die Datei, den nächsten Schritt und den Knopf Erneut versuchen.</p></article>
      <article class="info-card"><h3>Mit einem Release aktualisiert</h3><p>status.json wird als Teil der Release-Schritte bearbeitet. Deshalb sagt die Seite „letztes Release“ und zeigt nie eine tickende Uhr oder ein vorgetäuschtes „Alle Systeme betriebsbereit“-Abzeichen.</p></article>
      <article class="info-card"><h3>Keine erfundenen Zahlen</h3><p>Keine Uptime-Prozentzahl, keine Latenz in Millisekunden, keine Nutzerzahl. Was nicht gemessen ist, druckt diese Seite nicht. Echte Versionen stehen im <a href="/de/changelog">Änderungsprotokoll</a>.</p></article>
    </div>
    <div class="method-line"><b>Datei lesen</b><span>Jeder kann die statische Statusquelle unter <a href="/status.json">/status.json</a> prüfen oder den Pfad unten kopieren.</span></div>
    <div class="mt-12">${chips(['/status.json'])}</div>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'status', chrome: DE_CHROME, scripts: ['pulse.js', 'demos.js'] });
}

/* ---------------------------------------------------------------- */
/* ROADMAP                                                           */
/* ---------------------------------------------------------------- */
const BEYOND_IDEAS_DE = [
  ['Profilkarte: ein kleines Gesicht, gefaltete Zahlen', 'Die Profilkarte zeigt ein kleines Gesicht, und ihre Zahlen liegen gefaltet, damit die Karte kurz bleibt.'],
  ['Karte „Serie in Gefahr“', 'Erscheint nur, wenn eine heute echte gezählte Sitzung die Serie retten würde. Kein schlechtes Gewissen, kein Lärm.'],
  ['Sitzungsrückblick', 'Wenn eine Sitzung endet: Dauer, Spiel und die heutige Summe in einer Zeile.'],
  ['Hinweis „Zurück im Spiel“', 'Eine kurze Notiz, wenn ein Spiel nach 60 oder mehr Tagen Abwesenheit zurückkommt.'],
  ['Wochenbest-Vergleiche', '„Deine besten 3 Tage diesen Monat“ in einer Karte, aus gespeicherten gezählten Tagen.'],
  ['Ziel pro Spiel', 'Ein Ziel wie 12 h in einem Spiel: echt, leise und löschbar.'],
  ['Ruhemodus pro Mitglied', 'Alarme für ein Mitglied stumm schalten, außer der Karte „Serie in Gefahr“.'],
  ['Jahrestag „Verfolgt seit“', 'Ein geburtstagsfreier Meilenstein dafür, wie lange die Verfolgung läuft.'],
];

export function deRoadmap() {
  const meta = metaFor('roadmap');
  const body = `
${pageHero({
    eyebrow: 'Roadmap', title: `Live in ${CONFIG.botVersion}. ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt. Ideen danach.`,
    lead: `Aus dem echten Bot-CHANGELOG und dem Live-Release ${CONFIG.botVersion}. Keine Lieferdaten versprochen. Ein Eintrag mit Idee ist eine Idee, kein Versprechen.`,
    crumbs: crumbs([['Start', '/de/'], ['Roadmap', '/de/roadmap']]),
    extra: `<div class="tag-row"><span class="tag">Live: ${CONFIG.botVersion}</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt</span><span class="tag tag--ghost">${BOT_FACTS.tests} Tests</span><span class="tag tag--ghost">Ideen: kein Versprechen</span></div>`,
  })}
<section class="section section--tight" aria-label="Roadmap-Spuren">
  <div class="wrap">
    <div class="roadmap-cols">
      <article class="roadmap-col roadmap-col--live">
        <div class="tag-row"><span class="tag">Jetzt live · ${CONFIG.botVersion}</span></div>
        <h2>Heute live</h2>
        <p>Läuft heute im Bot für Mitglieder seines Discord-Servers, mit 28 Befehlen auch auf deinem eigenen Discord-Konto: 27 Lese-Befehle und /forget in der Bot-DM.</p>
        <div class="roadmap-list">
          <div class="roadmap-item"><h3>2.48.0 · Tages-Digest, Erholung nach verpassten Alarmen, lesbarer 30-Tage-Streifen und ein Build, der sich selbst testet</h3><p>Ein Tages-Digest kommt einmal am Tag standardmäßig um 20:00 Berlin, mit Ruhezeiten 23:00–08:00, höchstens ein Digest am Tag, und er pingt niemanden (nie @everyone). Erholung nach verpassten Alarmen: War PULSE aus, sagt die nächste Karte in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und sie beschuldigt nie Roblox. Der 30-Tage-Streifen hat jetzt eine Legende und lesbare Marken in jedem Modus, sodass sich ein verpasster Tag und ein unbekannter Tag ohne Farbe unterscheiden. Der Build testet sich jetzt selbst so wie der Server läuft, sodass ein Release nicht mit einem roten Testlauf rausgehen kann. Erledigt. 45 von 45 Plätzen belegt, 1216 Tests in 114 Testdateien, 12 Symbole; 45 Befehle (28 lesend und 17 schreibend). Es kam kein neuer Befehl dazu, und es ist kein Platz mehr frei.</p></div>
          <div class="roadmap-item"><h3>2.47.0 · Radar-Board-News und eine kurze KI-Zeile</h3><p>Das Radar-Board ergänzt die drei neuesten offiziellen Roblox-Newsbeiträge und eine kurze KI-Zeile nur aus Radar-Zahlen, als von KI geschrieben markiert. Erledigt. 45 von 45 Plätzen belegt, 45 Befehle (28 lesend und 17 schreibend). Es kam kein neuer Befehl dazu.</p></div>
          <div class="roadmap-item"><h3>2.46.0 · 30-Tage-Streifen in /records, deutsche Abzeichen und Stück 66</h3><p>/records zeigt jetzt unter der aktuellen Serie einen 30-Tage-Streifen: ein Zeichen pro Tag, der älteste links und heute rechts. ● ist ein gespielter Tag, ○ ein verpasster Tag und ▒ ein unbekannter Tag; ein Tag, den PULSE nicht gesehen hat, wird als ▒ gezeichnet und nie als ○. Eine Sitzung von null Sekunden zählt trotzdem als gespielt. Unter dem Streifen stehen die Fensterzeile "30 days to 24 Dec" und die Abdeckungszeile "Nur 27 von 30 Tagen gesehen" oder "Alle 30 Tage gesehen". Nichts Neues beobachtet etwas: Der Streifen liest dieselben gespeicherten Tage. /badges zeigt jetzt deutsche Namen für Errungenschaften und kurze Zeilen „Neu: ...“. Stück 66 ergänzt eine Prüfung auf 45 Zeichen pro Kartenzeile, gefaltete Radar-Zeilen, deutsche Erholungstexte und ein gemeinsames Bearbeitungsbudget. Erledigt. 45 von 45 Plätzen belegt, 1129 Tests in 112 Testdateien, 12 Symbole; 45 Befehle (28 lesend und 17 schreibend). Es kam kein neuer Befehl dazu, und es ist kein Platz mehr frei.</p></div>
                    <div class="roadmap-item"><h3>2.45.5 · Unbekannte Tage: Ein Tag, an dem Roblox nicht antwortet, ist unbekannt, nie verpasst</h3><p>Ein Tag, an dem Roblox nicht antwortet, ist jetzt ein dritter Zustand: unbekannt. Ein unbekannter Zeitraum bricht nie einen Lauf, beendet nie eine Serie und senkt nie einen Bestlauf. Ein Tag mit einem gespielten Abruf ist gespielt; ein Tag mit nur unbekannten Abrufen wird unbekannt mit der Blockmarke ▒ gezeichnet, nicht als verpasster Tag. Solange der Zeitraum in den letzten 24 Stunden endete, zeigen /status und /records eine kurze Zeile: „Roblox hat 4 Minuten lang nicht geantwortet“, ab zwei Stunden „Wir konnten Roblox 2 Stunden lang nicht sehen“. PULSE sagt nie „Roblox ist down“, weil es den Status von Roblox nicht kennt. /help ergänzt: „Ein Tag, an dem Roblox nicht antwortet, wird als unbekannt markiert, und ein Lauf geht über ihn hinweg.“ Die Erholungszeilen sind zwei kurze Zeilen: „Du hast vor 2 Tagen gespielt.“ und „Ein Spiel heute startet einen neuen Lauf.“ Erledigt. 45 von 45 Plätzen belegt, 1122 Tests in 111 Testdateien, 12 Symbole; 45 Befehle (28 lesend und 17 schreibend). Es kam kein neuer Befehl dazu, und es ist kein Platz mehr frei.</p></div>
          <div class="roadmap-item"><h3>2.45.4 · Bestwerte- und Abzeichen-Karten nur für den Inhaber: 45 von 45 Plätzen belegt, kein Platz mehr frei</h3><p>/records ist eine Karte nur für den Inhaber mit zwei Ansichten: Diese Woche und Allzeit. Sie zeigt die aktuelle Serie als größten Text, sieben Mo–So-Marken als gezeichnete Symbole (gefüllt gespielt, hohl verpasst, gepunktet heute offen), eine flache Zeile mit Bestwert, Gesamttagen und Stunden, die nächste Marke aus 1, 3, 7, 14, 30, 60, 100 und 365 und genau zwei Knöpfe, die die Ansicht wechseln und nichts ändern. /badges ist eine Karte nur für den Inhaber mit verdienten Meilenstein-Abzeichen und dem nächsten ausgegraut, aber lesbar. /collection ergänzt eine schlichte Schutzzeile: "PULSE liest nur das eine Konto, das der Betreiber kontrolliert, und sonst nichts." Beide Karten sind nur aus dem gespeicherten Cache gebaut, ohne Roblox-Aufruf, und fügen keinen Speicher, keine Datenbank und keine Abhängigkeit hinzu. Erledigt. 45 von 45 Plätzen belegt, 1064 Tests in 110 Testdateien, 12 Symbole; 45 Befehle (28 lesend und 17 schreibend). Es ist kein Platz mehr frei, und es wird kein 46. Befehl angeboten.</p></div>
          <div class="roadmap-item"><h3>2.45.3 · Board-Warten und Radar-Karte zum Aufklappen: Ein Board bewegt sich nur, wenn es muss, die Radar-Karte zeigt fünf Zeilen hinter einer Zeile „Alle N Zeilen“</h3><p>Discord bremst Bearbeitungen an Nachrichten, die älter als eine Stunde sind, und antwortet mit „try again later“. PULSE wartet einmal, versucht dasselbe Board noch einmal und postet nur dann ein neues Board, wenn es in derselben Stunde zweimal abgelehnt wird; wird es dreimal abgelehnt, bleibt es still, bis die Stunde vorbei ist. Die Radar-Karte zeigt fünf Zeilen; der Rest steht hinter einer geschlossenen Zeile „Alle N Zeilen“. Ein langer Spielname wird bei 60 Zeichen gekürzt, und wenn Zeilen weggelassen werden, sagt die Karte, wie viele. Erledigt. 44 von 45 Plätzen belegt, 1050 Tests in 109 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>
          <div class="roadmap-item"><h3>2.45.2 · Langlebige Boards: Bearbeiten nur bei Änderung, einmal ein neues Board bei verweigerter Bearbeitung und ein Befehlsbudget beim Start</h3><p>Ein Board wird nur bearbeitet, wenn sich wirklich etwas geändert hat; wenn sich nichts geändert hat, sendet PULSE nichts. Verweigert Discord die Bearbeitung, weil die Nachricht alt ist, postet PULSE einmal ein neues Board und behält das alte, wenn es älter als 14 Tage ist. PULSE schreibt eine Zeile pro Start, wie viele der 200 Befehls-Erstellungen des Tages es genutzt hat, und lässt den ganzen Satz aus, wenn der Tag verbraucht ist; die alten Befehle funktionieren weiter. Die numerische Log-Bremse ist entfernt. PULSE liest nur auf dem Roblox-Konto des Betreibers. Erledigt. 44 von 45 Plätzen belegt, 1021 Tests in 107 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>\n          <div class="roadmap-item"><h3>2.45.1 · Kartensicherheit: Text zählen, Kürzungszeile, Prüfung von Knopf- und ID-Grenzen, Lesezeit in der Fußzeile</h3><p>PULSE zählt jede Karte, bevor sie sie sendet. Discord zählt alle Wörter einer Karte zusammen und setzt eine Grenze, deshalb wird eine Karte zuerst gemessen. Ist eine Karte zu lang, behält sie die ersten Zeilen und endet mit einer Zeile, die sagt, wie viele Zeilen weggelassen wurden. Ein Spielname wird an einer Wortgrenze gekürzt und nie mitten im Wort. Eine Karte darf nicht mehr als 25 Zeilen tragen, und ein Board nimmt nie mehr als das auf, selbst wenn noch Platz ist. Knöpfe und IDs bestehen ihre eigene Grenzprüfung. Die Lesezeit steht jetzt unten auf der Karte, in der Fußzeile, nicht im Karteninhalt. Erledigt. 44 von 45 Plätzen belegt, 996 Tests in 104 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>\n          <div class="roadmap-item"><h3>2.45.0 · Frische-Zeile: Lesezeit, veraltet-Wort und Chart-Brüche</h3><p>Jede Radar-Karte, die Chart-Karte und die exportierten Chart-Daten tragen eine kleine Frische-Zeile aus einem gespeicherten Feld: vor 4 Min. gelesen · 5 von 5 Listen. Sie zeigt, wann die Daten gelesen wurden, nie die Zeichenzeit, mit Epoch-Sekunden und einer ausdrücklichen Zeitzone. Daten älter als 20 Minuten ergänzen das Wort „veraltet“ neben der Zeile, als Wort, nie als Ausblenden oder hellere Farbe. Eine kurze Runde sagt „3 von 5 Listen gelesen“, und der Rest der Charts wird weiter gezeichnet. Eine fehlende Zahl heißt „Noch keine Daten“ und wird nie 0. Ein fehlender Punkt in einem Chart ist ein Bruch in der Linie, gestrichelt und mit „keine Daten“ markiert, nie ein Null-Balken oder Null-Punkt. 44 von 45 Plätzen belegt, 976 Tests in 101 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>\n          <div class="roadmap-item"><h3>2.44.0 · Klare Spielnamen: saubere Titel, Umbenennungsverlauf und ehrliche Sprung-Alarme</h3><p>Karten und Alarme zeigen den klaren Spielnamen. Ein Klammer-Tag oder eine Emoji-Gruppe rückt in eine kleine zweite Zeile, in der Reihenfolge, in der es erschien, nie in den Titel. Ein Titel mit 50 oder mehr Zeichen wird an einer Wortgrenze gekürzt, nie mitten in einem Wort oder einem Emoji. Wenn ein Spiel sich umbenennt und dieselbe ID behält, behandelt PULSE es als dasselbe Spiel: Der Kernname bleibt, es ist nie ein Alarm und erscheint nie als neues Spiel, und eine Zeile Umbenennungsverlauf bleibt erhalten. Suche, /game, /settings watch und die Auswahl in den Einstellungen passen auf den rohen Namen und den klaren Namen, und Vorschläge füllen den klaren Namen ein. Der Sprung-Alarm sagt, dass das Spiel schon gelistet war und von X auf Y Spieler gestiegen ist, und sagt nie „new“. 44 von 45 Plätzen belegt, 966 Tests in 101 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>\n          <div class="roadmap-item"><h3>2.43.0 · Radar-Alarme, die nicht spammen: Alarm-Regel, Stunden-Obergrenze, zurück auf der Liste, Regal-Ansicht</h3><p>Ein Radar-Alarm kommt nur, wenn ein Spiel neu ist (in den letzten 24 Stunden auf keiner Liste), auf oder über der Spielergrenze liegt (Standard 500, vom Betreiber änderbar mit /radar shelves floor) und auf zwei oder mehr Regalen steht. Ein gelistetes Spiel, das seit dem letzten Lesen um mehr als 50% steigt, alarmiert als radar_jump. Höchstens 3 Radar-Alarme pro Server und Stunde und 1 Sprung; der Rest wird zurückgehalten und im Digest als Zahl genannt, und ein zurückgehaltener Alarm unter der Grenze oder bis zur Digest-Zeit von allen Listen verschwunden wird verworfen. Ein Spiel, das 30 Minuten auf keinem Regal steht, verlässt das Board und wird nie angekündigt; das 24-Stunden-Seen-Set bleibt, deshalb wird ein zurückkehrendes Spiel als „back on the list“ markiert und nicht als „new“. /radar shelves (auf Deutsch /entdecken listen) zeigt eine Kopfzeile mit Lesezeit, zurückgemeldeten Regalen, Zeilen, eindeutigen Spielen und wie viele auf mehreren Listen stehen, die stärkste gezeichnete Marke für ein Spiel auf 3 oder mehr Regalen und einen Block „Movers this hour“ mit bis zu 3 Steigern und 3 Fallern mit vorzeichenbehafteten Zahlen oder dem Hinweis, dass das letzte Lesen zu alt ist. Eine Radar-Logzeile pro Tag um 00:05 Berliner Zeit hält eindeutige, auf mehreren Regalen stehende, verschwundene und neue Spiele fest; /status ergänzt eine Radar-Wechselzeile mit gewonnenen und verlorenen Spielen pro Regal; der Betreiber bekommt eine einzelne DM nach einer ganzen Woche ohne neues Spiel über der Grenze auf zwei oder mehr Regalen. 44 von 45 Plätzen belegt, 956 Tests in 101 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>\n          <div class="roadmap-item"><h3>2.42.0 · Chart-Radar: ein Board, zusammengeführte Listen, Neu-Marken und ein pausierter Zustand</h3><p>Das Chart-Radar liest jetzt Roblox' fünf öffentliche Chart-Regale einmal beim Start und danach alle 10 Minuten, mit 5 Abfragen pro Runde und nie dem Login einer Person. Top im Trend ist der schnellste Anstieg bei täglichen Spielern in dieser Woche, und Top jetzt gespielt richtet sich nach aktuellen Spielern. Steht ein Spiel auf mehr als einem Regal, werden die Zeilen zu einer zusammengeführt und als auf mehreren Listen markiert. Gesponserte Spiele sind als Werbung markiert und zählen nie als steigend. Spiele unter 500 aktuellen Spielern bleiben aus dem Board und aus Alarmen heraus; der Betreiber kann diese Zahl ändern. Neu im Radar heißt: Ein Spiel stand in den letzten 24 Stunden auf keiner Liste. Wenn ein Regal ausfällt, bleibt die letzte gute Liste mit ihrem Alter, und nach drei fehlgeschlagenen Runden in Folge zeigt das Radar einen pausierten Zustand. Das Board zeigt die Spielerzahlen aus den Charts, während eine Spielseite eine Live-Zahl von Roblox zeigen kann, die sich unterscheiden kann. Diese Listen sind öffentliche Spieldaten; es werden keine Personendaten genutzt. /privacy und /forget bleiben live: /privacy ist eine private Lese-Karte mit den genauen Fristen, und /forget löscht nur deine eigenen Daten nach einem Bestätigungsknopf. 27 Befehle laufen ohne Server (26 Lese-Befehle und /forget in der Bot-DM); 17 Schreib- und Team-Befehle bleiben nur im Server. 44 von 45 Plätzen belegt, 940 Tests in 100 Testdateien, 12 Symbole.</p></div>
          <div class="roadmap-item"><h3>2.38.0 · PULSE in deinen DMs: 25 Lese-Befehle ohne Server</h3><p>25 Lese-Befehle laufen jetzt auf deinem eigenen Discord-Konto: in der Bot-DM, in Gruppen-DMs und in jedem Server, ohne Admin und ohne Einladung. Sie antworten privat, in deiner gespeicherten Sprache, sonst Englisch. Der Nutzerlink ist dieselbe App mit integration_type=1 und nur dem Bereich applications.commands. 19 Schreib- und Team-Befehle bleiben nur im Server und antworten ohne Server mit einer kurzen Zeile mit dem Einladungslink. /help ergänzt eine Konto-Zeile mit dem Nutzerlink. 44 von 45 Plätzen belegt, 887 Tests in 94 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>\n          <div class="roadmap-item"><h3>2.37.0 · Wöchentliches Freundes-Board: Spielzeit, Sitzungen und längster Tag</h3><p>/friends öffnet auf einem wöchentlichen Freundes-Board, nicht auf einer Namensliste. Drei Boards: Spielzeit, Sitzungen und längster Tag. Deine eigene Zeile erscheint immer, markiert, mit dem Abstand zur Zeile darüber; bis zu 5 Zeilen über und 5 unter dir stehen darum herum, danach kommt das ganze Board. Die Woche beginnt am Montag um 00:00 Berliner Zeit, und die Karte zeigt, wann sie zurückgesetzt wird. Nur Freunde, die angenommen haben und Statistiken teilen, erscheinen; blockierte, offene und nicht teilende Freunde hinterlassen keine Zeile und keine Zahl. Dauern zeigen höchstens zwei Teile; vergangene Zeit wird abgerundet, verbleibende Zeit aufgerundet. 44 von 45 Plätzen belegt, 878 Tests in 93 Testdateien, 12 Symbole. Es kam kein neuer Befehl dazu.</p></div>
          <div class="roadmap-item"><h3>2.36.0 · Bestwerte-Ansicht und ein kompakter Bestwerte-Block auf sieben Karten</h3><p>/records ist jetzt eine Ansicht: bester Tag, Tage in Folge, beste Woche und ein 12-Monats-Bestwert, jeder mit dem Datum, an dem er aufgestellt wurde; eine neue Marke bleibt 7 Tage lang als neu markiert. /today, /stats, /achievements, /goals, /streak und /pulse zeigen einen kompakten Bestwerte-Block mit dem Knopf „See all records“. 44 von 45 Plätzen belegt, 868 Tests in 93 Testdateien. Es kam kein neuer Befehl dazu.</p></div>
          <div class="roadmap-item"><h3>${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Slash-Befehlsplätzen belegt</h3><p>${BOT_FACTS.commands} Live-Befehle: Spiel, Pulse Glass 2, Fortschritt, Statistiken, Entdecken (/radar, /foryou, /game, /charts, /whatplay), Privatsphäre (/privacy), Profil, HUB und Freunde, Verlauf, Besitzer-Werkzeuge, Hilfe und /demo. Alle im Befehls-Explorer gelistet; 45 von 45 Plätzen sind belegt; es ist kein Platz mehr frei, unter Discords 100.</p></div>
          <div class="roadmap-item"><h3>2.28.0 · Spielpakt: eine Karte für zwei, nur Flags</h3><p>Spielpakt: eine Karte für zwei Personen. Beide drücken Beitreten, und die Karte zeigt nur Flags: Ihr habt diese Woche an 3 Tagen gespielt, und Ihr habt beide {game} gespielt, wenn beide das Teilen von Spielen eingeschaltet haben. Sie zeigt nie Spielzeit, die Zahlen einer Person oder eine Rangliste. Jede Seite kann gehen, dann wird die Karte für beide gelöscht; verfolgt eine Seite nicht, sagt die Karte Eine Seite verfolgt gerade nicht, deshalb wartet diese Karte. 44 von 45 Plätzen belegt, 839 Tests bei diesem Release.</p></div>
          <div class="roadmap-item"><h3>2.26.0 · Bilder und Server: /game zeigt beides</h3><p>/game zeigt Bilder eines Spiels von Roblox in einem Glas-Bilderrahmen, jedes mit eigenem Alt-Text, und listet öffentliche Server, vollste zuerst, mit Spielern, fps und Ping. Ping ist die Verzögerung zum Server: niedriger ist besser. Ein Server braucht keine Seitenblätterung, und ohne öffentliche Server sagt die Karte „No public servers right now.“. 44 von 45 Plätzen belegt, 812 Tests bei diesem Release.</p></div>
          <div class="roadmap-item"><h3>2.23.0 · Spielsuche: /game findet ein Spiel auch bei einem ähnlichen Namen</h3><p>/game findet ein Spiel auch bei einem ähnlichen, unvollständigen oder falsch geschriebenen Namen über Roblox' eigene Suche: zuerst den gespeicherten Verlauf, dann den exakten Namen, dann die Suche. Ein ähnlicher Treffer zeigt bis zu 5 Spiele zur Auswahl, gesponserte Spiele sind markiert und /health zeigt Cache-Treffer und -Fehlschläge der Suche. 44 von 45 Plätzen belegt, 780 Tests bei diesem Release.</p></div>
          <div class="roadmap-item"><h3>2.22.0 · Charts: Das Radar liest Roblox' eigene Charts</h3><p>Das Radar liest jetzt Roblox' eigene Charts. /charts ist der 44. Befehl: fünf globale Regale (Im Kommen, Top wiederbesucht, Spaß mit Freunden, Top jetzt gespielt, Top im Trend) mit Spielern jetzt, Besuchen als Zahl, Up-Stimmenanteil ab 20 Stimmen, Gesponsert-Marken auf gesponserten Zeilen, die nie als verdienter Trend zählen. 44 von 45 Plätzen belegt, 768 Tests bei jenem Release.</p></div>
          <div class="roadmap-item"><h3>2.21.0 · Deutsche Befehlsliste für alle 43 Befehle</h3><p>Alle 43 Befehle, 38 Unterbefehle, 63 Optionen und 30 Auswahlwerte tragen deutsche Namen und Beschreibungen; Antworten folgen der Lesesprache, ein fehlender Schlüssel fällt auf Englisch zurück. Kein neuer Befehl; die /game-Karte bleibt gleich.</p></div>
          <div class="roadmap-item"><h3>2.20.3 · Reparierte /game-Besuchszeile, echtes Icon und echte Stimmen</h3><p>/game druckt Besuche als Zahl (40.3M total visits, nie Minuten), zeigt das echte Spiel-Icon und zeigt den Up-/Down-Stimmenanteil erst ab 20 Stimmen. Unter 20 Stimmen erscheint keine Stimmenzeile.</p></div>
          <div class="roadmap-item"><h3>2.20.0 · /game ist der 43. Befehl</h3><p>/game nimmt Spielname, ID oder Roblox-Link und zeigt Icon, Creator, Genre, gerade aktiv mit Uhrzeit, Besuche, maximale Spieler pro Server, Favoriten, Daten, Stimmen ab 20 und Besitzer-Verlauf aus dem Speicher. Höchstens zwei Jump-in-Knöpfe.</p></div>
          <div class="roadmap-item"><h3>2.6.0 · Jump-in-Links, öffentliche Spielersuche, eigener Status und Privatmodus</h3><p>Jump-in-Links öffnen nur roblox.com/games/start?placeId=<placeId>, ohne Auto-Beitritt und ohne private Server. /search player zeigt nur öffentliche Profilfelder und nie die Aktivität einer anderen Person. /privacy mode on|off verbirgt Live-Aktivität pro Person hinter Privat, und die eigene Statuskarte zeigt den Zustand des verfolgten Besitzers mit Losspielen. 502 Tests bei jenem Release.</p></div>
          <div class="roadmap-item"><h3>2.5.0 · Serien-Frierer, Erstmals-Karten, Montags-Wochenkarte, /foryou und Muster</h3><p>Jeder 7. gespielte Tag in einer laufenden Serie verdient einen Frierer, bis 2 gesammelt. Erstmals-Karten markieren ein Spiel ab 10 gezählten Minuten, und /alerts records on|off sendet eine private DM-Karte pro Spiel. /alerts week on|off sendet eine private Montagskarte ab 08:00 Ortszeit. /foryou wählt drei Spiele aus Trend-Sortierungen in den meistgespielten Genres dieses Monats, nur aus eigener Spielzeit, gesponserte Zeilen markiert. /stats bekommt eine Musterkarte. Tests bei jenem Release: 486.</p></div>
          <div class="roadmap-item"><h3>2.4.0 · Deutsch, Streak-Warnung und Teilen-Kanal</h3><p>Deutsch neben Englisch mit einer gespeicherten Sprache pro Mitglied in /settings (de-DE: 1.234,5, TT.MM.JJJJ, 24-Stunden-Zeit), einzeilige Textfassung und Bildbeschreibungen auf Karten, genau eine Willkommenskarte beim Beitritt mit Try it (primär) und Setup (sekundär), /profile settings und /profile share für einen festen Kanal, /alerts streak on|off als nächtliche Warnung bei gefährdeter Serie (höchstens einmal am Tag, Standard aus), listing.json mit Pitch, fünf Tags und fünf Bildern, 478 Tests bei jenem Release.</p></div>
          <div class="roadmap-item"><h3>2.3.0 · früher: /demo und straffere Einrichtung</h3><p>/demo zeigt Beispieldaten, bevor du etwas verknüpfst. Neue Optionen: /pulse [view] [compact], /goals [game] [game_hours] [clear_game], /profile [share], /alerts on|off|time|test|quiet. Eine Begrüßung mit zwei Knöpfen (Try it, Setup), ein Dreischritt-Setup mit echter Karte, Teilen-PNGs mit 112 KB und 183 KB.</p></div>
          <div class="roadmap-item"><h3>2.1.0 · früher: schneller und klarer</h3><p>Ein Antwort-Schutz in Discords 3-Sekunden-Fenster, harte Kartenbudgets, fünf geschriebene Kartenzustände, ein Nutzungslog mit fünf Ereignissen und die private Wochen-DM „Deine drei Zahlen“.</p></div>
          <div class="roadmap-item"><h3>Profil und Teilen-Bild · seit 2.2.0</h3><p>Aktualisiert in 2.2.0: /profile ist eine Karte mit echtem Roblox-Headshot (420 × 420) und Ganzkörper-Avatar, einem Banner aus Level, Serie und bester Stunde, einer Abzeichen-Leiste (sechs Symbole plus „+N mehr“), sieben Zahlen und einer Tagline bis 60 Zeichen. Teilen erzeugt nur auf Knopfdruck zwei PNGs: 1200 × 630 und 1080 × 1350.</p></div>
          <div class="roadmap-item"><h3>/collection, /friends, /history, /mydata · seit 2.0.0</h3><p>Selbst gemachte Spielkategorien, ein Freunde-Hub in fünf Teilen mit Vergleich und Herausforderungen, neun Verlaufsansichten und Datenschutz-Schalter, Export und Löschen.</p></div>
          <div class="roadmap-item"><h3>Radar, Alarme und Wochenrückblick · seit 1.0.0</h3><p>Live: /radar mit vier Ansichten, /alerts mit zwei Alarmarten und Ruhezeiten 23:00–08:00 Berliner Zeit sowie /recap preview.</p></div>
          <div class="roadmap-item"><h3>Pulse-Glass-2-Karten · seit 0.10.0</h3><p>/pulse, /timeline, /heatmap, /records, /goals, /streak, /profile, /friends und /history auf einem gemeinsamen Glas-Container.</p></div>
          <div class="roadmap-item"><h3>Pulse-Core-Engine · seit 0.9.0</h3><p>Pulse Score 50/30/20, Serien, Bestwerte, Ziele, 24 Abzeichen und 26 Profil-Meilensteine, nur aus gespeicherten gezählten Sitzungen gebaut.</p></div>
          <div class="roadmap-item"><h3>Nur-Lese-Schutz · seit 0.7.0</h3><p>Eine Allowlist, GET-Abfragen plus ein fester Presence-POST, verschlüsselter Cookie-Tresor, nie gezeigt, protokolliert oder exportiert.</p></div>
        </div>
      </article>
      <article class="roadmap-col">
        <div class="tag-row"><span class="tag tag--ghost">Belegt · ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen</span></div>
        <h2>${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt</h2>
        <p>PULSE ${CONFIG.botVersion} nutzt ${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} eigenen Slash-Befehlsslots, weiter unter Discords 100. Alle ${BOT_FACTS.slotsMax} Plätze sind belegt: Es ist kein Platz mehr frei.</p>
        <div class="roadmap-list">
          <div class="roadmap-item"><h3>${BOT_FACTS.slotsUsed} von ${BOT_FACTS.slotsMax} Plätzen belegt</h3><p>Jeder Live-Befehl steht im Explorer. Alle ${BOT_FACTS.slotsMax} Plätze sind belegt. Es ist kein Platz mehr frei, und es wird kein 46. Befehl angeboten.</p></div>
          <div class="roadmap-item"><h3>Kein Datum versprochen</h3><p>Für einen neuen Befehl ist kein Platz mehr frei. Wenn eine Änderung erscheint, ändern sich zuerst das Änderungsprotokoll und status.json.</p></div>
        </div>
        <p class="small muted mt-12">PULSE ${CONFIG.botVersion} bringt keine neuen KI-Aufrufe und keine Vorhersagen künftiger Spielzeit.</p>
      </article>
      <article class="roadmap-col">
        <div class="tag-row"><span class="tag tag--ghost">Über ${CONFIG.botVersion} hinaus · nur Ideen</span></div>
        <h2>Ideen über ${CONFIG.botVersion} hinaus</h2>
        <p>Acht Ideen aus der Ideensammlung, die nicht live sind. Die erste Idee ist die Profilkarte mit einem kleinen Gesicht und gefalteten Zahlen. Keine ist ein Versprechen.</p>
        <div class="roadmap-list">
          ${BEYOND_IDEAS_DE.map(([title, text]) => `<div class="roadmap-item"><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`).join('\n          ')}
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--deep" id="ideas" aria-labelledby="ideas-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">Über ${CONFIG.botVersion} hinaus · kein Versprechen</span><h2 id="ideas-title">Bot-Ideen auf der Warteliste.</h2></div>
      <div class="section-head__more"><p class="lead">Bot-Ideen über PULSE ${CONFIG.botVersion} hinaus. Keine ist geplant, keine ist live, und nichts hier ist als Lieferdatum zu lesen.</p><span class="tag tag--ghost">Nur Idee · kein Datum</span></div>
    </div>
    <div class="idea-grid reveal-group">
      ${BEYOND_IDEAS_DE.map(([title, text], i) => `<article class="idea-card"><div class="idea-card__top"><span class="idea-card__num">${String(i + 1).padStart(2, '0')}</span><span class="tag tag--ghost">Idee</span></div><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join('\n      ')}
    </div>
    <p class="idea-note">${BEYOND_IDEAS_DE.length} Ideen gelistet. Keine ist geplant und keine ist live. Alles oben als Live Markierte ist in Bot ${CONFIG.botVersion} oder früher erschienen. Wenn eine Version erscheint, ändern sich zuerst Änderungsprotokoll und Statusseite.</p>
  </div>
</section>

${ctaSection('de')}
`;
  return layout(meta, { body, lang: 'de', activeKey: 'roadmap', chrome: DE_CHROME });
}
