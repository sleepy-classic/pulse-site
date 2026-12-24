/* PULSE site v3.4.0: /listing (English) and /de/listing (German).
   The pitch, the long description opening, the five tags and the five image captions
   are copied word for word from the bot's listing.json. No rewrite.
   The five listing images are the bot's real listing images, converted to local WebP.
   The real invite URL lives only in site.config.json and is used through inviteButton(). */
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, linkArrow, inviteButton, trustNote, inviteAskBlock, routeFor, DE_CHROME, EN_CHROME } from '../ui.mjs';
import { DE_PAGES, BOT_FACTS } from '../data.mjs';

const metaFor = (de, key) => (de ? DE_PAGES.find((p) => p.key === key) : pageMeta(key));

/* Exact words from the bot's listing.json. Do not edit. */
export const LISTING_PITCH = "Track one Roblox player's play time, streaks and profile on Discord.";
export const LISTING_OPENING = 'PULSE reads public Roblox data for one player: play sessions, streaks, goals and a private profile. It never buys, trades, joins games, sends Roblox messages or sends member DMs. PULSE is free.';
export const LISTING_TAGS = ['roblox', 'tracker', 'playtime', 'stats', 'discord'];

/* The five listing images from the bot repo (assets/listing/*.png), converted to local WebP.
   Captions are exact listing.json imageCaptions. Sizes are the local WebP file sizes. */
export const LISTING_IMAGES = [
  {
    file: '01-card-in-channel.webp', w: 1280, h: 800, size: '18.0 KB',
    caption: 'A real PULSE card in a Discord channel.',
    alt: {
      en: 'Example PULSE card in a dark Discord channel shows a PULSE score of 55 out of 100 for a strong play week, 1 h 03 m today, a 3 day streak, a daily goal reached at 100 percent and a Read only footer.',
      de: 'Beispiel-PULSE-Karte in einem dunklen Discord-Kanal zeigt einen PULSE Score von 55 von 100 für eine starke Spielwoche, 1 Std. 03 Min. heute, eine 3-Tage-Serie, ein Tagesziel bei 100 Prozent und die Fußzeile Read only.',
    },
    text: 'PULSE score 55 / 100, a strong play week. Today so far 1 h 03 m, 3 day streak. Daily goal 1 h 03 m of 1 h 00 m, 100% reached. Footer Read 17:10, Read only, example.',
    textDe: 'PULSE Score 55 / 100, eine starke Spielwoche. Heute bisher 1 Std. 03 Min., 3-Tage-Serie. Tagesziel 1 Std. 03 Min. von 1 Std. 00 Min., 100 % erreicht. Fußzeile Read 17:10, Read only, example.',
  },
  {
    file: '02-share-card.webp', w: 1200, h: 630, size: '25.2 KB',
    caption: 'The 1200x630 profile share PNG with one hero number.',
    alt: {
      en: 'Example PULSE profile share card for Classic shows 4.8 h play time all time, a 3 day streak ending today, the line Evening builder and quick visitor and the footer Your numbers only.',
      de: 'Beispiel-Profil-Teilen-Karte von PULSE für Classic zeigt 4,8 Std. Spielzeit insgesamt, eine 3-Tage-Serie, die heute endet, die Zeile Evening builder and quick visitor und die Fußzeile Your numbers only.',
    },
    text: 'PULSE profile · Classic · @krass606 · Evening builder and quick visitor. Play time all time 4.8 h. Streak 3 days, ending today. Footer Your numbers only.',
    textDe: 'PULSE-Profil · Classic · @krass606 · Evening builder and quick visitor. Spielzeit insgesamt 4,8 Std. Serie 3 Tage, endet heute. Fußzeile Your numbers only.',
  },
  {
    file: '03-welcome.webp', w: 1280, h: 800, size: '19.2 KB',
    caption: 'The welcome message with Try it and Setup.',
    alt: {
      en: 'Example PULSE welcome message in Discord invites the reader to try /pulse for a private card and says only the server owner can open private cards, with Try it and Setup buttons.',
      de: 'Beispiel-Willkommensnachricht von PULSE in Discord lädt zum Testen von /pulse für eine private Karte ein, sagt, dass nur der Server-Inhaber private Karten öffnen kann, und zeigt die Knöpfe Try it und Setup.',
    },
    text: 'Welcome to PULSE. Try /pulse for your private card. Only the owner of this server can open the private cards. Buttons: Try it, Setup.',
    textDe: 'Willkommen bei PULSE. Teste /pulse für deine private Karte. Nur der Inhaber dieses Servers kann private Karten öffnen. Knöpfe: Try it, Setup.',
  },
  {
    file: '04-command-list.webp', w: 390, h: 1828, size: '94.4 KB',
    caption: '/help command list built from the live specs.',
    alt: {
      en: 'Example /help card in Discord with six command groups, Member commands, More member commands, Play cards, Discovery, Owner commands and Good to know, each with a command name, options and one plain line.',
      de: 'Beispiel-/help-Karte in Discord mit sechs Befehlsgruppen, Member commands, More member commands, Play cards, Discovery, Owner commands und Good to know, jede mit Befehlsname, Optionen und einer klaren Zeile.',
    },
    text: 'Six /help groups: Member commands, More member commands, Play cards, Discovery, Owner commands, Good to know. Each row has a command name, its options and a one line note.',
    textDe: 'Sechs /help-Gruppen: Member commands, More member commands, Play cards, Discovery, Owner commands, Good to know. Jede Zeile hat einen Befehlsnamen, seine Optionen und eine kurze Zeile.',
  },
  {
    file: '05-privacy-promise.webp', w: 1280, h: 913, size: '47.4 KB',
    caption: 'The privacy promise: read-only Roblox data only.',
    alt: {
      en: 'Example PULSE privacy settings card with ten What others can see rows and switches, seven off and three on, buttons for public profile, stats, history, activity, requests, visits, cheers, headshot, streak and tagline, and a Back to data button.',
      de: 'Beispiel-Datenschutzkarte von PULSE mit zehn Zeilen unter What others can see und Schaltern, sieben aus und drei an, Knöpfen für Public profile, Stats, History, Activity, Requests, Visits, Cheers, Headshot, Streak und Tagline sowie einem Knopf Back to data.',
    },
    text: 'Public profile off · Show stats off · Show play history off · Show activity status off · Friend requests on · Show visits on · Allow cheers off · Show my headshot on · Show my streak off · Show my tagline off. Back to data button. Footer Read 20:00 · Read only · v2.3.0 · example.',
    textDe: 'Public profile aus · Show stats aus · Show play history aus · Show activity status aus · Friend requests an · Show visits an · Allow cheers aus · Show my headshot an · Show my streak aus · Show my tagline aus. Knopf Back to data. Fußzeile Read 20:00 · Read only · v2.3.0 · example.',
  },
];

export function listingPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de, 'listing');
  const L = (en, g) => (de ? g : en);
  const privacyHref = routeFor('privacy', lang);
  const termsHref = routeFor('terms', lang);
  const supportHref = routeFor('faq', lang);
  const images = LISTING_IMAGES.map((img, i) => `<figure class="info-card" style="margin:0;display:grid;gap:10px;min-width:0">
        <img src="/assets/listing/${img.file}" alt="${esc(de ? img.alt.de : img.alt.en)}" width="${img.w}" height="${img.h}" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px">
        <figcaption style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:.9375rem;line-height:1.5;color:var(--text-2)">
          <span class="example-tag">${L('Example data', 'Beispieldaten')}</span>
          <b class="sc-size">${img.w} × ${img.h} px</b>
          <span>· WebP · ${img.size}</span>
          <span lang="en">${esc(img.caption)}</span>
        </figcaption>
        <p class="img-text" data-img-text><b>${L('Text version', 'Textfassung')}:</b> ${esc(de ? img.textDe : img.text)}</p>
      </figure>`).join('\n      ');
  const body = `
${pageHero({
  eyebrow: L('LISTING · THE BOT’S OWN WORDS', 'LISTUNG · DIE WORTE DES BOTS'),
  title: L('The listing, in PULSE’s own words.', 'Die Listung, in den Worten von PULSE.'),
  lead: L('This page shows the real PULSE listing text without a rewrite: the pitch sentence, the opening of the long description, the five tags, the install link with permissions 117824 and the five listing images with their captions. Every word comes from the bot’s own listing.json.', 'Diese Seite zeigt den echten PULSE-Listungstext ohne Umschreiben: den Pitch-Satz, den Anfang der Langbeschreibung, die fünf Tags, den Einladungslink mit Rechten 117824 und die fünf Listing-Bilder mit ihren Bildtexten. Jedes Wort stammt aus der listing.json des Bots.'),
  crumbs: crumbs([[L('Home', 'Start'), de ? '/de/' : '/'], [L('Listing', 'Listung'), de ? '/de/listing' : '/listing']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">Bot ${BOT_FACTS.version}</span><span class="tag tag--ghost">${L(`${BOT_FACTS.tests} tests in ${BOT_FACTS.testFiles} test files`, `${BOT_FACTS.tests} Tests in ${BOT_FACTS.testFiles} Testdateien`)}</span><span class="tag tag--ghost">${L(`${BOT_FACTS.commands} commands`, `${BOT_FACTS.commands} Befehle`)}</span><span class="tag tag--ghost">${L(`${BOT_FACTS.glyphs} glyphs`, `${BOT_FACTS.glyphs} Symbole`)}</span><span class="tag tag--ghost">${L('Permissions 117824', 'Rechte 117824')}</span></div><nav class="jump-nav" aria-label="${L('On this page', 'Auf dieser Seite')}"><a href="#pitch">${L('Pitch', 'Pitch')}</a><a href="#description">${L('Description opening', 'Anfang der Beschreibung')}</a><a href="#tags">Tags</a><a href="#install">${L('Install link', 'Einladungslink')}</a><a href="#images">${L('Images', 'Bilder')}</a></nav>`,
})}

<section class="section section--tight anchor-section" id="pitch" aria-labelledby="listing-pitch-title">
  <div class="wrap wrap--narrow">
    <div class="section-head">
      <span class="eyebrow">${L('Pitch · short description', 'Pitch · Kurzbeschreibung')}</span>
      <h2 id="listing-pitch-title">${L('One sentence that says what PULSE is.', 'Ein Satz, der sagt, was PULSE ist.')}</h2>
    </div>
    <div class="big-callout">
      <p>“${LISTING_PITCH}”</p>
      <cite>listing.json · ${L('pitch / shortDescription', 'pitch / shortDescription')}</cite>
    </div>
    <div class="note-card mt-16">
      <span class="example-tag">${L('Verbatim', 'Wortgleich')}</span>
      <b>${L('Same words as the bot. No rewrite.', 'Dieselben Worte wie im Bot. Kein Umschreiben.')}</b>
      <p>${L('The sentence above is the pitch sentence from the bot’s listing.json, character for character. The long description and the tags below are copied the same way.', 'Der Satz oben ist der Pitch-Satz aus der listing.json des Bots, Zeichen für Zeichen. Die Langbeschreibung und die Tags unten sind genauso übernommen.')}</p>
    </div>
  </div>
</section>

<section class="section anchor-section" id="description" aria-labelledby="listing-desc-title">
  <div class="wrap wrap--narrow">
    <div class="info-card prose">
      <span class="eyebrow">${L('Long description · opening', 'Langbeschreibung · Anfang')}</span>
      <h2 id="listing-desc-title" class="mt-8">${L('How the listing opens.', 'So beginnt die Listung.')}</h2>
      <p lang="en">${LISTING_OPENING}</p>
      <div class="method-line"><b>${L('Source:', 'Quelle:')}</b><span>listing.json · longDescription, ${L('first paragraph, unchanged. The remaining paragraphs stay on the bot listing.', 'erster Absatz, unverändert. Die weiteren Absätze bleiben in der Bot-Listung.')}</span></div>
      ${de ? `<p class="small muted">Diese Worte stehen unverändert auf Englisch in der <code>listing.json</code> des Bots und werden hier nicht ins Deutsche umgeschrieben.</p>` : ''}
    </div>
  </div>
</section>

<section class="section section--tight anchor-section" id="tags" aria-labelledby="listing-tags-title">
  <div class="wrap wrap--narrow">
    <div class="info-card">
      <span class="eyebrow">Tags</span>
      <h2 id="listing-tags-title" class="mt-8">${L('Five tags from the listing.', 'Fünf Tags aus der Listung.')}</h2>
      <div class="tag-row mt-12">${LISTING_TAGS.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <p class="small muted mt-12">${L('Exact tag list from listing.json: roblox, tracker, playtime, stats, discord. Lowercase, no additions.', 'Exakte Tag-Liste aus listing.json: roblox, tracker, playtime, stats, discord. Klein geschrieben, nichts hinzugefügt.')}</p>
    </div>
  </div>
</section>

<section class="section anchor-section" id="install" aria-labelledby="listing-install-title">
  <div class="wrap wrap--narrow">
    <div class="invite-panel">
      <div class="invite-panel__head"><span class="tag">${L('Install link is live', 'Einladungslink ist live')}</span><span class="tag tag--ghost">${L('Permissions: 117824', 'Rechte: 117824')}</span><span class="tag tag--ghost">bot + applications.commands</span><span class="example-tag">${L('Example data on demos', 'Beispieldaten in Demos')}</span></div>
      <h2 id="listing-install-title">${L('Add PULSE with permissions 117824.', 'PULSE mit den Rechten 117824 hinzufügen.')}</h2>
      <p>${L('The Add button opens Discord’s own invite screen for PULSE, the same install link the listing uses. It asks for permission 117824: View Channel (1024), Send Messages (2048), Embed Links (16384), Attach Files (32768), Read History (65536) and Add Reactions (64). That is all PULSE needs to read public Roblox data and post cards in one channel. PULSE never asks for Administrator, Manage Server or Kick, and no Message Content intent is needed.', 'Der Knopf öffnet Discords eigenen Einladungsbildschirm für PULSE, denselben Einladungslink wie in der Listung. Er fragt nach Recht 117824: Kanal sehen (1024), Nachrichten senden (2048), Embeds senden (16384), Dateien anhängen (32768), Verlauf lesen (65536) und Reaktionen hinzufügen (64). Mehr braucht PULSE nicht, um öffentliche Roblox-Daten zu lesen und Karten in einem Kanal zu posten. PULSE fragt nie nach Administrator, Server verwalten oder Kick, und keine Nachrichteninhalts-Absicht ist nötig.')}</p>
      <div class="invite-cta-row">
        ${inviteButton(L('Add PULSE to Discord', 'Zu Discord hinzufügen'), 'btn btn--primary')}
        ${inviteAskBlock(lang)}
      </div>
      ${trustNote(lang)}
      <div class="invite-facts">
        <span class="tag">View Channel · 1024</span>
        <span class="tag">Send Messages · 2048</span>
        <span class="tag">Embed Links · 16384</span>
        <span class="tag">Attach Files · 32768</span>
        <span class="tag">Read History · 65536</span>
        <span class="tag">Add Reactions · 64</span>
        <span class="tag">${L('Total · 117824', 'Summe · 117824')}</span>
        <span class="tag tag--preview">Never Administrator</span>
        <span class="tag tag--preview">No Administrator</span>
        <span class="tag tag--preview">${L('No Manage Server', 'Kein Server verwalten')}</span>
        <span class="tag tag--preview">${L('No Kick', 'Kein Kick')}</span>
        <span class="tag tag--ghost">No Message Content intent</span>
      </div>
      <div class="method-line mt-16"><b>${L('Scopes:', 'Scopes:')}</b><span>bot + applications.commands · ${L('the invite URL lives only in', 'die Einladungs-URL steht nur in')} <code>site.config.json</code>.</span></div>
      <div class="btn-row mt-16">
        <a class="btn btn--ghost btn--sm" href="${privacyHref}">${L('Privacy', 'Datenschutz')} <span class="arr" aria-hidden="true">→</span></a>
        <a class="btn btn--ghost btn--sm" href="${termsHref}">${L('Read terms', 'AGB lesen')} <span class="arr" aria-hidden="true">→</span></a>
        <a class="btn btn--ghost btn--sm" href="${supportHref}">${L('Support FAQ', 'Hilfe-FAQ')} <span class="arr" aria-hidden="true">→</span></a>
      </div>
      <p class="small muted mt-12">${L(`Listing link paths: privacy /privacy, terms /terms, support /faq. The bot registers ${BOT_FACTS.slotsUsed} slash commands and speaks English and German.`, `Listungs-Linkpfade: Datenschutz /privacy, AGB /terms, Hilfe /faq. Der Bot registriert ${BOT_FACTS.slotsUsed} Slash-Befehle und spricht Englisch und Deutsch.`)}</p>
    </div>
  </div>
</section>

<section class="section section--deep anchor-section" id="images" aria-labelledby="listing-images-title">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Five listing images', 'Fünf Listing-Bilder')}</span>
      <h2 id="listing-images-title">${L('The five images, with their real captions.', 'Die fünf Bilder, mit ihren echten Bildtexten.')}</h2>
      <p class="lead">${L('Each picture is one of the five listing images from the bot repo, converted to a local WebP file. The captions are the exact captions from listing.json, shown in English in both languages like the rest of the listing words.', 'Jedes Bild ist eines der fünf Listing-Bilder aus dem Bot-Repo, umgewandelt in eine lokale WebP-Datei. Die Bildtexte sind die exakten Bildtexte aus der listing.json und stehen wie die übrigen Listungsworte in beiden Sprachen auf Englisch.')}</p>
    </div>
    <div class="grid grid--2">
      ${images}
    </div>
    <div class="note-card mt-16">
      <span class="example-tag">${L('Local files', 'Lokale Dateien')}</span>
      <b>${L('Five WebP files: 18.0 KB, 25.2 KB, 19.2 KB, 94.4 KB and 47.4 KB.', 'Fünf WebP-Dateien: 18,0 KB, 25,2 KB, 19,2 KB, 94,4 KB und 47,4 KB.')}</b>
      <p>${L('The original listing PNGs stay in the bot repo at under 600 KB each. On this site the same five pictures sit in /assets/listing/ as WebP files, so the page loads no external image. Demos and screenshots use example data and are labelled so.', 'Die ursprünglichen Listing-PNGs bleiben mit je unter 600 KB im Bot-Repo. Auf dieser Site liegen dieselben fünf Bilder als WebP-Dateien in /assets/listing/, damit die Seite kein externes Bild lädt. Demos und Screenshots nutzen Beispieldaten und sind so gekennzeichnet.')}</p>
    </div>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: de ? 'de' : 'en', activeKey: 'listing', chrome: de ? DE_CHROME : EN_CHROME });
}
