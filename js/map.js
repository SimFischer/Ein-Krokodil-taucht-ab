import { STATIONS as ALL } from './data.js';
import { svgEl, toast } from './ui.js';
import { sfx } from './sfx.js';
import { BILD, findeBild, portrait } from './bilder.js';
import { TEILE } from './karte-teile.js';

const GROUND = 300;
const STATIONS = ALL.filter(s => s.karte !== false);

// Querschnitt durch die Stadt: oben Pauls Haus, unten Kanäle und Lager.
const MAP_SVG = `
<svg viewBox="0 0 1600 900" class="map-svg" role="img" aria-label="Querschnitt durch die Stadt mit Kanalisation">
  <defs>
    <linearGradient id="m-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1c3152"/><stop offset=".55" stop-color="#6f527a"/><stop offset="1" stop-color="#f0a35c"/>
    </linearGradient>
    <linearGradient id="m-soil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6b4a2f"/><stop offset=".35" stop-color="#4a3221"/><stop offset="1" stop-color="#1c130d"/>
    </linearGradient>
    <pattern id="m-bricks" width="60" height="30" patternUnits="userSpaceOnUse">
      <rect width="60" height="30" fill="#5c3526"/>
      <path d="M0 1H60M0 16H60M1 0V15M31 15V30" stroke="#331a10" stroke-width="2.5"/>
    </pattern>
    <pattern id="m-wave" width="80" height="22" patternUnits="userSpaceOnUse">
      <path d="M0 7 Q20 0 40 7 T80 7 V22 H0Z" fill="#2b8a83"/>
      <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="80 0" dur="4s" repeatCount="indefinite"/>
    </pattern>
    <radialGradient id="m-reveal">
      <stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="m-fire">
      <stop offset="0" stop-color="#ffb347" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/>
    </radialGradient>
    <mask id="m-dark" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
      <rect width="1600" height="900" fill="#fff"/>
      <g class="reveals"></g>
      <circle class="torch" cx="-500" cy="-500" r="140" fill="url(#m-reveal)"/>
    </mask>
    <clipPath id="marker-clip"><circle r="31"/></clipPath>
  </defs>

  <!-- Himmel und Stadt -->
  <rect width="1600" height="300" fill="url(#m-sky)"/>
  <circle cx="1185" cy="262" r="70" fill="#ffd27a" opacity=".8"/>
  <g fill="#2a3050">
    <rect x="0" y="190" width="90" height="110"/><rect x="96" y="148" width="72" height="152"/>
    <rect x="520" y="168" width="82" height="132"/><rect x="606" y="128" width="62" height="172"/>
    <rect x="672" y="200" width="92" height="100"/><rect x="878" y="158" width="72" height="142"/>
    <rect x="954" y="118" width="56" height="182"/><rect x="1012" y="186" width="40" height="114"/>
  </g>
  <g fill="#f6d27a" opacity=".65">
    <rect x="110" y="166" width="12" height="14"/><rect x="140" y="196" width="12" height="14"/><rect x="618" y="150" width="12" height="14"/>
    <rect x="640" y="190" width="12" height="14"/><rect x="890" y="180" width="12" height="14"/><rect x="966" y="140" width="12" height="14"/>
    <rect x="984" y="210" width="12" height="14"/><rect x="540" y="196" width="12" height="14"/><rect x="30" y="214" width="12" height="14"/>
  </g>

  <!-- Pauls Haus -->
  <rect x="280" y="168" width="200" height="132" fill="#ead8b2"/>
  <polygon points="262,174 380,92 498,174" fill="#a5432b"/>
  <rect x="440" y="104" width="22" height="46" fill="#7c3322"/>
  <rect x="302" y="190" width="44" height="38" fill="#ffd77a" stroke="#6b4a2f" stroke-width="4"/>
  <rect x="414" y="190" width="44" height="38" fill="#ffd77a" stroke="#6b4a2f" stroke-width="4"/>
  <rect x="356" y="236" width="40" height="64" rx="4" fill="#6b3b24"/>
  <path d="M401 300 l-7 -14 l9 -10 l-5 -13" stroke="#5a3a24" stroke-width="3" fill="none"/>

  <!-- Supermarkt mit Containern -->
  <rect x="1040" y="196" width="200" height="104" fill="#dfe6e8"/>
  <rect x="1040" y="196" width="200" height="26" fill="#c0392b"/>
  <text x="1140" y="215" class="map-sign">SUPERMARKT</text>
  <rect x="1060" y="238" width="160" height="40" fill="#9fc7d3"/>
  <rect x="1252" y="262" width="76" height="38" rx="4" fill="#3d6f4a"/>
  <rect x="1248" y="254" width="84" height="10" rx="3" fill="#2f5a3b"/>

  <!-- Baumarkt -->
  <rect x="1360" y="120" width="226" height="180" fill="#e39a32"/>
  <rect x="1360" y="120" width="226" height="32" fill="#8c4a12"/>
  <text x="1473" y="143" class="map-sign">BAUMARKT</text>
  <rect x="1500" y="246" width="56" height="54" fill="#5b3a1c"/>

  <!-- Erde -->
  <rect y="300" width="1600" height="600" fill="url(#m-soil)"/>
  <rect y="294" width="560" height="10" fill="#4d7a37"/>
  <rect x="560" y="292" width="1040" height="12" fill="#3a3e44"/>
  <ellipse cx="820" cy="298" rx="28" ry="6" fill="#1b1d20" stroke="#6b7076" stroke-width="2"/>
  <g fill="#2f2015" opacity=".7">
    <ellipse cx="140" cy="360" rx="18" ry="9"/><ellipse cx="660" cy="380" rx="12" ry="7"/><ellipse cx="1040" cy="350" rx="20" ry="9"/>
    <ellipse cx="1420" cy="390" rx="14" ry="8"/><ellipse cx="90" cy="740" rx="22" ry="10"/><ellipse cx="620" cy="790" rx="16" ry="8"/>
    <ellipse cx="1340" cy="790" rx="20" ry="10"/><ellipse cx="1520" cy="560" rx="16" ry="8"/>
  </g>

  <!-- Schächte -->
  <g fill="#0d1719" stroke="#5c3526" stroke-width="6">
    <rect x="388" y="300" width="26" height="118"/><rect x="808" y="300" width="24" height="118"/>
    <rect x="548" y="516" width="26" height="82"/><rect x="1236" y="516" width="26" height="82"/>
    <rect x="328" y="686" width="26" height="70"/><rect x="988" y="686" width="26" height="60"/>
  </g>
  <path d="M394 306V414M408 306V414M394 322H408M394 340H408M394 358H408M394 376H408M394 394H408
           M813 306V414M827 306V414M813 322H827M813 340H827M813 358H827M813 376H827M813 394H827"
        stroke="#8a9192" stroke-width="2.5"/>

  <!-- Hauptkanal -->
  <rect x="60" y="410" width="1480" height="112" rx="56" fill="url(#m-bricks)"/>
  <rect x="74" y="424" width="1452" height="84" rx="42" fill="#0e1a1c"/>
  <rect x="100" y="482" width="1400" height="24" fill="url(#m-wave)"/>

  <!-- Unterer Kanal -->
  <rect x="160" y="590" width="1300" height="100" rx="50" fill="url(#m-bricks)"/>
  <rect x="174" y="604" width="1272" height="72" rx="36" fill="#0e1a1c"/>
  <rect x="196" y="654" width="1228" height="20" fill="url(#m-wave)"/>

  <!-- Vorratskammer -->
  <path d="M220 884V792Q340 722 460 792V884Z" fill="url(#m-bricks)"/>
  <path d="M234 884V798Q340 740 446 798V884Z" fill="#1b1410"/>
  <g stroke="#7a5a3a" stroke-width="5"><path d="M256 820H424M256 856H424"/></g>
  <g><rect x="266" y="800" width="14" height="20" fill="#c0392b"/><rect x="286" y="804" width="14" height="16" fill="#e5b33c"/>
     <rect x="380" y="798" width="16" height="22" fill="#3d8fc4"/><rect x="300" y="836" width="22" height="20" fill="#8bb34a"/>
     <rect x="396" y="838" width="14" height="18" fill="#c0392b"/></g>

  <!-- Warmes Becken der Großwäscherei -->
  <path d="M1290 892V800Q1430 724 1570 800V892Z" fill="url(#m-bricks)"/>
  <path d="M1304 892V806Q1430 742 1556 806V892Z" fill="#1a1312"/>
  <rect x="1310" y="846" width="240" height="40" fill="#b8573a" opacity=".55" class="map-warm"/>
  <path d="M1350 838q8 -14 0 -28M1430 836q8 -14 0 -28M1510 838q8 -14 0 -28" stroke="#f0b49a" stroke-width="3" fill="none" opacity=".6"/>

  <!-- Lager der Kanalbande -->
  <path d="M770 892V792Q1000 690 1230 792V892Z" fill="url(#m-bricks)"/>
  <path d="M784 892V798Q1000 708 1216 798V892Z" fill="#26170f"/>
  <circle cx="1000" cy="862" r="130" fill="url(#m-fire)" class="map-fireglow"/>
  <rect x="810" y="830" width="70" height="52" fill="#7a4e26" stroke="#4a2f17" stroke-width="3"/>
  <rect x="1110" y="852" width="90" height="24" rx="10" fill="#6d7fa6"/>
  <g transform="translate(1000 880)">
    <rect x="-34" y="-6" width="68" height="10" rx="4" fill="#5b371c" transform="rotate(10)"/>
    <rect x="-34" y="-6" width="68" height="10" rx="4" fill="#5b371c" transform="rotate(-10)"/>
    <path class="map-flame" d="M-18 -4C-24 -22 -8 -34 0 -56C8 -34 24 -22 18 -4Z" fill="#ff9a2e"/>
  </g>

  <image class="map-bild" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
  <g class="map-teile"></g>
  <!-- Schwimmende Krokodile (nur im Licht zu sehen) -->
  <g transform="translate(0 452)"><g class="swim"><use href="#croc" width="150" height="48"/></g></g>
  <g transform="translate(0 626)"><g class="swim-back"><g transform="scale(-1 1)"><use href="#croc" x="-130" width="130" height="42"/></g></g></g>

  <!-- Tropfen -->
  <g class="map-drops" fill="#7fd6dc">
    <circle cx="300" cy="428" r="3.5"><animate attributeName="cy" values="428;486" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="2.4s" repeatCount="indefinite"/></circle>
    <circle cx="930" cy="428" r="3.5"><animate attributeName="cy" values="428;486" dur="3.1s" begin="1s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="3.1s" begin="1s" repeatCount="indefinite"/></circle>
    <circle cx="1400" cy="428" r="3.5"><animate attributeName="cy" values="428;486" dur="2.7s" begin=".5s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="2.7s" begin=".5s" repeatCount="indefinite"/></circle>
    <circle cx="560" cy="608" r="3"><animate attributeName="cy" values="608;658" dur="2.2s" begin="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="2.2s" begin="1.4s" repeatCount="indefinite"/></circle>
  </g>

  <!-- Dunkelheit unter der Erde -->
  <rect class="map-dark" x="0" y="304" width="1600" height="596" fill="#02080a" opacity=".95" mask="url(#m-dark)"/>

  <g class="markers"></g>
</svg>`;

// Knopf-Positionen passend zum Kartenbild img/karte.* (nur wenn das Bild vorhanden ist)
const BILD_POS = {
  haus: [250, 150], loch: [480, 252], auftauchen: [740, 168], tonne: [1190, 175], baumarkt: [1520, 190],
  fundstuecke: [270, 335], bande: [712, 268], rohre: [960, 338], wahrheiten: [1235, 340], brief: [1480, 352],
  dilemma: [358, 555], eid: [1048, 555], floss: [1335, 548],
  vorrat: [340, 800], lager: [612, 692], waerme: [1460, 700]
};

export function createMap(container, { onOpen }) {
  container.innerHTML = MAP_SVG;
  const svg = container.querySelector('svg');
  const reveals = svg.querySelector('.reveals');
  const markers = svg.querySelector('.markers');
  const mapBild = svg.querySelector('.map-bild');
  let mitBild = false;
  let lastState = null;
  const pos = s => (mitBild && BILD_POS[s.id]) || [s.x, s.y];
  findeBild(BILD.karte).then(src => {
    if (!src) { mapBild.remove(); return; }
    mapBild.setAttribute('href', src);
    svg.classList.add('has-bild');
    mitBild = true;
    if (lastState) update(lastState);
    ladeTeile();
  });

  // Erzählkarte: veränderte Bildausschnitte, die beim Freischalten einer Station einblenden.
  const teile = new Map();
  async function ladeTeile() {
    for (const [id, [x, y, width, height]] of Object.entries(TEILE)) {
      const src = await findeBild(BILD.teil(id), ['png']);
      if (!src) continue;
      const img = svgEl('image', { href: src, x, y, width, height, class: 'map-teil', preserveAspectRatio: 'none' });
      svg.querySelector('.map-teile').append(img);
      teile.set(id, img);
    }
    if (lastState) zeigeTeile(lastState, false);
  }
  function zeigeTeile(state, animiert = true) {
    for (const [id, img] of teile) {
      const offen = state.stations[id] && state.stations[id] !== 'locked';
      if (offen && !img.classList.contains('sichtbar') && animiert) img.classList.add('neu');
      img.classList.toggle('sichtbar', Boolean(offen));
    }
  }
  const torch = svg.querySelector('.torch');
  const revealCircles = new Map();
  let fresh = null;

  // Taschenlampe: Finger oder Maus leuchtet die Dunkelheit aus.
  const toSvg = event => {
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(svg.getScreenCTM().inverse());
  };
  svg.addEventListener('pointermove', event => {
    const p = toSvg(event);
    torch.setAttribute('cx', p.x);
    torch.setAttribute('cy', p.y);
  });
  svg.addEventListener('pointerleave', () => {
    torch.setAttribute('cx', -500);
    torch.setAttribute('cy', -500);
  });

  function marker(station, status) {
    const locked = status === 'locked';
    const g = svgEl('g', {
      class: `station-marker ${status}${fresh === station.id ? ' fresh' : ''}`,
      transform: `translate(${pos(station).join(' ')})`,
      role: 'button',
      tabindex: '0',
      'aria-label': locked ? 'Verschlossene Station' : station.name
    });
    g.append(
      svgEl('circle', { class: 'pulse', r: 34 }),
      svgEl('circle', { class: 'disc', r: 34 })
    );
    const icon = svgEl('text', { class: 'icon', y: 12 });
    icon.textContent = locked ? '🔒' : station.icon;
    g.append(icon);
    if (!locked) findeBild(BILD.station(station.id)).then(src => {
      if (!src) return;
      icon.replaceWith(svgEl('image', { href: src, x: -31, y: -31, width: 62, height: 62, 'clip-path': 'url(#marker-clip)', preserveAspectRatio: 'xMidYMid slice', class: 'marker-bild' }));
    });
    if (status === 'done') {
      const badge = svgEl('g', { class: 'badge', transform: 'translate(26 -26)' });
      const check = svgEl('text', { y: 6 });
      check.textContent = '✓';
      badge.append(svgEl('circle', { r: 13 }), check);
      g.append(badge);
    }
    const label = locked ? '???' : station.name;
    const width = label.length * 10.5 + 34;
    const plate = svgEl('g', { class: 'plate' });
    const text = svgEl('text', { y: 67 });
    text.textContent = label;
    plate.append(svgEl('rect', { x: -width / 2, y: 44, width, height: 32, rx: 16 }), text);
    g.append(plate);

    const activate = () => {
      if (locked) {
        sfx.drip();
        g.classList.remove('shake');
        void g.getBBox();
        g.classList.add('shake');
        toast('Diese Station ist noch verschlossen. Lest weiter!');
        return;
      }
      sfx.click();
      onOpen(station.id);
    };
    g.addEventListener('click', activate);
    g.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } });
    return g;
  }

  // Lichtkegel weich aufziehen (Masken reagieren nicht auf CSS-Übergänge).
  function tweenRadius(circle, target) {
    const from = Number(circle.getAttribute('r')) || 0;
    if (from === target) return;
    const start = performance.now();
    const duration = 1600;
    cancelAnimationFrame(circle._frame);
    const step = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      circle.setAttribute('r', from + (target - from) * eased);
      if (t < 1) circle._frame = requestAnimationFrame(step);
    };
    circle._frame = requestAnimationFrame(step);
  }

  function update(state) {
    lastState = state;
    zeigeTeile(state);
    markers.replaceChildren(...STATIONS.map(s => marker(s, state.stations[s.id])));
    for (const s of STATIONS) {
      if (s.y < GROUND) continue;
      const status = state.stations[s.id];
      let circle = revealCircles.get(s.id);
      if (!circle) {
        circle = svgEl('circle', { cx: s.x, cy: s.y, r: 0, fill: 'url(#m-reveal)', class: 'reveal' });
        reveals.append(circle);
        revealCircles.set(s.id, circle);
      }
      tweenRadius(circle, status === 'locked' ? 0 : status === 'done' ? 240 : 200);
    }
  }

  // Tiefster freigelegter Punkt in Metern (für die Anzeige oben).
  function depth(state) {
    const deepest = Math.max(GROUND, ...STATIONS.filter(s => state.stations[s.id] !== 'locked').map(s => s.y));
    return Math.round((deepest - GROUND) / 600 * 30);
  }

  return {
    update,
    depth,
    highlight(id) { fresh = id; setTimeout(() => { fresh = null; }, 8000); }
  };
}
