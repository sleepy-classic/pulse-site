/* Glass and depth demo page, English and German (site v2.3).
   One builder for both languages. It shows the three glass tiers, five depth levels,
   three spring values with a Replay button and one card with motion on and off.
   Everything is plainly labelled; every card is example data. */
import { layout, pageMeta, pageHero, crumbs, ctaSection, esc, linkArrow } from '../ui.mjs';
import { DE_PAGES } from '../data.mjs';

const metaFor = (de) => (de ? DE_PAGES.find((p) => p.key === 'glass') : pageMeta('glass'));

export function glassPage(lang = 'en') {
  const de = lang === 'de';
  const meta = metaFor(de);
  const base = de ? '/de' : '';
  const L = (en, g) => (de ? g : en);

  const tiers = [
    {
      n: '1', cls: 'lg-solid', id: 'solid', badge: L('No blur', 'Kein Blur'),
      title: L('Solid panel', 'Feste Fläche'),
      body: L('The base tier. A 78% tint, a 1 px border, an inset top highlight and a raised shadow. It has no blur and no filter.', 'Die Basis-Stufe. Ein 78-%-Tint, ein 1-px-Rand, ein oberes Innen-Highlight und ein gehobener Schatten. Ohne Blur und ohne Filter.'),
      chip: L('Tier 1 · solid panel', 'Stufe 1 · feste Fläche'),
    },
    {
      n: '2', cls: 'lg-blur lg-glow', id: 'blur', badge: L('Real blur', 'Echter Blur'),
      title: L('Blurred glass', 'Blur-Glas'),
      body: L('Real backdrop blur: 18 px with 180% saturation and 110% brightness, over a 5.5% white tint. A top-down white gradient fades out at 55%.', 'Echter Hintergrund-Blur: 18 px mit 180 % Sättigung und 110 % Helligkeit, über einem weißen Tint von 5,5 %. Ein weißer Verlauf von oben blendet bei 55 % aus.'),
      chip: L('Tier 2 · blur 18 px', 'Stufe 2 · Blur 18 px'),
    },
    {
      n: '3', cls: 'lg-refract', id: 'refract', badge: L('SVG filter', 'SVG-Filter'),
      title: L('SVG refraction', 'SVG-Brechung'),
      body: L('One feDisplacementMap with scale 30 and sRGB colour. If a browser cannot draw refraction, this card shows blurred glass, then the solid panel.', 'Eine feDisplacementMap mit Skala 30 und sRGB-Farben. Kann ein Browser keine Brechung zeichnen, zeigt diese Karte Blur-Glas und dann die feste Fläche.'),
      chip: L('Tier 3 · scale 30', 'Stufe 3 · Skala 30'),
    },
  ];

  const depths = [
    ['rest', L('Rest', 'Ruhe'), L('Contact shadow at 1 px, ambient shadow at 4 px. A card sitting still on the page.', 'Kontaktschatten bei 1 px, Umgebungsschatten bei 4 px. Eine Karte, die still auf der Seite liegt.')],
    ['hover', L('Hover', 'Hover'), L('The shadow grows and the raised surface turns a little lighter.', 'Der Schatten wächst und die gehobene Fläche wird etwas heller.')],
    ['popover', L('Popover', 'Popover'), L('Floats over content: small menus and popovers.', 'Schwebt über dem Inhalt: kleine Menüs und Popover.')],
    ['modal', L('Modal', 'Modal'), L('The highest lift: one dialog in front of the page.', 'Die höchste Ebene: ein Dialog vor der Seite.')],
    ['toast', L('Toast', 'Toast'), L('A quick notice with a soft, wide shadow.', 'Ein kurzer Hinweis mit weichem, breitem Schatten.')],
  ];

  const springs = [
    ['press', 'Press', L('500 / 30', '500 / 30'), L('Small taps and buttons. 210 ms, 25% shorter on a phone.', 'Kleine Taps und Knöpfe. 210 ms, 25 % kürzer auf dem Handy.')],
    ['card', 'Card', L('380 / 30', '380 / 30'), L('Cards and layout. 300 ms, 25% shorter on a phone.', 'Karten und Layout. 300 ms, 25 % kürzer auf dem Handy.')],
    ['sheet', 'Sheet', L('380 / 36', '380 / 36'), L('Sheets and route changes. 420 ms, 25% shorter on a phone.', 'Sheets und Seitenwechsel. 420 ms, 25 % kürzer auf dem Handy.')],
  ];

  const body = `
${pageHero({
  eyebrow: L('Glass and depth demo', 'Glas- und Tiefen-Demo'),
  title: L('Glass you can see. Depth you can feel.', 'Glas, das du siehst. Tiefe, die du spürst.'),
  lead: L('This page shows the site look up close: three glass tiers, five depth levels, three springs with a Replay button and one card with motion on and off. Everything is labelled in plain words. Every card and number here is example data.', 'Diese Seite zeigt den Look der Website aus der Nähe: drei Glas-Stufen, fünf Tiefen-Ebenen, drei Federn mit Replay-Knopf und eine Karte mit Bewegung an und aus. Alles ist in klaren Worten beschriftet. Jede Karte und jede Zahl hier sind Beispieldaten.'),
  crumbs: crumbs([[L('Home', 'Start'), base + '/'], [L('Glass and depth demo', 'Glas- und Tiefen-Demo'), base + '/glass']]),
  extra: `<div class="tag-row"><span class="example-tag">${L('Example data', 'Beispieldaten')}</span><span class="tag tag--ghost">${L('Site v2.3', 'Website v2.3')}</span><span class="tag tag--ghost">${L('No libraries', 'Keine Bibliotheken')}</span></div>`,
})}
<section class="section section--tight" aria-label="${L('On this page', 'Auf dieser Seite')}">
  <div class="wrap"><nav class="mini-toc" aria-label="${L('On this page', 'Auf dieser Seite')}">
    <a href="#tiers">${L('Three glass tiers', 'Drei Glas-Stufen')}</a><a href="#depth">${L('Five depth levels', 'Fünf Tiefen-Ebenen')}</a><a href="#springs">${L('Three springs', 'Drei Federn')}</a><a href="#card">${L('Motion on and off', 'Bewegung an und aus')}</a>
  </nav></div>
</section>

<section class="section section--tight anchor-section" id="tiers" aria-labelledby="tiers-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Three glass tiers', 'Drei Glas-Stufen')}</span>
      <h2 id="tiers-h">${L('One recipe. Three fallback tiers.', 'Ein Rezept. Drei Fallback-Stufen.')}</h2>
      <p class="lead">${L('The browser picks the best tier it can draw, in this order: solid panel, then blurred glass, then SVG refraction. A browser without refraction still gets a deliberate panel.', 'Der Browser wählt die beste Stufe, die er zeichnen kann, in dieser Reihenfolge: feste Fläche, dann Blur-Glas, dann SVG-Brechung. Ein Browser ohne Brechung bekommt trotzdem eine bewusste Fläche.')}</p>
    </div>
    <div class="demo-stripes">
      <div class="demo-tiers">
        ${tiers.map((t) => `<article class="demo-tier ${t.cls}" data-tier="${esc(t.id)}">
          <div class="demo-tier__top"><span class="demo-num">${esc(t.n)}</span><span class="tag tag--ghost">${esc(t.badge)}</span></div>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.body)}</p>
          <span class="demo-chip">${esc(t.chip)}</span>
        </article>`).join('\n        ')}
      </div>
    </div>
    <p class="small muted mt-12">${L('The stripes under the three cards are a plain surface, so blur and refraction are easy to see. Never glass on glass: a glass card sits on a plain surface. One backdrop read per group: one bar behind a row of icons.', 'Die Streifen unter den drei Karten sind eine schlichte Fläche, damit Blur und Brechung gut sichtbar sind. Nie Glas auf Glas: Eine Glaskarte sitzt auf einer schlichten Fläche. Ein Backdrop-Lesen pro Gruppe: Ein Balken hinter einer Reihe von Symbolen.')}</p>
  </div>
</section>

<section class="section section--mesh anchor-section" id="depth" aria-labelledby="depth-h">
  <div class="dots-edge dots-edge--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Five depth levels', 'Fünf Tiefen-Ebenen')}</span>
      <h2 id="depth-h">${L('One light from the top left.', 'Ein Licht von oben links.')}</h2>
      <p class="lead">${L('Every raised surface has two shadows: a contact shadow at 1 to 2 px and an ambient shadow about four times wider and softer. There are five levels only, each a fixed pair of shadows written as CSS variables. Shadows use the dark page hue, never black.', 'Jede gehobene Fläche hat zwei Schatten: einen Kontaktschatten bei 1 bis 2 px und einen etwa viermal breiteren, weicheren Umgebungsschatten. Es gibt nur fünf Ebenen, jede als festes Schattenpaar in CSS-Variablen. Schatten nutzen den dunklen Seitenton, nie Schwarz.')}</p>
    </div>
    <div class="demo-depth-grid">
      ${depths.map(([id, name, line]) => `<article class="demo-depth depth-${id}" data-depth="${id}">
        <span class="demo-depth__tag mono">--depth-${id}</span>
        <h3>${esc(name)}</h3>
        <p>${esc(line)}</p>
      </article>`).join('\n      ')}
    </div>
    <p class="small muted mt-12">${L('In dark mode a raised surface gets lighter as its shadow gets stronger. Every card still looks raised with motion off.', 'Im Dunkelmodus wird eine gehobene Fläche heller, während ihr Schatten stärker wird. Jede Karte sieht auch ohne Bewegung gehoben aus.')}</p>
  </div>
</section>

<section class="section anchor-section" id="springs" aria-labelledby="springs-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Three springs', 'Drei Federn')}</span>
      <h2 id="springs-h">${L('Press Replay. Watch it settle.', 'Drück Replay. Sieh es zur Ruhe kommen.')}</h2>
      <p class="lead">${L('One spring set is used everywhere: press 500/30, layout 380/30, card 380/30, sheet 380/36 and gentle 200/26. Three are shown here. Press Replay to run them again.', 'Überall gilt ein Feder-Set: Press 500/30, Layout 380/30, Card 380/30, Sheet 380/36 und Gentle 200/26. Drei sind hier zu sehen. Drück Replay, um sie erneut abzuspielen.')}</p>
    </div>
    <div class="demo-springs" data-springs>
      ${springs.map(([id, name, value, line]) => `<article class="demo-spring" data-spring="${id}">
        <div class="spring-stage" aria-hidden="true"><span class="spring-chip spring-chip--${id}">${esc(name)}</span></div>
        <h3>${esc(name)} <span class="demo-spring__value mono">${esc(value)}</span></h3>
        <p>${esc(line)}</p>
      </article>`).join('\n      ')}
      <div class="demo-replay-row">
        <button type="button" class="btn btn--primary lg lg-blur lg-glow" data-spring-replay>${L('Replay springs', 'Federn neu abspielen')}</button>
        <span class="demo-tick">${L('Number tick', 'Zahlen-Tick')}: <b data-spring-tick>77</b></span>
      </div>
    </div>
    <p class="small muted mt-12">${L('Durations: small things 100 to 250 ms, cards 220 to 330 ms, sheets and route changes 280 to 500 ms, and 20 to 30% less on phones. Hover in and hover out share one transition. Tabs, progress bars and numbers never overshoot. A number that changes ticks once in 300 to 500 ms and stops; nothing counts up on every refresh. For comparison, the full spring set is gentle 200/26 and layout 380/30 as well.', 'Dauern: Kleinteile 100 bis 250 ms, Karten 220 bis 330 ms, Sheets und Seitenwechsel 280 bis 500 ms und 20 bis 30 % kürzer auf dem Handy. Hover rein und raus teilen eine Transition. Tabs, Fortschrittsbalken und Zahlen schießen nie über. Eine Zahl, die sich ändert, tickt einmal in 300 bis 500 ms und stoppt; nichts zählt bei jedem Neuladen hoch. Zum Vergleich: Zum vollen Feder-Set gehören auch Gentle 200/26 und Layout 380/30.')}</p>
  </div>
</section>

<section class="section section--deep anchor-section" id="card" aria-labelledby="card-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">${L('Motion on and off', 'Bewegung an und aus')}</span>
      <h2 id="card-h">${L('The same card, two ways.', 'Dieselbe Karte, zwei Arten.')}</h2>
      <p class="lead">${L('The left card tilts with your pointer: 900 px perspective, 4 degrees across, 6 degrees down, a 12 px lift and a glare that slides the other way. It returns exactly flat when you leave or lift your finger. The right card has no motion and keeps the same raised shadow.', 'Die linke Karte neigt sich mit deinem Zeiger: 900 px Perspektive, 4 Grad quer, 6 Grad nach unten, 12 px angehoben und ein Glanz, der in die andere Richtung wandert. Sie wird genau flach, wenn du gehst oder den Finger hebst. Die rechte Karte hat keine Bewegung und behält denselben gehobenen Schatten.')}</p>
    </div>
    <div class="demo-cards">
      <article class="demo-card lg-tint lg-glow lg-tilt" data-tilt data-motion="on">
        <div class="demo-card__head"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><span class="tag">${L('Motion on', 'Bewegung an')}</span></div>
        <h3>${L('Example card', 'Beispielkarte')}</h3>
        <div class="demo-card__lines">
          <div class="g-line"><span>${L('Top game', 'Top-Spiel')}</span><b>Harbor Builder</b></div>
          <div class="g-line"><span>${L('This week · last 7 days', 'Diese Woche · letzte 7 Tage')}</span><b>1h 40m</b></div>
          <div class="g-line"><span>${L('Streak', 'Serie')}</span><b>12 ${L('days', 'Tage')}</b></div>
        </div>
        <span class="demo-card__foot">${L('Example data · pointer tilt only · 250 ms', 'Beispieldaten · nur Zeiger-Neigung · 250 ms')}</span>
      </article>
      <article class="demo-card lg-tint" data-motion="off">
        <div class="demo-card__head"><span class="glyph glyph--clay glyph--sm" aria-hidden="true">●</span><span class="tag tag--ghost">${L('Motion off', 'Bewegung aus')}</span></div>
        <h3>${L('The same card, still', 'Dieselbe Karte, still')}</h3>
        <div class="demo-card__lines">
          <div class="g-line"><span>${L('Top game', 'Top-Spiel')}</span><b>Harbor Builder</b></div>
          <div class="g-line"><span>${L('This week · last 7 days', 'Diese Woche · letzte 7 Tage')}</span><b>1h 40m</b></div>
          <div class="g-line"><span>${L('Streak', 'Serie')}</span><b>12 ${L('days', 'Tage')}</b></div>
        </div>
        <span class="demo-card__foot">${L('Example data · rest shadow only · no tilt', 'Beispieldaten · nur Ruheschatten · keine Neigung')}</span>
      </article>
    </div>
    <p class="small muted mt-12">${L('On a phone, tilt comes from the pointer or finger only, never from scroll, and stays small. With reduced motion or saveData, both cards hold a still, finished frame.', 'Auf dem Handy kommt die Neigung nur vom Zeiger oder Finger, nie vom Scrollen, und bleibt klein. Bei reduzierter Bewegung oder saveData halten beide Karten ein stilles, fertiges Bild.')} ${linkArrow(base + '/features', L('See the real card system', 'Das echte Kartensystem ansehen'))}</p>
  </div>
</section>

${ctaSection(lang)}
`;
  return layout(meta, { body, lang: lang === 'de' ? 'de' : 'en', activeKey: 'glass' });
}
