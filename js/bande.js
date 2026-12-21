import { BANDE } from './data.js';
import { el, btn, openModal, closeModal, toast } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, removeNote, getMeta, setMeta } from './notes.js';
import { BILD, findeBild, portrait } from './bilder.js';

// Station „Die Kanalbande“: Eine Mitgliederwand mit Schattenrissen. Die Klasse errät aus Hinweisen, wer es ist,
// und deckt die Karte auf. Ab Kapitel 25 drehen sich die Karten um: Was ist aus den Kindern geworden?
const FARBEN = { leo: '#3d5a80', linus: '#c8652f', vanessa: '#d4a017', jakob: '#4f8a3c', anna: '#6aa84f', tom: '#a23b2a', ole: '#b5523b', kara: '#5b4a7a' };

const KOERPER = {
  normal: 'M42 260Q42 150 100 140Q158 150 158 260Z',
  rund: 'M26 260Q20 138 100 136Q180 138 174 260Z',
  klein: 'M42 260Q42 150 100 140Q158 150 158 260Z',
  kraeftig: 'M28 260Q32 144 100 136Q168 144 172 260Z'
};
const HAARE = {
  lang: 'M62 86Q58 34 100 36Q142 34 138 86L148 142Q126 122 126 98L74 98Q74 122 52 142Z',
  locken: [[70, 60], [86, 44], [104, 40], [122, 46], [134, 62], [138, 82], [64, 80]].map(([x, y]) => `M${x - 15} ${y}a15 15 0 1 0 30 0a15 15 0 1 0 -30 0`).join(''),
  kurz: 'M66 78Q64 42 100 42Q136 42 134 78Q120 58 100 60Q80 58 66 78Z',
  glatt: 'M64 82Q60 38 100 38Q140 38 136 82L142 152L122 152L122 92L78 92L78 152L58 152Z',
  strubbel: 'M64 74L58 52L76 58L76 36L92 50L100 30L110 50L126 36L126 58L142 52L136 74Z'
};

function silhouette(m, revealed) {
  const { haar, statur } = m.figur;
  const shift = statur === 'klein' ? 'translate(22 52) scale(.78)' : '';
  const fill = revealed ? FARBEN[m.id] : '#0a0f10';
  const face = revealed
    ? `<text x="100" y="104" class="sil-face">${m.emoji}</text>`
    : '<circle cx="100" cy="82" r="36"/>';
  return `<svg viewBox="0 0 200 260" class="sil" aria-hidden="true"><g transform="${shift}" fill="${fill}">
    <path d="${KOERPER[statur]}"/><path d="${HAARE[haar]}"/>${face}</g></svg>`;
}

export function createBande(root, { onComplete }) {
  root.replaceChildren();
  const bar = el('div', 'bande-bar');
  const counter = el('span', 'bande-count');
  const tools = el('div', 'chip-row');
  const wall = el('div', 'bande-wall');
  bar.append(el('p', 'bande-auftrag', 'Wer gehört zur Kanalbande? Tippt einen Schattenriss an, lest die Hinweise und sucht im Buch!'), counter, tools);
  root.append(bar, wall);

  const known = () => getMeta('bandeErkannt') || [];
  const backs = () => !!getMeta('bandeRueckseiten');

  function render() {
    const erkannt = known();
    counter.textContent = `🪪 ${erkannt.length} von ${BANDE.mitglieder.length} erkannt`;
    tools.replaceChildren(
      btn(backs() ? '↻ Vorderseiten zeigen' : '📖 Kapitel 25: Karten umdrehen', () => { setMeta('bandeRueckseiten', !backs()); sfx.click(); render(); }, 'chip teacher-only'),
      btn('↺ Alle wieder verdecken', () => {
        if (!confirm('Alle Karten wieder verdecken? Die Notizen bleiben erhalten.')) return;
        setMeta('bandeErkannt', []);
        render();
      }, 'chip teacher-only'),
      btn('✓ Station abschließen', onComplete, 'chip primary teacher-only'));

    wall.replaceChildren();
    wall.classList.toggle('nine', erkannt.length === BANDE.mitglieder.length);
    BANDE.mitglieder.forEach((m, i) => {
      const revealed = erkannt.includes(m.id);
      const card = el('div', `bande-card${revealed ? ' revealed' : ''}${backs() && revealed ? ' flipped' : ''}`);
      card.style.setProperty('--tilt', `${(i % 3 - 1) * 1.5}deg`);
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      const front = el('div', 'bande-face front');
      front.innerHTML = silhouette(m, revealed);
      if (revealed) portrait(BILD.figur(m.id), front.firstElementChild, 'portrait bande-front-portrait');
      const count = notes('bande').filter(n => n.mitglied === m.id).length;
      front.append(el('strong', 'bande-name', revealed ? m.name : '???'), el('span', 'bande-meta', revealed ? (count ? `📝 ${count}` : 'Steckbrief leer') : `Mitglied ${i + 1}`));
      const back = el('div', 'bande-face back');
      const later = notes('bandeSpaeter').filter(n => n.mitglied === m.id).length;
      back.append(portrait(BILD.figur(m.id), el('span', 'bande-back-emoji', m.emoji), 'portrait bande-portrait'), el('strong', 'bande-name', m.name), el('p', '', 'Was ist aus mir geworden?'),
        el('span', 'bande-meta', later ? `📝 ${later}` : 'noch leer'));
      card.append(front, back);
      const open = () => (!revealed ? riddle(m) : backs() ? spaeter(m) : steckbrief(m));
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      wall.append(card);
    });
    if (erkannt.length === BANDE.mitglieder.length) {
      const paul = el('div', 'bande-card revealed paul-card');
      const face = el('div', 'bande-face front');
      face.append(portrait(BILD.figur('paul'), el('span', 'bande-back-emoji', '👦'), 'portrait bande-portrait'), el('strong', 'bande-name', 'Paul'), el('span', 'bande-meta', 'Mitglied Nr. 9'));
      paul.append(face);
      paul.addEventListener('click', () => toast(BANDE.paul.text));
      wall.append(paul);
    }
  }

  // Rätsel: Hinweise nacheinander zeigen, dann aufdecken
  function riddle(m) {
    let shown = 1;
    const card = el('div', 'card bande-riddle');
    const sil = el('div', 'riddle-sil');
    sil.innerHTML = silhouette(m, false);
    const side = el('div', 'riddle-side');
    const list = el('ol', 'riddle-hints');
    const next = btn('', () => { shown++; sfx.drip(); draw(); }, 'chip');
    const reveal = btn('🔦 Aufdecken', () => {
      const erkannt = known();
      if (!erkannt.includes(m.id)) setMeta('bandeErkannt', [...erkannt, m.id]);
      sfx.win();
      render();
      if (known().length === BANDE.mitglieder.length) {
        closeModal();
        setTimeout(() => { sfx.fire(); toast('Alle erkannt! Paul ist jetzt Mitglied Nr. 9.'); }, 400);
      } else steckbrief(m, true);
    }, 'chip primary');
    const actions = el('div', 'actions left');
    actions.append(next, reveal);
    side.append(el('p', 'kicker', 'Wer bin ich?'), list, actions,
      el('p', 'muted small', 'Erst raten und im Buch nachsehen – dann aufdecken.'));
    card.append(sil, side);
    function draw() {
      list.replaceChildren(...m.hinweise.slice(0, shown).map(h => el('li', 'riddle-hint', h)));
      next.hidden = shown >= m.hinweise.length;
      next.textContent = `💡 Nächster Hinweis (${shown + 1}/${m.hinweise.length})`;
    }
    draw();
    openModal(card, { wide: true });
  }

  // Steckbrief: Infos sammeln (Vorderseite) – oder Kapitel 25 (Rückseite)
  function collect(m, { kind, kicker, intro, placeholder, fresh }) {
    const card = el('div', `card paper-card bande-steckbrief${fresh ? ' fresh' : ''}`);
    const head = el('div', 'steckbrief-head');
    const sil = el('div', 'steckbrief-sil');
    sil.innerHTML = silhouette(m, true);
    const title = el('div');
    title.append(el('p', 'kicker', kicker), el('h2', '', m.name), el('p', 'muted-ink', intro));
    head.append(sil, title);
    const list = el('ul', 'figur-facts');
    for (const n of notes(kind).filter(n => n.mitglied === m.id)) {
      const li = el('li', '', n.text);
      if (n.seite) li.append(el('span', 'book-page', n.seite));
      li.append(btn('×', () => { removeNote(kind, n.id); collect(m, { kind, kicker, intro, placeholder }); render(); }, 'note-delete teacher-only'));
      list.append(li);
    }
    if (!list.children.length) list.append(el('li', 'muted-ink', 'Noch nichts eingetragen.'));
    const form = el('form', 'book-add');
    const text = el('input');
    text.placeholder = placeholder;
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
      addNote(kind, { mitglied: m.id, text: text.value.trim(), seite: page.value.trim() });
      sfx.right();
      collect(m, { kind, kicker, intro, placeholder });
      render();
    });
    card.append(head, list, form);
    openModal(card, { wide: true });
    text.focus();
  }

  const steckbrief = (m, fresh = false) => collect(m, {
    kind: 'bande', kicker: fresh ? '🎉 Erkannt!' : 'Bandenausweis', intro: m.info, fresh,
    placeholder: `Was erfahrt ihr über ${m.name}?`
  });
  const spaeter = m => collect(m, {
    kind: 'bandeSpaeter', kicker: 'Kapitel 25 · Neuigkeiten von der Kanalbande', intro: m.spaeter,
    placeholder: 'So geht es weiter …'
  });

  render();
}
