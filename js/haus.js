import { HAUS } from './data.js';
import { el, btn, svgEl, openModal, closeModal, toast, isTeacher } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, removeNote, getMeta, setMeta } from './notes.js';
import { createHoertext } from './hoertext.js';
import { BILD, findeBild, portrait } from './bilder.js';

// Station „Das Haus“ (Kapitel 2): Links das Badezimmer, in dem alles passiert, rechts die Aufträge.
const SCENE = `
<svg viewBox="0 0 1000 800" class="haus-svg" role="img" aria-label="Das Badezimmer in Pauls Wohnung">
  <defs>
    <pattern id="h-tiles" width="60" height="60" patternUnits="userSpaceOnUse">
      <rect width="60" height="60" fill="#cfe4e2"/><path d="M0 1H60M1 0V60" stroke="#a9c6c3" stroke-width="3"/>
    </pattern>
    <pattern id="h-floor" width="80" height="80" patternUnits="userSpaceOnUse">
      <rect width="80" height="80" fill="#8a6b52"/><rect width="40" height="40" fill="#7a5c45"/><rect x="40" y="40" width="40" height="40" fill="#7a5c45"/>
    </pattern>
    <radialGradient id="h-spot"><stop offset="0" stop-color="#fff6c8" stop-opacity=".35"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1000" height="800" fill="url(#h-tiles)"/>
  <rect y="640" width="1000" height="160" fill="url(#h-floor)"/>
  <!-- Tür zum Flur -->
  <rect x="470" y="250" width="190" height="400" fill="#3b2b22"/>
  <rect x="470" y="250" width="190" height="400" fill="none" stroke="#6b4a2f" stroke-width="14"/>
  <path d="M470 250L410 280V650L470 645Z" fill="#a0714a"/>
  <!-- Spiegel und Lampe -->
  <rect x="140" y="110" width="200" height="150" rx="20" fill="#e8f6f8" stroke="#8aa4a6" stroke-width="8"/>
  <circle cx="830" cy="140" r="36" fill="#ffe9a6"/><circle cx="830" cy="140" r="90" fill="url(#h-spot)"/>
  <!-- Badewanne -->
  <rect x="40" y="420" width="400" height="190" rx="50" fill="#fbfbf8" stroke="#b9c3c2" stroke-width="6"/>
  <rect x="66" y="440" width="348" height="60" rx="26" fill="#7cc8d6"/>
  <path d="M90 470q30 -10 60 0t60 0t60 0t60 0t60 0" stroke="#bfe9ef" stroke-width="5" fill="none"/>
  <rect x="80" y="608" width="26" height="36" fill="#b9c3c2"/><rect x="374" y="608" width="26" height="36" fill="#b9c3c2"/>
  <!-- Toilette -->
  <rect x="760" y="390" width="130" height="120" rx="12" fill="#fbfbf8" stroke="#b9c3c2" stroke-width="6"/>
  <circle class="flush-button" cx="825" cy="392" r="16" fill="#d6dcdc" stroke="#8a9496" stroke-width="4"/>
  <path d="M740 520H910Q900 600 850 620V650H800V620Q750 600 740 520Z" fill="#fbfbf8" stroke="#b9c3c2" stroke-width="6"/>
  <ellipse class="bowl" cx="825" cy="530" rx="72" ry="20" fill="#7cc8d6" stroke="#b9c3c2" stroke-width="5"/>
  <g class="swirl" opacity="0"><path d="M825 530m-50 0a50 14 0 1 0 100 0a50 14 0 1 0 -100 0" fill="none" stroke="#e8fbff" stroke-width="5" stroke-dasharray="30 18"/></g>
  <g class="spotlight" opacity="0"><rect width="1000" height="800" fill="#000" opacity=".6"/></g>
  <g class="actors"></g>
  <g class="bubbles"></g>
</svg>`;

// Position, Drehung, Größe und Sichtbarkeit jeder Figur nach Schritt 0–9 der Kettenreaktion.
const ACTORS = ['orinoko', 'paul', 'elektra', 'princess', 'katharina'];
const POSES = [
  { orinoko: [240, 470, 0, 1, 1], paul: [560, 600, 0, 1, 1], elektra: [565, 560, 0, 1, 0], princess: [565, 600, 0, 1, 0], katharina: [565, 430, 0, 1, 0] },
  { elektra: [670, 600, 0, 1, 1] },
  { princess: [470, 690, 0, 1, 1] },
  { katharina: [565, 420, 0, 1, 1] },
  { paul: [600, 610, 0, 1, 1], elektra: [700, 620, 16, 1, 1] },
  { princess: [380, 400, -8, 1, 1], orinoko: [260, 450, -12, 1, 1] },
  { orinoko: [825, 505, 25, .55, 1] },
  { elektra: [640, 610, 0, 1, 1], paul: [760, 560, -12, 1, 1] },
  { paul: [815, 450, -38, 1, 1] },
  { orinoko: [825, 535, 360, .05, 0] }
];
const BUBBLES = [null, ['elektra', '♪ La-la-laaa!'], ['princess', 'Wuff! Wuff!'], ['katharina', 'Ruhe! Ruhe!'], ['paul', 'Raus hier!'],
  ['princess', 'Grrr!'], ['orinoko', 'Platsch!'], ['elektra', 'Selber!'], ['paul', 'Neeein!'], ['paul', 'ORINOKO!']];

const TABS = [
  { id: 'figuren', icon: '👥', titel: 'Figuren' },
  { id: 'hoeren', icon: '🎧', titel: 'Hören' },
  { id: 'kette', icon: '🛁', titel: 'Kettenreaktion' },
  { id: 'absicht', icon: '🤔', titel: 'Absicht?' },
  { id: 'monolog', icon: '💭', titel: 'Monolog' },
  { id: 'barometer', icon: '🌡️', titel: 'Barometer' }
];

const figur = id => HAUS.figuren.find(f => f.id === id);

export function createHaus(root, { onComplete }) {
  root.replaceChildren();
  const tabsBar = el('div', 'haus-tabs chip-row');
  const layout = el('div', 'haus-layout');
  const sceneBox = el('div', 'haus-scene');
  sceneBox.innerHTML = SCENE;
  const panel = el('div', 'haus-panel');
  layout.append(sceneBox, panel);
  root.append(tabsBar, layout);

  const svg = sceneBox.querySelector('svg');
  const actorsLayer = svg.querySelector('.actors');
  const bubbleLayer = svg.querySelector('.bubbles');
  const players = [];
  let tab = getMeta('hausTab') || 'figuren';
  let stage = 0;
  let order = shuffle(HAUS.kette.map((_, i) => i));

  // ---------- Szene ----------

  const actors = {};
  for (const id of ACTORS) {
    const g = svgEl('g', { class: `actor actor-${id}` });
    if (id === 'orinoko') g.append(svgEl('use', { href: '#croc', x: -85, y: -27, width: 170, height: 54 }));
    else {
      const t = svgEl('text', { class: 'actor-emoji', y: 34 });
      t.textContent = id === 'princess' ? '🐕' : figur(id).emoji;
      g.append(t);
    }
    actorsLayer.append(g);
    actors[id] = g;
  }

  function pose(step, animate = true) {
    const merged = {};
    for (let i = 0; i <= step; i++) Object.assign(merged, POSES[i]);
    for (const id of ACTORS) {
      const [x, y, r, s, o] = merged[id];
      const g = actors[id];
      g.style.transition = animate ? '' : 'none';
      g.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;
      g.style.opacity = o;
    }
    svg.querySelector('.swirl').setAttribute('opacity', step >= 8 ? '1' : '0');
    svg.classList.toggle('flushing', step >= 8);
  }

  function bubble(step) {
    const b = BUBBLES[step];
    if (!b) return;
    const merged = {};
    for (let i = 0; i <= step; i++) Object.assign(merged, POSES[i]);
    const [x, y] = merged[b[0]];
    const g = svgEl('g', { class: 'speech', transform: `translate(${Math.min(Math.max(x, 140), 860)} ${y - 110})` });
    const w = b[1].length * 17 + 40;
    g.append(svgEl('rect', { x: -w / 2, y: -34, width: w, height: 56, rx: 28 }));
    const t = svgEl('text', { y: 4 });
    t.textContent = b[1];
    g.append(t);
    bubbleLayer.replaceChildren(g);
    setTimeout(() => g.remove(), 2600);
  }

  function spotlight(on) {
    svg.querySelector('.spotlight').setAttribute('opacity', on ? '1' : '0');
    svg.classList.toggle('stage-mode', on);
  }

  // ---------- Reiter ----------

  function renderTabs() {
    tabsBar.replaceChildren();
    for (const t of TABS) {
      const b = btn(`${t.icon} ${t.titel}`, () => show(t.id), 'chip');
      b.setAttribute('aria-pressed', String(tab === t.id));
      tabsBar.append(b);
    }
    tabsBar.append(btn('✓ Station abschließen', () => { destroy(); onComplete(); }, 'chip primary teacher-only'));
  }

  function show(id) {
    tab = id;
    setMeta('hausTab', id);
    players.forEach(p => p.pause());
    spotlight(false);
    renderTabs();
    panel.replaceChildren();
    panel.scrollTop = 0;
    ({ figuren, hoeren, kette, absicht, monolog, barometer })[id]();
  }

  const heading = (titel, auftrag) => {
    panel.append(el('h2', '', titel));
    if (auftrag) panel.append(el('p', 'auftrag', auftrag));
  };

  // 👥 Figuren: Die Klasse sammelt, was sie über die Figuren erfährt (mit Seitenzahl).
  function figuren() {
    heading('Wer wohnt hier?', 'Was erfahrt ihr über die Figuren? Sammelt Informationen und notiert immer die Seitenzahl dazu.');
    const grid = el('div', 'figur-grid');
    for (const f of HAUS.figuren) {
      const count = notes('figur').filter(n => n.figur === f.id).length;
      const card = el('div', 'figur-tile');
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      card.append(portrait(BILD.figur(f.id), el('span', 'figur-emoji', f.emoji), 'portrait figur-portrait'), el('strong', '', f.name), el('span', 'muted', f.rolle),
        el('span', 'figur-count', count ? `📝 ${count}` : 'noch leer'));
      const open = () => figurCard(f);
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      grid.append(card);
    }
    panel.append(grid);
  }

  function figurCard(f) {
    const card = el('div', 'card paper-card figur-card');
    card.append(el('p', 'kicker', 'Steckbrief'), portrait(BILD.figur(f.id), el('span'), 'portrait steckbrief-portrait'), el('h2', '', `${f.emoji} ${f.name}`), el('p', 'muted-ink', f.rolle));
    const list = el('ul', 'figur-facts');
    for (const n of notes('figur').filter(n => n.figur === f.id)) {
      const li = el('li', '', n.text);
      if (n.seite) li.append(el('span', 'book-page', n.seite));
      li.append(btn('×', () => { removeNote('figur', n.id); figurCard(f); }, 'note-delete teacher-only'));
      list.append(li);
    }
    if (!list.children.length) list.append(el('li', 'muted-ink', 'Noch nichts gesammelt.'));
    const form = el('form', 'book-add');
    const text = el('input');
    text.placeholder = `Was wisst ihr über ${f.name}?`;
    text.maxLength = 160;
    const page = el('input', 'page-input');
    page.placeholder = 'S. …';
    page.maxLength = 12;
    const add = btn('➕ Eintragen', () => {}, 'chip primary');
    add.type = 'submit';
    form.append(text, page, add);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!text.value.trim()) return;
      addNote('figur', { figur: f.id, text: text.value.trim(), seite: page.value.trim() });
      sfx.right();
      figurCard(f);
    });
    card.append(list, form);
    const tipps = el('details', 'figur-tipps teacher-only');
    tipps.append(el('summary', '', '💡 Hinweise aus dem Buch (nur Lehrkraft)'));
    const ul = el('ul');
    f.tipps.forEach(t => ul.append(el('li', '', t)));
    tipps.append(ul);
    card.append(tipps);
    openModal(card, { wide: true });
    text.focus();
    if (tab === 'figuren') { panel.replaceChildren(); figuren(); }
  }

  // 🎧 Hören
  function hoeren() {
    heading('Hörtexte', 'Hört genau zu. Danach sprecht ihr über die Aufträge.');
    if (!players.length) HAUS.hoertexte.forEach(h => players.push(createHoertext(h)));
    players.forEach(p => panel.append(p.node));
  }

  // 🛁 Kettenreaktion
  function kette() {
    heading('Wie landet Orinoko im Klo?', 'Ordnet die Ereignisse! Tippt die Karten in der richtigen Reihenfolge an – das Bad zeigt euch, was passiert.');
    const word = el('div', 'code-word');
    HAUS.kette.forEach((k, i) => word.append(el('span', i < stage ? 'on' : '', i < stage ? k.b : '')));
    const cards = el('div', 'kette-cards');
    for (const i of order) {
      const k = HAUS.kette[i];
      const placed = i < stage;
      const b = btn(placed ? `${i + 1}. ${k.text}` : k.text, () => pick(i, b), `kette-card${placed ? ' placed' : ''}`);
      b.disabled = placed;
      b.style.order = placed ? i : 100;
      cards.append(b);
    }
    const actions = el('div', 'actions left');
    actions.append(btn('↺ Noch einmal', () => { stage = 0; order = shuffle(order); pose(0, false); show('kette'); }, 'chip'));
    if (stage < HAUS.kette.length) actions.append(btn('💡 Nächstes Ereignis zeigen', () => pick(stage, null), 'chip teacher-only'));
    panel.append(word, cards, actions);
    if (stage === HAUS.kette.length) panel.append(el('p', 'kette-done', '🐊 Lösungswort: ALLIGATOR – Orinoko ist abgetaucht. Und Paul taucht hinterher …'));
  }

  function pick(i, button) {
    if (i !== stage) {
      sfx.wrong();
      if (button) { button.classList.remove('shake'); void button.offsetWidth; button.classList.add('shake'); }
      toast('Noch nicht – was passiert vorher?');
      return;
    }
    stage++;
    pose(stage);
    bubble(stage);
    if (stage === 8) sfx.splash(); else if (stage === HAUS.kette.length) { sfx.splash(); setTimeout(() => sfx.win(), 900); setMeta('hausKette', true); } else sfx.right();
    show('kette');
  }

  // 🤔 Absicht oder Unfall?
  function absicht() {
    heading('Absicht oder Unfall?', HAUS.absicht.frage);
    const counts = getMeta('hausAbsicht') || { absicht: 0, unfall: 0, unsicher: 0 };
    const labels = { absicht: '😠 Absicht', unfall: '😬 Unfall', unsicher: '🤷 Weiß nicht' };
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    const bars = el('div', 'vote-bars');
    for (const [key, label] of Object.entries(labels)) {
      const row = el('div', 'vote-row');
      const bar = el('div', 'vote-bar');
      const fill = el('span');
      fill.style.width = `${counts[key] / total * 100}%`;
      bar.append(fill);
      const set = d => { counts[key] = Math.max(0, counts[key] + d); setMeta('hausAbsicht', counts); sfx.click(); show('absicht'); };
      row.append(el('strong', '', label), bar, el('span', 'vote-count', String(counts[key])),
        btn('−', () => set(-1), 'chip vote-btn'), btn('+', () => set(1), 'chip vote-btn'));
      bars.append(row);
    }
    panel.append(el('p', 'small muted', 'Abstimmung per Handzeichen – tragt die Stimmen mit + und − ein.'), bars);
    const ul = el('ul', 'impulse');
    HAUS.absicht.impulse.forEach(t => ul.append(el('li', '', t)));
    panel.append(el('h3', '', 'Sprecht darüber mit eurem Sitznachbarn:'), ul);
    panel.append(btn('↺ Stimmen zurücksetzen', () => { setMeta('hausAbsicht', null); show('absicht'); }, 'chip teacher-only'));
  }

  // 💭 Innerer Monolog
  function monolog() {
    heading('Pauls innerer Monolog', HAUS.monolog.auftrag);
    const starters = el('div', 'starters');
    HAUS.monolog.satzanfaenge.forEach(s => starters.append(el('span', 'starter', s)));
    const check = el('ul', 'checkliste');
    HAUS.monolog.checkliste.forEach(c => check.append(el('li', '', c)));
    const stageBtn = btn('🎭 Vorlesebühne an', toggleStage, 'chip primary');
    panel.append(el('h3', '', 'Satzanfänge'), starters, el('h3', '', 'Checkliste'), check,
      el('p', 'small muted', 'Vorlesebühne: Das Bad wird dunkel, Paul steht im Licht – wer vorliest, spricht Pauls Gedanken.'), stageBtn);
    function toggleStage() {
      const on = !svg.classList.contains('stage-mode');
      spotlight(on);
      if (on) { pose(0, false); actors.paul.style.transform = 'translate(560px, 560px) scale(1.5)'; showThought(); }
      else { pose(stage, false); bubbleLayer.replaceChildren(); }
      stageBtn.textContent = on ? '🎭 Vorlesebühne aus' : '🎭 Vorlesebühne an';
    }
  }

  function showThought() {
    const g = svgEl('g', { class: 'thought', transform: 'translate(640 250)' });
    g.append(svgEl('ellipse', { rx: 190, ry: 90 }), svgEl('circle', { cx: -110, cy: 120, r: 22 }), svgEl('circle', { cx: -140, cy: 170, r: 12 }));
    const t = svgEl('text', { y: 14 });
    t.textContent = '…';
    g.append(t);
    bubbleLayer.replaceChildren(g);
  }

  // 🌡️ Stimmungsbarometer
  function barometer() {
    heading('Stimmungsbarometer', 'Wie steht Paul zu den anderen? Schiebt die Regler gemeinsam und begründet mit dem Text. Haltet den Stand fest – später im Buch vergleicht ihr.');
    const data = getMeta('hausBarometer') || { aktuell: {}, staende: [] };
    for (const id of HAUS.barometer) {
      const f = figur(id);
      const row = el('div', 'baro-row');
      const track = el('div', 'baro-track');
      for (const s of data.staende) {
        if (s.werte[id] == null) continue;
        const m = el('span', 'baro-mark', s.label);
        m.style.left = `${(s.werte[id] + 3) / 6 * 100}%`;
        track.append(m);
      }
      const range = el('input', 'baro-range');
      Object.assign(range, { type: 'range', min: -3, max: 3, step: 1, value: data.aktuell[id] ?? 0 });
      range.setAttribute('aria-label', `Paul und ${f.name}`);
      range.addEventListener('change', () => { data.aktuell[id] = Number(range.value); setMeta('hausBarometer', data); sfx.click(); });
      track.append(range);
      row.append(el('span', 'baro-who', `${f.emoji} ${f.name}`), el('span', 'baro-end', '😡'), track, el('span', 'baro-end', '😍'));
      panel.append(row);
    }
    const form = el('form', 'book-add');
    const label = el('input');
    label.value = data.staende.length ? '' : 'Kapitel 2';
    label.placeholder = 'z. B. Kapitel 2';
    label.maxLength = 24;
    const save = btn('📌 Stand festhalten', () => {}, 'chip primary');
    save.type = 'submit';
    form.append(label, save);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = label.value.trim() || `Stand ${data.staende.length + 1}`;
      data.staende = data.staende.filter(s => s.label !== name);
      data.staende.push({ label: name, werte: { ...Object.fromEntries(HAUS.barometer.map(id => [id, data.aktuell[id] ?? 0])) } });
      setMeta('hausBarometer', data);
      toast(`Stand „${name}“ festgehalten.`);
      show('barometer');
    });
    panel.append(form);
    if (data.staende.length && isTeacher()) {
      panel.append(btn('Festgehaltene Stände löschen', () => {
        if (!confirm('Alle festgehaltenen Stände löschen?')) return;
        data.staende = [];
        setMeta('hausBarometer', data);
        show('barometer');
      }, 'chip teacher-only'));
    }
  }

  function destroy() {
    players.forEach(p => p.destroy());
    closeModal();
  }

  pose(0, false);
  show(TABS.some(t => t.id === tab) ? tab : 'figuren');
  return { destroy };
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
