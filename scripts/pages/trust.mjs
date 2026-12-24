/* PULSE site v2.5.0 trust pages (imprint, privacy policy, terms, accessibility,
   what PULSE never does), the /demo command page (EN + DE), and the lean
   text-first layout for the trust set. Static, no external requests. */
import { CONFIG, SITE_VERSION, DE_PAGES, BOT_FACTS } from '../data.mjs';
import { esc, layout, pageMeta, pageHero, crumbs, chips, linkArrow, trustNote, ctaSection, EN_CHROME, DE_CHROME } from '../ui.mjs';
import { gActions } from '../cards3.mjs';
import { imprintPage, privacyPage, imprintGuardErrors, dePrivacy, deImprint } from './legal.mjs';
export { imprintPage, privacyPage, imprintGuardErrors, dePrivacy, deImprint };

const UPDATED = '2026-12-23';
const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const EMAIL = CONFIG.imprint.email;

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
    digestKicker: 'Digest-Karte', digestTitle: 'Tages-Digest · 20:00 Berlin', digestChip: 'BEISPIELDATEN',
    digestRows: [['Heute', '1 Std. 40 Min.'], ['Top-Spiel', 'Harbor Builder · 64m'], ['Ruhezeiten', '23:00–08:00 Berlin'], ['Pings', 'keine, nie @everyone']],
    recovery: 'PULSE war aus: Die Uhrzeit ist unbekannt.',
    digestNote: 'Nur Beispieldaten. Ein Digest am Tag standardmäßig um 20:00 Berlin, und er pingt niemanden.',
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
    digestKicker: 'Digest card', digestTitle: 'Daily digest · 20:00 Berlin', digestChip: 'EXAMPLE DATA',
    digestRows: [['Today', '1 h 40 min'], ['Top game', 'Harbor Builder · 64m'], ['Quiet hours', '23:00-08:00 Berlin'], ['Pings', 'none, no @everyone']],
    recovery: 'PULSE was down: the time is unknown.',
    digestNote: 'Example data only. One digest a day at 20:00 Berlin by default, and it never pings anyone.',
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
        <span class="eyebrow mt-16">${esc(t.digestKicker)} · ${esc(t.digestChip)}</span>
        <div class="g-card g-card--pulse" role="img" data-demo-digest aria-label="${de ? 'Beispiel-Digest-Karte von /demo mit Beispieldaten: Tages-Digest um 20:00 Berlin, Ruhezeiten 23:00 bis 08:00, Erholungszeile PULSE war aus: Die Uhrzeit ist unbekannt.' : 'Example digest card from /demo with example data: daily digest at 20:00 Berlin, quiet hours 23:00 to 08:00, recovery line PULSE was down: the time is unknown.'}">
          <div class="g-head"><span class="g-mark" aria-hidden="true">●</span><b>PULSE</b><span class="tag">${esc(t.digestChip)}</span></div>
          <div class="g-title">${esc(t.digestTitle)}</div>
          <div class="g-rows">${t.digestRows.map(([k, v]) => `<div class="g-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
          <div class="g-line g-line--soft" data-demo-recovery><span>${esc(t.recovery)}</span></div>
          <p class="small muted">${esc(t.digestNote)}</p>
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
      ['So löschst du deine Daten', '/forget in einer DM löscht nur deine eigenen Daten nach einem Bestätigungsknopf; /mydata zeigt, was gespeichert ist, entfernt das Cookie und exportiert pulse-data.json. Details stehen in der Datenschutzerklärung.'],
      ['Spielpakt-Daten', 'Ein Spielpakt speichert zwei Nutzer-IDs, die zwei Daten und die Flags. Verlassen oder /forget in einer DM entfernt ihn.'],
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
      ['How to delete data', '/forget in a DM deletes only your own data after one confirm button; /mydata lists what is stored, removes your cookie and exports pulse-data.json. The privacy policy has the full list.'],
      ['Play pact data', 'A play pact stores two user ids, the two dates and the flags. Leave, or run /forget in a DM, and PULSE removes it.'],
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
export const deTerms = () => termsPage('de');

/* ---------------------------------------------------------------- */
/* LIMITS (/limits and /de/limits)                                   */
/* ---------------------------------------------------------------- */
export function limitsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('limits', de);
  const t = de ? {
    eyebrow: 'Bekannte Grenzen', title: 'Was PULSE nicht kann, in klaren Zeilen.',
    lead: 'Kurze, ehrliche Grenzen. Jede Zeile sagt, was PULSE nicht tut, und was auf den Betreiber wartet, steht als wartend da.',
    crumbs: [['Start', '/de/'], ['Grenzen', '/de/limits']],
    limitsTitle: 'Bekannte Grenzen', limits: [
      ['unknown-time', 'PULSE sieht keine Zeit, die es nicht beobachtet hat.', 'Ein Zeitraum oder ein Tag, den PULSE nicht gesehen hat, ist unbekannt, nicht Leerlauf. Unbekannt zählt nie als verpasster Tag.'],
      ['one-account', 'Ein Roblox-Konto pro Person.', 'PULSE liest das eine Roblox-Konto, das du verknüpfst, und sonst nichts.'],
      ['own-numbers', 'Deine Zahlen bleiben deine.', 'PULSE zeigt nie die Zahlen einer Person einer anderen Person. Teilen ist standardmäßig aus.'],
    ],
    waitingTitle: 'Was auf den Betreiber wartet', waitingLead: 'Diese Punkte brauchen den Betreiber und stehen als wartend da, nicht als erledigt.',
    waiting: [
      ['roblox-sign-in', 'Roblox-Anmeldefreigabe', 'Wartet auf den Betreiber.'],
      ['discord-directory', 'Discord-Verzeichnisprüfung', 'Wartet auf den Betreiber.'],
      ['imprint-details', 'Impressumsangaben', 'Warten auf den Betreiber. Die Impressumsseite bleibt als wartend markiert.'],
    ],
    note: 'Nichts auf dieser Seite ist erfunden. Ein wartender Punkt ist nicht erledigt, und es wird kein Datum versprochen.',
    links: [['Zum Impressum', '/de/impressum'], ['Alarme ansehen', '/de/alerts'], ['Änderungsprotokoll lesen', '/de/changelog']],
  } : {
    eyebrow: 'Known limits', title: 'What PULSE cannot do, in plain lines.',
    lead: 'Short, honest limits. Each line says what PULSE does not do, and anything that needs the owner is listed as waiting.',
    crumbs: [['Home', '/'], ['Limits', '/limits']],
    limitsTitle: 'Known limits', limits: [
      ['unknown-time', 'PULSE cannot see time it did not observe.', 'A stretch or a day PULSE did not see is unknown, not idle. Unknown is never counted as a missed day.'],
      ['one-account', 'One Roblox account per person.', 'PULSE reads the one Roblox account you link, and nothing else.'],
      ['own-numbers', 'Your numbers stay yours.', 'PULSE never shows one person\'s numbers to another person. Sharing is off by default.'],
    ],
    waitingTitle: 'Waiting on the owner', waitingLead: 'These items need the owner. They are listed as waiting, not as done.',
    waiting: [
      ['roblox-sign-in', 'Roblox sign-in approval', 'Waiting on the owner.'],
      ['discord-directory', 'Discord directory check', 'Waiting on the owner.'],
      ['imprint-details', 'Imprint details', 'Waiting on the owner. The imprint page stays marked as waiting.'],
    ],
    note: 'Nothing on this page is invented. A waiting item is not done, and no date is promised.',
    links: [['Open the imprint', '/imprint'], ['Read the alerts page', '/alerts'], ['Read the release notes', '/changelog']],
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Kurze Zeilen' : 'Short lines'}</span><span class="tag tag--ghost">PULSE ${BOT_FACTS.version}</span><span class="tag tag--ghost">${de ? 'Nichts erfunden' : 'Nothing invented'}</span></div>`,
  })}
<section class="section section--tight anchor-section" id="known-limits" aria-labelledby="known-limits-title" data-limits-page>
  <div class="wrap wrap--narrow">
    <h2 id="known-limits-title">${esc(t.limitsTitle)}</h2>
    <div class="limit-list mt-12">
      ${t.limits.map(([id, h, p]) => `<article class="info-card limit-item" data-limit="${id}"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="waiting-on-owner" aria-labelledby="waiting-title" data-limits-waiting>
  <div class="wrap wrap--narrow">
    <span class="eyebrow">${de ? 'Wartend' : 'Waiting'}</span>
    <h2 id="waiting-title" class="mt-8">${esc(t.waitingTitle)}</h2>
    <p class="mt-8">${esc(t.waitingLead)}</p>
    <ul class="clean-list clean-list--x mt-12">
      ${t.waiting.map(([id, h, p]) => `<li data-waiting="${id}"><b>${esc(h)}:</b> ${esc(p)}</li>`).join('\n      ')}
    </ul>
    <div class="note-card mt-16"><p>${esc(t.note)}</p></div>
    <div class="btn-row mt-16">${t.links.map(([label, href]) => linkArrow(href, label)).join('')}</div>
    ${trustNote(lang)}
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'limits' });
}

export const deLimits = () => limitsPage('de');

/* ---------------------------------------------------------------- */
/* ALERTS (/alerts and /de/alerts)                                   */
/* ---------------------------------------------------------------- */
export function alertsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('alerts', de);
  const t = de ? {
    eyebrow: 'Alarme', title: 'Ein Tages-Digest um 20:00 Berlin. Niemand wird gepingt.',
    lead: 'Alles über PULSE-Alarme in kurzen Zeilen: Digest-Zeit, Ruhezeiten, die zwei Befehle zum Ändern, nie @everyone und die ehrliche Erholungszeile nach einer Pause.',
    crumbs: [['Start', '/de/'], ['Alarme', '/de/alerts']],
    cardsTitle: 'Alarme in kurzen Zeilen',
    cards: [
      ['digest', 'Ein Digest am Tag', 'Eine Karte pro Tag standardmäßig um 20:00 Berlin, höchstens ein Digest am Tag, und er pingt niemanden.'],
      ['quiet-hours', 'Ruhezeiten 23:00–08:00', 'Die Ruhezeiten laufen von 23:00 bis 08:00 Berlin. Optionale Karten werden zurückgehalten und verworfen, nie später gesendet.'],
      ['no-everyone', 'Nie @everyone', 'Alarme gehen nur an dich als private Antwort. PULSE pingt nie @everyone, keine Rolle und nie den ganzen Server.'],
      ['recovery', 'Die Erholungszeile', 'War PULSE aus, sagt die nächste Karte in einer kurzen Zeile, dass die Uhrzeit unbekannt ist, und sie beschuldigt nie Roblox.'],
    ],
    commandsTitle: 'Uhrzeit und Ruhezeiten ändern', commandsLead: 'Zwei Befehle ändern, wann und wie still dein Digest ist, und nur deine eigenen Alarme.',
    commands: [['/alerts time', 'Ändert die Digest-Uhrzeit. Standard ist 20:00 Berlin.'], ['/alerts quiet', 'Setzt die Ruhezeiten 23:00–08:00 Berlin. Optionale Karten werden zurückgehalten und verworfen.']],
    otherTitle: 'Weitere Alarm-Befehle', other: ['/alerts on', '/alerts off', '/alerts test', '/alerts streak on', '/alerts streak off'],
    exampleKicker: 'Beispiel-Digest-Karte', exampleTitle: 'Tages-Digest · 20:00 Berlin', exampleChip: 'BEISPIELDATEN',
    exampleRows: [['Heute', '1 Std. 40 Min.'], ['Top-Spiel', 'Harbor Builder · 64m'], ['Serie', '12 Tage'], ['Ruhezeiten', '23:00–08:00 Berlin'], ['Pings', 'keine, nie @everyone']],
    recovery: 'PULSE war aus: Die Uhrzeit ist unbekannt.',
    exampleNote: 'Nur Beispieldaten. Ein Digest pro Tag, höchstens einer, und nie @everyone.',
    links: [['Alle Alarm-Optionen im Befehls-Explorer', '/de/commands#cmd-alerts'], ['Bekannte Grenzen', '/de/limits'], ['Release-Hinweise', '/de/changelog']],
  } : {
    eyebrow: 'Alerts', title: 'One daily digest at 20:00 Berlin. No pings, ever.',
    lead: 'Everything about PULSE alerts in short lines: digest time, quiet hours, the two commands to change them, no @everyone ever, and the honest recovery line after a pause.',
    crumbs: [['Home', '/'], ['Alerts', '/alerts']],
    cardsTitle: 'Alerts in short lines',
    cards: [
      ['digest', 'One digest a day', 'One card per day at 20:00 Berlin by default, at most one digest a day, and it never pings anyone.'],
      ['quiet-hours', 'Quiet hours 23:00-08:00', 'Quiet hours run 23:00 to 08:00 Berlin. Optional cards are held and dropped, never sent late.'],
      ['no-everyone', 'No @everyone ever', 'Alerts go only to you as a private reply. PULSE never pings @everyone, a role or the whole server.'],
      ['recovery', 'The recovery line', 'If PULSE was down, the next card says in one short line that the time is unknown, and it never blames Roblox.'],
    ],
    commandsTitle: 'Change a time or the quiet hours', commandsLead: 'Two commands change when and how quiet your digest is. They change your own alerts only.',
    commands: [['/alerts time', 'Changes the digest time. The default is 20:00 Berlin.'], ['/alerts quiet', 'Sets the quiet hours 23:00-08:00 Berlin. Optional cards are held and dropped.']],
    otherTitle: 'Other alert commands', other: ['/alerts on', '/alerts off', '/alerts test', '/alerts streak on', '/alerts streak off'],
    exampleKicker: 'Example digest card', exampleTitle: 'Daily digest · 20:00 Berlin', exampleChip: 'EXAMPLE DATA',
    exampleRows: [['Today', '1 h 40 min'], ['Top game', 'Harbor Builder · 64m'], ['Streak', '12 days'], ['Quiet hours', '23:00-08:00 Berlin'], ['Pings', 'none, no @everyone']],
    recovery: 'PULSE was down: the time is unknown.',
    exampleNote: 'Example data only. One digest a day at most, and never @everyone.',
    links: [['All alert options in the command explorer', '/commands#cmd-alerts'], ['Known limits', '/limits'], ['Release notes', '/changelog']],
  };
  const body = `
${pageHero({
    eyebrow: t.eyebrow, title: t.title, lead: t.lead, crumbs: crumbs(t.crumbs),
    extra: `<div class="tag-row"><span class="tag">${de ? 'Tages-Digest' : 'Daily digest'}</span><span class="tag tag--ghost">20:00 ${de ? 'Berlin als Standard' : 'Berlin default'}</span><span class="tag tag--ghost">${de ? 'Ruhezeiten' : 'Quiet hours'} 23:00–08:00</span><span class="tag tag--ghost">${de ? 'Nie @everyone' : 'No @everyone ever'}</span></div>`,
  })}
<section class="section section--tight anchor-section" id="alerts-digest" aria-labelledby="alerts-cards-title" data-alerts-page>
  <div class="wrap wrap--narrow">
    <h2 id="alerts-cards-title">${esc(t.cardsTitle)}</h2>
    <div class="limit-list mt-12">
      ${t.cards.map(([id, h, p]) => `<article class="info-card limit-item" data-alert="${id}"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section section--tight anchor-section" id="alerts-commands" aria-labelledby="alerts-cmds-title" data-alerts-commands>
  <div class="wrap wrap--narrow">
    <h2 id="alerts-cmds-title">${esc(t.commandsTitle)}</h2>
    <p class="mt-8">${esc(t.commandsLead)}</p>
    <div class="limit-list mt-12">
      ${t.commands.map(([cmd, text]) => `<div class="info-card limit-item"><div class="chip-row">${chips([cmd], de ? 'Kopieren' : 'Copy', { copied: de ? 'Kopiert' : 'Copied', failed: de ? 'Auswählen und kopieren' : 'Select and copy' })}</div><p>${esc(text)}</p></div>`).join('\n      ')}
    </div>
    <div class="tag-row mt-12"><span class="eyebrow">${esc(t.otherTitle)}</span>${t.other.map((c) => `<span class="tag tag--ghost mono">${esc(c)}</span>`).join('')}</div>
  </div>
</section>
<section class="section section--tight anchor-section" id="alerts-example" aria-labelledby="alerts-example-title" data-alerts-example>
  <div class="wrap wrap--narrow">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${esc(t.exampleKicker)} · ${esc(t.exampleChip)}</span>
        <h2 id="alerts-example-title">${esc(t.exampleTitle)}</h2>
        <div class="g-card g-card--pulse" role="img" aria-label="${de ? 'Beispiel-Digest-Karte mit Beispieldaten: Tages-Digest um 20:00 Berlin, Ruhezeiten 23:00 bis 08:00, Erholungszeile PULSE war aus: Die Uhrzeit ist unbekannt.' : 'Example digest card with example data: daily digest at 20:00 Berlin, quiet hours 23:00 to 08:00, recovery line PULSE was down: the time is unknown.'}">
          <div class="g-head"><span class="g-mark" aria-hidden="true">●</span><b>PULSE</b><span class="tag">${esc(t.exampleChip)}</span></div>
          <div class="g-title">${esc(t.exampleTitle)}</div>
          <div class="g-rows">${t.exampleRows.map(([k, v]) => `<div class="g-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
          <div class="g-line g-line--soft" data-recovery-line><span>${esc(t.recovery)}</span></div>
          <p class="small muted">${esc(t.exampleNote)}</p>
        </div>
      </div>
      <div class="stack" style="gap:14px">
        <div class="info-card"><h3>${esc(t.cards[3][1])}</h3><p>${esc(t.cards[3][2])}</p></div>
        <div class="info-card"><h3>${esc(t.cards[2][1])}</h3><p>${esc(t.cards[2][2])}</p></div>
        <div class="note-card"><p>${de ? 'Beispieldaten. PULSE pingt nie @everyone, und ein Digest am Tag reicht.' : 'Example data. PULSE never pings @everyone, and one digest a day is enough.'}</p></div>
        ${trustNote(lang)}
      </div>
    </div>
    <div class="btn-row mt-16">${t.links.map(([label, href]) => linkArrow(href, label)).join('')}</div>
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang, chrome: de ? DE_CHROME : EN_CHROME, activeKey: 'alerts' });
}

export const deAlerts = () => alertsPage('de');
