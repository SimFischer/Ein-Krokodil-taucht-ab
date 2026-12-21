import { VORRAT, TEAMS } from './data.js';
import { el, btn, svgEl, toast } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, removeNote, getMeta, setMeta } from './notes.js';

// Station „Die Vorratskammer“: Links eine Küche mit Kühlschrank, Vorratsschrank, Brotkasten und Obstschale.
// Die Klasse räumt Lebensmittel ein: erst Lebensmittel antippen, dann den Lagerort.
const ZONEN = {
  gefrier: [62, 62, 270, 108],
  mitte: [62, 182, 270, 208],
  unten: [62, 402, 270, 118],
  gemuese: [62, 532, 270, 206],
  tuerOben: [346, 62, 104, 328],
  tuerUnten: [346, 402, 104, 336],
  vorrat: [532, 70, 420, 320],
  brot: [530, 450, 210, 110],
  obst: [770, 470, 200, 90]
};

const SCENE = `
<svg viewBox="0 0 1000 800" class="vorrat-svg" role="img" aria-label="Eine Küche mit Kühlschrank, Vorratsschrank, Brotkasten und Obstschale">
  <rect width="1000" height="800" fill="#e9dcc3"/>
  <rect y="560" width="1000" height="240" fill="#a0714a"/><rect y="560" width="1000" height="16" fill="#7a5233"/>
  <!-- Kühlschrank -->
  <rect x="40" y="40" width="430" height="720" rx="24" fill="#f4f7f7" stroke="#9aa6a8" stroke-width="6"/>
  <rect x="58" y="58" width="278" height="684" rx="10" fill="#dff2f7"/>
  <rect x="342" y="58" width="112" height="684" rx="10" fill="#e8f3f5"/>
  <path d="M58 176H336M58 396H336M58 526H336M342 396H454" stroke="#9aa6a8" stroke-width="6"/>
  <rect x="62" y="62" width="270" height="108" rx="8" fill="#bfe3f2"/>
  <path d="M80 600H318M80 670H318" stroke="#b9d9e0" stroke-width="4"/>
  <!-- Vorratsschrank -->
  <rect x="520" y="50" width="444" height="352" rx="10" fill="#5b3a1f" stroke="#3a240f" stroke-width="6"/>
  <rect x="532" y="62" width="420" height="328" fill="#2e1d10"/>
  <path d="M532 172H952M532 282H952" stroke="#6b4a2f" stroke-width="8"/>
  <!-- Brotkasten und Obstschale -->
  <path d="M532 560V476Q532 446 562 446H708Q738 446 738 476V560Z" fill="#c8954f" stroke="#7a5233" stroke-width="5"/>
  <path d="M770 520Q870 600 970 520Z" fill="#e7c27a" stroke="#9a7a3a" stroke-width="5"/>
  <g class="zones"></g>
  <g class="placed"></g>
</svg>`;

const TABS = [
  { id: 'einstieg', icon: '🗑️', titel: 'Zu gut für die Tonne' },
  { id: 'einraeumen', icon: '🧊', titel: 'Einräumen' },
  { id: 'datum', icon: '📅', titel: 'MHD oder Verbrauchsdatum?' },
  { id: 'retten', icon: '💡', titel: 'Retten statt wegwerfen' }
];
const ANTWORTEN = { essen: '✅ Essen', pruefen: '🔍 Prüfen: sehen, riechen, schmecken', weg: '🗑️ Nicht mehr essen' };

export function createVorrat(root, { onComplete }) {
  root.replaceChildren();
  const tabsBar = el('div', 'haus-tabs chip-row');
  const layout = el('div', 'haus-layout');
  const sceneBox = el('div', 'haus-scene');
  sceneBox.innerHTML = SCENE;
  const panel = el('div', 'haus-panel');
  layout.append(sceneBox, panel);
  root.append(tabsBar, layout);

  const svg = sceneBox.querySelector('svg');
  const zonesLayer = svg.querySelector('.zones');
  const placedLayer = svg.querySelector('.placed');
  let tab = getMeta('vorratTab') || 'einstieg';
  let selected = null;

  const placed = () => getMeta('vorratPlatziert') || [];
  const teams = () => getMeta('vorratTeams') || { an: false, dran: 0, punkte: [0, 0] };

  // ---------- Szene ----------

  for (const [id, [x, y, w, h]] of Object.entries(ZONEN)) {
    const z = VORRAT.zonen[id];
    const g = svgEl('g', { class: 'zone', 'data-zone': id, role: 'button', tabindex: '0', 'aria-label': z.name });
    g.append(svgEl('rect', { x, y, width: w, height: h, rx: 10 }));
    const label = svgEl('text', { x: x + w / 2, y: y + h - 12, class: 'zone-label' });
    label.textContent = z.temp && w >= 260 ? `${z.name} · ${z.temp}` : z.name;
    if (w < 120) { label.textContent = z.name; label.setAttribute('font-size', 17); }
    g.append(label);
    g.addEventListener('click', () => drop(id, g));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(id, g); } });
    zonesLayer.append(g);
  }

  function drawPlaced() {
    placedLayer.replaceChildren();
    const byZone = {};
    for (const i of placed()) (byZone[VORRAT.lebensmittel[i].z] ??= []).push(i);
    for (const [id, list] of Object.entries(byZone)) {
      const [x, y, w] = ZONEN[id];
      const cols = Math.max(1, Math.floor((w - 10) / 58));
      list.forEach((i, k) => {
        const t = svgEl('text', { x: x + 34 + (k % cols) * 58, y: y + 52 + Math.floor(k / cols) * 56, class: 'placed-item' });
        t.textContent = VORRAT.lebensmittel[i].e;
        placedLayer.append(t);
      });
    }
  }

  function drop(zoneId, node) {
    if (selected == null) { if (tab === 'einraeumen') toast('Tippt zuerst ein Lebensmittel im Korb an.'); return; }
    const item = VORRAT.lebensmittel[selected];
    const t = teams();
    if (item.z === zoneId) {
      setMeta('vorratPlatziert', [...placed(), selected]);
      sfx.right();
      toast(`✓ ${item.t}`);
      if (t.an) { t.punkte[t.dran]++; }
      setMeta('vorratGerettet', (getMeta('vorratGerettet') || 0) + 1);
    } else {
      sfx.wrong();
      node.classList.remove('shake');
      void node.getBBox();
      node.classList.add('shake');
      toast(`Nicht ganz! ${item.n} fühlt sich dort nicht wohl. Wie kalt, hell oder trocken muss es sein?`);
    }
    if (t.an) t.dran = 1 - t.dran;
    setMeta('vorratTeams', t);
    selected = null;
    drawPlaced();
    show('einraeumen');
    if (placed().length === VORRAT.lebensmittel.length) { sfx.win(); toast('Alles richtig eingeräumt – nichts landet in der Tonne!'); }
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
    setMeta('vorratTab', id);
    svg.classList.toggle('choosing', id === 'einraeumen' && selected != null);
    renderTabs();
    const scroll = panel.scrollTop;
    panel.replaceChildren();
    ({ einstieg, einraeumen, datum, retten })[id]();
    if (id === 'einraeumen') panel.scrollTop = scroll;
  }

  const heading = (text, auftrag) => {
    panel.append(el('h2', '', text));
    if (auftrag) panel.append(el('p', 'auftrag', auftrag));
  };

  function einstieg() {
    heading('Zu gut für die Tonne!');
    panel.append(el('blockquote', 'vorrat-zitat', VORRAT.zitat), el('p', 'auftrag', VORRAT.einstieg));
    const reveal = btn('⚖️ Wie viel werfen wir weg?', () => {
      reveal.remove();
      const box = el('div', 'kilo-box');
      const num = el('strong', 'kilo-num', '0 kg');
      const bags = el('div', 'kilo-bags');
      box.append(num, bags, el('p', '', VORRAT.fakt), el('p', 'small muted', 'Jede Tüte steht für ein Kilogramm – so viel wirft eine einzige Person in einem Jahr weg.'));
      panel.append(box);
      let k = 0;
      const timer = setInterval(() => {
        k++;
        num.textContent = `${k} kg`;
        bags.append(el('span', '', '🛍️'));
        if (k % 5 === 0) sfx.drip();
        if (k >= 55) { clearInterval(timer); sfx.crack(); }
      }, 45);
    }, 'chip primary');
    panel.append(reveal);
  }

  function einraeumen() {
    const t = teams();
    heading('Wohin gehört was?', 'Tippt zuerst ein Lebensmittel im Korb an, dann den passenden Platz in der Küche.');
    const status = el('div', 'vorrat-status');
    status.append(el('span', 'vorrat-count', `🥫 ${placed().length} von ${VORRAT.lebensmittel.length} eingeräumt`));
    const teamBtn = btn(t.an ? '👥 Teamspiel aus' : '👥 Teamspiel', () => { setMeta('vorratTeams', { ...t, an: !t.an }); show('einraeumen'); }, 'chip');
    status.append(teamBtn);
    panel.append(status);
    if (t.an) {
      const score = el('div', 'team-score');
      TEAMS.forEach((team, i) => {
        const s = el('span', `team-chip${t.dran === i ? ' active' : ''}`, `${team.icon} ${team.name}: ${t.punkte[i]}`);
        score.append(s);
      });
      panel.append(score, el('p', 'small muted', `Dran ist: ${TEAMS[t.dran].icon} ${TEAMS[t.dran].name}. Falsch? Dann ist das andere Team dran.`));
    }
    const basket = el('div', 'basket');
    VORRAT.lebensmittel.forEach((item, i) => {
      if (placed().includes(i)) return;
      const b = btn('', () => { selected = selected === i ? null : i; sfx.click(); show('einraeumen'); }, `food${selected === i ? ' selected' : ''}`);
      b.append(el('span', 'food-emoji', item.e), el('span', 'food-name', item.n));
      basket.append(b);
    });
    if (!basket.children.length) basket.append(el('p', 'kette-done', '🎉 Alles eingeräumt!'));
    panel.append(basket, el('p', 'eid-hint', `💡 ${VORRAT.extraTipp}`));
    panel.append(btn('↺ Alles wieder ausräumen', () => {
      if (!confirm('Alle Lebensmittel wieder in den Korb legen und die Punkte zurücksetzen?')) return;
      setMeta('vorratPlatziert', []);
      setMeta('vorratTeams', { ...teams(), dran: 0, punkte: [0, 0] });
      drawPlaced();
      show('einraeumen');
    }, 'chip teacher-only'));
  }

  function datum() {
    heading('MHD oder Verbrauchsdatum?', 'Was ist der Unterschied? Entscheidet bei jedem Fall gemeinsam.');
    const info = el('div', 'mhd-info');
    VORRAT.mhd.erklaerung.forEach(e => {
      const d = el('details', 'mhd-card');
      d.append(el('summary', '', e.titel), el('p', '', e.text));
      info.append(d);
    });
    panel.append(info);
    const antworten = getMeta('vorratMhd') || {};
    VORRAT.mhd.faelle.forEach((f, i) => {
      const card = el('div', 'mhd-case');
      card.append(el('p', 'mhd-text', `${f.e} ${f.text}`));
      const row = el('div', 'chip-row');
      for (const [key, label] of Object.entries(ANTWORTEN)) {
        const b = btn(label, () => {
          antworten[i] = key;
          setMeta('vorratMhd', antworten);
          key === f.a ? sfx.right() : sfx.wrong();
          const scroll = panel.scrollTop;
          show('datum');
          panel.scrollTop = scroll;
        }, 'chip mhd-btn');
        if (antworten[i]) {
          b.disabled = true;
          if (key === f.a) b.classList.add('right');
          else if (key === antworten[i]) b.classList.add('wrong');
        }
        row.append(b);
      }
      card.append(row);
      if (antworten[i]) card.append(el('p', `mhd-tip ${antworten[i] === f.a ? 'ok' : 'no'}`, `${antworten[i] === f.a ? '✓ Richtig!' : '✗ Nicht ganz.'} ${f.t}`));
      panel.append(card);
    });
    panel.append(btn('↺ Antworten zurücksetzen', () => { setMeta('vorratMhd', {}); show('datum'); }, 'chip teacher-only'));
  }

  function retten() {
    heading('Retten statt wegwerfen', 'Wie könnt ihr im Alltag weniger Lebensmittel wegwerfen? Sammelt eure Ideen.');
    const ul = el('ul', 'impulse');
    VORRAT.resteIdeen.forEach(t => ul.append(el('li', '', t)));
    panel.append(el('h3', '', 'Tipps von Linus, dem Koch der Kanalbande'), ul);
    const form = el('form', 'book-add');
    const input = el('input');
    input.placeholder = 'Unsere Idee …';
    input.maxLength = 160;
    const add = btn('📌 Anheften', () => {}, 'chip primary');
    add.type = 'submit';
    form.append(input, add);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!input.value.trim()) return;
      addNote('vorratIdeen', { text: input.value.trim() });
      sfx.right();
      show('retten');
    });
    const board = el('div', 'sticky-board');
    for (const n of notes('vorratIdeen')) {
      const s = el('div', 'sticky eid-sticky', n.text);
      s.append(btn('×', () => { removeNote('vorratIdeen', n.id); show('retten'); }, 'note-delete teacher-only'));
      board.append(s);
    }
    panel.append(form, board, el('p', 'eid-hint', `🗑️ ${VORRAT.ueberleitung}`));
  }

  drawPlaced();
  show(TABS.some(t => t.id === tab) ? tab : 'einstieg');
}
