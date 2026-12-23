/* PULSE site 3.7.0 — /pacts and /de/pacts: the play pact, a two-person card that shares flags only.
   Fixed example data, labelled on its face. No images, no scripts, no live connection. */
import { PAGES, DE_PAGES, SITE_VERSION, CONFIG } from '../data.mjs';
import { layout, pageHero, crumbs, ctaSection, esc, linkArrow, trustNote, EN_CHROME, DE_CHROME, tutorialLinks } from '../ui.mjs';

const metaFor = (de) => (de ? DE_PAGES.find((p) => p.key === 'pacts') : PAGES.find((p) => p.slug === 'pacts'));
const chromeFor = (de) => (de ? DE_CHROME : EN_CHROME);

export function pactsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de);
  const base = de ? '/de' : '';
  const t = de ? {
    eyebrow: 'SPIELPAKT · NUR FLAGS',
    title: 'Ein Spielpakt. Eine Karte für zwei Personen.',
    lead: 'Zwei Personen drücken auf Beitreten. Dann zeigt eine Karte nur Flags: an wie vielen Tagen diese Woche ihr beide gespielt habt, und welches Spiel ihr beide gespielt habt, wenn beide das Teilen von Spielen eingeschaltet haben.',
    example: 'Beispiel',
    exampleState: 'Beispielkarte',
    exampleNote: 'Festes Beispiel, keine Live-Daten.',
    whatEyebrow: 'In einfachen Worten',
    whatTitle: 'Was ein Spielpakt ist.',
    whatLead: 'Ein Spielpakt ist eine Karte für zwei Personen, die beide PULSE nutzen. Beide müssen auf Beitreten drücken. Erst dann zeigt die Karte etwas.',
    whatCards: [
      ['Zwei Personen, zwei Beitritte', 'Eine Person lädt ein, die andere drückt Beitreten. Auch die erste Person drückt Beitreten. Ohne beide Beitritte zeigt die Karte nichts.'],
      ['Nur Flags', 'Die Karte nennt nur, ob ihr beide an einem Tag gespielt habt, und ob ihr beide dasselbe Spiel gespielt habt. Sie zeigt nie Spielzeit.'],
      ['Nie eine Person allein', 'Die Karte zeigt nie die Zahlen einer Person. Sie zeigt nie eine Rangliste. Sie zeigt nie, wann oder wie lange jemand gespielt hat.'],
    ],
    exampleEyebrow: 'Die Karte',
    exampleTitle: 'So sieht ein Spielpakt aus.',
    exampleLead: 'Das Beispiel zeigt die vier Zeilen, die der Bot zeigt, und die zwei Knöpfe. Beide Karten sind Beispieldaten.',
    lines: ['Spielpakt', 'ExamplePlayer + ExampleFriend', 'Ihr habt diese Woche an 3 Tagen gespielt.', 'Ihr habt beide Crossroads gespielt.'],
    buttons: ['Aktualisieren', 'Verlassen'],
    honest: 'Jede Seite kann gehen. Dann wird die Karte für beide gelöscht.',
    waitingTitle: 'Zweiter Zustand',
    waitingLine: 'Eine Seite verfolgt gerade nicht, deshalb wartet diese Karte.',
    waitingNote: 'Sobald beide wieder verfolgen, zeigt die Karte wieder nur Flags.',
    buttonsNote: 'Die zwei Knöpfe in der Beispielkarte sind nur gezeichnet. Sie sind keine echten Knöpfe auf dieser Seite.',
    flagsEyebrow: 'Warum nur Flags',
    flagsTitle: 'Warum nur Flags.',
    flagsLead: 'Roblox erlaubt nicht, dass eine Person die Spieldaten einer anderen Person sieht. Deshalb teilt PULSE nur Flags.',
    flagsBody: 'Ein Flag ist ein einfaches Ja oder Nein: Haben wir beide an diesem Tag gespielt? Haben wir beide dieses Spiel gespielt? Aus Flags lassen sich keine Spielzeiten ablesen und keine Zahlen über eine Person.',
    storedEyebrow: 'Was gespeichert ist',
    storedTitle: 'Was ein Spielpakt speichert.',
    stored: 'Ein Spielpakt speichert zwei Nutzer-IDs, die zwei Daten und die Flags. Verlassen oder /forget in einer DM entfernt ihn.',
    storedMore: 'Die zwei Daten sind der Tag, an dem jede Person beigetreten ist. Mehr speichert ein Spielpakt nicht.',
    links: ['Hub öffnen', 'Funktionen öffnen'],
    crumb: 'Spielpakt',
  } : {
    eyebrow: 'PLAY PACT · FLAGS ONLY',
    title: 'A play pact. One card for two people.',
    lead: 'Two people press join. Then one card shows only flags: on how many days this week you both played, and which game you both played when both turned game sharing on.',
    example: 'Example',
    exampleState: 'Example card',
    exampleNote: 'Fixed example, not live data.',
    whatEyebrow: 'In plain words',
    whatTitle: 'What a play pact is.',
    whatLead: 'A play pact is one card for two people who both use PULSE. Both must press join. Only then does the card show anything.',
    whatCards: [
      ['Two people, two joins', 'One person invites, the other presses join. The first person presses join too. Without both joins the card shows nothing.'],
      ['Flags only', 'The card says only whether you both played on a day, and whether you both played the same game. It never shows play time.'],
      ['Never one person alone', 'The card never shows one person\'s numbers. It never shows a leaderboard. It never shows when or how long someone played.'],
    ],
    exampleEyebrow: 'The card',
    exampleTitle: 'This is what a play pact looks like.',
    exampleLead: 'The example shows the four lines the bot shows and the two buttons. Both cards are example data.',
    lines: ['Play pact', 'ExamplePlayer + ExampleFriend', 'You both played on 3 days this week.', 'You both played Crossroads.'],
    buttons: ['Refresh', 'Leave'],
    honest: 'Either side can leave. Then the card deletes for both.',
    waitingTitle: 'Second state',
    waitingLine: 'One side is not tracking, so this card waits.',
    waitingNote: 'When both sides track again, the card shows flags only again.',
    buttonsNote: 'The two buttons in the example card are drawn only. They are not real buttons on this page.',
    flagsEyebrow: 'Why only flags',
    flagsTitle: 'Why only flags.',
    flagsLead: 'Roblox does not allow one person\'s play data to be shown to another person, so PULSE shares flags only.',
    flagsBody: 'A flag is a simple yes or no: Did we both play on this day? Did we both play this game? Flags cannot be read as play times, and they carry no numbers about one person.',
    storedEyebrow: 'What is stored',
    storedTitle: 'What a play pact stores.',
    stored: 'A play pact stores two user ids, the two dates and the flags. Leave, or run /forget in a DM, and PULSE removes it.',
    storedMore: 'The two dates are the day each person joined. A play pact stores nothing more.',
    links: ['Open the hub', 'Open the features'],
    crumb: 'Play pact',
  };

  const whatCards = t.whatCards.map(([h, p], i) => `<article class="pact-point info-card"><span class="pact-point__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ');

  const body = `
${pageHero({
    eyebrow: t.eyebrow,
    title: t.title,
    lead: t.lead,
    crumbs: crumbs([[de ? 'Start' : 'Home', base + '/'], [t.crumb, base + '/pacts']]),
    extra: `<div class="tag-row"><span class="example-tag">${esc(t.example)}</span><span class="tag tag--ghost">${de ? 'Nur Flags' : 'Flags only'}</span><span class="tag tag--ghost">PULSE ${SITE_VERSION.replace('v', '')}</span></div>${trustNote(lang)}<p class="pact-thread" data-pact-thread>${de ? 'Eine Paktkarte kann in einem eigenen privaten Thread liegen, und wenn der Server keine Threads erlaubt, bleibt sie im Kanal; Serverpersonal kann den privaten Thread lesen, und die Karte ist vor ihm nie verborgen.' : 'A pact card can sit in its own private thread, and when the server allows no threads it stays in the channel; server staff can read the private thread, and the card is never hidden from them.'}</p>`,
  })}

<section class="section section--tight" aria-labelledby="pact-steps-title">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Neu hier?' : 'New here?'}</span><h2 id="pact-steps-title">${de ? 'Spielpakt in 60 Sekunden: Schritt 7 im Tutorial.' : 'Play pact in 60 seconds: step 7 of the tutorial.'}</h2></div>
    ${tutorialLinks(lang, [2, 3, 7, 8])}
  </div>
</section>
<section class="section section--tight pacts-section" id="what" aria-labelledby="what-title">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.whatEyebrow)}</span>
      <h2 id="what-title">${esc(t.whatTitle)}</h2>
      <p class="lead">${esc(t.whatLead)}</p>
    </div>
    <div class="pacts-points">
      ${whatCards}
    </div>
  </div>
</section>

<section class="section section--tight pacts-section" id="example" aria-labelledby="example-title">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${esc(t.exampleEyebrow)}</span>
      <h2 id="example-title">${esc(t.exampleTitle)}</h2>
      <p class="lead">${esc(t.exampleLead)}</p>
    </div>
    <div class="pacts-example-note" data-pacts-example><span class="example-tag">${esc(t.example)}</span> <span class="small muted">${esc(t.exampleNote)}</span></div>
    <div class="pacts-grid">
      <article class="pact-card" data-pact-state="joined" aria-labelledby="pact-example-joined">
        <div class="pact-card__head"><span class="pact-card__mark" aria-hidden="true">◊</span><span class="pact-card__state">${esc(t.exampleState)}</span><span class="example-tag">${esc(t.example)}</span></div>
        <div class="pact-lines">
          <p class="pact-line pact-line--title" id="pact-example-joined">${esc(t.lines[0])}</p>
          <p class="pact-line pact-line--pair">${esc(t.lines[1])}</p>
          <p class="pact-line pact-line--flag">${esc(t.lines[2])}</p>
          <p class="pact-line pact-line--flag">${esc(t.lines[3])}</p>
        </div>
        <div class="pact-actions" aria-hidden="true"><span class="pact-btn pact-btn--primary">${esc(t.buttons[0])}</span><span class="pact-btn">${esc(t.buttons[1])}</span></div>
        <p class="pact-honest">${esc(t.honest)}</p>
      </article>
      <article class="pact-card pact-card--waiting" data-pact-state="waiting" aria-labelledby="pact-example-waiting">
        <div class="pact-card__head"><span class="pact-card__mark" aria-hidden="true">◊</span><span class="pact-card__state">${esc(t.waitingTitle)}</span><span class="example-tag">${esc(t.example)}</span></div>
        <div class="pact-lines">
          <p class="pact-line pact-line--title" id="pact-example-waiting">${esc(t.lines[0])}</p>
          <p class="pact-line pact-line--pair">${esc(t.lines[1])}</p>
          <p class="pact-line pact-line--wait">${esc(t.waitingLine)}</p>
        </div>
        <p class="pact-honest">${esc(t.waitingNote)}</p>
      </article>
    </div>
    <p class="small muted pacts-buttons-note">${esc(t.buttonsNote)}</p>
  </div>
</section>

<section class="section section--tight pacts-section" id="flags" aria-labelledby="flags-title">
  <div class="wrap">
    <div class="pacts-flags info-card holo">
      <div class="stack" style="gap:10px">
        <span class="eyebrow">${esc(t.flagsEyebrow)}</span>
        <h2 id="flags-title">${esc(t.flagsTitle)}</h2>
      </div>
      <p class="pact-flags__lead">${esc(t.flagsLead)}</p>
      <p class="muted">${esc(t.flagsBody)}</p>
    </div>
  </div>
</section>

<section class="section section--tight pacts-section" id="stored" aria-labelledby="stored-title">
  <div class="wrap">
    <div class="pacts-stored info-card">
      <span class="eyebrow">${esc(t.storedEyebrow)}</span>
      <h2 id="stored-title">${esc(t.storedTitle)}</h2>
      <p class="pact-stored__line">${esc(t.stored)}</p>
      <p class="small muted">${esc(t.storedMore)}</p>
      <div class="btn-row pacts-links">${linkArrow(base + '/hub', t.links[0])}${linkArrow(base + '/features', t.links[1])}</div>
    </div>
  </div>
</section>
${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'pacts', chrome: chromeFor(de) });
}
