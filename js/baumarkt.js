import { BAUMARKT } from './data.js';
import { el, btn, svgEl, toast } from './ui.js';
import { sfx } from './sfx.js';
import { getMeta, setMeta } from './notes.js';
import { createHoertext } from './hoertext.js';

// Station „Der Baumarkt“: Nachts vor dem Baumarkt. Jede richtige Antwort öffnet ein Rad am Codeschloss.
const SCENE = `
<svg viewBox="0 0 1000 800" class="markt-svg" role="img" aria-label="Ein Baumarkt bei Nacht, das Tor ist mit einem Codeschloss gesichert">
  <rect width="1000" height="800" fill="#10162e"/>
  <g fill="#fff" opacity=".6"><circle cx="90" cy="50" r="2"/><circle cx="380" cy="90" r="2"/><circle cx="640" cy="40" r="2"/><circle cx="920" cy="80" r="2"/></g>
  <rect x="120" y="120" width="760" height="330" fill="#d9822b" stroke="#7a4512" stroke-width="8"/>
  <rect x="300" y="140" width="400" height="70" rx="8" fill="#f4e9d4"/>
  <text x="500" y="192" class="markt-sign">BAUMARKT</text>
  <g fill="#3a2a1a" stroke="#7a4512" stroke-width="6"><rect x="160" y="250" width="150" height="200"/><rect x="690" y="250" width="150" height="200"/></g>
  <rect x="380" y="250" width="240" height="200" fill="#5d6470" stroke="#2b2f36" stroke-width="6"/>
  <path d="M380 280H620M380 310H620M380 340H620M380 370H620M380 400H620M380 430H620" stroke="#474d57" stroke-width="5"/>
  <rect y="450" width="1000" height="350" fill="#2b2b33"/>
  <g class="fence" stroke="#8a929c" stroke-width="5">
    <path d="M0 470H1000M0 640H1000"/>
    <path d="M30 470V640M90 470V640M150 470V640M210 470V640M270 470V640M730 470V640M790 470V640M850 470V640M910 470V640M970 470V640"/>
  </g>
  <g class="gate left"><rect x="320" y="470" width="180" height="170" fill="#ffffff08" stroke="#aab2bc" stroke-width="7"/><path d="M350 470V640M380 470V640M410 470V640M440 470V640M470 470V640" stroke="#8a929c" stroke-width="5"/></g>
  <g class="gate right"><rect x="500" y="470" width="180" height="170" fill="#ffffff08" stroke="#aab2bc" stroke-width="7"/><path d="M530 470V640M560 470V640M590 470V640M620 470V640M650 470V640" stroke="#8a929c" stroke-width="5"/></g>
  <g class="padlock" transform="translate(500 560)">
    <path class="shackle" d="M-70 -20V-70Q-70 -125 0 -125Q70 -125 70 -70V-20" fill="none" stroke="#c7ccd2" stroke-width="22"/>
    <rect x="-230" y="-30" width="460" height="130" rx="22" fill="#e0a525" stroke="#7a5510" stroke-width="7"/>
    <g class="slots"></g>
  </g>
  <ellipse cx="170" cy="730" rx="110" ry="34" fill="#3d3d45" stroke="#1d1d22" stroke-width="7"/>
  <path d="M90 730H250M110 715H230M110 745H230" stroke="#1d1d22" stroke-width="5"/>
  <text class="dog" x="860" y="740">🐕</text>
  <path class="beam" d="M170 720L60 470L280 470Z" fill="#ffe9a8" opacity=".18"/>
  <rect class="police" width="1000" height="800" fill="#2a5cff" opacity="0"/>
</svg>`;

const TABS = [
  { id: 'hoeren', icon: '🎧', titel: 'Hören' },
  { id: 'schloss', icon: '🔐', titel: 'Codeschloss' },
  { id: 'helden', icon: '🦸', titel: 'Pauls Heldengeschichte' },
  { id: 'gewissen', icon: '🤔', titel: 'Darf man das?' }
];
const MEINUNGEN = [{ id: 'ja', label: 'in Ordnung', icon: '👍' }, { id: 'unsicher', label: 'unsicher', icon: '🤷' }, { id: 'nein', label: 'nicht in Ordnung', icon: '👎' }];

// ---------- Adjektive steigern ----------
const UNREGELMAESSIG = { gut: ['besser', 'am besten'], viel: ['mehr', 'am meisten'], gern: ['lieber', 'am liebsten'], hoch: ['höher', 'am höchsten'], nah: ['näher', 'am nächsten'], groß: ['größer', 'am größten'] };
const UMLAUT = new Set(['alt', 'arm', 'hart', 'jung', 'kalt', 'klug', 'kurz', 'lang', 'scharf', 'schwach', 'stark', 'warm', 'dumm', 'krank', 'grob', 'rot', 'schwarz', 'gesund', 'nass', 'glatt', 'oft', 'scharf']);

export function steigern(wort) {
  const a = wort.trim().toLowerCase();
  if (UNREGELMAESSIG[a]) return [a, ...UNREGELMAESSIG[a]];
  let stamm = a;
  if (UMLAUT.has(a)) {
    const i = Math.max(a.lastIndexOf('a'), a.lastIndexOf('o'), a.lastIndexOf('u'));
    if (i >= 0) stamm = a.slice(0, i) + { a: 'ä', o: 'ö', u: 'ü' }[a[i]] + a.slice(i + 1);
  }
  let komp;
  if (stamm.endsWith('e')) komp = `${stamm}r`;
  else if (stamm.endsWith('el')) komp = `${stamm.slice(0, -2)}ler`;
  else if (/(au|eu)er$/.test(stamm)) komp = `${stamm.slice(0, -2)}rer`;
  else komp = `${stamm}er`;
  const basis = stamm.endsWith('e') ? stamm.slice(0, -1) : stamm;
  const lang = /end$/.test(basis) && basis.length > 5;
  const sup = !lang && /(d|t|s|ß|x|z|sch)$/.test(basis) ? `${basis}esten` : `${basis}sten`;
  return [a, komp, `am ${sup}`];
}

export function createBaumarkt(root, { onComplete }) {
  root.replaceChildren();
  const tabsBar = el('div', 'haus-tabs chip-row');
  const layout = el('div', 'haus-layout');
  const sceneBox = el('div', 'haus-scene');
  sceneBox.innerHTML = SCENE;
  const panel = el('div', 'haus-panel');
  layout.append(sceneBox, panel);
  root.append(tabsBar, layout);

  const svg = sceneBox.querySelector('svg');
  const slots = svg.querySelector('.slots');
  let tab = getMeta('marktTab') || 'hoeren';
  let player = null;
  let order = null;

  const geloest = () => getMeta('marktGeloest') || 0;
  const stimmen = () => getMeta('marktStimmen') || { ja: 0, unsicher: 0, nein: 0 };

  // ---------- Schloss ----------

  function drawLock(fresh = -1) {
    slots.replaceChildren();
    const n = BAUMARKT.code.length;
    const w = 50;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * (w + 4);
      const g = svgEl('g', { class: `slot${i < geloest() ? ' open' : ''}${i === fresh ? ' fresh' : ''}`, transform: `translate(${x} 35)` });
      g.append(svgEl('rect', { x: -w / 2, y: -40, width: w, height: 80, rx: 8 }));
      const t = svgEl('text', { y: 16 });
      t.textContent = i < geloest() ? BAUMARKT.code[i] : '?';
      g.append(t);
      slots.append(g);
    }
    svg.classList.toggle('unlocked', geloest() >= n);
  }

  function solved() {
    sfx.win();
    svg.classList.add('alarm');
    toast('Das Schloss ist offen! Doch was blinkt da blau …?');
    setTimeout(() => svg.classList.remove('alarm'), 4200);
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
    if (id !== 'hoeren') player?.pause?.();
    tab = id;
    setMeta('marktTab', id);
    renderTabs();
    panel.replaceChildren();
    ({ hoeren, schloss, helden, gewissen })[id]();
  }

  const heading = (text, auftrag) => {
    panel.append(el('h2', '', text));
    if (auftrag) panel.append(el('p', 'auftrag', auftrag));
  };

  function hoeren() {
    heading('Der Einbruch in den Baumarkt', 'Die Bande braucht Material für ein Floß, um Orinoko zu suchen. Mitten in der Nacht steigt sie beim Baumarkt aus dem Kanal …');
    player ??= createHoertext(BAUMARKT.hoertext);
    panel.append(player.node, el('p', 'eid-hint', '🔐 Danach geht es zum Codeschloss: Jede richtige Antwort knackt einen Buchstaben.'));
  }

  function schloss() {
    const n = BAUMARKT.code.length;
    const i = geloest();
    heading('Das Codeschloss', `Beantwortet die Fragen zum Hörtext und zu den Kapiteln 9 und 10. Jede richtige Antwort knackt einen Buchstaben. (${Math.min(i, n)} von ${n})`);
    if (i >= n) {
      panel.append(el('p', 'kette-done', `🔓 Geknackt! Das Lösungswort heißt ${BAUMARKT.code}.`),
        el('p', 'auftrag', 'Wozu braucht die Bande das Material? Und was blinkt da plötzlich blau? Erzählt, wie es weitergeht.'));
    } else {
      const q = BAUMARKT.fragen[i];
      order ??= q.a.map((_, k) => k).sort(() => Math.random() - .5);
      const card = el('div', 'markt-frage');
      card.append(el('p', 'kicker', `Frage ${i + 1}`), el('p', 'markt-q', q.f));
      const list = el('div', 'markt-antworten');
      for (const k of order) {
        const b = btn(q.a[k], () => {
          if (k === 0) {
            sfx.valve();
            setMeta('marktGeloest', i + 1);
            order = null;
            drawLock(i);
            if (i + 1 >= n) solved();
            show('schloss');
          } else {
            sfx.wrong();
            b.disabled = true;
            b.classList.add('wrong');
            card.classList.remove('shake');
            void card.offsetWidth;
            card.classList.add('shake');
            toast(`Klemmt! Schaut noch einmal nach (${q.s}).`);
          }
        }, 'markt-antwort');
        list.append(b);
      }
      card.append(list);
      panel.append(card);
    }
    panel.append(btn('↺ Schloss wieder verriegeln', () => { setMeta('marktGeloest', 0); order = null; drawLock(); show('schloss'); }, 'chip teacher-only'));
  }

  function helden() {
    const h = BAUMARKT.helden;
    heading('Pauls Heldengeschichte', h.auftrag);
    panel.append(el('blockquote', 'vorrat-zitat', h.beispiel));
    const pump = el('div', 'pump');
    const stufen = ['Positiv', 'Komparativ', 'Superlativ'].map(name => {
      const s = el('div', 'pump-stufe');
      s.append(el('span', 'pump-label', name), el('strong', 'pump-wort', '…'));
      pump.append(s);
      return s;
    });
    let timers = [];
    const pumpUp = wort => {
      timers.forEach(clearTimeout);
      const formen = steigern(wort);
      stufen.forEach((s, k) => {
        s.classList.remove('on');
        s.querySelector('.pump-wort').textContent = formen[k];
        timers.push(setTimeout(() => { s.classList.add('on'); sfx.drip(); }, 150 + k * 550));
      });
    };
    const chips = el('div', 'chip-row');
    h.adjektive.forEach(a => chips.append(btn(a, () => pumpUp(a), 'chip')));
    const form = el('form', 'book-add');
    const input = el('input');
    input.placeholder = 'Eigenes Adjektiv, z. B. riesig';
    input.maxLength = 30;
    const go = btn('💪 Aufpumpen', () => {}, 'chip primary');
    go.type = 'submit';
    form.append(input, go);
    form.addEventListener('submit', e => { e.preventDefault(); if (input.value.trim()) pumpUp(input.value); });
    panel.append(el('h3', '', 'Die Adjektiv-Pumpe'), chips, form, pump,
      el('p', 'small muted', 'Die Pumpe kennt die wichtigsten Regeln – prüft trotzdem selbst, ob die Form stimmt!'));
    const ul = el('ul', 'impulse');
    h.rueckmeldung.forEach(t => ul.append(el('li', '', t)));
    panel.append(el('h3', '', 'Textlupe: Gebt euch Rückmeldung'), ul);
  }

  function gewissen() {
    const g = BAUMARKT.gewissen;
    heading('Darf man das?', g.frage);
    const v = stimmen();
    const max = Math.max(1, v.ja, v.unsicher, v.nein);
    const list = el('div', 'vote-bars');
    for (const m of MEINUNGEN) {
      const row = el('div', 'vote-row');
      const bar = el('div', 'vote-bar');
      const fill = el('span');
      fill.style.width = `${v[m.id] / max * 100}%`;
      bar.append(fill);
      const set = d => { const s = stimmen(); s[m.id] = Math.max(0, s[m.id] + d); setMeta('marktStimmen', s); sfx.click(); show('gewissen'); };
      row.append(el('strong', '', `${m.icon} ${m.label}`), bar, el('span', 'vote-count', String(v[m.id])),
        btn('−', () => set(-1), 'chip vote-btn'), btn('+', () => set(1), 'chip vote-btn'));
      list.append(row);
    }
    const ul = el('ul', 'impulse');
    g.impulse.forEach(t => ul.append(el('li', '', t)));
    panel.append(list, el('h3', '', 'Denkt darüber nach'), ul, el('p', 'eid-hint', `✉️ ${g.ausblick}`),
      btn('↺ Stimmen zurücksetzen', () => { setMeta('marktStimmen', null); show('gewissen'); }, 'chip teacher-only'));
  }

  drawLock();
  show(TABS.some(t => t.id === tab) ? tab : 'hoeren');
  return { destroy() { player?.destroy?.(); } };
}
