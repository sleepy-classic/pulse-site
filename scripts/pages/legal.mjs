/* PULSE site 4.7.0 legal pages: imprint and privacy (EN + DE).
   Imprint keeps an honest placeholder guard; privacy uses the five retention numbers
   from scripts/retention.mjs, which mirror bot src/retention.js at PULSE 2.48.0. */
import { CONFIG, SITE_VERSION, DE_PAGES, BOT_FACTS } from '../data.mjs';
import { RETENTION } from '../retention.mjs';
import { esc, layout, pageMeta, pageHero, crumbs, linkArrow, trustNote, ctaSection, EN_CHROME, DE_CHROME } from '../ui.mjs';

const UPDATED = '2026-12-23';
const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const EMAIL = CONFIG.imprint.email;

const IMPRINT_FIELDS = ['name', 'street', 'postalCode', 'city', 'country', 'responsibility'];
const PLACEHOLDER_RE = /\b(todo|tbd|platzhalter|muster|mustermann|musterfirma|beispiel|sample|example|test|unknown|unbekannt|n\/a|xxx+|noch offen|pending|not yet|noch nicht|eintragen|einzutragen|erg(?:ä|ae)nzt|folgt)\b/i;

/* Build guard for the imprint. The current config is allowed to be pending, but only with
   empty detail fields. As soon as it is marked real, every field must be filled and none
   may look like a placeholder. Placeholder data with toBeAdded true is also an error. */
export function imprintGuardErrors(im = CONFIG.imprint) {
  const errors = [];
  if (!im || typeof im !== 'object') return ['imprint config is missing'];
  if (typeof im.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(im.email)) errors.push('imprint email is missing or not an email address');
  const val = (k) => (typeof im[k] === 'string' ? im[k].trim() : '');
  const filled = IMPRINT_FIELDS.filter((k) => val(k).length > 0);
  const empty = IMPRINT_FIELDS.filter((k) => val(k).length === 0);
  if (im.toBeAdded === true) {
    if (filled.length) errors.push('imprint is marked toBeAdded but has operator data: ' + filled.join(', '));
  } else {
    if (empty.length) errors.push('imprint is marked real but misses: ' + empty.join(', '));
    for (const k of IMPRINT_FIELDS) {
      const v = val(k);
      if (v && (v === '-' || v === '–' || PLACEHOLDER_RE.test(v))) errors.push(`imprint field ${k} looks like a placeholder: "${v.slice(0, 40)}"`);
    }
    if (im.taxId !== undefined && im.taxId !== null && String(im.taxId).trim() !== '') {
      const t = String(im.taxId).trim();
      if (t === '-' || t === '–' || PLACEHOLDER_RE.test(t)) errors.push('imprint taxId looks like a placeholder');
    }
  }
  return errors;
}

function imprintBlock(lang) {
  const de = lang === 'de';
  const im = CONFIG.imprint;
  const errors = imprintGuardErrors(im);
  if (errors.length) throw new Error('Imprint guard failed: ' + errors.join('; '));
  if (im.toBeAdded) {
    return `<div class="note-card" id="operator-details" data-imprint-pending="true">
      <span class="example-tag">${de ? 'Noch nicht eingetragen' : 'Not yet filled in'}</span>
      <b>${de ? 'Betreiberangaben noch nicht eingetragen' : 'Operator details not yet filled in'}</b>
      <p>${de
        ? 'Dies ist ein klar markierter Platzhalter, kein echter Betreiber. Name, Anschrift, Steuerangaben (falls nötig) und Verantwortlichkeitszeile sind noch unbekannt und werden hier nicht erfunden. Sie stehen als ein einziger Block <code>imprint</code> in <code>site.config.json</code> und erscheinen automatisch, sobald sie echt sind. Der Build schlägt fehl, wenn ein Platzhalter je als echt ausgeliefert wird.'
        : 'This is a clearly marked placeholder, not a real operator. The operator name, postal address, tax details (if any) and responsibility line are not known yet and are not invented here. They live as one single <code>imprint</code> block in <code>site.config.json</code> and fill this page automatically once they are real. The build fails if a placeholder is ever shipped as if it were real.'}</p>
      <p>${de
        ? 'Bis dahin gilt nur die unten stehende Kontaktadresse. Für Datenschutzanfragen gilt dieselbe Adresse.'
        : 'Until then, only the contact address below applies. The same address handles privacy requests.'}</p>
      <p><b>${de ? 'Kontakt' : 'Contact'}:</b> <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a></p>
    </div>`;
  }
  return `<div class="info-card" id="operator-details" data-imprint-real="true">
    <h2>${de ? 'Betreiberangaben' : 'Operator details'}</h2>
    <p><b>${esc(im.name)}</b><br>${esc(im.street)}<br>${esc(im.postalCode)} ${esc(im.city)}<br>${esc(im.country)}</p>
    <p><b>${de ? 'E-Mail' : 'Email'}:</b> <a href="mailto:${esc(im.email)}">${esc(im.email)}</a></p>
    <p>${esc(im.responsibility)}</p>
    ${im.taxId && String(im.taxId).trim() ? `<p>${de ? 'Umsatzsteuer-Identifikationsnummer' : 'VAT identification number'}: ${esc(String(im.taxId).trim())}</p>` : ''}
  </div>`;
}

/* ---------------------------------------------------------------- */
/* IMPRINT / IMPRESSUM                                               */
/* ---------------------------------------------------------------- */
export function imprintPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('imprint', de);
  const pending = CONFIG.imprint.toBeAdded === true;
  const t = de ? {
    eyebrow: 'Impressum', title: 'Wer hinter PULSE steht.',
    lead: 'PULSE ist ein privater, werbefreier Nur-Lese-Roblox-Tracker für Discord. Diese Seite nennt den Kontakt und den Stand der Betreiberangaben – in klaren Worten.',
    crumbs: [['Start', '/de/'], ['Impressum', '/de/impressum']],
    contactH: 'Kontakt',
    contactP: 'Fragen zu PULSE, zu gespeicherten Daten oder zu diesen Seiten gehen an:',
    anbieterH: 'Anbieter',
    anbieterP: 'PULSE läuft als privates Projekt ohne Werbung und ohne Verkäufe. Es gibt kein Abo und keinen bezahlten Tarif.',
    respH: 'Verantwortlich für den Inhalt',
    respP: pending
      ? 'Die Verantwortlichkeitszeile steht im selben Betreiberblock wie Name und Anschrift und fehlt noch. Sie wird nicht geraten und nicht erfunden.'
      : 'Die Verantwortlichkeitszeile steht im Betreiberblock oben.',
    osH: 'Streitbeilegung',
    osP: 'Die EU-Plattform zur Online-Streitbeilegung wurde am 20. Juli 2025 abgeschafft. Ein Link dorthin steht hier bewusst nicht.',
    note: 'Alle Kartenbeispiele auf dieser Website nutzen Beispieldaten.',
  } : {
    eyebrow: 'Imprint', title: 'Who stands behind PULSE.',
    lead: 'PULSE is a private, ad-free, read-only Roblox tracker for Discord. This page names the contact and the current state of the operator details – in plain words.',
    crumbs: [['Home', '/'], ['Imprint', '/imprint']],
    contactH: 'Contact',
    contactP: 'Questions about PULSE, stored data or these pages go to:',
    anbieterH: 'Provider',
    anbieterP: 'PULSE runs as a private project with no ads and no sales. There is no subscription and no paid tier.',
    respH: 'Responsible for the content',
    respP: pending
      ? 'The responsibility line sits in the same operator block as name and address and is still missing. It is not guessed and not invented.'
      : 'The responsibility line sits in the operator block above.',
    osH: 'Dispute resolution',
    osP: 'The EU online dispute resolution platform was abolished on 20 July 2025. This page deliberately links to neither it nor any other platform.',
    note: 'All card examples on this website use example data.',
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Impressum' : 'Imprint'}</span><span class="tag tag--ghost">${esc(SITE_VERSION)}</span>${pending ? `<span class="tag tag--ghost" data-imprint-status="pending">${de ? 'Betreiberangaben offen' : 'Operator details pending'}</span>` : ''}</div>`,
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
      <p class="small muted"><a href="${de ? '/de/datenschutz' : '/privacy'}">${de ? 'Datenschutzerklärung lesen' : 'Read the privacy policy'}</a> · ${esc(t.note)}</p>
    </div>
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'imprint' });
}

/* ---------------------------------------------------------------- */
/* PRIVACY POLICY / DATENSCHUTZ (bot 2.48.0, site 4.10.0)             */
/* ---------------------------------------------------------------- */
const R = RETENTION;
const PRIVACY_ROWS = {
  en: [
    { key: 'rawSessionMonths', data: 'Raw sessions', purpose: 'Counted sessions of 2 minutes or more, quick looks and the play times behind your own cards.', retention: `${R.rawSessionMonths} months` },
    { key: 'rawPlayDays', data: 'Play rows', purpose: 'Daily totals and records built from finished sessions, so your week, streak and best days stay honest.', retention: `${R.rawPlayDays} days` },
    { key: 'usageDays', data: 'Usage events', purpose: 'Five command events for reliability and error counts. No message text is stored.', retention: `${R.usageDays} days` },
    { key: 'tombstoneHours', data: 'Deletion tombstones', purpose: 'A one-way deletion key that stops old backups from bringing deleted data back.', retention: `${R.tombstoneHours} hours` },
    { key: 'exportHours', data: 'Exports', purpose: 'The pulse-data.json file you ask for with /export. It is deleted after one hour.', retention: `${R.exportHours} hour` },
  ],
  de: [
    { key: 'rawSessionMonths', data: 'Rohe Sitzungen', purpose: 'Gezählte Sitzungen ab 2 Minuten, kurze Blicke und die Spielzeiten hinter deinen eigenen Karten.', retention: `${R.rawSessionMonths} Monate` },
    { key: 'rawPlayDays', data: 'Spielzeilen', purpose: 'Tagessummen und Bestwerte aus beendeten Sitzungen, damit Woche, Serie und beste Tage ehrlich bleiben.', retention: `${R.rawPlayDays} Tage` },
    { key: 'usageDays', data: 'Nutzungsereignisse', purpose: 'Fünf Befehlsereignisse für Zuverlässigkeit und Fehlerzahlen. Nachrichtentexte werden nicht gespeichert.', retention: `${R.usageDays} Tage` },
    { key: 'tombstoneHours', data: 'Lösch-Tombstones', purpose: 'Ein Einwegschlüssel, der verhindert, dass alte Sicherungen gelöschte Daten zurückbringen.', retention: `${R.tombstoneHours} Stunden` },
    { key: 'exportHours', data: 'Exporte', purpose: 'Die Datei pulse-data.json, die du mit /export anforderst, wird nach einer Stunde gelöscht.', retention: `${R.exportHours} Stunde` },
  ],
};

export function privacyPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('privacy', de);
  const rows = PRIVACY_ROWS[lang] || PRIVACY_ROWS.en;
  const t = de ? {
    eyebrow: 'Datenschutz', title: 'Was PULSE speichert. Und was nie.',
    lead: 'Diese Datenschutzerklärung sagt in kurzen Sätzen, wer verantwortlich ist, was PULSE speichert und wie lange, welche Dienste außerhalb Daten erhalten, was PULSE nie sieht, auf welcher Rechtsgrundlage es handelt, welche Rechte du hast und wie du mit /forget alles löschst.',
    crumbs: [['Start', '/de/'], ['Datenschutz', '/de/datenschutz']],
    changedTag: 'Aktueller Bot 2.48.0',
    changedH: 'Diese Seite gilt für Bot 2.48.0',
    changedP: 'Diese Seite gilt für Bot 2.48.0 (Commit 4a1c126, 1216 Tests in 114 Testdateien). /privacy und /forget bleiben unter diesem Bot live, mit genau diesen Fristen.',
    hController: '1. Wer verantwortlich ist',
    controllerH: 'Verantwortlicher',
    controllerP: `Verantwortlich für PULSE ist der Betreiber dieses privaten Projekts. Die Betreiberangaben im <a href="/de/impressum">Impressum</a> sind noch nicht eingetragen und werden dort klar als offen markiert. Bis dahin erreichst du den Verantwortlichen unter`,
    hostH: 'Hoster als Auftragsverarbeiter',
    hostP: 'Der Bot läuft bei Bot-Hosting.net (Frankreich) als Auftragsverarbeiter nach dessen Auftragsverarbeitungsvertrag. Der Edge-Proxy führt keine Zugriffsprotokolle. Bot-Hosting.net bewahrt Sicherheitsprotokolle 12 Monate auf und die IP-Adressen, mit denen der Bot-Host sich verbindet, 90 Tage. Diese Website ist statisch und liegt bei Freebuff; sie setzt keine Cookies und keine Tracker.',
    hStored: '2. Was gespeichert wird',
    th: ['Daten', 'Zweck', 'Dauer'],
    storedLead: 'Fünf Zeilen, eine pro Datum, mit Zweck und Dauer nebeneinander. Die Zahlen stammen aus derselben Tabelle wie im Bot.',
    storedNote: 'Profil-Einstellungen, Sprache und die Roblox-Verknüpfung bleiben, bis du sie änderst oder /forget ausführst. Das gespeicherte Roblox-Cookie ist mit AES-256-GCM verschlüsselt und wird von /mydata oder /forget entfernt. Es wird nur beim festen Präsenz-Abruf an Roblox gesendet und nie gezeigt, protokolliert oder exportiert.',
    hOutside: 'Dienste außerhalb, die Daten erhalten',
    outsideLead: 'PULSE nutzt diese Dienste außerhalb. Jede Zeile sagt, was der Dienst erhält und wie lange die Daten aufbewahrt werden.',
    outsideIds: ['roblox', 'discord', 'host', 'nvidia', 'gemini', 'keyless'],
    outside: [
      ['Roblox', 'PULSE sendet Roblox den festen Präsenz-Abruf mit dem Cookie des Betreibers und öffentliche Profil-, Spiel- und News-Abrufe ohne Cookie. PULSE hält rohe Sitzungen 24 Monate und rohe Spielzeilen 365 Tage; für die Aufbewahrung bei Roblox gelten Roblox\' eigene Regeln.'],
      ['Discord', 'Discord erhält jeden Befehl, jede Karte, jeden Alarm und jeden Knopfdruck sowie den Bot-Token für das Gateway. PULSE hält deine Discord-IDs in deinen gespeicherten Daten, bis du sie löschst oder /forget ausführst, Nutzungsereignisse 30 Tage, Lösch-Tombstones 24 Stunden und Exportdateien 1 Stunde; für Discords eigene Aufbewahrung gelten Discords Regeln.'],
      ['Bot-Hosting.net', 'Bot-Hosting.net betreibt den Bot und speichert die lokale Zustandsdatei und die geheimen Felder (Discord-Token, Roblox-Cookie und KI-Schlüssel). PULSE-Daten folgen denselben Fristen (Sitzungen 24 Monate, Spielzeilen 365 Tage, Nutzungsereignisse 30 Tage, Tombstones 24 Stunden, Exporte 1 Stunde), und der Hoster bewahrt Sicherheitsprotokolle 12 Monate und Host-IP-Adressen 90 Tage auf, wie Abschnitt 1 sagt.'],
      ['NVIDIA', 'NVIDIA erhält den kurzen Prompt für /ask, /review, den Wochenrückblick oder eine KI-Zusammenfassung: kompakte verfolgte Fakten oder öffentlichen News-Text, nie das Roblox-Cookie, Discord-Tokens, Geheimnisse, Dateipfade oder Daten anderer Mitglieder. PULSE hält identische Antworten 10 Minuten im Cache und schreibt keinen Prompt und keine Antwort in Info-Protokolle; die Aufbewahrung bei NVIDIA steht nicht im Bot-Repo.'],
      ['Google Gemini', 'Google Gemini erhält denselben kurzen Prompt nur, wenn NVIDIA nicht gesetzt ist oder nicht antwortet, nach derselben Regel: kompakte Fakten oder öffentlicher News-Text, nie Cookie, Tokens, Geheimnisse, Dateipfade oder Daten anderer Mitglieder. PULSE hält identische Antworten 10 Minuten im Cache und schreibt keinen Prompt und keine Antwort in Info-Protokolle; die Aufbewahrung bei Google steht nicht im Bot-Repo.'],
      ['Pollinations (schlüsselfreier Endpunkt)', 'Der schlüsselfreie Endpunkt text.pollinations.ai (Pollinations) erhält denselben kurzen Prompt, wenn NVIDIA und Gemini nicht gesetzt sind oder nicht antworten, ohne API-Schlüssel. PULSE hält identische Antworten 10 Minuten im Cache und schreibt keinen Prompt und keine Antwort in Info-Protokolle; die Aufbewahrung bei Pollinations steht nicht im Bot-Repo.'],
    ],
    hNever: '3. Was PULSE nie sieht',
    neverLead: 'PULSE sieht nie:',
    never: ['Nachrichteninhalte', 'Mitgliederlisten', 'Dein Roblox-Passwort', 'Den Discord-Token', 'Tracking-Cookies – es gibt keine', 'Werbung – es gibt keine'],
    neverAfter: 'PULSE ist nicht anonym: Deine Discord- und Roblox-Kennung sind nötig, damit deine Karten dir gehören. PULSE fragt nie nach einem Passwort, hat kein Passwortfeld und kann keine Spielaktion ausführen: kein Kaufen, Handeln, Beitreten, Senden oder Freundschaften hinzufügen.',
    promise: 'Das Nur-Lese-Versprechen: PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Nachrichten und fügt keine Freunde hinzu.',
    hLegal: '4. Rechtsgrundlagen',
    legalLead: 'Ein klarer Satz pro Zweck, ohne Juristenstapel.',
    legal: [
      ['Spielverfolgung und Karten', 'PULSE speichert deine Sitzungen und Spielzeilen, weil du deine Karten und Statistiken angefordert hast; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (der angeforderte Dienst).'],
      ['Gespeichertes Roblox-Cookie', 'PULSE speichert dein Cookie verschlüsselt für die Spielzeit, weil du es selbst hinzugefügt hast; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (der angeforderte Dienst).'],
      ['Nutzungsereignisse', 'PULSE hält fünf Befehlsereignisse 30 Tage lang, um den Bot funktionsfähig und sicher zu halten; Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren Dienst).'],
      ['Lösch-Tombstones', 'PULSE hält 24 Stunden lang einen Einwegschlüssel, damit alte Sicherungen gelöschte Daten nicht zurückbringen; Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO (Erfüllung deines Löschrechts nach Art. 17).'],
      ['Exporte', 'PULSE erstellt pulse-data.json nur auf deinen Druck auf /export und löscht die Datei nach einer Stunde; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (der angeforderte Dienst).'],
      ['Sicherheitsprotokolle des Hosters', 'Bot-Hosting.net hält Sicherheitsprotokolle 12 Monate und Host-IP-Adressen 90 Tage lang, um den Dienst zu schützen; Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Sicherheit und Missbrauchsschutz).'],
      ['KI-Antworten (/ask)', 'PULSE sendet nur auf deine Frage kompakte, verfolgte Fakten an den KI-Anbieter, nie das Cookie oder Tokens; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (der angeforderte Dienst).'],
    ],
    hRights: '5. Deine Rechte',
    rights: `Auskunft, Berichtigung und Löschung: Mit <a href="/de/datenschutz#stored">/privacy</a> und /mydata siehst du, was gespeichert ist. Einstellungen berichtigst du in /settings, deine Daten exportierst du mit /export, und mit /forget in einer DM löschst du sie. Für jede andere Auskunfts-, Berichtigungs- oder Löschungsanfrage schreib an`,
    complaint: 'Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren.',
    hObjection: 'Widerspruch (Art. 21 Abs. 4 DSGVO)',
    objection: `Soweit die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht (Nutzungsereignisse und Sicherheitsprotokolle des Hosters), kannst du jederzeit widersprechen. So nutzt du es: Schreib an <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a> mit dem Wort „Widerspruch“; PULSE stellt diese Verarbeitung ein, es sei denn, es gibt zwingende Gründe.`,
    hDelete: 'So löschst du deine Daten mit /forget',
    deleteTag: 'Ein Bestätigungsknopf',
    deleteSteps: [
      ['/forget in einer DM senden', 'Schick /forget in einer DM an PULSE. /forget bleibt in Bot 2.48.0 live.'],
      ['Einmal bestätigen', 'Die Karte hat einen roten Bestätigungsknopf und Behalten sowie Abbrechen. Andere Personen, auch der Server-Inhaber, können nicht bestätigen.'],
      ['Was entfernt wird', 'PULSE löscht nur deine eigenen Sitzungen, Spielzeilen, Einstellungen, Sprache, Notizen, Roblox-Verknüpfung, Freunde und Protokolle.'],
      ['Was bleibt', 'Nichts Persönliches. Es bleiben nur Sammelzahlen ohne Nutzer-ID und ein 24-Stunden-Einwegschlüssel (Tombstone), damit alte Sicherungen deine Daten nicht zurückbringen. Ein zweiter Druck sagt, dass nichts mehr da ist.'],
    ],
    deleteNote: '/mydata listet weiter, was gespeichert ist, und entfernt dein Cookie. Die Datenschutz-Karte /privacy erreicht dieselbe Löschung über ihren Knopf.',
    hSite: 'Diese Website',
    site: 'Diese Website ist statisch und setzt keine Cookies, lädt keine externen Schriften, keine Tracker und keine Analysedienste und hat kein Login. Es gibt kein Cookie-Banner, weil es keine Einwilligungs-Cookies gibt. Alle Kartenbeispiele sind Beispieldaten.',
    ai: 'Die Seite lädt nichts von Roblox. Kartenbeispiele sind gezeichnet oder als Beispieldaten markiert.',
    note: 'Beispieldaten: Alle Kartenbeispiele auf dieser Website nutzen Beispieldaten.',
  } : {
    eyebrow: 'Privacy policy', title: 'What PULSE stores. And what it never sees.',
    lead: 'This privacy policy says in short sentences who is responsible, what PULSE stores and for how long, which outside services receive data, what it never sees, the legal basis for each purpose, your rights and how to delete everything with /forget.',
    crumbs: [['Home', '/'], ['Privacy', '/privacy']],
    changedTag: 'Current bot 2.48.0',
    changedH: 'This page is current for bot 2.48.0',
    changedP: 'This page is current for bot 2.48.0 (commit 4a1c126, 1216 tests in 114 test files). /privacy and /forget stay live under this bot, with exactly these retention times.',
    hController: '1. Who is responsible',
    controllerH: 'Controller',
    controllerP: `The controller for PULSE is the operator of this private project. The operator details in the <a href="/imprint">imprint</a> are not yet filled in and are clearly marked as pending there. Until then, you can reach the controller at`,
    hostH: 'Host as a processor',
    hostP: 'The bot runs at Bot-Hosting.net (France) as a processor under its data processing agreement. Its edge proxy keeps no access logs. Bot-Hosting.net keeps security logs for 12 months and the IP addresses the bot host connects from for 90 days. This website is static and hosted by Freebuff; it sets no cookies and no trackers.',
    hStored: '2. What is stored',
    th: ['Data', 'Purpose', 'Retention'],
    storedLead: 'Five rows, one per data type, with purpose and retention side by side. The numbers come from the same table the bot uses.',
    storedNote: 'Profile settings, language and your linked Roblox account stay until you change them or run /forget. The saved Roblox cookie is encrypted with AES-256-GCM and is removed by /mydata or /forget. It is sent only for the fixed presence read and is never shown, logged or exported.',
    hOutside: 'Outside services that receive data',
    outsideLead: 'PULSE uses these outside services. Each line says what the service receives and how long the data is kept.',
    outsideIds: ['roblox', 'discord', 'host', 'nvidia', 'gemini', 'keyless'],
    outside: [
      ['Roblox', 'PULSE sends Roblox the fixed presence read with the owner\'s cookie, and public profile, game and news reads with no cookie. PULSE keeps raw sessions 24 months and raw play rows 365 days; Roblox\'s own retention follows Roblox\'s rules.'],
      ['Discord', 'Discord receives every command, card, alert and button press, and the bot token for the gateway. PULSE keeps your Discord ids in your stored data until you delete it or run /forget, usage events 30 days, deletion tombstones 24 hours and export files 1 hour; Discord\'s own retention follows Discord\'s rules.'],
      ['Bot-Hosting.net', 'Bot-Hosting.net runs the bot and keeps the local state file and secret fields (the Discord token, the Roblox cookie and the AI keys). PULSE data follows the same windows (sessions 24 months, play rows 365 days, usage events 30 days, tombstones 24 hours, exports 1 hour), and the host keeps security logs 12 months and host IP addresses 90 days, as section 1 says.'],
      ['NVIDIA', 'NVIDIA receives the short prompt for /ask, /review, the weekly recap or an AI summary line: compact tracked facts or public news and radar text, never the Roblox cookie, Discord tokens, secrets, file paths or other members\' data. PULSE keeps identical answers cached 10 minutes and writes no prompt or answer to info logs; NVIDIA\'s own retention is not stated in the bot repo.'],
      ['Google Gemini', 'Google Gemini receives the same short prompt only when NVIDIA is not set or does not answer, under the same rule: compact facts or public news and radar text, never the cookie, tokens, secrets, file paths or other members\' data. PULSE caches identical answers 10 minutes and writes no prompt or answer to info logs; Google\'s own retention is not stated in the bot repo.'],
      ['Pollinations (keyless endpoint)', 'The keyless endpoint at text.pollinations.ai (Pollinations) receives the same short prompt when NVIDIA and Gemini are not set or do not answer, with no API key. PULSE caches identical answers 10 minutes and writes no prompt or answer to info logs; Pollinations\' own retention is not stated in the bot repo.'],
    ],
    hNever: '3. What PULSE never sees',
    neverLead: 'PULSE never sees:',
    never: ['Message content', 'Member lists', 'Your Roblox password', 'The Discord token', 'Tracking cookies – there are none', 'Ads – there are none'],
    neverAfter: 'PULSE is not anonymous: your Discord and Roblox ids are needed so your cards belong to you. PULSE never asks for a password, has no password field and can make no game action: no buying, trading, joining, sending or adding friends.',
    promise: 'The read-only promise: PULSE never buys, trades, joins games, sends messages or adds friends.',
    hLegal: '4. Legal basis',
    legalLead: 'One plain sentence per purpose, no pile of legalese.',
    legal: [
      ['Play tracking and cards', 'PULSE stores your sessions and play rows because you asked for your cards and stats; the legal basis is Art. 6 (1) (b) GDPR (the service you requested).'],
      ['Saved Roblox cookie', 'PULSE stores your cookie encrypted for play time because you added it yourself; the legal basis is Art. 6 (1) (b) GDPR (the service you requested).'],
      ['Usage events', 'PULSE keeps five command events for 30 days to keep the bot working and safe; the legal basis is Art. 6 (1) (f) GDPR (our legitimate interest in a secure service).'],
      ['Deletion tombstones', 'PULSE keeps a one-way key for 24 hours so old backups cannot bring deleted data back; the legal basis is Art. 6 (1) (c) GDPR (to honour your deletion right under Art. 17).'],
      ['Exports', 'PULSE creates pulse-data.json only when you run /export and deletes the file after one hour; the legal basis is Art. 6 (1) (b) GDPR (the service you requested).'],
      ['Host security logs', 'Bot-Hosting.net keeps security logs for 12 months and host IP addresses for 90 days to protect the service; the legal basis is Art. 6 (1) (f) GDPR (security and abuse prevention).'],
      ['AI answers (/ask)', 'PULSE sends compact tracked facts to the AI provider only when you ask, never the cookie or tokens; the legal basis is Art. 6 (1) (b) GDPR (the service you requested).'],
    ],
    hRights: '5. Your rights',
    rights: `Access, correction and deletion: with <a href="/privacy#stored">/privacy</a> and /mydata you can see what is stored. You correct settings in /settings, export your data with /export, and delete it with /forget in a DM. For any other access, correction or deletion request, write to`,
    complaint: 'You also have the right to complain to a data protection supervisory authority.',
    hObjection: 'Right to object (Art. 21 (4) GDPR)',
    objection: `Where processing rests on Art. 6 (1) (f) GDPR (usage events and host security logs), you may object at any time. To use it, write to <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a> with the word “Objection”; PULSE stops that processing unless there is a compelling reason.`,
    hDelete: 'How to delete with /forget',
    deleteTag: 'One confirm press',
    deleteSteps: [
      ['Send /forget in a DM', 'Send /forget in a DM with PULSE. /forget stays live in bot 2.48.0.'],
      ['Press the one confirm button', 'The card has one red confirm button plus keep and cancel. Any other person, including the server owner, cannot confirm.'],
      ['What it removes', 'PULSE deletes only your own sessions, play rows, settings, language, notes, Roblox link, friends and logs.'],
      ['What stays', 'Nothing personal. Only aggregate counts with no user id stay, plus a 24 hour one-way deletion key (tombstone) so old backups cannot bring your data back. A second press says nothing is left.'],
    ],
    deleteNote: '/mydata still lists what is stored and removes your cookie. The /privacy card reaches the same deletion through its button.',
    hSite: 'This website',
    site: 'This website is static. It sets no cookies, loads no external fonts, no trackers and no analytics, and has no login. There is no cookie banner because there are no consent cookies. Every card example is example data.',
    ai: 'This site loads nothing from Roblox. Card examples are drawn by us or labelled example data.',
    note: 'Example data: every card example on this website uses example data.',
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Stand' : 'Updated'} ${UPDATED}</span><span class="tag tag--ghost">${esc(SITE_VERSION)}</span><span class="tag tag--ghost">Bot ${esc(BOT_FACTS.version)}</span></div>`,
  })}
<section class="section section--tight" aria-labelledby="changed-h">
  <div class="wrap wrap--narrow">
    <div class="note-card" data-privacy-changed="2.48.0">
      <span class="example-tag">${esc(t.changedTag)}</span>
      <h2 id="changed-h" class="mt-8">${esc(t.changedH)}</h2>
      <p>${esc(t.changedP)}</p>
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="controller" aria-labelledby="controller-h">
  <div class="wrap wrap--narrow">
    <h2 id="controller-h">${esc(t.hController)}</h2>
    <div class="two-col mt-12">
      <div class="info-card" data-privacy-controller><h3>${esc(t.controllerH)}</h3><p>${t.controllerP} <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>.</p></div>
      <div class="info-card" data-privacy-host><h3>${esc(t.hostH)}</h3><p>${esc(t.hostP)}</p></div>
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="stored" aria-labelledby="stored-h">
  <div class="wrap wrap--narrow">
    <h2 id="stored-h">${esc(t.hStored)}</h2>
    <p class="mt-8">${esc(t.storedLead)}</p>
    <div class="pc-table-wrap mt-12">
      <table class="pc-table" data-retention-table>
        <caption class="sr-only">${esc(t.hStored)}</caption>
        <thead><tr>${t.th.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr data-retention-row="${esc(r.key)}"><th scope="row">${esc(r.data)}</th><td>${esc(r.purpose)}</td><td data-retention-value="${esc(r.key)}"><b>${esc(r.retention)}</b></td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="mt-12">${esc(t.storedNote)}</p>
    <p class="small muted mt-8">${esc(t.note)}</p>
  </div>
</section>
<section class="section section--tight anchor-section" id="outside" aria-labelledby="outside-h" data-privacy-outside>
  <div class="wrap wrap--narrow">
    <h2 id="outside-h">${esc(t.hOutside)}</h2>
    <p class="mt-8">${esc(t.outsideLead)}</p>
    <div class="grid grid--2 mt-12" data-outside-services>
      ${t.outside.map(([name, line], i) => `<article class="info-card" data-outside-service="${esc(t.outsideIds[i])}"><h3>${esc(name)}</h3><p>${esc(line)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="never" aria-labelledby="never-h">
  <div class="wrap wrap--narrow">
    <div class="info-card" id="promise">
      <span class="eyebrow">${de ? 'Klare Grenzen' : 'Clear limits'}</span>
      <h2 id="never-h" class="mt-8">${esc(t.hNever)}</h2>
      <p class="mt-8"><b>${esc(t.neverLead)}</b></p>
      <ul class="clean-list clean-list--x" data-never-list>${t.never.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="mt-12">${esc(t.neverAfter)}</p>
      <p class="mt-8">${esc(t.promise)}</p>
      <div class="mt-12">${linkArrow('/what-pulse-never-does', de ? 'Die sechs Versprechen' : 'The six promises')}</div>
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="legal" aria-labelledby="legal-h">
  <div class="wrap wrap--narrow">
    <h2 id="legal-h">${esc(t.hLegal)}</h2>
    <p class="mt-8">${esc(t.legalLead)}</p>
    <div class="grid grid--2 mt-12" data-legal-bases>
      ${t.legal.map(([purpose, line]) => `<article class="info-card"><h3>${esc(purpose)}</h3><p>${esc(line)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="rights" aria-labelledby="rights-h">
  <div class="wrap wrap--narrow">
    <h2 id="rights-h">${esc(t.hRights)}</h2>
    <div class="stack mt-12" style="gap:14px">
      <div class="info-card" data-privacy-rights><p>${t.rights} <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>. ${esc(t.complaint)}</p></div>
      <div class="info-card" id="objection" data-privacy-objection><h3>${esc(t.hObjection)}</h3><p>${t.objection}</p></div>
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="delete" aria-labelledby="delete-h">
  <div class="wrap wrap--narrow">
    <div class="info-card" data-privacy-delete>
      <span class="eyebrow">${esc(t.deleteTag)}</span>
      <h2 id="delete-h" class="mt-8">${esc(t.hDelete)}</h2>
      <div class="grid grid--2 mt-12">
        ${t.deleteSteps.map(([h, p], i) => `<article class="info-card"><span class="example-tag">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n        ')}
      </div>
      <p class="mt-12">${esc(t.deleteNote)}</p>
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="site" aria-labelledby="site-h">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <h2 id="site-h">${esc(t.hSite)}</h2>
      <p>${esc(t.site)}</p>
      <h3 class="mt-12">${de ? 'Was diese Seite nicht tut' : 'What this page does not do'}</h3>
      <p>${esc(t.ai)}</p>
      <div class="mt-12">${linkArrow(de ? '/de/impressum' : '/imprint', de ? 'Impressum' : 'Imprint')}${linkArrow(de ? '/de/my-data' : '/my-data', de ? 'Meine Daten' : 'My data')}${linkArrow('/what-pulse-never-does', de ? 'Was PULSE nie tut' : 'What PULSE never does')}</div>
    </div>
    ${trustNote(lang)}
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'privacy' });
}

export function dePrivacy() { return privacyPage('de'); }
export function deImprint() { return imprintPage('de'); }
