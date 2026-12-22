/* PULSE site v2.5.0 trust pages (imprint, privacy policy, terms, accessibility,
   what PULSE never does), the /demo command page (EN + DE), and the lean
   text-first layout for the trust set. Static, no external requests. */
import { CONFIG, SITE_VERSION, DE_PAGES, BOT_FACTS } from '../data.mjs';
import { esc, layout, pageMeta, pageHero, crumbs, chips, linkArrow, trustNote, ctaSection, EN_CHROME, DE_CHROME } from '../ui.mjs';
import { gActions } from '../cards3.mjs';

const UPDATED = '2026-12-22';
const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const EMAIL = CONFIG.imprint.email;

function imprintBlock(lang) {
  const de = lang === 'de';
  const im = CONFIG.imprint;
  const missing = im.toBeAdded || !im.name || !im.street || !im.postalCode || !im.city || !im.country || !im.responsibility;
  if (missing) {
    return `<div class="note-card" id="operator-details"><span class="example-tag">${de ? 'Noch offen' : 'Pending'}</span>
      <b>Operator details to be added before public listing</b>
      <p>${de
        ? 'Betreibername, Anschrift und Verantwortlichkeitszeile werden vor der öffentlichen Listung ergänzt. Sie stehen als ein einziger Block <code>imprint</code> in <code>site.config.json</code> und werden hier automatisch eingesetzt. Bis dahin gilt nur die unten stehende Kontaktadresse.'
        : 'Operator name, postal address and the responsibility line are added before public listing. They live as one single <code>imprint</code> block in <code>site.config.json</code> and fill this block automatically. Until then, only the contact address below applies.'}</p>
      <p><b>${de ? 'Kontakt' : 'Contact'}:</b> <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a></p>
    </div>`;
  }
  return `<div class="info-card" id="operator-details">
    <h2>${de ? 'Betreiberangaben' : 'Operator details'}</h2>
    <p><b>${esc(im.name)}</b><br>${esc(im.street)}<br>${esc(im.postalCode)} ${esc(im.city)}<br>${esc(im.country)}</p>
    <p><b>${de ? 'E-Mail' : 'Email'}:</b> <a href="mailto:${esc(im.email)}">${esc(im.email)}</a></p>
    <p>${esc(im.responsibility)}</p>
  </div>`;
}

/* ---------------------------------------------------------------- */
/* DEMO COMMAND (/commands/demo and /de/commands/demo)               */
/* ---------------------------------------------------------------- */
export function demoPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('commands-demo', de);
  const t = de ? {
    eyebrow: 'Demo-Befehl', title: 'Erst umsehen. /demo nutzt nur Beispieldaten.',
    lead: `/demo ist einer von ${BOT_FACTS.commands} Live-Befehlen in PULSE ${BOT_FACTS.version}. Er zeigt echte Kartenformate mit Beispieldaten, klar als „Beispieldaten“ beschriftet, bevor du irgendetwas verknüpfst. Kein Konto, kein Cookie, nichts gespeichert.`,
    crumbs: [['Start', '/de/'], ['Befehle', '/de/commands'], ['/demo', '/de/commands/demo']],
    cardTitle: 'Beispielkarte', chip: 'BEISPIELDATEN', name: 'Beispielspieler', band: 'Ruhig',
    rows: [['Heute', '1 Std. 40 Min.'], ['Serie', '12 Tage'], ['Wochenziel', '8 Std. · 2 Std. 10 Min. übrig'], ['Puls-Score', '77 von 100']],
    window: 'Fenster: letzte 7 Tage · Durchschnitt pro Tag: letzte 7 Tage 43 Min. · letzte 28 Tage 41 Min. Beispieldaten.',
    note: 'Nur Beispieldaten. /demo liest nie dein Roblox-Konto, dein Cookie oder gespeicherte Sitzungen, und nichts wird gespeichert.',
    stepsTitle: 'So nutzt du /demo',
    steps: [
      ['1', '/demo in Discord senden', 'In deinem Server oder per DM an PULSE. Kein Konto nötig.'],
      ['2', 'Karten ansehen', 'Pulse-Karte, Karte für letzte 7 Tage und eine Aktion wie „Diagramm“ – alles mit Beispieldaten.'],
      ['3', 'Erst dann verknüpfen', 'Wenn du weitermachen willst, folge den zwei Knöpfen der Beitrittsnachricht: Try it und Setup.'],
    ],
    more: 'Was /demo nicht tut',
    moreList: ['Es liest keine echten Roblox-Daten und kein Konto.', 'Es speichert nichts und ändert keine Einstellungen.', 'Es sendet keine Nachricht an andere und keine ungefragte DM.', 'Es zeigt keine Geldbeträge, keine Käufe und keine Werbung.'],
    next: `Alle ${BOT_FACTS.commands} Befehle ansehen`,
  } : {
    eyebrow: 'Demo command', title: 'Look around first. /demo uses example data only.',
    lead: `/demo is one of ${BOT_FACTS.commands} live commands in PULSE ${BOT_FACTS.version}. It shows real card layouts with example data, clearly labelled “Example data”, before you link anything. No account, no cookie, nothing saved.`,
    crumbs: [['Home', '/'], ['Commands', '/commands'], ['/demo', '/commands/demo']],
    cardTitle: 'Example card', chip: 'EXAMPLE DATA', name: 'ExamplePlayer', band: 'Steady',
    rows: [['Today', '1 h 40 min'], ['Streak', '12 days'], ['Weekly goal', '8 h · 2 h 10 min left'], ['Pulse Score', '77 of 100']],
    window: 'Window: last 7 days · average per day: last 7 days 43 min · last 28 days 41 min. Example data.',
    note: 'Example data only. /demo never reads your Roblox account, your cookie or stored sessions, and nothing is saved.',
    stepsTitle: 'How to use /demo',
    steps: [
      ['1', 'Send /demo in Discord', 'In your server or as a DM to PULSE. No account needed.'],
      ['2', 'Look at the cards', 'A Pulse card, a last 7 days card and one action such as “Chart” – all with example data.'],
      ['3', 'Link only if you want', 'If you want to continue, use the two buttons on the join welcome: Try it and Setup.'],
    ],
    more: 'What /demo does not do',
    moreList: ['It reads no real Roblox data and no account.', 'It stores nothing and changes no settings.', 'It sends nothing to other people and no DM you did not ask for.', 'It shows no money figures, no purchases and no ads.'],
    next: `See all ${BOT_FACTS.commands} commands`,
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead,
    crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${esc(t.chip)}</span><span class="tag tag--ghost">PULSE ${BOT_FACTS.version}</span><span class="tag tag--ghost">${BOT_FACTS.slotsUsed} ${de ? 'von' : 'of'} ${BOT_FACTS.slotsMax} ${de ? 'Befehlen' : 'commands'}</span></div>`,
  })}
<section class="section section--tight" aria-labelledby="demo-card-title">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${esc(t.cardTitle)} · ${esc(t.chip)}</span>
        <h2 id="demo-card-title">/demo</h2>
        <div class="g-card g-card--pulse" role="img" aria-label="${de ? 'Beispielkarte von /demo mit Beispieldaten: Beispielspieler, Puls-Score 77, 1 Std. 40 Min. heute, Serie 12 Tage.' : 'Example /demo card with example data: ExamplePlayer, Pulse Score 77, 1 h 40 min today, 12 day streak.'}">
          <div class="g-head"><span class="g-mark" aria-hidden="true">◈</span><b>PULSE</b><span class="tag">${esc(t.chip)}</span></div>
          <div class="g-title">${esc(t.name)} · ${esc(t.band)}</div>
          <div class="g-rows">${t.rows.map(([k, v]) => `<div class="g-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
          <div class="g-window">${esc(t.window)}</div>
          ${gActions(lang)}
          <p class="small muted">${esc(t.note)}</p>
        </div>
        <div class="chip-row">${chips(['/demo'], de ? 'Kopieren' : 'Copy')}</div>
        <p class="small muted">${de ? 'Beispieldaten. Keine echten Kontodaten.' : 'Example data. No real account data.'}</p>
      </div>
      <div class="stack" style="gap:14px">
        <span class="eyebrow">${de ? 'Drei Schritte' : 'Three steps'}</span>
        <h2>${esc(t.stepsTitle)}</h2>
        ${t.steps.map(([n, h, p]) => `<div class="info-card"><span class="example-tag">${n}</span><b>${esc(h)}</b><p>${esc(p)}</p></div>`).join('\n        ')}
        <div class="info-card">
          <h3>${esc(t.more)}</h3>
          <ul class="clean-list clean-list--x">${t.moreList.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        ${trustNote(lang)}
      </div>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap wrap--narrow">
    <div class="btn-row">${linkArrow(de ? '/de/commands' : '/commands', t.next)}${linkArrow(de ? '/de/tutorial#step-2' : '/tutorial#step-2', de ? 'Deine erste Minute im Tutorial' : 'Your first minute in the tutorial')}${linkArrow(de ? '/de/datenschutz' : '/privacy', de ? 'Datenschutz' : 'Privacy')}</div>
    ${trustNote(lang, ' trust-note--cta')}
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'commands-demo' });
}

/* ---------------------------------------------------------------- */
/* IMPRINT / IMPRESSUM                                               */
/* ---------------------------------------------------------------- */
export function imprintPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('imprint', de);
  const t = de ? {
    eyebrow: 'Impressum', title: 'Wer hinter PULSE steht.',
    lead: 'PULSE ist ein privater, werbefreier Nur-Lese-Roblox-Tracker für Discord. Diese Seite nennt den Betreiber, den Kontakt und die Verantwortlichkeit – in klaren Worten.',
    crumbs: [['Start', '/de/'], ['Impressum', '/de/impressum']],
    contactH: 'Kontakt',
    contactP: 'Fragen zu PULSE, zu gespeicherten Daten oder zu diesen Seiten gehen an:',
    anbieterH: 'Anbieter',
    anbieterP: 'PULSE wird als privates Projekt ohne Werbung und ohne Verkäufe betrieben. Es gibt kein Abo und keinen bezahlten Tarif.',
    respH: 'Verantwortlich für den Inhalt',
    respP: 'Die Verantwortlichkeitszeile steht im selben Betreiberblock wie Name und Anschrift und wird vor der öffentlichen Listung ergänzt.',
    osH: 'Streitbeilegung',
    osP: 'Die EU-Plattform zur Online-Streitbeilegung wurde am 20. Juli 2025 abgeschafft. Ein Link dorthin steht hier bewusst nicht.',
    note: 'Alle Kartenbeispiele auf dieser Website nutzen Beispieldaten.',
  } : {
    eyebrow: 'Imprint', title: 'Who stands behind PULSE.',
    lead: 'PULSE is a private, ad-free, read-only Roblox tracker for Discord. This page names the operator, the contact and the responsibility line – in plain words.',
    crumbs: [['Home', '/'], ['Imprint', '/imprint']],
    contactH: 'Contact',
    contactP: 'Questions about PULSE, stored data or these pages go to:',
    anbieterH: 'Provider',
    anbieterP: 'PULSE runs as a private project with no ads and no sales. There is no subscription and no paid tier.',
    respH: 'Responsible for the content',
    respP: 'The responsibility line sits in the same operator block as name and address and is added before public listing.',
    osH: 'Dispute resolution',
    osP: 'The EU online dispute resolution platform was abolished on 20 July 2025. This page deliberately links to neither it nor any other platform.',
    note: 'All card examples on this website use example data.',
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Impressum' : 'Imprint'}</span><span class="tag tag--ghost">${esc(SITE_VERSION)}</span></div>`,
  })}
<section class="section section--tight" aria-label="${de ? 'Betreiberangaben' : 'Operator details'}">
  <div class="wrap wrap--narrow">
    <div class="stack" style="gap:14px">
      ${imprintBlock(lang)}
      <div class="info-card">
        <h2>${esc(t.contactH)}</h2>
        <p>${esc(t.contactP)} <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a></p>
      </div>
      <div class="info-card">
        <h2>${esc(t.anbieterH)}</h2>
        <p>${esc(t.anbieterP)}</p>
      </div>
      <div class="info-card">
        <h2>${esc(t.respH)}</h2>
        <p>${esc(t.respP)}</p>
      </div>
      <div class="info-card">
        <h2>${esc(t.osH)}</h2>
        <p>${esc(t.osP)}</p>
      </div>
      ${trustNote(lang)}
      <p class="small muted">${esc(t.note)}</p>
    </div>
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'imprint' });
}

/* ---------------------------------------------------------------- */
/* PRIVACY POLICY / DATENSCHUTZ (replaces the old short page)        */
/* ---------------------------------------------------------------- */
const PRIVACY_ROWS = {
  en: [
    ['Roblox user id', 'Member record in the PULSE database', 'Until you delete it or unlink', 'You and the bot; never shown to other members'],
    ['Username', 'Member record', 'Until you delete it', 'You; friends only when you turn sharing on'],
    ['Display name', 'Member record', 'Until you delete it', 'You; friends only when you turn sharing on'],
    ['Plan, streak and goal numbers it recorded', 'Your tracking record and counted sessions', 'Raw sessions up to 12 months; summaries until you delete', 'You only; boards show numbers only if you opt in'],
    ['Saved tracking cookie', 'Encrypted vault (AES-256-GCM), separate from other data', 'Until /mydata removes it', 'Nobody can read it; never shown, logged or exported'],
    ['Alert settings', 'Member record', 'Until you change or delete them', 'You and the bot'],
    ['Language', 'Member record', 'Until you change it or delete it', 'You and the bot'],
  ],
  de: [
    ['Roblox-Benutzer-ID', 'Mitgliedsdatensatz in der PULSE-Datenbank', 'Bis du sie löschst oder trennst', 'Du und der Bot; nie für andere Mitglieder sichtbar'],
    ['Benutzername', 'Mitgliedsdatensatz', 'Bis du ihn löschst', 'Du; Freunde nur, wenn du Teilen einschaltest'],
    ['Anzeigename', 'Mitgliedsdatensatz', 'Bis du ihn löschst', 'Du; Freunde nur, wenn du Teilen einschaltest'],
    ['Plan-, Serien- und Zielzahlen, die PULSE aufgezeichnet hat', 'Dein Verfolgungsdatensatz und gezählte Sitzungen', 'Rohe Sitzungen bis 12 Monate; Zusammenfassungen bis du löschst', 'Nur du; Boards zeigen Zahlen nur mit deiner Zustimmung'],
    ['Gespeichertes Tracking-Cookie', 'Verschlüsselter Tresor (AES-256-GCM), getrennt von anderen Daten', 'Bis /mydata es entfernt', 'Niemand kann es lesen; nie gezeigt, protokolliert oder exportiert'],
    ['Alarm-Einstellungen', 'Mitgliedsdatensatz', 'Bis du sie änderst oder löschst', 'Du und der Bot'],
    ['Sprache', 'Mitgliedsdatensatz', 'Bis du sie änderst oder löschst', 'Du und der Bot'],
  ],
};

export function privacyPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('privacy', de);
  const rows = PRIVACY_ROWS[lang] || PRIVACY_ROWS.en;
  const t = de ? {
    eyebrow: 'Datenschutz', title: 'Was PULSE speichert. Und was nie.',
    lead: 'Diese Seite listet jedes gespeicherte Feld, wo es liegt, wie lange, wer es sieht und wie du es löschst. Kurz: PULSE liest nur und speichert nur, was es für deine eigenen Karten braucht.',
    crumbs: [['Start', '/de/'], ['Datenschutz', '/de/datenschutz']],
    hFields: 'Gespeicherte Felder',
    th: ['Feld', 'Wo es liegt', 'Wie lange', 'Wer es sieht'],
    nothingElse: 'Nichts anderes. Keine E-Mail-Adresse, keine Zahlungsdaten, keine Kontakte, keine Nachrichteninhalte, kein Standort, keine Werbe-ID.',
    hNever: 'Was PULSE nie sehen kann',
    neverLead: 'PULSE kann nie sehen:',
    never: ['Dein Roblox-Passwort', 'Dein Inventar', 'Deinen Robux-Kontostand', 'Deinen Handelsverlauf', 'Deine privaten Nachrichten'],
    neverAfter: 'PULSE fragt nie nach einem Passwort, hat kein Passwortfeld und kann keine Spielaktion ausführen: kein Kaufen, Handeln, Beitreten, Senden oder Freundschaften hinzufügen.',
    hSee: 'Wer was sieht',
    see: 'Du siehst alle deine Daten mit /mydata. Öffentliche Karten nutzen nur öffentliche Roblox-Daten. Von dir gespeicherte Zahlen sehen andere nur, wenn du das Teilen in /settings einschaltest; Freunde sehen Boards mit einem Wert und einem Zeitfenster, nie deine Live-Aktivität. Der wöchentliche Inhaber-Hinweis nennt keine Namen.',
    hCookie: 'Das Tracking-Cookie',
    cookie: 'Das Cookie ist optional und liegt verschlüsselt mit AES-256-GCM in einem eigenen Tresor. Es wird nur für den festen Präsenz-Abruf gesendet, nie angezeigt, nie protokolliert, nie exportiert – auch nicht in Fehlermeldungen. /mydata entfernt es jederzeit; alle anderen Karten funktionieren ohne.',
    hDelete: 'So löschst du alles',
    delete: ['/mydata listet deine gespeicherten Daten auf.', '/mydata remove-cookie löscht das Tracking-Cookie.', '/mydata export gibt pulse-data.json nur an dich aus.', '/mydata delete löscht alle deine Daten. Danach beginnt PULSE bei null.', 'PULSE vom Server entfernen stoppt jede neue Erfassung.'],
    hSite: 'Diese Website',
    site: 'Diese Website ist statisch. Sie setzt keine Cookies, lädt keine externen Schriften, keine Tracker und keine Analysedienste und hat kein Login. Alle Kartenbeispiele sind Beispieldaten. Der Hoster kann technische Zugriffsprotokolle für Sicherheit und Betrieb führen; PULSE wertet sie nicht für Tracking aus.',
    hAi: 'KI-Antworten',
    ai: '/ask sendet nur kompakte, verfolgte Fakten an den KI-Anbieter: nie das Cookie, Tokens, Dateipfade oder Daten anderer Mitglieder. Ohne KI fällt die Antwort auf Klartextdaten zurück.',
    hRights: 'Deine Rechte und Kontakt',
    rights: 'Auskunft, Export, Berichtigung und Löschung erledigst du selbst mit /mydata. Für alles andere schreib an',
    promise: 'Das Nur-Lese-Versprechen: PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu.',
    note: 'Beispieldaten: Alle Kartenbeispiele auf dieser Website nutzen Beispieldaten.',
  } : {
    eyebrow: 'Privacy policy', title: 'What PULSE stores. And what it never sees.',
    lead: 'This page lists every stored field, where it lives, how long it stays, who can see it and how to delete it. In short: PULSE only reads, and stores only what your own cards need.',
    crumbs: [['Home', '/'], ['Privacy', '/privacy']],
    hFields: 'Stored fields',
    th: ['Field', 'Where it lives', 'How long', 'Who can see it'],
    nothingElse: 'Nothing else. No email address, no payment data, no contacts, no message content, no location, no advertising id.',
    hNever: 'What PULSE can never see',
    neverLead: 'PULSE can never see:',
    never: ['No password', 'No inventory', 'No Robux balance', 'No trade history', 'No private messages'],
    neverAfter: 'PULSE never asks for a password, has no password field and can make no game action: no buying, trading, joining, sending or adding friends.',
    hSee: 'Who can see what',
    see: 'You see all your data with /mydata. Public cards use public Roblox data only. Numbers PULSE records for you are visible to others only if you turn sharing on in /settings; friends see boards with one metric and one window, never your live activity. The weekly owner note names no member.',
    hCookie: 'The tracking cookie',
    cookie: 'The cookie is optional and encrypted at rest with AES-256-GCM in its own vault. It is sent only for the fixed presence read and is never shown, logged or exported, not even in errors. /mydata removes it at any time; every other card works without it.',
    hDelete: 'How to delete it',
    delete: ['/mydata lists your stored data.', '/mydata remove-cookie removes the tracking cookie.', '/mydata export gives pulse-data.json to you only.', '/mydata delete deletes all your data. After that PULSE starts from zero.', 'Removing PULSE from your server stops all new collection.'],
    hSite: 'This website',
    site: 'This website is static. It sets no cookies, loads no external fonts, no trackers and no analytics, and has no login. Every card example is example data. The host can keep technical access logs for security and operation; PULSE does not use them for tracking.',
    hAi: 'AI answers',
    ai: '/ask sends compact tracked facts only to the AI provider: never the cookie, tokens, file paths or other members’ data. Without AI, the answer falls back to plain data.',
    hRights: 'Your rights and contact',
    rights: 'Access, export, correction and deletion are in your hands with /mydata. For anything else, write to',
    promise: 'The read-only promise: PULSE never buys, trades, joins games, sends messages or adds friends.',
    note: 'Example data: every card example on this website uses example data.',
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Stand' : 'Updated'} ${UPDATED}</span><span class="tag tag--ghost">${esc(SITE_VERSION)}</span></div>`,
  })}
<section class="section section--tight anchor-section" id="stored" aria-labelledby="stored-h">
  <div class="wrap wrap--narrow">
    <h2 id="stored-h">${esc(t.hFields)}</h2>
    <div class="pc-table-wrap mt-12">
      <table class="pc-table">
        <caption class="sr-only">${esc(t.hFields)}</caption>
        <thead><tr>${t.th.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="mt-12"><b>${esc(t.nothingElse)}</b></p>
    <p class="small muted mt-8">${esc(t.note)}</p>
  </div>
</section>
<section class="section section--tight anchor-section" id="promise" aria-labelledby="never-h">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">${de ? 'Klare Grenzen' : 'Clear limits'}</span>
      <h2 id="never-h" class="mt-8">${esc(t.hNever)}</h2>
      <p class="mt-8"><b>${esc(t.neverLead)}</b></p>
      <ul class="clean-list clean-list--x">${t.never.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="mt-12">${esc(t.neverAfter)}</p>
      <p class="mt-8">${esc(t.promise)}</p>
      <div class="mt-12">${linkArrow('/what-pulse-never-does', de ? 'Die sechs Versprechen' : 'The six promises')}</div>
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="see" aria-labelledby="see-h">
  <div class="wrap wrap--narrow">
    <div class="two-col">
      <div class="info-card"><h2 id="see-h">${esc(t.hSee)}</h2><p>${esc(t.see)}</p></div>
      <div class="info-card" id="cookie"><h2>${esc(t.hCookie)}</h2><p>${esc(t.cookie)}</p></div>
    </div>
    <div class="two-col mt-12">
      <div class="info-card" id="delete"><h2>${esc(t.hDelete)}</h2><ul class="clean-list clean-list--arrow">${t.delete.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="info-card"><h2>${esc(t.hSite)}</h2><p>${esc(t.site)}</p><h3 class="mt-12">${esc(t.hAi)}</h3><p>${esc(t.ai)}</p></div>
    </div>
    <div class="info-card mt-12" id="rights"><h2>${esc(t.hRights)}</h2><p>${esc(t.rights)} <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>.</p><div class="mt-8">${linkArrow(de ? '/de/my-data' : '/my-data', de ? 'Meine Daten' : 'My data')}</div></div>
    ${trustNote(lang)}
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'privacy' });
}

export function dePrivacy() { return privacyPage('de'); }

/* ---------------------------------------------------------------- */
/* TERMS / AGB                                                       */
/* ---------------------------------------------------------------- */
export function termsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('terms', de);
  const t = de ? {
    eyebrow: 'Nutzungsbedingungen', title: 'Kurz, klar und auf einen Bildschirm.',
    lead: 'Die Regeln für PULSE in einfachen Worten. Wenn du PULSE nutzt, gilt Folgendes.',
    crumbs: [['Start', '/de/'], ['AGB', '/de/agb']],
    blocks: [
      ['Kostenlos', 'PULSE ist kostenlos. Es gibt kein Abo, keinen bezahlten Tarif und keine Werbung.'],
      ['Keine Gewähr', 'PULSE wird „wie besehen“ bereitgestellt. Karten können ausfallen oder sich verzögern, und Zahlen hängen von Roblox und deinem eigenen Cookie ab. Pulse Score und Karten sind Spielgewohnheiten, kein Gesundheitsrat.'],
      ['Faire Nutzung', 'Du bist mindestens 16 Jahre alt, nutzt ein eigenes Konto und versuchst nicht, PULSE zu missbrauchen, zu stören oder umzubauen. Kein Spam, keine Belästigung. Bei Missbrauch kann der Zugang begrenzt werden.'],
      ['So hörst du auf', 'Entferne PULSE aus deinem Server oder schalte Alarme mit /alerts off aus. Eine DM kommt nur, wenn du sie angefordert hast.'],
      ['So löschst du deine Daten', '/mydata zeigt, was gespeichert ist, entfernt das Cookie, exportiert pulse-data.json oder löscht alles. Details stehen in der Datenschutzerklärung.'],
      ['Spielpakt-Daten', 'Ein Spielpakt speichert zwei Nutzer-IDs, die zwei Daten und die Flags. Verlassen oder /delete-my-data entfernt ihn.'],
      ['Änderungen', 'Wir aktualisieren diese Seite, wenn sich PULSE ändert. Es gilt die Fassung, die hier steht.'],
    ],
    links: [['Datenschutz', '/de/datenschutz'], ['Impressum', '/de/impressum'], ['Was PULSE nie tut', '/what-pulse-never-does']],
    note: 'Beispieldaten: Alle Kartenbeispiele auf dieser Website nutzen Beispieldaten.',
  } : {
    eyebrow: 'Terms of use', title: 'Short, plain and one screen long.',
    lead: 'The rules for PULSE in plain words. If you use PULSE, these apply.',
    crumbs: [['Home', '/'], ['Terms', '/terms']],
    blocks: [
      ['Free', 'PULSE is free to use. There is no subscription, no paid tier and no advertising.'],
      ['No warranty', 'PULSE is provided “as is”. Cards can fail or arrive late, and numbers depend on Roblox and on your own cookie. Pulse Score and cards describe play habits and are not health advice.'],
      ['Fair use', 'You are at least 16, use your own account, and do not abuse, disrupt or try to break PULSE. No spam, no harassment. Access can be limited if someone abuses it.'],
      ['How to stop', 'Remove PULSE from your server or turn alerts off with /alerts off. PULSE sends no DM unless you asked for it.'],
      ['How to delete data', '/mydata lists what is stored, removes your cookie, exports pulse-data.json or deletes everything. The privacy policy has the full list.'],
      ['Play pact data', 'A play pact stores two user ids, the two dates and the flags. Leave, or run /delete-my-data, and PULSE removes it.'],
      ['Changes', 'We update this page when PULSE changes. The version shown here applies.'],
    ],
    links: [['Privacy policy', '/privacy'], ['Imprint', '/imprint'], ['What PULSE never does', '/what-pulse-never-does'], ['Accessibility', '/accessibility']],
    note: 'Example data: every card example on this website uses example data.',
  };
  const hrefFor = (label, href) => {
    const deMap = { '/de/datenschutz': 'datenschutz', '/de/impressum': 'impressum', '/what-pulse-never-does': 'what-pulse-never-does' };
    return { label, href: de ? href : href, key: deMap[href] };
  };
  const links = t.links.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join(' · ');
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Stand' : 'Updated'} ${UPDATED}</span><span class="tag tag--ghost">${esc(SITE_VERSION)}</span></div>`,
  })}
<section class="section section--tight" aria-label="${de ? 'Bedingungen' : 'Terms'}">
  <div class="wrap wrap--narrow">
    <div class="grid grid--2">
      ${t.blocks.map(([h, p], i) => `<article class="info-card"><span class="example-tag">${String(i + 1).padStart(2, '0')}</span><h2>${esc(h)}</h2><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
    <p class="mt-16 small muted">${links}</p>
    <p class="small muted">${esc(t.note)}</p>
    ${trustNote(lang)}
  </div>
</section>
${ctaSection(lang)}
`;
  void hrefFor;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'terms' });
}

/* ---------------------------------------------------------------- */
/* ACCESSIBILITY (EN)                                                */
/* ---------------------------------------------------------------- */
export function accessibilityPage() {
  const meta = pageMeta('accessibility');
  const tested = [
    ['Keyboard walkthrough', 'Every page was walked with Tab, Shift+Tab, Enter, Space and Escape. Skip link comes first, focus is always visible with a 3 px ring and halo, Ctrl K or / jumps to command search, Escape clears it, and no focus trap exists.'],
    ['150% text zoom', 'Main pages were checked at 150% text size at 390 px and desktop width: no sideways page scroll, and wide tables scroll inside their own box.'],
    ['Contrast of main pages', 'Body text, buttons, links, tags and focus rings on the navy glass were measured against a 4.5:1 target for normal text. Decorative lines and disabled states are exempt.'],
    ['Reduced motion', 'With prefers-reduced-motion set, the live background stands still, transitions and reveal motion are off, and no animation keeps running.'],
    ['390 px first', 'Layouts were built at 390 px first and checked at 320, 360, 375, 390 and 430 px without sideways scroll.'],
    ['Structure', 'One main landmark per page, one h1, labelled navigation and sections, alt text on every image, and example cards labelled as example data.'],
  ];
  const notTested = [
    'No audit by an external accessibility body and no formal WCAG conformance test.',
    'No session with a real screen reader (NVDA, JAWS, VoiceOver, TalkBack). ARIA labels exist, but they were not heard in a screen reader.',
    'No 200% or 400% reflow test (WCAG 1.4.10 reflow) beyond the 150% text check.',
    'No Windows High Contrast or forced-colours mode check.',
    'No user testing with disabled people.',
    'Discord itself, where commands and cards appear, is not built by PULSE and was not tested here.',
    'No audio or video content exists on this site, so captions and audio description do not apply.',
  ];
  const body = `
${pageHero({
    eyebrow: 'Accessibility', title: 'Tested. Not claimed.',
    lead: 'PULSE is aiming for WCAG 2.1 AA. The current reference is EN 301 549 v3.2.1, the European standard that maps to WCAG 2.1 AA. We do not claim full conformance: below is what was tested, and what was not.',
    crumbs: crumbs([['Home', '/'], ['Accessibility', '/accessibility']]),
    extra: `<div class="tag-row"><span class="tag">Aiming for WCAG 2.1 AA</span><span class="tag tag--ghost">EN 301 549 v3.2.1</span><span class="tag tag--ghost">Checked ${UPDATED}</span></div>`,
  })}
<section class="section section--tight" aria-labelledby="tested-h">
  <div class="wrap wrap--narrow">
    <h2 id="tested-h">${'What was tested'}</h2>
    <div class="grid grid--2 mt-12">
      ${tested.map(([h, p]) => `<article class="info-card"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section section--tight" aria-labelledby="not-h">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Open gaps</span>
      <h2 id="not-h" class="mt-8">What was not tested</h2>
      <ul class="clean-list clean-list--x mt-12">${notTested.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="mt-12">Found a barrier? Open an issue on <a href="${esc(CONFIG.issuesUrl)}" target="_blank" rel="noopener">GitHub</a> ↗ or write to <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>. We read every report.</p>
      <p class="small muted mt-8">Example data: every card example on this website uses example data.</p>
      ${trustNote('en')}
    </div>
  </div>
</section>
${ctaSection('en')}
`;
  return layout(meta, { body, activeKey: 'accessibility' });
}

/* ---------------------------------------------------------------- */
/* WHAT PULSE NEVER DOES (EN, six lines, drawn glyphs)               */
/* ---------------------------------------------------------------- */
export function neverPage() {
  const meta = pageMeta('what-pulse-never-does');
  const lines = [
    ['↑', 'Never joins your game.', 'No game launch, no join, no play action on Roblox.'],
    ['◊', 'Never buys, trades or sends messages.', 'No Robux spending, no trades, no messages sent from your account.'],
    ['●', 'Never adds friends.', 'No friend requests, no follows, no Roblox social actions.'],
    ['◎', 'Never shows one person’s live activity to another.', 'Live presence is yours alone. Friends see only numbers you choose to share.'],
    ['■', 'Never sells data.', 'Your data is not sold, rented or traded. No data brokers, no advertisers.'],
    ['≡', 'No ads.', 'No advertising, no sponsored cards, no affiliate links, no tracking pixels.'],
  ];
  const body = `
${pageHero({
    eyebrow: 'The promise', title: 'What PULSE never does.',
    lead: 'Six lines that hold in every version. PULSE reads Roblox data to build your own cards, and does nothing else.',
    crumbs: crumbs([['Home', '/'], ['What PULSE never does', '/what-pulse-never-does']]),
    extra: `<div class="tag-row"><span class="tag">Six lines</span><span class="tag tag--ghost">Read-only by design</span></div>`,
  })}
<section class="section section--tight" aria-label="Six promises">
  <div class="wrap wrap--narrow">
    <ol class="never-list">
      ${lines.map(([g, line, sub]) => `<li class="never-item"><span class="glyph" aria-hidden="true">${esc(g)}</span><div><b>${esc(line)}</b><p class="small muted">${esc(sub)}</p></div></li>`).join('\n      ')}
    </ol>
    <div class="btn-row mt-16">${linkArrow('/privacy', 'Read the privacy policy')}${linkArrow('/terms', 'Terms in plain words')}${linkArrow('/commands/demo', 'See /demo with example data')}</div>
    ${trustNote('en')}
    <p class="small muted mt-8">Example data: every card example on this website uses example data.</p>
  </div>
</section>
${ctaSection('en')}
`;
  return layout(meta, { body, activeKey: 'what-pulse-never-does' });
}

export const deDemo = () => demoPage('de');
export const deImprint = () => imprintPage('de');
export const deTerms = () => termsPage('de');
