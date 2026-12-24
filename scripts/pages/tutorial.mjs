/* PULSE site 4.0.0 — /tutorial and /de/tutorial: a guided walk in eight steps.
   One shared skeleton, a progress line, Back and Next buttons (keyboard and screen reader friendly),
   deep links like /tutorial#step-3, one drawn illustration per step, every mock labelled example data. */
import { PAGES, DE_PAGES, CONFIG, BOT_FACTS } from '../data.mjs';
import { layout, pageHero, crumbs, esc, att, trustNote, inviteButton, DE_CHROME, EN_CHROME, chip } from '../ui.mjs';

const metaFor = (de) => (de ? DE_PAGES.find((p) => p.key === 'tutorial') : PAGES.find((p) => p.slug === 'tutorial'));

const COPY = {
  en: {
    eyebrow: 'TUTORIAL · EIGHT STEPS',
    title: 'Start PULSE in eight simple steps.',
    lead: 'From “I have never seen this bot” to your HUB open in Discord. Use Back and Next; every step has one drawn example card and one tip.',
    crumb: 'Tutorial',
    stepWord: 'Step',
    ofWord: 'of',
    back: 'Back',
    next: 'Next',
    skip: 'Skip tutorial',
    closed: 'Tutorial closed. Reload the page to start it again.',
    demoTitle: 'Try the four buttons',
    demoIntro: 'Example card. Press Start, Stop, Rate or Done in any order.',
    demoReset: 'Reset demo',
    demoNote: 'This demo only changes this card. It never calls the bot.',
    demoBtns: [['start', 'Start'], ['stop', 'Stop'], ['rate', 'Rate'], ['done', 'Done']],
    finishTitle: 'Ready for your own HUB?',
    finishNote: 'Open the bot or copy the invite link. This is the real action.',
    finishOpen: 'Open the bot',
    finishCopy: 'Copy invite link',
    finishCopied: 'Copied',
    finishFailed: 'Select and copy',
    tip: 'Tip',
    buttonsOnly: 'Buttons only. No swipe needed. Every step has a deep link, like /tutorial#step-3.',
    example: 'Example data',
    notReal: 'Example data · not a real account',
    noscript: 'All eight steps are shown below. Turn on JavaScript to use the Back and Next buttons.',
    steps: [
      {
        key: 'what', title: 'What PULSE is, in two lines.',
        text: 'PULSE is a private, read-only Discord bot that turns your Roblox play into clear cards. It reads public Roblox data and your own counted sessions; it never acts in Roblox.',
        tip: 'PULSE is free, opt-in and read-only. Your own numbers only.',
        art: `<div class="tut-art-card glass"><div class="tut-brand"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M2 17h7l3-9 5 18 4-12 2 3h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>PULSE</b></div><p class="tut-art-big">Your Roblox play.</p><p class="tut-art-line">As clear, private cards in Discord.</p><div class="tut-art-tags"><span class="example-tag">Example data</span><span class="tag tag--ghost">Read-only</span></div></div>`,
      },
      {
        key: 'invite', title: 'Add PULSE to your Discord server.',
        text: 'Press the invite button. Discord asks for six small permissions only: View Channel, Send Messages, Embed Links, Attach Files, Read History and Add Reactions (117824). That is the least-permission invite. For your own DMs only, use the user link on /dm instead: no server, no admin, 27 read commands, and /forget works in the bot DM.',
        tip: 'No server yet? Click the user link on /dm, add PULSE to your own account with the applications.commands scope only, and 27 read commands work in your DMs; /forget works in the bot DM. The other 17 write commands still need a server. PULSE never asks for Administrator, Manage Server or Kick.',
        art: `<div class="tut-art-card glass"><span class="tut-art-label">Add PULSE · permissions 117824</span><ul class="tut-perm"><li>View Channel</li><li>Send Messages</li><li>Embed Links</li><li>Attach Files</li><li>Read History</li><li>Add Reactions</li></ul><p class="tut-art-line"><b>Never Administrator.</b> No Manage Server. No Kick.</p><div class="tut-art-row"><span class="example-tag">Example data</span><span class="tut-drawn-btn" aria-hidden="true">Add to Discord</span></div></div>`,
      },
      {
        key: 'hub', title: 'Open your private HUB with /hub.',
        text: 'Type /hub in any channel where PULSE can reply. Your HUB is one phone-width card: a greeting, the time, game tiles with Jump in, friends who opted in and five quick buttons.',
        tip: 'Only you see your HUB. Jump in opens Roblox; PULSE never joins a game for you.',
        art: `<div class="tut-art-card tut-phone glass"><div class="tut-phone__top"><span class="mono">/hub</span><span class="tag tag--ghost">Private</span></div><p class="tut-art-big">Good evening, ExamplePlayer</p><p class="tut-art-line">Ready to play · local time 19:42</p><div class="tut-tiles"><div class="tut-tile"><b>Harbor Builder</b><span>12.4K playing</span><i class="tut-drawn-btn tut-drawn-btn--sm" aria-hidden="true">Jump in</i></div><div class="tut-tile"><b>Skyforge Tycoon</b><span>8.1K playing</span><i class="tut-drawn-btn tut-drawn-btn--sm" aria-hidden="true">Jump in</i></div></div><div class="tut-art-row"><span class="example-tag">Example data</span></div></div>`,
      },
      {
        key: 'count', title: 'Choose how PULSE counts your play.',
        text: 'Log it myself: you tell PULSE when you played. Or connect Roblox: PULSE counts each finished session of 2 minutes or more for you, and an open session stays “Not counted yet”.',
        tip: 'PULSE never sees your password. PULSE cannot see your inventory, Robux, trades, private messages or password.',
        art: `<div class="tut-choice-grid"><div class="tut-art-card glass"><span class="tut-choice-mark" aria-hidden="true">◊</span><b>Log it myself</b><p class="tut-art-line">You add the play yourself. Nothing to connect.</p></div><div class="tut-art-card glass tut-art-card--pick"><span class="tut-choice-mark" aria-hidden="true">✓</span><b>Connect Roblox</b><p class="tut-art-line">PULSE counts finished sessions for you. The cookie is encrypted and never shown.</p></div><div class="tut-art-lines"><p>PULSE never sees your password.</p><p>PULSE cannot see your inventory, Robux, trades, private messages or password.</p></div><div class="tut-art-row"><span class="example-tag">Example data</span></div></div>`,
      },
      {
        key: 'games', title: 'Pick a few games you play.',
        text: 'Choose the games you play most. PULSE then knows what to show first on your HUB and in your cards. Pick a few, not all of them.',
        tip: 'You can change your games at any time. Nothing is locked.',
        art: `<div class="tut-art-card glass"><span class="tut-art-label">Your games · pick a few</span><div class="tut-chip-wrap"><span class="tut-pick">Harbor Builder</span><span class="tut-pick">Skyforge Tycoon</span><span class="tut-pick">Neon Obby Rush</span><span class="tut-pick tut-pick--off">Mythic Rng</span><span class="tut-pick tut-pick--off">Pixel Kitchen</span></div><p class="tut-art-line">Five example games · about 20 minutes to try each.</p><div class="tut-art-row"><span class="example-tag">Example data</span></div></div>`,
      },
      {
        key: 'cards', title: 'Read your cards.',
        text: 'These are the cards you will use most: Today for counted play today, records for your bests, the heatmap for when you play, the shelf for your top games and radar for a new game pick.',
        tip: 'Every card names its time window in words. Gaps stay gaps; zero is a real zero.',
        art: `<div class="tut-cards-grid"><div class="tut-mini glass"><span class="tut-mini__k">Today</span><b>1h 40m</b><span class="tut-mini__s">Example data · not a real account</span></div><div class="tut-mini glass"><span class="tut-mini__k">Records</span><b>3h 10m</b><span class="tut-mini__s">Best day · 6 Dec · a new mark stays marked new for 7 days · Example data · not a real account</span></div><div class="tut-mini glass"><span class="tut-mini__k">Heatmap</span><b>Sat 20:00</b><span class="tut-mini__s">Busiest hour · Example data · not a real account</span></div><div class="tut-mini glass"><span class="tut-mini__k">Shelf</span><b>Harbor Builder</b><span class="tut-mini__s">Top game, 9h 20m · Example data · not a real account</span></div><div class="tut-mini glass"><span class="tut-mini__k">Radar</span><b>Tidepool Tactics</b><span class="tut-mini__s">New to you · Example data · not a real account</span></div></div><div class="tut-art-row"><span class="example-tag">Example data</span></div>`,
      },
      {
        key: 'pact', title: 'Play with a friend using a play pact.',
        text: 'A play pact is one card for two people. Both press join. Then the card shows only flags: on how many days this week you both played, and which game you both played when both turned game sharing on.',
        tip: 'Flags only. Never play time, never one person’s numbers, never a leaderboard. Either side can leave and the card deletes for both.',
        art: `<div class="tut-art-card glass"><div class="tut-mini__k">Play pact</div><p class="tut-art-big">ExamplePlayer + ExampleFriend</p><p class="tut-line-flag">You both played on 3 days this week.</p><p class="tut-line-flag">You both played Crossroads.</p><div class="tut-art-row"><span class="tut-drawn-btn" aria-hidden="true">Refresh</span><span class="tut-drawn-btn tut-drawn-btn--ghost" aria-hidden="true">Leave</span><span class="example-tag">Example data</span></div></div>`,
      },
      {
        key: 'alerts', title: 'Alerts and the Sunday recap.',
        text: 'Turn alerts on with /alerts. PULSE sends at most one DM a day: a watched game opened again, or a record or milestone passed. On Sunday comes your recap of the week.',
        tip: 'Quiet hours run 23:00–08:00 Berlin. Held cards are dropped, never sent late.',
        art: `<div class="tut-art-card glass"><div class="tut-phone__top"><span class="tut-mini__k">Sunday recap</span><span class="tag tag--ghost">Private DM</span></div><p class="tut-art-big">Your week · 5h 00m</p><p class="tut-art-line">5 active days · top game Harbor Builder · +50 minutes on last week.</p><ul class="tut-perm"><li>Quiet hours 23:00–08:00 Berlin</li><li>At most one DM a day</li></ul><div class="tut-art-row"><span class="example-tag">Example data</span></div></div>`,
      },
    ],
  },
  de: {
    eyebrow: 'TUTORIAL · ACHT SCHRITTE',
    title: 'Starte PULSE in acht einfachen Schritten.',
    lead: 'Vom „Ich habe diesen Bot noch nie gesehen“ bis zu deinem offenen HUB in Discord. Nutze Zurück und Weiter; jeder Schritt hat eine gezeichnete Beispielkarte und einen Tipp.',
    crumb: 'Tutorial',
    stepWord: 'Schritt',
    ofWord: 'von',
    back: 'Zurück',
    next: 'Weiter',
    skip: 'Tutorial überspringen',
    closed: 'Tutorial geschlossen. Lade die Seite neu, um es neu zu starten.',
    demoTitle: 'Probiere die vier Knöpfe',
    demoIntro: 'Beispielkarte. Drücke Start, Stopp, Bewerten oder Fertig in beliebiger Reihenfolge.',
    demoReset: 'Demo zurücksetzen',
    demoNote: 'Diese Demo ändert nur diese Karte. Sie ruft nie den Bot auf.',
    demoBtns: [['start', 'Start'], ['stop', 'Stopp'], ['rate', 'Bewerten'], ['done', 'Fertig']],
    finishTitle: 'Bereit für deinen eigenen HUB?',
    finishNote: 'Öffne den Bot oder kopiere den Einladungslink. Das ist die echte Aktion.',
    finishOpen: 'Bot öffnen',
    finishCopy: 'Einladungslink kopieren',
    finishCopied: 'Kopiert',
    finishFailed: 'Auswählen und kopieren',
    tip: 'Tipp',
    buttonsOnly: 'Nur Knöpfe. Kein Wischen nötig. Jeder Schritt hat einen Deep-Link, wie /de/tutorial#step-3.',
    example: 'Beispieldaten',
    notReal: 'Beispieldaten · kein echtes Konto',
    noscript: 'Alle acht Schritte stehen unten. Schalte JavaScript ein, um die Knöpfe Zurück und Weiter zu nutzen.',
    steps: [
      {
        key: 'what', title: 'Was PULSE ist, in zwei Zeilen.',
        text: 'PULSE ist ein privater Nur-Lese-Discord-Bot, der deine Roblox-Spielzeit in klare Karten fasst. Er liest öffentliche Roblox-Daten und deine eigenen gezählten Sitzungen; in Roblox handelt er nie.',
        tip: 'PULSE ist kostenlos, freiwillig und nur lesend. Nur deine eigenen Zahlen.',
        art: `<div class="tut-art-card glass"><div class="tut-brand"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M2 17h7l3-9 5 18 4-12 2 3h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>PULSE</b></div><p class="tut-art-big">Deine Roblox-Spielzeit.</p><p class="tut-art-line">Als klare, private Karten in Discord.</p><div class="tut-art-tags"><span class="example-tag">Beispieldaten</span><span class="tag tag--ghost">Nur Lesen</span></div></div>`,
      },
      {
        key: 'invite', title: 'Füge PULSE zu deinem Discord-Server hinzu.',
        text: 'Drücke auf die Einladung. Discord fragt nur nach sechs kleinen Rechten: Kanal sehen, Nachrichten senden, Embeds senden, Dateien anhängen, Verlauf lesen und Reaktionen hinzufügen (117824). Das ist die Einladung mit den wenigsten Rechten. Nur für deine eigenen DMs nutze stattdessen den Nutzerlink auf /dm: kein Server, kein Admin, 27 Lese-Befehle, und /forget funktioniert in der Bot-DM.',
        tip: 'Noch kein Server? Klick auf den Nutzerlink auf /dm, füge PULSE zu deinem eigenen Konto hinzu, nur mit dem applications.commands-Bereich, und 27 Lese-Befehle funktionieren in deinen DMs; /forget funktioniert in der Bot-DM. Die anderen 17 Schreib-Befehle brauchen weiter einen Server. PULSE fragt nie nach Administrator, Server verwalten oder Kick.',
        art: `<div class="tut-art-card glass"><span class="tut-art-label">PULSE hinzufügen · Rechte 117824</span><ul class="tut-perm"><li>Kanal sehen</li><li>Nachrichten senden</li><li>Embeds senden</li><li>Dateien anhängen</li><li>Verlauf lesen</li><li>Reaktionen hinzufügen</li></ul><p class="tut-art-line"><b>Nie Administrator.</b> Kein Server verwalten. Kein Kick.</p><div class="tut-art-row"><span class="example-tag">Beispieldaten</span><span class="tut-drawn-btn" aria-hidden="true">Zu Discord hinzufügen</span></div></div>`,
      },
      {
        key: 'hub', title: 'Öffne deinen privaten HUB mit /hub.',
        text: 'Tippe /hub in einen Kanal, in dem PULSE antworten darf. Dein HUB ist eine Karte in Handybreite: eine Begrüßung, die Uhrzeit, Spiele-Kacheln mit Jump in, Freunde, die zugestimmt haben, und fünf schnelle Knöpfe.',
        tip: 'Nur du siehst deinen HUB. Jump in öffnet Roblox; PULSE tritt keinem Spiel für dich bei.',
        art: `<div class="tut-art-card tut-phone glass"><div class="tut-phone__top"><span class="mono">/hub</span><span class="tag tag--ghost">Privat</span></div><p class="tut-art-big">Guten Abend, ExamplePlayer</p><p class="tut-art-line">Bereit zum Spielen · Ortszeit 19:42</p><div class="tut-tiles"><div class="tut-tile"><b>Harbor Builder</b><span>12.400 spielen</span><i class="tut-drawn-btn tut-drawn-btn--sm" aria-hidden="true">Jump in</i></div><div class="tut-tile"><b>Skyforge Tycoon</b><span>8.100 spielen</span><i class="tut-drawn-btn tut-drawn-btn--sm" aria-hidden="true">Jump in</i></div></div><div class="tut-art-row"><span class="example-tag">Beispieldaten</span></div></div>`,
      },
      {
        key: 'count', title: 'Wähle, wie PULSE deine Spielzeit zählt.',
        text: 'Selbst eintragen: Du sagst PULSE, wann du gespielt hast. Oder Roblox verbinden: PULSE zählt jede beendete Sitzung ab 2 Minuten für dich, und eine offene Sitzung bleibt „Noch nicht gezählt“.',
        tip: 'PULSE sieht dein Passwort nie. PULSE kann dein Inventar, deine Robux, Trades, privaten Nachrichten oder dein Passwort nicht sehen.',
        art: `<div class="tut-choice-grid"><div class="tut-art-card glass"><span class="tut-choice-mark" aria-hidden="true">◊</span><b>Selbst eintragen</b><p class="tut-art-line">Du trägst die Spielzeit selbst ein. Nichts zu verbinden.</p></div><div class="tut-art-card glass tut-art-card--pick"><span class="tut-choice-mark" aria-hidden="true">✓</span><b>Roblox verbinden</b><p class="tut-art-line">PULSE zählt beendete Sitzungen für dich. Das Cookie ist verschlüsselt und wird nie gezeigt.</p></div><div class="tut-art-lines"><p>PULSE sieht dein Passwort nie.</p><p>PULSE kann dein Inventar, deine Robux, Trades, privaten Nachrichten oder dein Passwort nicht sehen.</p></div><div class="tut-art-row"><span class="example-tag">Beispieldaten</span></div></div>`,
      },
      {
        key: 'games', title: 'Wähle ein paar Spiele, die du spielst.',
        text: 'Wähle die Spiele, die du am meisten spielst. PULSE weiß dann, was zuerst in deinem HUB und in deinen Karten stehen soll. Wähle ein paar, nicht alle.',
        tip: 'Du kannst deine Spiele jederzeit ändern. Nichts ist festgelegt.',
        art: `<div class="tut-art-card glass"><span class="tut-art-label">Deine Spiele · wähle ein paar</span><div class="tut-chip-wrap"><span class="tut-pick">Harbor Builder</span><span class="tut-pick">Skyforge Tycoon</span><span class="tut-pick">Neon Obby Rush</span><span class="tut-pick tut-pick--off">Mythic Rng</span><span class="tut-pick tut-pick--off">Pixel Kitchen</span></div><p class="tut-art-line">Fünf Beispielspiele · etwa 20 Minuten zum Ausprobieren.</p><div class="tut-art-row"><span class="example-tag">Beispieldaten</span></div></div>`,
      },
      {
        key: 'cards', title: 'Lies deine Karten.',
        text: 'Diese Karten nutzt du am meisten: Heute für die gezählte Spielzeit heute, Bestwerte für deine Rekorde, die Heatmap für deine Spielzeiten, das Regal für deine Top-Spiele und Radar für einen neuen Spieletipp.',
        tip: 'Jede Karte nennt ihr Zeitfenster in Worten. Lücken bleiben Lücken; null ist eine echte null.',
        art: `<div class="tut-cards-grid"><div class="tut-mini glass"><span class="tut-mini__k">Heute</span><b>1h 40m</b><span class="tut-mini__s">Beispieldaten · kein echtes Konto</span></div><div class="tut-mini glass"><span class="tut-mini__k">Bestwerte</span><b>3h 10m</b><span class="tut-mini__s">Bester Tag · 6. Dez · eine neue Marke bleibt 7 Tage neu · Beispieldaten · kein echtes Konto</span></div><div class="tut-mini glass"><span class="tut-mini__k">Heatmap</span><b>Sa 20:00</b><span class="tut-mini__s">Aktivste Stunde · Beispieldaten · kein echtes Konto</span></div><div class="tut-mini glass"><span class="tut-mini__k">Regal</span><b>Harbor Builder</b><span class="tut-mini__s">Top-Spiel, 9h 20m · Beispieldaten · kein echtes Konto</span></div><div class="tut-mini glass"><span class="tut-mini__k">Radar</span><b>Tidepool Tactics</b><span class="tut-mini__s">Neu für dich · Beispieldaten · kein echtes Konto</span></div></div><div class="tut-art-row"><span class="example-tag">Beispieldaten</span></div>`,
      },
      {
        key: 'pact', title: 'Spiele mit einem Freund über einen Spielpakt.',
        text: 'Ein Spielpakt ist eine Karte für zwei Personen. Beide drücken Beitreten. Dann zeigt die Karte nur Flags: an wie vielen Tagen dieser Woche ihr beide gespielt habt, und welches Spiel ihr beide gespielt habt, wenn beide das Teilen von Spielen eingeschaltet haben.',
        tip: 'Nur Flags. Nie Spielzeit, nie die Zahlen einer Person, nie eine Rangliste. Jede Seite kann gehen, dann wird die Karte für beide gelöscht.',
        art: `<div class="tut-art-card glass"><div class="tut-mini__k">Spielpakt</div><p class="tut-art-big">ExamplePlayer + ExampleFriend</p><p class="tut-line-flag">Ihr habt diese Woche an 3 Tagen gespielt.</p><p class="tut-line-flag">Ihr habt beide Crossroads gespielt.</p><div class="tut-art-row"><span class="tut-drawn-btn" aria-hidden="true">Aktualisieren</span><span class="tut-drawn-btn tut-drawn-btn--ghost" aria-hidden="true">Verlassen</span><span class="example-tag">Beispieldaten</span></div></div>`,
      },
      {
        key: 'alerts', title: 'Alarme und der Sonntagsrückblick.',
        text: 'Schalte Alarme mit /alerts ein. PULSE sendet höchstens eine DM am Tag: ein beobachtetes Spiel wurde wieder geöffnet, oder ein Bestwert oder Meilenstein wurde erreicht. Am Sonntag kommt dein Rückblick auf die Woche.',
        tip: 'Ruhezeiten laufen von 23:00 bis 08:00 Berliner Zeit. Zurückgehaltene Karten werden verworfen, nie später gesendet.',
        art: `<div class="tut-art-card glass"><div class="tut-phone__top"><span class="tut-mini__k">Sonntagsrückblick</span><span class="tag tag--ghost">Private DM</span></div><p class="tut-art-big">Deine Woche · 5h 00m</p><p class="tut-art-line">5 aktive Tage · Top-Spiel Harbor Builder · +50 Minuten zur letzten Woche.</p><ul class="tut-perm"><li>Ruhezeiten 23:00–08:00 Berlin</li><li>Höchstens eine DM am Tag</li></ul><div class="tut-art-row"><span class="example-tag">Beispieldaten</span></div></div>`,
      },
    ],
  },
};

function demoHtml(t) {
  return `<div class="tut-demo" data-tut-demo>
            <div class="tut-demo__head"><b>${esc(t.demoTitle)}</b><span class="example-tag">${esc(t.example)}</span></div>
            <div class="tut-demo__btns">${t.demoBtns.map(([id, label]) => `<button type="button" class="tut-demo__btn" data-demo-btn="${id}" aria-pressed="false">${esc(label)}</button>`).join('')}</div>
            <div class="tut-demo__card"><p class="tut-demo__out" data-demo-out role="status" aria-live="polite">${esc(t.demoIntro)}</p></div>
            <button type="button" class="tut-demo__reset" data-demo-reset>${esc(t.demoReset)}</button>
            <p class="tut-finish__note">${esc(t.demoNote)}</p>
          </div>`;
}

function finishHtml(t) {
  return `<div class="tut-finish" data-tut-finish>
            <b>${esc(t.finishTitle)}</b>
            <p class="tut-finish__note">${esc(t.finishNote)}</p>
            <div class="tut-finish__row">${inviteButton(t.finishOpen, 'btn btn--primary btn--sm')}<button type="button" class="btn btn--ghost btn--sm" data-copy="${att(CONFIG.inviteUrl)}" data-label="${att(t.finishCopy)}" data-copied="${att(t.finishCopied)}" data-failed="${att(t.finishFailed)}">${esc(t.finishCopy)}</button></div>
          </div>`;
}

export function tutorialPage(lang = 'en') {
  const de = lang === 'de';
  const t = COPY[de ? 'de' : 'en'];
  const meta = metaFor(de);
  const base = de ? '/de' : '';
  const chrome = de ? DE_CHROME : EN_CHROME;
  const total = t.steps.length;
  const stepsHtml = t.steps.map((s, i) => {
    const n = i + 1;
    return `<article class="tut-step" id="step-${n}" data-tut-step="${n}" aria-labelledby="step-${n}-title" tabindex="-1">
        <div class="tut-step__copy">
          <span class="tut-step__num">${esc(t.stepWord)} ${n} ${esc(t.ofWord)} ${total}</span>
          <h2 id="step-${n}-title">${esc(s.title)}</h2>
          <p class="tut-step__text">${esc(s.text)}</p>
          <p class="tut-tip"><b>${esc(t.tip)}</b> ${esc(s.tip)}</p>
        </div>
        <div class="tut-step__art" role="group" aria-label="${att(de ? 'Gezeichnetes Beispiel' : 'Drawn example')} ${n}">${s.art}${n === 6 ? demoHtml(t) : ''}${n === 8 ? finishHtml(t) : ''}</div>
      </article>`;
  }).join('\n      ');

  const extra = `<div class="tag-row"><span class="example-tag">${esc(t.example)}</span><span class="tag tag--ghost">${de ? '8 Schritte' : '8 steps'}</span><span class="tag tag--ghost">PULSE ${CONFIG.botVersion}</span></div>${trustNote(lang)}`;

  const body = `
${pageHero({
    eyebrow: t.eyebrow,
    title: t.title,
    lead: t.lead,
    crumbs: crumbs([[de ? 'Start' : 'Home', base + '/'], [t.crumb, base + '/tutorial']]),
    extra,
    titleAttrs: 'data-tut-return tabindex="-1"',
  })}

<section class="section section--tight tut-section" id="walk" aria-labelledby="walk-title">
  <div class="wrap">
    <h2 id="walk-title" class="sr-only">${esc(de ? 'Geführter Rundgang' : 'Guided walk')}</h2>
    <div class="tut-shell lg-glow" data-tutorial role="dialog" aria-modal="false" aria-labelledby="walk-title">
      <div class="tut-top">
        <div class="tut-progress">
          <span class="tut-progress__label" data-tut-count aria-live="polite">${esc(t.stepWord)} 1 ${esc(t.ofWord)} ${total}</span>
          <ol class="tut-progress__line" aria-hidden="true">
            ${Array.from({ length: total }, (_, i) => `<li data-tut-seg="${i + 1}"></li>`).join('')}
          </ol>
        </div>
        <a class="tut-skip" href="#tut-end" data-tut-skip>${esc(t.skip)}</a>
      </div>
      <p class="tut-hint">${esc(t.buttonsOnly)}</p>
      <div class="tut-steps">
      ${stepsHtml}
      </div>
      <div class="tut-controls" data-tut-controls hidden>
        <button type="button" class="btn btn--ghost tut-btn" data-tut-back><span class="arr" aria-hidden="true">←</span> ${esc(t.back)}</button>
        <button type="button" class="btn btn--primary tut-btn" data-tut-next>${esc(t.next)} <span class="arr" aria-hidden="true">→</span></button>
      </div>
      <noscript><p class="tut-noscript">${esc(t.noscript)}</p></noscript>
    </div>
    <p class="tut-closed" data-tut-closed hidden role="status">${esc(t.closed)}</p>
    <div class="tut-next-row" id="tut-end" tabindex="-1">
      ${inviteButton(de ? 'Zu Discord hinzufügen' : 'Add PULSE to Discord', 'btn btn--primary btn--lg')}
      <a class="btn btn--ghost btn--lg" href="${base}/hub">${de ? 'HUB öffnen' : 'Open the HUB'} <span class="arr" aria-hidden="true">→</span></a>
      <a class="link-arrow" href="${base}/setup">${de ? 'Einrichtung öffnen' : 'Open the setup guide'} <span class="arr" aria-hidden="true">→</span></a>
    </div>
    <p class="small muted mt-12">${de ? 'Alle Karten in diesem Tutorial sind feste Beispieldaten, kein echtes Konto. PULSE bleibt nur lesend.' : 'Every card in this tutorial is fixed example data, not a real account. PULSE stays read-only.'}</p>
  </div>
</section>`;

  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'tutorial', chrome, scripts: ['pulse.js'] });
}
