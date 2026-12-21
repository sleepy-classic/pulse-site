/* English pages for PULSE 2.1.0: Profile, Friends, History, Privacy / My Data. */
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, linkArrow, EN_CHROME, DE_CHROME } from '../ui.mjs';
import { DE_PAGES } from '../data.mjs';
const metaFor = (key, de) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));
const chromeFor = (de) => (de ? DE_CHROME : EN_CHROME);
import {
  gCardProfileHero, gCardEditModal, gCardFriends, gCardCompare, gCardChallenge,
  gCardHistory, gCardMyData, gCardSwitches, gCardCollection, historyExample,
  HISTORY_ITEMS, SHARE_FACTS, PRIVACY_SWITCHES, EXPORT_JSON, tt,
} from '../cards2.mjs';

const PROFILE_ANATOMY = [
  ['Banner', 'A CSS-drawn banner from a fixed set. No uploads, no photos.'],
  ['Name', 'Your linked account name and handle, both plain text.'],
  ['Bio', 'Up to 150 characters, edited in one modal.'],
  ['Pinned favourite game', 'One game you actually played, pinned under the bio.'],
  ['Level bar', 'Level from real milestones and achievements, with XP to the next level.'],
  ['Top 3 games', 'Your three most-played games by counted time, with hours.'],
  ['Account age', 'How old the linked account is, with the date it started.'],
  ['Badges', 'Earned achievements only. The catalogue has 24 badges.'],
  ['Milestones', '9 of 26 profile milestones in the example, plus 8 long-term ones.'],
];

const FRIEND_SUB_CARDS = [
  ['Overview', 'One screen of the basics: approved friends, who was active this week, favourites and recent highlights.', '3 friends · 2 active this week · 1 pinned favourite'],
  ['Leaderboard', 'Friends ranked on shared counters only. Sort by playtime, sessions, records, achievements, Pulse Score or variety.', '1 · Example friend A · 12 h 20 m'],
  ['Discover', 'What you share and what you do not: shared games, games only you played, games only they played, and mutual friends.', 'Shared games: Harbor Builder, Skyforge Tycoon'],
  ['Groups', 'Named groups of friends with one combined board. Create, rename and remove groups; totals include only members who share.', 'Tycoon crew · 3 members · 14 h 20 m combined'],
  ['Requests', 'Incoming and outgoing connection requests, with Accept, Decline, Remove and Block. A connection needs approval from both sides.', 'Incoming: Example friend C · 1 request'],
];

const CHALLENGE_TYPES = ['More sessions', 'Longest session', 'More games', 'Higher score', 'More achievements'];

function shareFigure(lang = 'en') {
  if (lang === 'de') {
    return `<figure class="share-figure">
      <img src="/assets/img/profile-share-720-de.webp" width="720" height="960" loading="lazy" alt="Beispielhaftes 720-px-PULSE-Profil-Teilenbild: ExamplePlayer, Level 18, Top-Spiel Harbor Builder, beste Serie 18 Tage und Pulse Score 77. Beispieldaten.">
      <figcaption><span class="example-tag">Beispieldaten</span> Echte 720-px-Teilenbild-Vorlage, gerendert als WebP. <code>pulse-profile.png</code> kommt aus dem Bot, 720 px breit und unter 600 KB.</figcaption>
    </figure>`;
  }
  return `<figure class="share-figure">
      <img src="/assets/img/profile-share-720.webp" width="720" height="960" loading="lazy" alt="Example 720 px PULSE profile share image: ExamplePlayer, level 18, top game Harbor Builder, best streak 18 days and Pulse Score 77. Example data.">
      <figcaption><span class="example-tag">Example data</span> Real 720 px Share image template, rendered as WebP here. The bot sends <code>pulse-profile.png</code>, 720 px wide and under 600 KB.</figcaption>
    </figure>`;
}

/* ---------------------------------------------------------------- */
/* PROFILE                                                           */
/* ---------------------------------------------------------------- */
export function profilePage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('profile', de);
  const body = `
${pageHero({
  eyebrow: de ? 'Profil · PULSE 2.1.0' : 'Profile · PULSE 2.1.0',
  title: de ? 'Deine Karte. Ein Formular. Ein Teilen-Bild.' : 'Your card. One modal. One share image.',
  lead: de
    ? 'PULSE 2.1.0 macht /profile zu deinem eigenen PULSE-Profil: Banner, Name, Bio, angeheftetes Lieblingsspiel, Levelbalken, Top 3 Spiele, Kontoalter, Abzeichen und Meilensteine. Ein Bearbeiten-Formular ändert alles, ein Share-Bild macht es teilbar.'
    : 'PULSE 2.1.0 turns /profile into your own PULSE profile: banner, name, bio, pinned favourite game, level bar, top 3 games, account age, badges and milestones. One Edit modal changes it all, and one Share image makes it shareable.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Profil' : 'Profile', de ? '/de/profile' : '/profile']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Karte' : 'Example data in every card'}</span><span class="tag tag--ghost">${de ? 'Standardmäßig nur für Freunde' : 'Friends only by default'}</span><span class="tag tag--ghost">${de ? '29 Befehle live' : '29 commands live'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#card">${de ? 'Die Karte' : 'The card'}</a><a href="#share">${de ? 'Teilen-Bild' : 'Share image'}</a><a href="#edit">${de ? 'Bearbeiten' : 'Edit modal'}</a><a href="#levels">${de ? 'Level und Abzeichen' : 'Level and badges'}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="card" aria-labelledby="card-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Aufbau der Heldenkarte' : 'Hero card anatomy'}</span><h2 id="card-h">${de ? 'Neun Teile. Eine Karte.' : 'Nine parts. One card.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? '/profile zeigt eine Karte in Pulse Glass 2. Jeder Teil kommt aus gespeicherten Daten; keiner ist ein Platzhalter.' : '/profile shows one Pulse Glass 2 card. Every part comes from stored data; none of it is filler.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardProfileHero(lang)}</div>
      <div class="split-demo__side">
        <ol class="anatomy">
          ${PROFILE_ANATOMY.map(([name, line], i) => `<li><span class="anatomy__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><b>${de ? ({
            'Banner': 'Banner', 'Name': 'Name', 'Bio': 'Bio', 'Pinned favourite game': 'Angeheftetes Lieblingsspiel', 'Level bar': 'Levelbalken', 'Top 3 games': 'Top 3 Spiele', 'Account age': 'Kontoalter', 'Badges': 'Abzeichen', 'Milestones': 'Meilensteine',
          }[name]) : name}</b><span>${de ? ({
            'Banner': 'Ein per CSS gezeichnetes Banner aus fester Auswahl. Keine Uploads, keine Fotos.',
            'Name': 'Dein verknüpfter Kontoname und Handle, beides reiner Text.',
            'Bio': 'Bis 150 Zeichen, bearbeitet in einem Formular.',
            'Pinned favourite game': 'Ein Spiel, das du wirklich gespielt hast, angeheftet unter der Bio.',
            'Level bar': 'Level aus echten Meilensteinen und Abzeichen, mit XP bis zum nächsten Level.',
            'Top 3 games': 'Deine drei meistgespielten Spiele nach gezählter Zeit, mit Stunden.',
            'Account age': 'Wie alt das verknüpfte Konto ist, mit dem Startdatum.',
            'Badges': 'Nur verdiente Abzeichen. Der Katalog hat 24 Abzeichen.',
            'Milestones': '9 von 26 Profil-Meilensteinen im Beispiel, plus 8 langfristige.',
          }[name]) : line}</span></div></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="share" aria-labelledby="share-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Teilen-Bild' : 'Share image'}</span><h2 id="share-h">${de ? 'Ein Bild, 720 px breit, unter 600 KB.' : 'One image. 720 px wide. Under 600 KB.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Der Knopf „Teilen“ auf /profile erzeugt <code>pulse-profile.png</code> aus denselben gespeicherten Daten wie die Karte. Hier siehst du eine echte Vorlage in 720 px mit Beispieldaten.' : 'The Share button on /profile draws <code>pulse-profile.png</code> from the same stored data as your card. Here is a real 720 px template rendered with example data.'}</p></div>
    </div>
    <div class="split-demo split-demo--share">
      ${shareFigure(lang)}
      <div class="split-demo__side">
        <h3>${de ? 'Was auf dem Bild steht' : 'What goes on the image'}</h3>
        <ul class="clean-list clean-list--arrow">
          ${SHARE_FACTS[de ? 'de' : 'en'].map(([k, v]) => `<li><b>${esc(k)}.</b> ${esc(v)}</li>`).join('\n          ')}
        </ul>
        <div class="method-line"><b>${de ? 'Fest Format:' : 'Fixed format:'}</b><span>${de ? '720 px breit · unter 600 KB · PNG · Banner, Name, Level, Top 3 Spiele, beste Serie, Pulse Score und eine Fußzeile mit PULSE. Kein Cookie, keine E-Mail, keine Discord-Kennung.' : '720 px wide · under 600 KB · PNG · banner, name, level, top 3 games, best streak, Pulse Score and one footer line that says PULSE. No cookie, no email, no Discord ID.'}</span></div>
        <p class="small muted">${de ? 'Das Bild zeigt nur, was du auf deiner Karte erlaubst. Es enthält keinen Live-Status und keine Daten anderer Personen.' : 'The image shows only what your card allows. It carries no live status and no other person’s data.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="edit" aria-labelledby="edit-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${de ? 'Ein Bearbeiten-Formular' : 'One Edit modal'}</span>
      <h2 id="edit-h">${de ? 'Ein Formular ändert die ganze Karte.' : 'One modal changes the whole card.'}</h2>
      <p class="lead">${de ? 'Bearbeiten öffnet ein Formular mit vier Feldern. Speichern aktualisiert Karte und Teilen-Bild; Abbrechen ändert nichts.' : 'Edit opens one modal with four fields. Save updates the card and the Share image; Cancel changes nothing.'}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardEditModal(lang)}</div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Bio.</b> Reiner Text, höchstens 150 Zeichen, im Beispiel 55.</li>
          <li><b>Lieblingsspiel.</b> Nur aus Spielen, die du wirklich gespielt hast. Es wird angeheftet unter der Bio gezeigt.</li>
          <li><b>Banner.</b> Feste Auswahl aus drei gezeichneten Bannern. Kein Upload, kein Foto.</li>
          <li><b>Thema und Anzeige.</b> Festes Farbset und Anzeige der Top 3 Spiele.</li>
          <li><b>Nichts anderes.</b> Statistiken, Sitzungen und Abzeichen sind schreibgeschützt.</li>` : `
          <li><b>Bio.</b> Plain text, 150 characters max, 55 in the example.</li>
          <li><b>Favourite game.</b> Picked from games you actually played. It is pinned under the bio.</li>
          <li><b>Banner.</b> Fixed set of three drawn banners. No upload, no photo.</li>
          <li><b>Theme and showcase.</b> Fixed colour set and top 3 games showcase.</li>
          <li><b>Nothing else.</b> Stats, sessions and badges are read-only.</li>`}
        </ul>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de ? 'Das Formular oben ist gezeichnet, nicht bedienbar. Auf der Website wird nichts gespeichert.' : 'The form above is drawn, not interactive. Nothing is saved on this website.'}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="levels" aria-labelledby="levels-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Level, Abzeichen, Meilensteine' : 'Level, badges, milestones'}</span><h2 id="levels-h">${de ? 'Fortschritt, der aus echten Sitzungen kommt.' : 'Progress that comes from real sessions.'}</h2></div>
    <div class="grid grid--3">
      <article class="info-card holo"><span class="tag">${de ? 'Levelbalken' : 'Level bar'}</span><h3 class="mt-12">${de ? 'Level aus Meilensteinen' : 'Level from milestones'}</h3><p>${de ? 'Der Levelbalken zeigt Level, XP und den Weg bis zum nächsten Level. XP kommt nur aus erreichten Profil-Meilensteinen und Abzeichen, nie aus Käufen.' : 'The level bar shows level, XP and the way to the next level. XP comes only from reached profile milestones and badges, never from purchases.'}</p><p class="small muted">${de ? 'Im Beispiel: Level 18, 2.040 / 3.000 XP, 68 %. Beispieldaten.' : 'In the example: level 18, 2,040 / 3,000 XP, 68%. Example data.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Abzeichen' : 'Badges'}</span><h3 class="mt-12">${de ? '24 Abzeichen insgesamt' : '24 badges in the catalogue'}</h3><p>${de ? '/achievements zeigt Fortschritt und den ganzen Katalog mit 24 Abzeichen. Jedes Abzeichen kommt aus gespeicherten gezählten Sitzungen. Die Karte zeigt nur verdiente Abzeichen.' : '/achievements shows progress and the full catalogue of 24 badges. Every badge comes from stored counted sessions. The card shows earned badges only.'}</p><p class="small muted">${de ? 'Beispielkarte: Erste Stunde, Sieben-Tage-Serie, Lange Sitzung, Zehn Stunden. Beispieldaten.' : 'Example card: First Hour, Seven-Day Streak, Longest Session, Ten Hours. Example data.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Meilensteine' : 'Milestones'}</span><h3 class="mt-12">${de ? '26 Profil-Meilensteine' : '26 profile milestones'}</h3><p>${de ? 'PULSE 2.1.0 hat 26 Profil-Meilensteine, davon 8 langfristige. Die Karte zeigt, wie viele du erreicht hast, und drei Beispiele als Chips.' : 'PULSE 2.1.0 has 26 profile milestones, including 8 long-term ones. The card shows how many you reached and three example chips.'}</p><p class="small muted">${de ? 'Im Beispiel: 9 von 26 erreicht. Beispieldaten.' : 'In the example: 9 of 26 reached. Example data.'}</p></article>
    </div>
    <div class="note-card mt-16"><b>${de ? 'Standardmäßig nur für Freunde.' : 'Friends only by default.'}</b> ${de ? 'Dein Profil ist für andere Mitglieder geschlossen, bis du eine Verbindung beidseitig freigibst. Ein Freund sieht nur, was du erlaubst; Blockieren versteckt in beide Richtungen und sagt niemandem etwas.' : 'Your profile stays closed to other members until you approve a connection from both sides. A friend sees only what you allow; blocking hides both ways and tells nobody.'} ${de ? 'PULSE zeigt nie einen Geldbetrag oder einen geschätzten Umsatz.' : 'PULSE never shows a money figure or an estimated revenue.'} ${linkArrow('/friends', de ? 'So funktionieren Freunde' : 'How friends work')} ${linkArrow('/my-data', de ? 'Alle Schalter' : 'All seven switches')}</div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'profile', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* FRIENDS                                                           */
/* ---------------------------------------------------------------- */
export function friendsPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('friends', de);
  const rules = de ? [
    ['Verbindungen brauchen die Zustimmung beider Seiten.', 'Eine Anfrage bewirkt nichts, bis das andere Mitglied annimmt. Niemand wird still hinzugefügt.'],
    ['Ein Freund sieht nur, was du erlaubst.', 'Jeder der sieben Schalter in /mydata entscheidet, was ein Freund sehen darf.'],
    ['Blockieren versteckt in beide Richtungen und sagt niemandem etwas.', 'Die blockierte Person sieht dich nicht, und du siehst sie nicht. Es wird keine Nachricht gesendet.'],
    ['Ein Profil ist standardmäßig nur für Freunde sichtbar.', 'Bevor du jemanden freigibst, ist dein Profil für andere Mitglieder geschlossen.'],
  ] : [
    ['Connections need approval from both sides.', 'A request does nothing until the other member accepts. No one is added silently.'],
    ['A friend sees only what you allow.', 'Each of the seven switches in /mydata decides what a friend can see.'],
    ['Blocking hides both ways and tells nobody.', 'The blocked member cannot see you, and you cannot see them. No notification is sent.'],
    ['A profile is friends-only by default.', 'Before you approve anyone, your profile is closed to other members.'],
  ];
  const body = `
${pageHero({
  eyebrow: de ? 'Freunde · PULSE 2.1.0' : 'Friends · PULSE 2.1.0',
  title: de ? 'Freunde, mit Zustimmung beider Seiten.' : 'Friends, by approval on both sides.',
  lead: de
    ? 'PULSE 2.1.0 bringt /friends: ein privater Hub mit fünf Bereichen, einer Vergleichskarte, zwei 28-Tage-Heatmaps und Herausforderungen, die nur aus echten gespeicherten Werten gebaut sind.'
    : 'PULSE 2.1.0 adds /friends: one private hub with five subsections, a compare card, two 28-day heatmaps and friendly challenges built only from real stored stats.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Freunde' : 'Friends', de ? '/de/friends' : '/friends']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Karte' : 'Example data in every card'}</span><span class="tag tag--ghost">${de ? 'Zustimmung beider Seiten' : 'Approval from both sides'}</span><span class="tag tag--ghost">${de ? 'Keine Roblox-Freundschaftsanfragen' : 'No Roblox friend adds'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#rules">${de ? 'Die Regeln' : 'The rules'}</a><a href="#hub">${de ? 'Fünf Bereiche' : 'Five subsections'}</a><a href="#compare">${de ? 'Vergleich' : 'Compare'}</a><a href="#challenges">${de ? 'Herausforderungen' : 'Challenges'}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="rules" aria-labelledby="rules-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Klare Regeln' : 'Plain rules'}</span><h2 id="rules-h">${de ? 'Vier Sätze, die für alle gelten.' : 'Four lines that always apply.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'PULSE-Freunde sind eine Verbindung in Discord, keine Roblox-Freundschaft. PULSE fügt nie Roblox-Freunde hinzu und zeigt nie den Live-Status oder rohen Spielverlauf einer anderen Person.' : 'PULSE friends are a connection inside Discord, not a Roblox friendship. PULSE never adds Roblox friends and never shows another person’s live Roblox status or raw play history.'}</p></div>
    </div>
    <div class="privacy-lines">
      ${rules.map(([h, p], i) => `<article class="privacy-line"><span class="privacy-line__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="hub" aria-labelledby="hub-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '/friends' : '/friends'}</span><h2 id="hub-h">${de ? 'Ein Hub, fünf Bereiche.' : 'One hub, five subsections.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? '/friends öffnet einen privaten Hub. Jeder Bereich nutzt nur, was Freunde mit dir teilen.' : '/friends opens one private hub. Each subsection uses only what friends share with you.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardFriends(lang)}</div>
      <div class="split-demo__side">
        <div class="sub-list">
          ${FRIEND_SUB_CARDS.map(([name, line, ex], i) => `<div class="sub-item"><b><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span> ${de ? ({
            'Overview': 'Überblick', 'Leaderboard': 'Rangliste', 'Discover': 'Entdecken', 'Groups': 'Gruppen', 'Requests': 'Anfragen',
          }[name]) : name}</b><p>${de ? ({
            'Overview': 'Ein Bild der Basics: freigegebene Freunde, wer diese Woche aktiv war, Favoriten und letzte Highlights.',
            'Leaderboard': 'Freunde, rangiert nur nach geteilten Werten. Sortiere nach Spielzeit, Sitzungen, Bestwerten, Abzeichen, Pulse Score oder Vielfalt.',
            'Discover': 'Was ihr teilt und was nicht: gemeinsame Spiele, Spiele nur von dir, Spiele nur von ihnen und gemeinsame Freunde.',
            'Groups': 'Benannte Freundesgruppen mit einer gemeinsamen Tafel. Gruppen erstellen, umbenennen und entfernen; Summen zählen nur Mitglieder, die teilen.',
            'Requests': 'Eingehende und ausgehende Verbindungsanfragen mit Annehmen, Ablehnen, Entfernen und Blockieren. Eine Verbindung braucht die Zustimmung beider Seiten.',
          }[name]) : line}</p><span class="example-tag">${de ? 'Beispiele' : 'Example'}</span> <code>${esc(de ? ({
            'Overview': '3 Freunde · 2 diese Woche aktiv · 1 Favorit',
            'Leaderboard': '1 · Beispiel-Freund A · 12 h 20 m',
            'Discover': 'Gemeinsame Spiele: Harbor Builder, Skyforge Tycoon',
            'Groups': 'Tycoon crew · 3 Mitglieder · 14 h 20 m zusammen',
            'Requests': 'Eingehend: Beispiel-Freund C · 1 Anfrage',
          }[name]) : ex)}</code></div>`).join('\n          ')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="compare" aria-labelledby="compare-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${de ? 'Vergleich' : 'Compare'}</span>
      <h2 id="compare-h">${de ? 'Zwei Karten, zwei Heatmaps, eine Skala.' : 'Two cards, two heatmaps, one scale.'}</h2>
      <p class="lead">${de ? 'Die Vergleichskarte zeigt gemeinsame Spiele, Bestwert-Duelle, gemeinsame Meilensteine, Profilbesuche und zwei 28-Tage-Heatmaps mit derselben Skala.' : 'The compare card shows shared games, record battles, shared milestones, profile visits and two 28-day heatmaps on the same scale.'}</p>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardCompare(lang)}</div>
      <div class="split-demo__side">
        <h3>${de ? 'Heatmaps lesen' : 'How to read the heatmaps'}</h3>
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>28 Zellen pro Zeile.</b> Jede Zelle ist ein Tag; die letzte ist der ${tt('2026-12-20', '20. Dez. 2026')}.</li>
          <li><b>Leer heißt Lücke.</b> Kein Tag mit Daten, kein geratener Wert.</li>
          <li><b>· heißt null.</b> Der Tag hatte keine gezählte Sitzung.</li>
          <li><b>Blöcke heißen Spielzeit.</b> ░ leicht, ▒ mittel, ▓ hoch, █ Spitze.</li>
          <li><b>Eine Skala, ein Zeitraum.</b> Skalenzeile unter jeder Heatmap, Zeitraum darunter.</li>` : `
          <li><b>28 cells per row.</b> One cell is one day; the last is ${tt('2026-12-20', '20 Dec 2026')}.</li>
          <li><b>Blank means a gap.</b> A day without data, never a guessed value.</li>
          <li><b>· means zero.</b> The day had no counted session.</li>
          <li><b>Blocks mean play time.</b> ░ light, ▒ steady, ▓ high, █ peak.</li>
          <li><b>One scale, one range.</b> Scale line under each heatmap, date range under it.</li>`}
        </ul>
        <div class="method-line"><b>${de ? 'Nur geteilt:' : 'Shared only:'}</b><span>${de ? 'Was ein Freund nicht teilt, erscheint nicht im Vergleich. Ein privater Freund bleibt in der Rangliste ohne Zahlen.' : 'What a friend does not share never appears in Compare. A private friend stays listed without numbers.'}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="challenges" aria-labelledby="challenges-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Herausforderungen' : 'Challenges'}</span><h2 id="challenges-h">${de ? 'Fünf Arten, immer echt, nie geraten.' : 'Five kinds. Always real. Never guessed.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Starte eine Herausforderung gegen einen Freund. Sie beginnt bei echten früheren Werten, läuft ein festes Zeitfenster und endet sauber mit eingefrorenem Ergebnis.' : 'Start a challenge with a friend. It starts from real past stats, runs on a fixed window and expires cleanly with a frozen result.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardChallenge(lang)}</div>
      <div class="split-demo__side">
        <div class="g-chips">
          ${CHALLENGE_TYPES.map((c) => `<span class="g-chip">${de ? ({
            'More sessions': 'Mehr Sitzungen', 'Longest session': 'Längste Sitzung', 'More games': 'Mehr Spiele', 'Higher score': 'Höherer Score', 'More achievements': 'Mehr Abzeichen',
          }[c]) : c}</span>`).join('')}
        </div>
        <ul class="clean-list clean-list--arrow mt-12">
          ${de ? `
          <li><b>Nur geteilte Zähler.</b> Eine Herausforderung liest nur, was dein Freund teilt.</li>
          <li><b>Festes Fenster.</b> Im Beispiel 7 Tage, ${tt('2026-12-14', '14. Dez. 2026')} bis ${tt('2026-12-20', '20. Dez. 2026')}.</li>
          <li><b>Eingefroren am Ende.</b> Läuft sie ab, bleibt das Ergebnis stehen und die Herausforderung schließt.</li>
          <li><b>Keine Vorhersage.</b> PULSE sagt nie voraus, wer gewinnt, und sendet keine automatische Nachricht.</li>
          <li><b>Aufmunterung ist manuell.</b> Ein Freund kann einmal pro Tag manuell aufmuntern, nur wenn sein Schalter „Aufmunterungen“ an ist.</li>` : `
          <li><b>Shared counters only.</b> A challenge reads only what your friend allows.</li>
          <li><b>Fixed window.</b> 7 days in the example, ${tt('2026-12-14', '14 Dec 2026')} to ${tt('2026-12-20', '20 Dec 2026')}.</li>
          <li><b>Frozen at the end.</b> When it expires, the result stays and the challenge closes.</li>
          <li><b>No prediction.</b> PULSE never predicts a winner and never sends an automatic message.</li>
          <li><b>Cheer is manual.</b> A friend can cheer once a day by hand, only when their Cheers switch is on.</li>`}
        </ul>
        <p class="small muted">${de ? 'Beispieldaten. PULSE fügt keine Roblox-Freunde hinzu, kauft nichts, handelt nicht und tritt keinen Spielen bei.' : 'Example data. PULSE never adds Roblox friends, never buys, never trades and never joins games.'}</p>
      </div>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'friends', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* HISTORY                                                           */
/* ---------------------------------------------------------------- */
export function historyPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('history', de);
  const body = `
${pageHero({
  eyebrow: de ? 'Verlauf · PULSE 2.1.0' : 'History · PULSE 2.1.0',
  title: de ? 'Neun Wege in deinen eigenen Spielverlauf.' : 'Nine ways into your own play history.',
  lead: de
    ? 'PULSE 2.1.0 bringt /history: neun Bereiche, die nur deine eigenen beendeten gezählten Sitzungen lesen. Jeder Block zeigt ein festes Beispiel mit Beispieldaten.'
    : 'PULSE 2.1.0 adds /history: nine subsections that read only your own finished counted sessions. Every block carries a fixed example labelled as example data.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Verlauf' : 'History', de ? '/de/history' : '/history']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Karte' : 'Example data in every card'}</span><span class="tag tag--ghost">${de ? 'Nur eigene Daten' : 'Your own data only'}</span><span class="tag tag--ghost">${de ? 'Notizen nur für dich' : 'Notes you only'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#overview">${de ? 'Überblick' : 'Overview'}</a><a href="#nine">${de ? 'Die neun Bereiche' : 'The nine sections'}</a><a href="#calendar">${de ? 'Kalender' : 'Calendar'}</a><a href="#rules">${de ? 'Regeln' : 'Rules'}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="overview" aria-labelledby="overview-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '/history' : '/history'}</span><h2 id="overview-h">${de ? 'Ein Befehl, neun Blickwinkel.' : 'One command, nine views.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Jede Ansicht kommt aus deinen gespeicherten Sitzungen von 2 Minuten oder mehr, datiert nach Berliner Zeit. Kurze Blicke unter 2 Minuten zählen getrennt und nie als Spielzeit.' : 'Every view comes from your stored sessions of 2 minutes or more, dated in Berlin time. Quick looks under 2 minutes are listed separately and never count as play time.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardHistory(lang)}</div>
      <div class="split-demo__side">
        <h3>${de ? 'Was /history öffnet' : 'What /history opens'}</h3>
        <p>${de ? 'Wähle einen der neun Bereiche. Jeder Bereich nutzt nur eigene Daten; keiner liest den Live-Status einer anderen Person.' : 'Pick one of the nine subsections. Each one uses your own data only; none reads another person’s live status.'}</p>
        <div class="grid grid--2 mt-12">
          ${HISTORY_ITEMS.slice(0, 4).map((it, i) => `<a class="mini-link" href="#h-${it.id}"><span aria-hidden="true">${it.glyph}</span> ${de ? ({
            sessions: 'Sitzungen', notes: 'Sitzungsnotizen', capsules: 'Zeitkapseln', dna: 'Sitzungs-DNA', eras: 'PULSE-Epochen', pairing: 'Paar-Finder', mystery: 'Rätselwert', wheel: 'Rotationsrad', calendar: 'Kalender',
          }[it.id]) : it.name.en}</a>`).join('\n          ')}
        </div>
        <div class="method-line"><b>${de ? 'Zeiten:' : 'Times:'}</b><span>${de ? 'Jede Zeit ist ein echtes <code>&lt;time&gt;</code>-Element oder eine geschriebene Dauer wie „2 h 14 m“, nie eine handgeschriebene Uhrzeit mit Zonenname.' : 'Every time is a real <code>&lt;time&gt;</code> element or a written duration like “2 h 14 m”, never a hand-written clock time with a zone name.'}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="nine" aria-labelledby="nine-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Die neun Bereiche' : 'The nine subsections'}</span><h2 id="nine-h">${de ? 'Jeder Bereich in einer Zeile, mit einem echten Beispiel.' : 'Each subsection in one line, with a real example.'}</h2></div>
    <div class="grid grid--3 hist-grid">
      ${HISTORY_ITEMS.map((it, i) => `<article class="info-card holo hist-card" id="h-${it.id}">
        <div class="tag-row" style="justify-content:space-between"><span class="tag">${String(i + 1).padStart(2, '0')} · ${it.glyph}</span><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
        <h3 class="mt-12">${esc(de ? ({
          sessions: 'Sitzungen', notes: 'Sitzungsnotizen', capsules: 'Zeitkapseln', dna: 'Sitzungs-DNA', eras: 'PULSE-Epochen', pairing: 'Paar-Finder', mystery: 'Rätselwert', wheel: 'Rotationsrad', calendar: 'Kalender',
        }[it.id]) : it.name.en)}</h3>
        <p>${esc(de ? it.line.de : it.line.en)}</p>
        ${historyExample(it, lang)}
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section anchor-section" id="calendar" aria-labelledby="calendar-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${de ? 'Kalender' : 'Calendar'}</span>
        <h2 id="calendar-h">${de ? 'Ein Berliner Monat pro Ansicht.' : 'One Berlin month per view.'}</h2>
        <p class="lead">${de ? 'Der Kalender zeigt einen Monat mit echten gezählten Läufen und den Knöpfen Zurück und Weiter. Jede Zelle ist ein Tag.' : 'The Calendar shows one month of real counted plays with Previous and Next buttons. Each cell is one day.'}</p>
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Leer</b> heißt außerhalb des Monats.</li>
          <li><b>·</b> heißt null: keine gezählte Sitzung an diesem Tag.</li>
          <li><b>Blöcke</b> heißen gezählte Spielzeit, von ░ leicht bis █ Spitze.</li>
          <li><b>Skala und Zeitraum</b> stehen unter dem Kalender.</li>` : `
          <li><b>Blank</b> means outside the month.</li>
          <li><b>·</b> means zero: no counted session that day.</li>
          <li><b>Blocks</b> mean counted play time, from ░ light to █ peak.</li>
          <li><b>Scale and range</b> sit under the calendar.</li>`}
        </ul>
      </div>
      <div class="big-callout">
        <p>“${de ? 'Jeder Monat kommt aus deinen echten Sitzungen. Kein Tag wird geschätzt oder gefüllt.' : 'Every month comes from your real sessions. No day is estimated or filled in.'}”</p>
        <cite>${de ? 'PULSE /history' : 'PULSE /history'}</cite>
        <div class="mt-16"><span class="example-tag">${de ? 'Beispielkalender oben mit Beispieldaten' : 'Example calendar above uses example data'}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="rules" aria-labelledby="rules-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Regeln' : 'Rules'}</span><h2 id="rules-h">${de ? 'Was gilt, in kurzen Sätzen.' : 'What holds, in short lines.'}</h2></div>
    <div class="grid grid--3">
      <article class="info-card holo"><span class="tag">${de ? 'Notizen' : 'Notes'}</span><h3 class="mt-12">${de ? 'Nur du siehst Notizen.' : 'Notes are for you only.'}</h3><p>${de ? 'Sitzungsnotizen und ihre Tags sind privat. Sie erscheinen nie auf einer Freundeskarte, in einem Vergleich oder in einem Teilen-Bild.' : 'Session Notes and their tags are private. They never appear on a friend card, in Compare or on a Share image.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Kapseln' : 'Capsules'}</span><h3 class="mt-12">${de ? 'Kapseln bleiben fest.' : 'Capsules stay fixed.'}</h3><p>${de ? 'Eine Zeitkapsel speichert einen Schnappschuss. Der Vergleich nach 30 oder 90 Tagen liest den alten Wert gegen den neuen, nie neu geschätzt.' : 'A Time Capsule stores one snapshot. The compare after 30 or 90 days reads the old value against the new one, never re-estimated.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Rätsel und Rad' : 'Mystery and Wheel'}</span><h3 class="mt-12">${de ? 'Auflösen und echtes Ziehen.' : 'Reveal and real picks.'}</h3><p>${de ? 'Der Rätselwert versteckt die Antwort bis zum Aufdecken. Das Rotationsrad zieht nur aus Spielen, die du wirklich gespielt hast.' : 'Mystery Metric hides its answer until Reveal. The Rotation Wheel picks only from games you actually played.'}</p></article>
    </div>
    <div class="note-card mt-16"><b>${de ? 'Nur Lesen.' : 'Read only.'}</b> ${de ? '/history liest gespeicherte Sitzungen und ändert keine Roblox-Daten, kauft nichts, handelt nicht und tritt keinen Spielen bei.' : '/history reads stored sessions and changes no Roblox data. It never buys, trades or joins games.'}</div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'history', chrome: chromeFor(de) });
}

/* ---------------------------------------------------------------- */
/* PRIVACY / MY DATA                                                 */
/* ---------------------------------------------------------------- */
export function myDataPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor('my-data', de);
  const defaultRows = de ? [
    ['Profil-Sichtbarkeit', 'Standard: nur Freunde', 'Andere Mitglieder sehen dein Profil erst, wenn ihr euch beidseitig freigebt.'],
    ['Statistiken zeigen', 'Standard: an', 'Zeit, Score, Level, Bestwerte und Top-Spiele.'],
    ['Spielverlauf zeigen', 'Standard: an', 'Sitzungen, Heatmaps und Verlaufskarten.'],
    ['Aktivitätsstatus zeigen', 'Standard: aus', 'Eine einfache Zeile aktiv oder ruhig. Nie ein Live-Roblox-Status.'],
    ['Freundesanfragen', 'Standard: an', 'Ob andere dir eine Verbindungsanfrage senden dürfen.'],
    ['Profilbesuche', 'Standard: an', 'Der Besuchszähler auf einem Freundesprofil.'],
    ['Aufmunterungen', 'Standard: aus', 'Eine manuelle Aufmunterung pro Tag von einem Freund.'],
  ] : [
    ['Profile visibility', 'Default: friends only', 'Other members can open your profile only after both sides approve.'],
    ['Show stats', 'Default: on', 'Time, score, level, records and top games.'],
    ['Show play history', 'Default: on', 'Sessions, heatmaps and history cards.'],
    ['Show activity status', 'Default: off', 'A simple active or quiet line. Never a live Roblox status.'],
    ['Friend requests', 'Default: on', 'Whether others can send you a PULSE connection request.'],
    ['Profile visits', 'Default: on', 'The visits counter on a friend profile.'],
    ['Cheers', 'Default: off', 'One manual cheer a day from a friend.'],
  ];
  const body = `
${pageHero({
  eyebrow: de ? 'Datenschutz · Meine Daten' : 'Privacy · My data',
  title: de ? 'Deine Daten, aufgelistet. Deine Schalter, deine Wahl.' : 'Your data, listed. Your switches, yours.',
  lead: de
    ? 'PULSE 2.1.0 bringt /mydata: liste, was PULSE für dich speichert, setze sieben Datenschutz-Schalter, entferne dein Cookie, exportiere pulse-data.json oder lösche alles. Ein Profil ist standardmäßig nur für Freunde sichtbar.'
    : 'PULSE 2.1.0 adds /mydata: list what PULSE stores for you, set seven privacy switches, remove your cookie, export pulse-data.json or delete everything. A profile is friends-only by default.',
  crumbs: crumbs([[de ? 'Start' : 'Home', de ? '/de/' : '/'], [de ? 'Datenschutz' : 'Privacy', de ? '/de/privacy' : '/privacy'], [de ? 'Meine Daten' : 'My data', de ? '/de/my-data' : '/my-data']]),
  extra: `<div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten in jeder Karte' : 'Example data in every card'}</span><span class="tag tag--ghost">${de ? 'Standardmäßig nur für Freunde' : 'Friends only by default'}</span><span class="tag tag--ghost">${de ? 'Cookie nie exportiert' : 'Cookie never exported'}</span></div>`,
})}
<section class="section section--tight" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
  <div class="wrap"><nav class="mini-toc" aria-label="${de ? 'Auf dieser Seite' : 'On this page'}">
    <a href="#list">${de ? 'Was gespeichert ist' : 'What is stored'}</a><a href="#switches">${de ? 'Sieben Schalter' : 'Seven switches'}</a><a href="#cookie">${de ? 'Cookie' : 'Cookie'}</a><a href="#export">${de ? 'Export' : 'Export'}</a><a href="#delete">${de ? 'Löschen' : 'Delete'}</a><a href="#site">${de ? 'Website' : 'This site'}</a>
  </nav></div>
</section>

<section class="section anchor-section" id="list" aria-labelledby="list-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? '/mydata' : '/mydata'}</span><h2 id="list-h">${de ? 'Erst sehen, was da ist. Dann entscheiden.' : 'See what is there first. Then decide.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? '/mydata zeigt eine private Liste. Ein Cookie wird nie angezeigt, nie protokolliert und nie exportiert.' : '/mydata shows one private list. The cookie is never shown, never logged and never exported.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardMyData(lang)}</div>
      <div class="split-demo__side">
        <h3>${de ? 'Vier Dinge, die du tun kannst' : 'Four things you can do'}</h3>
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Daten auflisten.</b> Konto, Cookie-Status, Sitzungen, Profileinstellungen, Verbindungen, Notizen und Kapseln.</li>
          <li><b>Cookie entfernen.</b> Löscht dein gespeichertes Konto-Cookie sofort. Öffentliche Roblox-Abfragen funktionieren weiter ohne Cookie.</li>
          <li><b>JSON exportieren.</b> Sendet <code>pulse-data.json</code> privat an dich. Das Cookie ist nie Teil des Exports.</li>
          <li><b>Alles löschen.</b> Entfernt alle oben gelisteten Daten. Das kann nicht rückgängig gemacht werden.</li>` : `
          <li><b>List data.</b> Account, cookie status, sessions, profile settings, connections, notes and capsules.</li>
          <li><b>Remove cookie.</b> Deletes your stored account cookie at once. Public Roblox reads keep working without it.</li>
          <li><b>Export JSON.</b> Sends <code>pulse-data.json</code> to you privately. The cookie is never part of the export.</li>
          <li><b>Delete all.</b> Removes every item listed. This cannot be undone.</li>`}
        </ul>
        <div class="note-card"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><p>${de ? 'Diese Karte ist gezeichnet. Der echte /mydata läuft nur in Discord und nur für dein eigenes Konto.' : 'This card is drawn. The real /mydata runs only in Discord and only for your own account.'}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="switches" aria-labelledby="switches-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Sieben Datenschutz-Schalter' : 'Seven privacy switches'}</span><h2 id="switches-h">${de ? 'Du entscheidest, was Freunde sehen.' : 'You decide what friends see.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Vier Schalter sind standardmäßig an, zwei aus, und die Profilsichtbarkeit steht auf nur Freunde. Die Karte zeigt Beispielzustände; du setzt jeden Schalter selbst.' : 'Four switches start on, two start off, and profile visibility starts at friends only. The card shows example states; you set each switch yourself.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">${gCardSwitches(lang)}</div>
      <div class="split-demo__side">
        <div class="sub-list">
          ${defaultRows.map(([name, state, line]) => `<div class="sub-item"><b>${esc(name)}</b> <span class="g-chip">${esc(state)}</span><p>${esc(line)}</p></div>`).join('\n          ')}
        </div>
      </div>
    </div>
    <div class="privacy-lines mt-24">
      ${(de ? [
        ['Verbindungen brauchen die Zustimmung beider Seiten.', 'Eine Anfrage bewirkt nichts, bis das andere Mitglied annimmt.'],
        ['Ein Freund sieht nur, was du erlaubst.', 'Jeder Schalter oben entscheidet, was geteilt wird.'],
        ['Blockieren versteckt in beide Richtungen und sagt niemandem etwas.', 'Die blockierte Person sieht dich nicht, und du siehst sie nicht.'],
        ['Ein Profil ist standardmäßig nur für Freunde sichtbar.', 'Vor deiner Zustimmung bleibt dein Profil für andere Mitglieder geschlossen.'],
      ] : [
        ['Connections need approval from both sides.', 'A request does nothing until the other member accepts.'],
        ['A friend sees only what you allow.', 'Each switch above decides what is shared.'],
        ['Blocking hides both ways and tells nobody.', 'The blocked member cannot see you, and you cannot see them.'],
        ['A profile is friends-only by default.', 'Before you approve anyone, your profile stays closed to other members.'],
      ]).map(([h, p], i) => `<article class="privacy-line"><span class="privacy-line__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section anchor-section" id="cookie" aria-labelledby="cookie-h">
  <div class="wrap">
    <div class="two-col">
      <div class="stack" style="gap:12px">
        <span class="eyebrow">${de ? 'Das Cookie' : 'The cookie'}</span>
        <h2 id="cookie-h">${de ? 'Optional. Verschlüsselt. Nie gezeigt.' : 'Optional. Encrypted. Never shown.'}</h2>
        <p class="lead">${de ? 'Roblox zeigt „Spielt gerade“ nur mit Anmeldung. Für gezählte Spielzeit kann jedes Mitglied sein eigenes Konto-Cookie in einem privaten Ablauf hinterlegen.' : 'Roblox serves “playing now” presence only to a signed-in session. For counted play time, each member can add their own account cookie in a private flow.'}</p>
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Verschlüsselt im Ruhezustand.</b> AES-256-GCM in einem eigenen Tresor, nie im Klartext in der Zustandsdatei.</li>
          <li><b>Nie gezeigt.</b> Nicht in Karten, nicht in Fehlern, nicht in Protokollen.</li>
          <li><b>Nie exportiert.</b> <code>pulse-data.json</code> enthält kein Cookie.</li>
          <li><b>Jederzeit entfernbar.</b> „Cookie entfernen“ in /mydata löscht es sofort.</li>
          <li><b>Kein Passwort.</b> PULSE fragt nie nach einem Roblox-Passwort.</li>` : `
          <li><b>Encrypted at rest.</b> AES-256-GCM in its own vault, never clear text in the state file.</li>
          <li><b>Never shown.</b> Not on cards, not in errors, not in logs.</li>
          <li><b>Never exported.</b> <code>pulse-data.json</code> holds no cookie.</li>
          <li><b>Removable any time.</b> Remove cookie in /mydata deletes it at once.</li>
          <li><b>No password.</b> PULSE never asks for a Roblox password.</li>`}
        </ul>
      </div>
      <div class="big-callout">
        <p>“${de ? 'Nur Lesen. Kein Kaufen, kein Handeln, kein Beitritt, keine Nachricht, keine Roblox-Freundschaftsanfrage.' : 'Read only. No buying, no trading, no joins, no messages, no Roblox friend adds.'}”</p>
        <cite>${de ? 'Das Nur-Lese-Versprechen' : 'The read-only promise'}</cite>
        <div class="mt-16">${linkArrow('/privacy', de ? 'Ganzes Versprechen lesen' : 'Read the full promise')}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="export" aria-labelledby="export-h">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div class="stack" style="gap:10px"><span class="eyebrow">${de ? 'Export' : 'Export'}</span><h2 id="export-h">${de ? 'Deine Daten als eine JSON-Datei.' : 'Your data as one JSON file.'}</h2></div>
      <div class="section-head__more"><p class="lead">${de ? 'Export sendet dir privat <code>pulse-data.json</code>. Die Datei enthält Konto, Sitzungen, Summen, Profil, Datenschutz-Einstellungen, Notizen, Kapseln und Verbindungen. Kein Cookie.' : 'Export sends you <code>pulse-data.json</code> privately. The file holds account, sessions, totals, profile, privacy settings, notes, capsules and connections. No cookie.'}</p></div>
    </div>
    <div class="split-demo">
      <div class="split-demo__card">
        <pre class="json-example" aria-label="${de ? 'Beispielinhalt der Exportdatei pulse-data.json mit Beispieldaten' : 'Example content of the pulse-data.json export file with example data'}">${esc(EXPORT_JSON)}</pre>
        <div class="tag-row"><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span><span class="tag tag--ghost">pulse-data.json</span></div>
      </div>
      <div class="split-demo__side">
        <h3>${de ? 'So läuft der Export' : 'How export works'}</h3>
        <ol class="anatomy">
          ${(de ? [
            ['Öffne /mydata.', 'Die Liste zeigt alles, was PULSE für dich speichert.'],
            ['Wähle „JSON exportieren“.', 'Der Export kommt privat nur zu dir.'],
            ['Prüfe die Datei.', 'Das Cookie steht nie darin, auch nicht als Hash.'],
          ] : [
            ['Open /mydata.', 'The list shows everything PULSE stores for you.'],
            ['Choose Export JSON.', 'The file arrives privately, only to you.'],
            ['Check the file.', 'The cookie is never in it, not even as a hash.'],
          ]).map(([h, p], i) => `<li><span class="anatomy__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><b>${esc(h)}</b><span>${esc(p)}</span></div></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section anchor-section" id="delete" aria-labelledby="delete-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Löschen' : 'Delete'}</span><h2 id="delete-h">${de ? 'Alles löschen heißt alles.' : 'Delete all means all of it.'}</h2></div>
    <div class="split-demo">
      <div class="split-demo__card">
        <div class="g-modal" role="group" aria-label="${de ? 'Beispielbestätigung für Alles löschen' : 'Example Delete all confirmation'}. ${de ? 'Beispieldaten' : 'Example data'}.">
          <div class="g-modal__head"><span class="g-kicker"><span class="g-glyph" aria-hidden="true">×</span>${de ? 'ALLES LÖSCHEN' : 'DELETE ALL'}</span><span class="example-tag">${de ? 'Beispieldaten' : 'Example data'}</span></div>
          <p class="g-bio">${de ? 'Das entfernt dein verknüpftes Konto, alle Sitzungen und Summen, dein Profil, Notizen, Kapseln, Verbindungen, Datenschutz-Einstellungen und dein Cookie. Das kann nicht rückgängig gemacht werden.' : 'This removes your linked account, all sessions and totals, your profile, notes, capsules, connections, privacy settings and your cookie. This cannot be undone.'}</p>
          <div class="g-modal__field"><span>${de ? 'Bestätigung verlangt' : 'Confirmation required'}</span><b>DELETE</b></div>
          <div class="g-foot"><span>${de ? 'Beispieldaten · Nur du kannst deine Daten löschen.' : 'Example data · Only you can delete your data.'}</span><b>${de ? 'Dauerhaft.' : 'Permanent.'}</b></div>
        </div>
      </div>
      <div class="split-demo__side">
        <ul class="clean-list clean-list--arrow">
          ${de ? `
          <li><b>Ein Befehl, eine Bestätigung.</b> /mydata löscht erst nach einer klaren Bestätigung.</li>
          <li><b>Verbindungen enden.</b> Freunde sehen dein Profil danach nicht mehr.</li>
          <li><b>Das Cookie geht mit.</b> Es bleibt nirgends zurück.</li>
          <li><b>Kein Restprofil.</b> Es bleibt keine Karte und kein Teilen-Bild auf dem Server.</li>` : `
          <li><b>One command, one confirmation.</b> /mydata deletes only after a clear confirmation.</li>
          <li><b>Connections end.</b> Friends can no longer see your profile.</li>
          <li><b>The cookie goes too.</b> It is not left behind anywhere.</li>
          <li><b>No leftover profile.</b> No card or Share image stays on the server.</li>`}
        </ul>
        <p class="small muted">${de ? 'Beispieldaten. Auf dieser Website gibt es kein Konto und nichts zu löschen.' : 'Example data. This website has no account and nothing to delete.'}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--mesh anchor-section" id="site" aria-labelledby="site-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">${de ? 'Diese Website' : 'This website'}</span><h2 id="site-h">${de ? 'Die Seite ist ruhig und stellt keine Fragen.' : 'The site stays quiet and asks nothing.'}</h2></div>
    <div class="grid grid--3">
      <article class="info-card holo"><span class="tag">${de ? 'Keine Konten' : 'No accounts'}</span><h3 class="mt-12">${de ? 'Kein Login, keine Cookies' : 'No login, no cookies'}</h3><p>${de ? 'Diese Website hat keine Konten, keine Anmeldung, keine Cookies und keine Analyse. Es gibt nichts, womit du dich hier anmelden könntest.' : 'This website has no accounts, no sign-in, no cookies and no analytics. There is nothing here to sign in to.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Nur Beispieldaten' : 'Example data only'}</span><h3 class="mt-12">${de ? 'Jede Demo ist fest' : 'Every demo is fixed'}</h3><p>${de ? 'Jede Karte und jeder Screenshot nutzt feste Beispieldaten und ist direkt daneben als Beispiel markiert. Die Website zeigt nie echte Spielerdaten und nie den Live-Status einer anderen Person.' : 'Every card and screenshot uses fixed example data, labelled as example beside it. The site never shows real player data and never another person’s live status.'}</p></article>
      <article class="info-card holo"><span class="tag">${de ? 'Nur Lesen' : 'Read only'}</span><h3 class="mt-12">${de ? 'Nichts handelt für dich' : 'Nothing acts for you'}</h3><p>${de ? 'PULSE kauft nie, handelt nie, tritt nie Spielen bei, sendet keine Roblox-Nachrichten und fügt keine Roblox-Freunde hinzu. Es liest nur Roblox-Daten und postet Karten in Discord.' : 'PULSE never buys, trades, joins games, sends Roblox messages or adds Roblox friends. It only reads Roblox data and posts cards in Discord.'}</p></article>
    </div>
    <div class="note-card mt-16">${linkArrow('/privacy', de ? 'Datenschutz und Nur-Lese-Versprechen' : 'Privacy and the read-only promise')} ${linkArrow('/friends', de ? 'Freunde und Zustimmung' : 'Friends and approval')} ${linkArrow('/changelog', de ? 'Was 2.1.0 gebracht hat' : 'What 2.1.0 brought')} ${linkArrow('/different', de ? 'Wie PULSE anders ist' : 'How PULSE is different')}</div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang, activeKey: 'my-data', chrome: chromeFor(de) });
}

export { gCardCollection };
