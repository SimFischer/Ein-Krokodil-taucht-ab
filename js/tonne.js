import { TONNE } from './data.js';
import { el, btn, toast } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, removeNote, getMeta, setMeta } from './notes.js';

// Station „Die Mülltonne“: Nachts im Hinterhof eines Supermarkts. Aus dem Container werden Argumente gefischt.
const SCENE = `
<svg viewBox="0 0 1000 800" class="tonne-svg" role="img" aria-label="Ein Müllcontainer im nächtlichen Hinterhof eines Supermarkts">
  <defs>
    <pattern id="t-bricks" width="80" height="40" patternUnits="userSpaceOnUse">
      <rect width="80" height="40" fill="#3b3a46"/><path d="M0 1H80M0 21H80M1 0V20M41 20V40" stroke="#26252f" stroke-width="3"/>
    </pattern>
    <radialGradient id="t-lamp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1000" height="800" fill="#141a33"/>
  <circle cx="860" cy="90" r="44" fill="#f4efd6"/><circle cx="842" cy="80" r="44" fill="#141a33"/>
  <g fill="#fff" opacity=".7"><circle cx="120" cy="60" r="2"/><circle cx="300" cy="110" r="2"/><circle cx="520" cy="50" r="2"/><circle cx="700" cy="130" r="2"/></g>
  <rect y="170" width="1000" height="480" fill="url(#t-bricks)"/>
  <rect x="60" y="300" width="160" height="350" fill="#4b5563" stroke="#1f2937" stroke-width="6"/>
  <rect x="70" y="240" width="140" height="44" rx="6" fill="#e5e7eb"/>
  <text x="140" y="270" class="sign">ANLIEFERUNG</text>
  <path d="M600 210H660V240" stroke="#222" stroke-width="8" fill="none"/>
  <path class="lamp-light" d="M630 250L420 650H880Z" fill="url(#t-lamp)"/>
  <circle cx="660" cy="250" r="14" fill="#ffe9a8"/>
  <rect y="650" width="1000" height="150" fill="#2a2a30"/>
  <path d="M0 650H1000" stroke="#55555f" stroke-width="6"/>
  <g class="container" role="button" tabindex="0" aria-label="Containerdeckel öffnen">
    <path d="M360 430H800L780 680H380Z" fill="#2f7d46" stroke="#164226" stroke-width="8"/>
    <path d="M400 470V650M480 470V650M560 470V650M640 470V650M720 470V650" stroke="#25663a" stroke-width="8"/>
    <rect x="530" y="520" width="100" height="40" rx="6" fill="#e5e7eb"/>
    <text x="580" y="548" class="bio">BIO</text>
    <circle cx="410" cy="700" r="20" fill="#111"/><circle cx="750" cy="700" r="20" fill="#111"/>
    <g class="peek"><text x="470" y="440">🥖</text><text x="560" y="436">🍎</text><text x="640" y="440">🥬</text></g>
    <g class="lid"><path d="M350 410H810L800 432H360Z" fill="#256b3a" stroke="#164226" stroke-width="7"/></g>
  </g>
  <g class="waage" transform="translate(500 330)">
    <path d="M-120 330H120L60 300H-60Z" fill="#6b4a2f"/>
    <rect x="-10" y="-40" width="20" height="340" fill="#8a6a3f"/>
    <g class="beam">
      <rect x="-300" y="-50" width="600" height="20" rx="10" fill="#c79a4a"/>
    </g>
      <g class="pan left" style="transform: translate(-280px, -40px)">
        <path d="M0 0L-70 160M0 0L70 160" stroke="#c79a4a" stroke-width="4"/>
        <path d="M-90 160H90Q80 210 0 210Q-80 210 -90 160Z" fill="#c79a4a"/>
        <text class="pan-label" y="150">👍 erlauben</text><text class="pan-count" y="200"></text>
      </g>
      <g class="pan right" style="transform: translate(280px, -40px)">
        <path d="M0 0L-70 160M0 0L70 160" stroke="#c79a4a" stroke-width="4"/>
        <path d="M-90 160H90Q80 210 0 210Q-80 210 -90 160Z" fill="#c79a4a"/>
        <text class="pan-label" y="150">👎 verbieten</text><text class="pan-count" y="200"></text>
      </g>
    <circle cy="-40" r="18" fill="#e2b866"/>
  </g>
</svg>`;

const TABS = [
  { id: 'buch', icon: '🔦', titel: 'Nachts am Container' },
  { id: 'fischen', icon: '🗑️', titel: 'Argumente fischen' },
  { id: 'waage', icon: '⚖️', titel: 'Meinungswaage' },
  { id: 'schreiben', icon: '✍️', titel: 'Begründen' }
];
const SEITE = { pro: '👍 Pro – dafür', contra: '👎 Contra – dagegen' };

export function createTonne(root, { onComplete }) {
  root.replaceChildren();
  const tabsBar = el('div', 'haus-tabs chip-row');
  const layout = el('div', 'haus-layout');
  const sceneBox = el('div', 'haus-scene tonne-scene');
  sceneBox.innerHTML = SCENE;
  const panel = el('div', 'haus-panel');
  layout.append(sceneBox, panel);
  root.append(tabsBar, layout);

  const svg = sceneBox.querySelector('svg');
  const container = svg.querySelector('.container');
  const beam = svg.querySelector('.beam');
  const left = svg.querySelector('.pan.left');
  const right = svg.querySelector('.pan.right');
  let tab = getMeta('tonneTab') || 'buch';
  let card = null;

  const sortiert = () => getMeta('tonneSortiert') || [];
  const stimmen = () => getMeta('tonneStimmen') || { vorher: { ja: 0, unsicher: 0, nein: 0 }, nachher: { ja: 0, unsicher: 0, nein: 0 } };
  const runde = () => getMeta('tonneRunde') || 'vorher';

  container.addEventListener('click', fish);
  container.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fish(); } });

  // ---------- Argument aus dem Container fischen ----------

  function fish() {
    if (tab !== 'fischen') show('fischen');
    if (card) return;
    const offen = TONNE.argumente.map((_, i) => i).filter(i => !sortiert().includes(i));
    if (!offen.length) { toast('Der Container ist leer – alle Argumente sind sortiert!'); return; }
    const idx = offen[Math.floor(Math.random() * offen.length)];
    svg.classList.add('open');
    sfx.valve();
    card = el('div', 'tonne-card');
    card.append(el('p', '', TONNE.argumente[idx].t), el('p', 'small', 'Spricht das für oder gegen das Containern?'));
    const row = el('div', 'chip-row');
    for (const s of ['pro', 'contra']) row.append(btn(SEITE[s], () => decide(idx, s), `chip ${s}-btn`));
    card.append(row);
    sceneBox.append(card);
  }

  function decide(idx, seite) {
    if (TONNE.argumente[idx].s !== seite) {
      sfx.wrong();
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      toast('Lest noch einmal genau: Wäre das ein Grund, Containern zu erlauben – oder es zu verbieten?');
      return;
    }
    sfx.right();
    setMeta('tonneSortiert', [...sortiert(), idx]);
    card.classList.add(`fly-${seite}`);
    const old = card;
    card = null;
    setTimeout(() => { old.remove(); svg.classList.remove('open'); }, 600);
    show('fischen');
    if (sortiert().length === TONNE.argumente.length) { sfx.win(); toast('Alle Argumente sortiert! Jetzt seid ihr bereit für die Meinungswaage.'); }
  }

  // ---------- Waage ----------

  function tilt() {
    const v = stimmen()[runde()];
    const total = v.ja + v.nein;
    const deg = total ? (v.nein - v.ja) / total * 16 : 0;
    beam.style.transform = `rotate(${deg}deg)`;
    const rad = deg * Math.PI / 180;
    const dx = 280 * Math.cos(rad), dy = 280 * Math.sin(rad);
    left.style.transform = `translate(${-dx}px, ${-40 - dy}px)`;
    right.style.transform = `translate(${dx}px, ${-40 + dy}px)`;
    left.querySelector('.pan-count').textContent = String(v.ja);
    right.querySelector('.pan-count').textContent = String(v.nein);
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
    if (id !== 'fischen' && card) { card.remove(); card = null; svg.classList.remove('open'); }
    tab = id;
    setMeta('tonneTab', id);
    svg.classList.toggle('scale-mode', id === 'waage');
    renderTabs();
    panel.replaceChildren();
    ({ buch, fischen, waage, schreiben })[id]();
    tilt();
  }

  const heading = (text, auftrag) => {
    panel.append(el('h2', '', text));
    if (auftrag) panel.append(el('p', 'auftrag', auftrag));
  };

  function buch() {
    heading('Nachts am Container');
    panel.append(el('p', 'auftrag', `${TONNE.buchstelle} Lest die Stelle im Buch nach (${TONNE.seite}).`),
      el('h3', '', 'Was ist „Containern“?'), el('p', '', TONNE.wasIst),
      el('p', 'eid-hint', `❓ ${TONNE.frage} Was meint ihr spontan? Stimmt an der Meinungswaage ab – danach sammelt ihr Argumente.`));
    const d = el('details', 'mhd-card');
    d.append(el('summary', '', '📜 Was sagt das Gesetz?'));
    const ul = el('ul', 'impulse');
    TONNE.rechtslage.forEach(t => ul.append(el('li', '', t)));
    d.append(ul);
    panel.append(d);
  }

  function fischen() {
    heading('Argumente fischen', 'Öffnet den Container (antippen!) und holt ein Argument heraus. Entscheidet gemeinsam: Spricht es dafür oder dagegen?');
    panel.append(btn(`🗑️ Deckel auf! (${TONNE.argumente.length - sortiert().length} übrig)`, fish, 'chip primary'));
    const cols = el('div', 'pro-contra');
    const eigene = notes('tonneArgumente');
    for (const s of ['pro', 'contra']) {
      const col = el('div', `pc-col ${s}`);
      col.append(el('h3', '', SEITE[s]));
      for (const i of sortiert()) if (TONNE.argumente[i].s === s) col.append(el('p', 'pc-item', TONNE.argumente[i].t));
      for (const n of eigene) if (n.seite === s) {
        const p = el('p', 'pc-item own', `✏️ ${n.text}`);
        p.append(btn('×', () => { removeNote('tonneArgumente', n.id); show('fischen'); }, 'note-delete teacher-only'));
        col.append(p);
      }
      cols.append(col);
    }
    panel.append(cols);
    const form = el('form', 'book-add');
    const select = el('select');
    for (const s of ['pro', 'contra']) { const o = el('option', '', SEITE[s]); o.value = s; select.append(o); }
    const input = el('input');
    input.placeholder = 'Unser eigenes Argument …';
    input.maxLength = 160;
    const add = btn('➕', () => {}, 'chip primary');
    add.type = 'submit';
    form.append(select, input, add);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!input.value.trim()) return;
      addNote('tonneArgumente', { seite: select.value, text: input.value.trim() });
      sfx.right();
      show('fischen');
    });
    panel.append(el('h3', '', 'Euch fällt noch etwas ein?'), form,
      btn('↺ Container wieder füllen', () => { setMeta('tonneSortiert', []); show('fischen'); }, 'chip teacher-only'));
  }

  function waage() {
    const r = runde();
    const all = stimmen();
    heading('Meinungswaage', `${TONNE.frage} Zählt die Handzeichen und tragt sie ein.`);
    const switcher = el('div', 'chip-row');
    for (const [id, label] of [['vorher', '1. Abstimmung: vorher'], ['nachher', '2. Abstimmung: nach den Argumenten']]) {
      const b = btn(label, () => { setMeta('tonneRunde', id); show('waage'); }, 'chip');
      b.setAttribute('aria-pressed', String(r === id));
      switcher.append(b);
    }
    panel.append(switcher);
    const list = el('div', 'vote-bars');
    const v = all[r];
    const max = Math.max(1, v.ja, v.unsicher, v.nein);
    for (const m of TONNE.meinungen) {
      const row = el('div', 'vote-row');
      const bar = el('div', 'vote-bar');
      const fill = el('span');
      fill.style.width = `${v[m.id] / max * 100}%`;
      bar.append(fill);
      const set = d => { const s = stimmen(); s[r][m.id] = Math.max(0, s[r][m.id] + d); setMeta('tonneStimmen', s); sfx.click(); show('waage'); };
      row.append(el('strong', '', `${m.icon} ${m.label}`), bar, el('span', 'vote-count', String(v[m.id])),
        btn('−', () => set(-1), 'chip vote-btn'), btn('+', () => set(1), 'chip vote-btn'));
      list.append(row);
    }
    panel.append(list);
    const sum = o => o.ja + o.unsicher + o.nein;
    if (sum(all.vorher) && sum(all.nachher)) {
      const cmp = el('div', 'eid-hint');
      cmp.append(el('strong', '', 'Hat sich etwas verändert?'));
      for (const m of TONNE.meinungen) {
        const d = all.nachher[m.id] - all.vorher[m.id];
        cmp.append(el('div', '', `${m.icon} ${m.label}: ${all.vorher[m.id]} → ${all.nachher[m.id]}${d ? ` (${d > 0 ? '+' : ''}${d})` : ''}`));
      }
      panel.append(cmp, el('p', 'auftrag', 'Wer hat seine Meinung geändert? Welches Argument hat euch überzeugt?'));
    }
    panel.append(btn('↺ Abstimmungen zurücksetzen', () => { setMeta('tonneStimmen', null); setMeta('tonneRunde', 'vorher'); show('waage'); }, 'chip teacher-only'));
  }

  function schreiben() {
    heading('Begründet eure Meinung', 'Schreibt in euer Heft: Sollte Containern erlaubt sein? Nennt mindestens zwei Argumente und zieht am Ende einen Schluss.');
    const chips = el('div', 'starters');
    TONNE.satzanfaenge.forEach(s => chips.append(el('span', 'starter', s)));
    panel.append(el('h3', '', 'Satzanfänge'), chips,
      el('p', 'eid-hint', `🛒 ${TONNE.ueberleitung}`));
  }

  show(TABS.some(t => t.id === tab) ? tab : 'buch');
  return { destroy() { card?.remove(); } };
}
