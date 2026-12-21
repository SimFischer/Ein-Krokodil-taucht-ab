import { FUNDSTUECKE } from './data.js';
import { el, btn, svgEl, openModal, closeModal, toast, isTeacher } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, updateNote, removeNote } from './notes.js';

// Station „Fundstücke im Kanal“: Im dunklen Kanal liegen Fundstücke im Schlamm. Mit der Taschenlampe
// (Finger oder Maus) sucht die Klasse sie. Jedes Fundstück verbirgt ein schwieriges Wort: Erst gemeinsam
// erklären, dann die Bedeutung aufdecken und das Wort ins Fundbuch legen. Dazu gibt es eine Rätselrunde.

const KIND = 'fund';
const TORCH = 170;
const SLOTS = [
  [190, 700], [340, 770], [480, 690], [620, 820], [770, 705], [910, 785], [1050, 695], [1190, 825],
  [1330, 715], [1470, 790], [270, 845], [720, 862], [1110, 866], [1500, 862], [580, 612], [1390, 612]
];

// Fundstücke, jeweils um (0|0) gezeichnet
const SHAPES = [
  '<g transform="rotate(-24)"><rect x="-13" y="-34" width="26" height="52" rx="10" fill="#3f7f6a" opacity=".9"/><rect x="-6" y="-50" width="12" height="18" rx="3" fill="#3f7f6a"/><rect x="-8" y="-20" width="16" height="22" fill="#cfe3d6" opacity=".55"/></g>',
  '<circle r="22" fill="#d9a72b" stroke="#8a6512" stroke-width="4"/><circle r="13" fill="none" stroke="#f3cf68" stroke-width="3"/>',
  '<g transform="rotate(18)"><circle cx="-22" r="14" fill="none" stroke="#a37c3d" stroke-width="7"/><path d="M-8 0H34M22 0V12M30 0V9" stroke="#a37c3d" stroke-width="7" stroke-linecap="round"/></g>',
  '<g transform="rotate(-70)"><rect x="-18" y="-26" width="36" height="52" rx="5" fill="#b84a3a"/><rect x="-18" y="-12" width="36" height="14" fill="#efe2c4"/><ellipse cy="-26" rx="18" ry="5" fill="#d9d9d9"/></g>',
  '<path d="M-26 22V-18H-6V4L24 8Q34 12 30 22Z" fill="#4a3a2c" stroke="#24190f" stroke-width="3"/>',
  '<ellipse rx="30" ry="18" fill="#7f8787" stroke="#3e4545" stroke-width="3"/><ellipse cx="-8" cy="-6" rx="9" ry="4" fill="#a8b0b0"/>',
  '<circle r="22" fill="none" stroke="#7d8a8c" stroke-width="10" stroke-dasharray="7 5"/><circle r="9" fill="#5d6668"/>',
  '<g transform="rotate(30)"><ellipse cx="-20" rx="15" ry="10" fill="#c9ced0" stroke="#6b7375" stroke-width="3"/><rect x="-6" y="-3" width="40" height="6" rx="3" fill="#c9ced0" stroke="#6b7375" stroke-width="2"/></g>'
];

const SCENE = `
<svg viewBox="0 0 1600 900" class="fund-svg" role="img" aria-label="Ein dunkler Kanal mit Fundstücken im Schlamm">
  <defs>
    <pattern id="f-bricks" width="80" height="40" patternUnits="userSpaceOnUse">
      <rect width="80" height="40" fill="#4c3024"/><path d="M0 1H80M0 21H80M1 0V20M41 20V40" stroke="#2b170e" stroke-width="3"/>
    </pattern>
    <pattern id="f-wave" width="120" height="26" patternUnits="userSpaceOnUse">
      <path d="M0 9 Q30 0 60 9 T120 9 V26 H0Z" fill="#2c6f66"/>
      <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="120 0" dur="5s" repeatCount="indefinite"/>
    </pattern>
    <radialGradient id="f-torch">
      <stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="#000" stop-opacity=".95"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="f-beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d8f0ff" stop-opacity=".35"/><stop offset="1" stop-color="#d8f0ff" stop-opacity="0"/>
    </linearGradient>
    <mask id="f-dark" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
      <rect width="1600" height="900" fill="#fff"/>
      <ellipse cx="1220" cy="420" rx="150" ry="420" fill="url(#f-torch)" opacity=".55"/>
      <circle class="torch" cx="800" cy="560" r="${TORCH}" fill="url(#f-torch)"/>
    </mask>
  </defs>
  <rect width="1600" height="900" fill="url(#f-bricks)"/>
  <path d="M0 0H1600V560Q800 380 0 560Z" fill="#000" opacity=".25"/>
  <path d="M120 600V180A680 300 0 0 1 1480 180V600" fill="none" stroke="#6b3d2a" stroke-width="26" opacity=".7"/>
  <!-- Steigeisen links -->
  <path d="M90 200h34v22h-34M90 270h34v22h-34M90 340h34v22h-34M90 410h34v22h-34M90 480h34v22h-34" stroke="#8a9192" stroke-width="6" fill="none"/>
  <!-- Zulaufröhren -->
  <g fill="#1a2224" stroke="#5d6668" stroke-width="8"><circle cx="420" cy="430" r="48"/><circle cx="1000" cy="400" r="40"/></g>
  <path d="M420 478V640" stroke="#3a8c86" stroke-width="10" opacity=".6"/>
  <!-- Gullygitter mit Licht -->
  <g transform="translate(1220 0)"><rect x="-70" y="0" width="140" height="22" fill="#2a2f31"/><path d="M-60 0V22M-35 0V22M-10 0V22M15 0V22M40 0V22M60 0V22" stroke="#61696b" stroke-width="6"/></g>
  <polygon points="1150,22 1290,22 1420,900 1020,900" fill="url(#f-beam)"/>
  <!-- Schlamm und Wasser -->
  <path d="M0 600Q400 570 800 605T1600 595V900H0Z" fill="#3d2c1e"/>
  <rect y="730" width="1600" height="70" fill="#1f4f4a"/>
  <rect y="722" width="1600" height="26" fill="url(#f-wave)"/>
  <path d="M0 800Q400 785 800 805T1600 800V900H0Z" fill="#33251a"/>
  <g class="items"></g>
  <g class="mud-front" fill="#4a3624"></g>
  <rect class="darkness" width="1600" height="900" fill="#010506" opacity=".96" mask="url(#f-dark)"/>
  <g class="eyes"><ellipse cx="-14" rx="9" ry="6"/><ellipse cx="14" rx="9" ry="6"/></g>
  <g class="sparkles"></g>
</svg>`;

export function createFund(root, { onComplete }) {
  let filter = 'alle';
  syncWords();

  root.replaceChildren();
  const bar = el('div', 'fund-bar');
  const groups = el('div', 'chip-row');
  const counter = el('span', 'fund-count');
  const tools = el('div', 'chip-row');
  tools.append(
    btn('📖 Fundbuch', showBook, 'chip'),
    btn('🧠 Rätselrunde', riddle, 'chip'),
    btn('↺ Alles zurück in den Schlamm', resetFinds, 'chip teacher-only'),
    btn('✓ Station abschließen', onComplete, 'chip primary teacher-only')
  );
  bar.append(groups, counter, tools);
  const scene = el('div', 'fund-scene');
  scene.innerHTML = SCENE;
  const hint = el('p', 'fund-hint', '🔦 Leuchtet mit dem Finger in die Dunkelheit und tippt auf ein Fundstück!');
  scene.append(hint);
  root.append(bar, scene);

  const svg = scene.querySelector('svg');
  const torch = svg.querySelector('.torch');
  const itemsLayer = svg.querySelector('.items');
  const mudLayer = svg.querySelector('.mud-front');
  const eyes = svg.querySelector('.eyes');
  let eyesAway = false;

  // ---------- Daten ----------

  // Standardwörter einmalig anlegen, Wörter aus der Loch-Station übernehmen.
  function syncWords() {
    const all = notes(KIND);
    for (const group of FUNDSTUECKE.gruppen) {
      for (const w of group.woerter) {
        if (!all.some(e => e.group === group.id && e.text === w.text)) addNote(KIND, { group: group.id, ...w, gefunden: false });
      }
    }
    for (const w of notes('woerter')) {
      const existing = all.find(e => e.sourceId === w.id);
      if (!existing) addNote(KIND, { group: 'loch', text: w.text, seite: 'Kap. 1', bedeutung: w.bedeutung || '', gefunden: false, sourceId: w.id });
      else if (!existing.bedeutung && w.bedeutung) updateNote(KIND, existing.id, { bedeutung: w.bedeutung });
    }
    // Im Loch gelöschte Wörter auch hier entfernen
    const lochIds = new Set(notes('woerter').map(w => w.id));
    for (const e of [...notes(KIND)]) if (e.group === 'loch' && !lochIds.has(e.sourceId)) removeNote(KIND, e.id);
  }

  const groupTitle = id => id === 'loch' ? FUNDSTUECKE.lochGruppe
    : id === 'eigene' ? FUNDSTUECKE.eigeneGruppe
    : FUNDSTUECKE.gruppen.find(g => g.id === id)?.titel || id;

  const inFilter = e => filter === 'alle' || e.group === filter;

  function saveMeaning(entry, text) {
    updateNote(KIND, entry.id, { bedeutung: text });
    if (entry.sourceId) updateNote('woerter', entry.sourceId, { bedeutung: text });
  }

  // ---------- Kopfleiste ----------

  function renderBar() {
    const present = [...new Set(notes(KIND).map(e => e.group))];
    const order = ['loch', ...FUNDSTUECKE.gruppen.map(g => g.id), 'eigene'].filter(id => present.includes(id));
    groups.replaceChildren();
    for (const id of ['alle', ...order]) {
      const b = btn(id === 'alle' ? 'Alle Fundstücke' : groupTitle(id), () => { filter = id; render(); }, 'chip');
      b.setAttribute('aria-pressed', String(filter === id));
      groups.append(b);
    }
    const list = notes(KIND).filter(inFilter);
    counter.textContent = `🔍 ${list.filter(e => e.gefunden).length} von ${list.length} gefunden`;
  }

  // ---------- Szene ----------

  function renderItems() {
    itemsLayer.replaceChildren();
    mudLayer.replaceChildren();
    const hidden = notes(KIND).filter(e => inFilter(e) && !e.gefunden).slice(0, SLOTS.length);
    hidden.forEach((entry, i) => {
      const [x, y] = SLOTS[(i * 7) % SLOTS.length];
      const shape = SHAPES[(entry.text.length + i) % SHAPES.length];
      const g = svgEl('g', { class: 'find-item', transform: `translate(${x} ${y}) scale(1.4)`, role: 'button', tabindex: '0' });
      g.setAttribute('aria-label', 'Fundstück im Schlamm');
      g.innerHTML = `<circle r="58" fill="transparent"/>${shape}`;
      g.dataset.x = x;
      g.dataset.y = y;
      const open = () => { moveTorch(x, y); found(entry, g); };
      g.addEventListener('click', open);
      g.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
      itemsLayer.append(g);
      mudLayer.append(svgEl('ellipse', { cx: x + 8, cy: y + 28, rx: 56, ry: 14 }));
    });
    if (!hidden.length) {
      const all = notes(KIND).filter(inFilter);
      if (all.length) toast('Alles gefunden! Schaut ins Fundbuch oder startet die Rätselrunde.');
    }
  }

  function render() {
    renderBar();
    renderItems();
  }

  // Taschenlampe
  const toSvg = event => {
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(svg.getScreenCTM().inverse());
  };
  function moveTorch(x, y) {
    torch.setAttribute('cx', x);
    torch.setAttribute('cy', y);
    for (const item of itemsLayer.children) {
      const near = Math.hypot(item.dataset.x - x, item.dataset.y - y) < TORCH * 0.8;
      item.classList.toggle('glint', near);
    }
    checkEyes(x, y);
  }
  svg.addEventListener('pointermove', event => { const p = toSvg(event); moveTorch(p.x, p.y); });
  svg.addEventListener('pointerdown', event => { const p = toSvg(event); moveTorch(p.x, p.y); hint.classList.add('gone'); });

  // Orinokos Augen leuchten im Wasser. Kommt das Licht zu nah, taucht er ab.
  function placeEyes() {
    const x = 150 + Math.random() * 1300;
    eyes.setAttribute('transform', `translate(${x} 742)`);
    eyes.dataset.x = x;
    eyes.classList.remove('away');
    eyesAway = false;
  }
  function checkEyes(x, y) {
    if (eyesAway || Math.hypot(eyes.dataset.x - x, 742 - y) > TORCH) return;
    eyesAway = true;
    eyes.classList.add('away');
    sfx.splash();
    sparkle(Number(eyes.dataset.x), 742, '💦');
    setTimeout(placeEyes, 7000);
  }

  function sparkle(x, y, symbol = '✨') {
    const t = svgEl('text', { x, y, class: 'sparkle' });
    t.textContent = symbol;
    svg.querySelector('.sparkles').append(t);
    setTimeout(() => t.remove(), 1200);
  }

  // ---------- Fundstück öffnen ----------

  function found(entry, node) {
    sfx.right();
    sparkle(Number(node.dataset.x), Number(node.dataset.y) - 40);
    const card = el('div', 'card paper-card find-card');
    card.append(el('p', 'kicker', `Fundstück · ${groupTitle(entry.group)} · ${entry.seite || ''}`), el('h2', 'find-word', entry.text));
    const step = el('div', 'find-step');
    step.append(el('p', 'find-ask', 'Was bedeutet das Wort? Besprecht es zuerst gemeinsam!'),
      btn('💡 Bedeutung aufdecken', reveal, 'chip primary'));
    card.append(step);
    openModal(card, { wide: true });

    function reveal() {
      step.replaceChildren();
      if (entry.bedeutung) {
        step.append(el('p', 'find-meaning', entry.bedeutung));
      } else {
        step.append(el('p', 'find-ask', 'Für dieses Wort gibt es noch keine Erklärung. Tragt eure ein:'));
        const area = el('textarea', 'find-input');
        area.rows = 3;
        area.maxLength = 300;
        step.append(area);
        step.dataset.input = '1';
        setTimeout(() => area.focus(), 50);
      }
      step.append(btn('📖 Ins Fundbuch legen', () => {
        const area = step.querySelector('textarea');
        if (area && area.value.trim()) saveMeaning(entry, area.value.trim());
        updateNote(KIND, entry.id, { gefunden: true });
        closeModal();
        sfx.win();
        render();
        flyToBook(node);
      }, 'chip primary'));
    }
  }

  function flyToBook(node) {
    const book = tools.querySelector('.chip');
    book.classList.remove('bump');
    void book.offsetWidth;
    book.classList.add('bump');
    node.remove();
  }

  // ---------- Fundbuch ----------

  function showBook() {
    const card = el('div', 'card paper-card book-card');
    const all = notes(KIND);
    const found = all.filter(e => e.gefunden);
    card.append(el('p', 'kicker', 'Wortschatzspeicher'), el('h2', '', '📖 Unser Fundbuch'),
      el('p', 'muted-ink', `${found.length} von ${all.length} Wörtern gefunden. Antippen, um eine Erklärung zu ändern.`));
    const pages = el('div', 'book-pages');
    for (const entry of all) {
      if (!entry.gefunden) {
        const locked = el('div', 'book-entry locked');
        locked.append(el('strong', '', '???'), el('span', 'book-page', groupTitle(entry.group)));
        pages.append(locked);
        continue;
      }
      const item = el('div', 'book-entry');
      item.setAttribute('role', 'button');
      item.tabIndex = 0;
      item.append(el('strong', '', entry.text), el('span', 'book-page', entry.seite || ''),
        el('p', '', entry.bedeutung || '– Erklärung fehlt noch –'));
      item.addEventListener('click', () => editEntry(entry));
      if (isTeacher()) {
        const del = btn('×', event => {
          event.stopPropagation();
          if (!confirm(`„${entry.text}“ aus dem Fundbuch löschen?`)) return;
          removeNote(KIND, entry.id);
          if (entry.sourceId) removeNote('woerter', entry.sourceId);
          render();
          showBook();
        }, 'note-delete');
        item.append(del);
      }
      pages.append(item);
    }
    card.append(pages);
    if (isTeacher()) card.append(addForm());
    openModal(card, { wide: true });
  }

  function editEntry(entry) {
    const card = el('div', 'card paper-card word-card');
    card.append(el('p', 'kicker', `Fundbuch · ${entry.seite || ''}`), el('h2', '', entry.text));
    const area = el('textarea');
    area.rows = 3;
    area.maxLength = 300;
    area.value = entry.bedeutung || '';
    card.append(area, btn('Speichern', () => { saveMeaning(entry, area.value.trim()); showBook(); }, 'chip primary'),
      btn('Zurück', showBook, 'chip'));
    openModal(card);
    area.focus();
  }

  function addForm() {
    const form = el('form', 'book-add');
    const word = el('input');
    word.placeholder = 'Neues Wort';
    word.maxLength = 60;
    const page = el('input');
    page.placeholder = 'Seite, z. B. S. 41';
    page.maxLength = 20;
    const meaning = el('input');
    meaning.placeholder = 'Erklärung (optional)';
    meaning.maxLength = 300;
    const submit = btn('➕ Im Schlamm verstecken', () => {}, 'chip primary');
    submit.type = 'submit';
    form.append(word, page, meaning, submit);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!word.value.trim()) return;
      addNote(KIND, { group: 'eigene', text: word.value.trim(), seite: page.value.trim(), bedeutung: meaning.value.trim(), gefunden: false });
      toast(`„${word.value.trim()}“ liegt jetzt im Schlamm.`);
      closeModal();
      render();
    });
    return form;
  }

  // ---------- Rätselrunde ----------

  function riddle(previous) {
    const pool = notes(KIND).filter(e => e.gefunden && e.bedeutung);
    if (!pool.length) { toast('Für die Rätselrunde braucht ihr erst gefundene Wörter mit Erklärung.'); return; }
    let entry = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && entry.id === previous?.id) entry = pool[(pool.indexOf(entry) + 1) % pool.length];
    const card = el('div', 'card riddle-card');
    const answer = el('p', 'riddle-answer', entry.text);
    answer.hidden = true;
    const solve = btn('🔦 Auflösen', () => { answer.hidden = false; solve.hidden = true; sfx.right(); }, 'chip primary');
    card.append(el('p', 'kicker', 'Rätselrunde · Welches Wort wird gesucht?'), el('p', 'riddle-text', `„${entry.bedeutung}“`),
      el('p', 'riddle-tip', `💡 Tipp: Das Wort hat ${entry.text.replace(/\s/g, '').length} Buchstaben und beginnt mit „${entry.text[0].toUpperCase()}“.`),
      answer);
    const actions = el('div', 'actions');
    actions.append(solve, btn('Nächstes Rätsel →', () => riddle(entry), 'chip'));
    card.append(actions);
    openModal(card, { wide: true });
  }

  function resetFinds() {
    if (!confirm('Alle Fundstücke wieder im Schlamm verstecken? Die Erklärungen bleiben erhalten.')) return;
    notes(KIND).forEach(e => updateNote(KIND, e.id, { gefunden: false }));
    render();
  }

  placeEyes();
  render();
}
