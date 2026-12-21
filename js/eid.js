import { EID } from './data.js';
import { el, btn, svgEl, toast } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, removeNote, getMeta, setMeta } from './notes.js';

// Station „Der Eid“: Links eine Steintafel an der Kanalwand, rechts die Aufträge.
const SCENE = `
<svg viewBox="0 0 1000 800" class="eid-svg" role="img" aria-label="Eine Steintafel an der Kanalwand zwischen zwei Fackeln">
  <defs>
    <pattern id="e-bricks" width="80" height="40" patternUnits="userSpaceOnUse">
      <rect width="80" height="40" fill="#4c3024"/><path d="M0 1H80M0 21H80M1 0V20M41 20V40" stroke="#2b170e" stroke-width="3"/>
    </pattern>
    <linearGradient id="e-stone" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9aa19c"/><stop offset=".5" stop-color="#7f8782"/><stop offset="1" stop-color="#5f6762"/>
    </linearGradient>
    <radialGradient id="e-glow"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1000" height="800" fill="url(#e-bricks)"/>
  <rect width="1000" height="800" fill="#000" opacity=".35"/>
  <circle class="glow" cx="80" cy="250" r="260" fill="url(#e-glow)"/>
  <circle class="glow" cx="920" cy="250" r="260" fill="url(#e-glow)"/>
  <path d="M150 140Q150 100 190 100H810Q850 100 850 140V690Q850 720 820 720H180Q150 720 150 690Z" fill="url(#e-stone)" stroke="#3d4440" stroke-width="8"/>
  <path d="M190 112H810" stroke="#c3c9c4" stroke-width="4" opacity=".6"/>
  <text class="tablet-title" x="500" y="175"></text>
  <path d="M260 198H740" stroke="#4a514d" stroke-width="3"/>
  <g class="lines"></g>
  <g class="torch" transform="translate(80 290)">
    <rect x="-10" y="0" width="20" height="120" rx="6" fill="#5b371c"/>
    <path class="flame" d="M-22 4C-30 -24 -8 -40 0 -72C8 -40 30 -24 22 4Z" fill="#ff9a2e"/>
    <path class="flame inner" d="M-10 2C-14 -14 -4 -24 0 -42C4 -24 14 -14 10 2Z" fill="#ffe08a"/>
  </g>
  <g class="torch" transform="translate(920 290)">
    <rect x="-10" y="0" width="20" height="120" rx="6" fill="#5b371c"/>
    <path class="flame" d="M-22 4C-30 -24 -8 -40 0 -72C8 -40 30 -24 22 4Z" fill="#ff9a2e"/>
    <path class="flame inner" d="M-10 2C-14 -14 -4 -24 0 -42C4 -24 14 -14 10 2Z" fill="#ffe08a"/>
  </g>
</svg>`;

const TABS = [
  { id: 'was', icon: '📜', titel: 'Was ist ein Eid?' },
  { id: 'bande', icon: '✋', titel: 'Eid der Kanalbande' },
  { id: 'klasse', icon: '⛏️', titel: 'Unser Klasseneid' },
  { id: 'denken', icon: '🤔', titel: 'Nachdenken' }
];

// Zeilenumbruch für die Steintafel
function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

export function createEid(root, { onComplete }) {
  root.replaceChildren();
  const tabsBar = el('div', 'haus-tabs chip-row');
  const layout = el('div', 'haus-layout');
  const sceneBox = el('div', 'haus-scene eid-scene');
  sceneBox.innerHTML = SCENE;
  const panel = el('div', 'haus-panel');
  layout.append(sceneBox, panel);
  root.append(tabsBar, layout);

  const svg = sceneBox.querySelector('svg');
  const linesLayer = svg.querySelector('.lines');
  const title = svg.querySelector('.tablet-title');
  let tab = getMeta('eidTab') || 'was';
  let freshId = null;

  const votes = () => getMeta('eidStimmen') || EID.kernideen.map(() => 0);
  const klasseneid = () => notes('klasseneid');

  // ---------- Steintafel ----------

  function tablet(mode) {
    linesLayer.replaceChildren();
    if (mode === 'klasse') {
      title.textContent = 'UNSER KLASSENEID';
      const items = klasseneid();
      if (!items.length) { carveBlock(['Hier entsteht', 'euer eigener Eid …'], 44, 'hint'); return; }
      const wrapped = items.map(n => ({ id: n.id, lines: wrap(n.text, 28) }));
      const total = wrapped.reduce((a, w) => a + w.lines.length, 0) + items.length * 0.4;
      const size = Math.min(40, 470 / total);
      let y = 250;
      for (const w of wrapped) {
        w.lines.forEach((l, i) => {
          carve(i === 0 ? `✋ ${l}` : l, y, size, w.id === freshId ? 'carve-new' : '');
          y += size * 1.2;
        });
        y += size * 0.4;
      }
      freshId = null;
    } else if (mode === 'bande') {
      title.textContent = 'EID DER KANALBANDE';
      const v = votes();
      const top = Math.max(...v);
      EID.kernideen.forEach((k, i) => carve(`${k.icon} ${k.text}`, 252 + i * 58, 27, top > 0 && v[i] === top ? 'top' : ''));
    } else {
      title.textContent = 'DER EID';
      carveBlock(['„Ich schwöre …“'], 70, '');
      const hand = svgEl('text', { x: 500, y: 560, class: 'tablet-hand' });
      hand.textContent = '✋';
      linesLayer.append(hand);
    }
  }

  function carve(text, y, size, cls) {
    const t = svgEl('text', { x: 500, y, class: `carved ${cls}`, 'font-size': size });
    t.textContent = text;
    linesLayer.append(t);
  }
  function carveBlock(lines, size, cls) {
    lines.forEach((l, i) => carve(l, 380 + i * size * 1.3, size, cls));
  }

  // ---------- Reiter ----------

  function renderTabs() {
    tabsBar.replaceChildren();
    for (const t of TABS) {
      const b = btn(`${t.icon} ${t.titel}`, () => show(t.id), 'chip');
      b.setAttribute('aria-pressed', String(tab === t.id));
      tabsBar.append(b);
    }
    tabsBar.append(btn('✓ Station abschließen', onComplete, 'chip primary teacher-only'));
  }

  function show(id) {
    tab = id;
    setMeta('eidTab', id);
    renderTabs();
    panel.replaceChildren();
    panel.scrollTop = 0;
    ({ was, bande, klasse, denken })[id]();
  }

  const heading = (text, auftrag) => {
    panel.append(el('h2', '', text));
    if (auftrag) panel.append(el('p', 'auftrag', auftrag));
  };

  function was() {
    tablet('was');
    heading('Was ist ein Eid?');
    EID.wasIstEid.forEach(t => panel.append(el('p', 'auftrag', t)));
    const ul = el('ul', 'impulse');
    EID.beispiele.forEach(b => ul.append(el('li', '', b)));
    panel.append(el('h3', '', 'Beispiele'), ul,
      el('p', 'eid-hint', `Zur Aufnahme in die Kanalbande muss Paul einen Eid nachsprechen. Lest die Stelle im Buch nach (${EID.seite}).`));
  }

  function bande() {
    tablet('bande');
    heading('Der Eid der Kanalbande', `Lest den Eid im Buch nach (${EID.seite}). Hier stehen seine Kernideen. Welcher Satz ist euch am wichtigsten? Stimmt per Handzeichen ab!`);
    const v = votes();
    const max = Math.max(1, ...v);
    const list = el('div', 'vote-bars');
    EID.kernideen.forEach((k, i) => {
      const row = el('div', 'vote-row eid-vote');
      const bar = el('div', 'vote-bar');
      const fill = el('span');
      fill.style.width = `${v[i] / max * 100}%`;
      bar.append(fill);
      const set = d => { const next = votes(); next[i] = Math.max(0, next[i] + d); setMeta('eidStimmen', next); sfx.click(); show('bande'); };
      row.append(el('strong', '', `${k.icon} ${k.text}`), bar, el('span', 'vote-count', String(v[i])),
        btn('−', () => set(-1), 'chip vote-btn'), btn('+', () => set(1), 'chip vote-btn'));
      list.append(row);
    });
    panel.append(list, btn('↺ Stimmen zurücksetzen', () => { setMeta('eidStimmen', null); show('bande'); }, 'chip teacher-only'));
  }

  function klasse() {
    tablet('klasse');
    heading('Unser Klasseneid', EID.klasseneidAuftrag);
    const form = el('form', 'book-add');
    const input = el('input');
    input.placeholder = 'Wir …';
    input.maxLength = 140;
    const add = btn('⛏️ Einmeißeln', () => {}, 'chip primary');
    add.type = 'submit';
    form.append(input, add);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      if (klasseneid().length >= 10) { toast('Die Tafel ist voll – höchstens zehn Sätze.'); return; }
      freshId = addNote('klasseneid', { text }).id;
      sfx.crack();
      show('klasse');
    });
    const list = el('ol', 'eid-list');
    for (const n of klasseneid()) {
      const li = el('li', '', n.text);
      li.append(btn('×', () => { removeNote('klasseneid', n.id); show('klasse'); }, 'note-delete teacher-only'));
      list.append(li);
    }
    panel.append(form, list);
    const start = btn('🔥 Schwur-Zeremonie starten', ceremony, 'chip primary');
    start.disabled = !klasseneid().length;
    panel.append(el('p', 'small muted', 'Bei der Zeremonie erscheint Satz für Satz groß an der Tafel. Alle heben die rechte Hand und sprechen gemeinsam.'), start);
    input.focus();
  }

  function denken() {
    tablet(klasseneid().length ? 'klasse' : 'bande');
    heading('Nachdenken über den Eid', 'Sprecht in der Gruppe darüber. Wichtige Gedanken könnt ihr als Zettel an die Wand heften.');
    const ul = el('ul', 'impulse');
    EID.impulse.forEach(t => ul.append(el('li', '', t)));
    panel.append(ul);
    const form = el('form', 'book-add');
    const input = el('input');
    input.placeholder = 'Unser Gedanke …';
    input.maxLength = 200;
    const add = btn('📌 Anheften', () => {}, 'chip primary');
    add.type = 'submit';
    form.append(input, add);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!input.value.trim()) return;
      addNote('eidGedanken', { text: input.value.trim() });
      sfx.right();
      show('denken');
    });
    const board = el('div', 'sticky-board');
    for (const n of notes('eidGedanken')) {
      const s = el('div', 'sticky eid-sticky', n.text);
      s.append(btn('×', () => { removeNote('eidGedanken', n.id); show('denken'); }, 'note-delete teacher-only'));
      board.append(s);
    }
    panel.append(form, board,
      el('p', 'eid-hint', '🔖 Merkt euch eure Gedanken: Der Eid kommt im Buch noch einmal zurück – bei der Station „Eid oder Orinoko?“.'));
  }

  // ---------- Schwur-Zeremonie ----------

  function ceremony() {
    const items = klasseneid();
    if (!items.length) return;
    let i = -1;
    const overlay = el('div', 'eid-ceremony');
    const line = el('p', 'ceremony-line');
    const next = btn('', step, 'chip primary ceremony-next');
    const close = btn('× Beenden', end, 'chip ceremony-close');
    overlay.append(close, line, next);
    sceneBox.append(overlay);
    svg.classList.add('ceremony');
    sfx.fire();
    step();
    function step() {
      i++;
      line.classList.remove('show');
      void line.offsetWidth;
      if (i === 0) { line.textContent = '✋ Hebt die rechte Hand!'; next.textContent = 'Los geht’s ▶'; }
      else if (i <= items.length) { line.textContent = items[i - 1].text; next.textContent = i === items.length ? 'Zum Schwur ▶' : 'Weiter ▶'; sfx.drip(); }
      else if (i === items.length + 1) {
        line.textContent = '„Das schwören wir!“';
        next.textContent = 'Beenden';
        overlay.classList.add('sworn');
        sfx.win();
      } else { end(); return; }
      line.classList.add('show');
    }
    function end() {
      overlay.remove();
      svg.classList.remove('ceremony');
      if (i > items.length) { setMeta('eidGeschworen', Date.now()); toast('Ihr seid jetzt durch euren Eid verbunden!'); }
    }
  }

  show(TABS.some(t => t.id === tab) ? tab : 'was');
  return { destroy() { sceneBox.querySelector('.eid-ceremony')?.remove(); } };
}
