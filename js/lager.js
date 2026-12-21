import { SCHREIBAUFTRAG } from './data.js';
import { el, btn, svgEl, openModal, closeModal, toast, isTeacher } from './ui.js';
import { sfx } from './sfx.js';

// Das Bandenlager: Galerie für die (KI-)Bilder zu den Lagerbeschreibungen der Klasse.
// Bilder bleiben in diesem Browser gespeichert (IndexedDB), nicht im Internet.

const DB_NAME = 'abgetaucht-lager';
const STORE = 'bilder';
const MAX_EDGE = 2000;

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function transaction(mode, action) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(request?.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
const loadAll = async () => (await transaction('readonly', s => s.getAll())).sort((a, b) => a.order - b.order);
const saveItem = item => transaction('readwrite', s => s.put(item));
const deleteItem = id => transaction('readwrite', s => s.delete(id));

// Große Bilder verkleinern, damit der Browserspeicher reicht.
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 3e6) { bitmap.close(); return file; }
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise(resolve => canvas.toBlob(blob => resolve(blob || file), 'image/webp', 0.9));
}

const FRAMES = [
  { x: 90, y: 175, tilt: -2.5 }, { x: 360, y: 165, tilt: 1.5 }, { x: 1026, y: 165, tilt: -1.5 }, { x: 1296, y: 175, tilt: 2.5 },
  { x: 90, y: 430, tilt: 1.5 }, { x: 360, y: 420, tilt: -2 }, { x: 1026, y: 420, tilt: 2 }, { x: 1296, y: 430, tilt: -1.5 }
];
const FRAME_W = 214;
const FRAME_H = 160;

const LAGER_SVG = `
<svg viewBox="0 0 1600 900" class="lager-svg" role="img" aria-label="Das Lager der Kanalbande">
  <defs>
    <pattern id="l-bricks" width="80" height="40" patternUnits="userSpaceOnUse">
      <rect width="80" height="40" fill="#4f2e21"/>
      <path d="M0 1H80M0 21H80M1 0V20M41 20V40" stroke="#2c170e" stroke-width="3"/>
    </pattern>
    <radialGradient id="l-fire"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset=".5" stop-color="#ff7a1a" stop-opacity=".25"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
    <linearGradient id="l-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2618"/><stop offset="1" stop-color="#1a110b"/></linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#l-bricks)"/>
  <rect width="1600" height="900" fill="#000" opacity=".2"/>
  <path d="M600 772V430A200 200 0 0 1 1000 430V772Z" fill="#0a0604"/>
  <path d="M600 772V430A200 200 0 0 1 1000 430V772" fill="none" stroke="#7a4632" stroke-width="20"/>
  <g transform="translate(800 112) rotate(-2)">
    <rect x="-195" y="-34" width="390" height="68" rx="8" fill="#7a5230" stroke="#4a2f1a" stroke-width="6"/>
    <circle cx="-176" cy="0" r="6" fill="#3a2414"/><circle cx="176" cy="0" r="6" fill="#3a2414"/>
    <text class="lager-sign" y="13">LAGER DER KANALBANDE</text>
  </g>
  <path class="wire" d="M30 60Q420 150 800 64Q1180 150 1570 60" fill="none" stroke="#1d1d1d" stroke-width="3"/>
  <g class="bulbs"></g>
  <rect y="772" width="1600" height="128" fill="url(#l-floor)"/>
  <path d="M0 772H1600" stroke="#5a3a26" stroke-width="6"/>
  <!-- Holzkisten für Klamotten -->
  <g stroke="#4e3015" stroke-width="4">
    <rect x="60" y="650" width="150" height="122" fill="#8a5a2b"/><path d="M60 690H210M60 730H210" />
    <rect x="220" y="696" width="110" height="76" fill="#7d4f24"/><path d="M220 734H330"/>
  </g>
  <!-- Schlafplätze -->
  <rect x="1250" y="736" width="300" height="40" rx="16" fill="#5d6f96"/>
  <rect x="1270" y="716" width="80" height="30" rx="12" fill="#e9e1cf"/>
  <rect x="1360" y="742" width="190" height="34" rx="12" fill="#b5562b" opacity=".85"/>
  <!-- Dynamo-Fahrrad mit Scheinwerfer -->
  <g transform="translate(1090 660)" stroke="#9aa3a6" stroke-width="6" fill="none">
    <circle cx="0" cy="70" r="40"/><circle cx="110" cy="70" r="40"/>
    <path d="M0 70L45 20H95L110 70M45 20L60 70H0M95 20V0M80 0H110"/>
    <path d="M30 110V112M80 110V112" stroke="#555"/>
    <path d="M110 0L150 -60" stroke="#444" stroke-width="4"/>
    <circle cx="160" cy="-72" r="18" fill="#cfcfcf" class="spot"/>
  </g>
  <!-- Feuerstelle -->
  <g class="fire" transform="translate(800 800)" role="button" tabindex="0" aria-label="Lagerfeuer anzünden">
    <circle class="glow" r="320" fill="url(#l-fire)"/>
    <ellipse cx="0" cy="22" rx="120" ry="24" fill="#22160f"/>
    <g fill="#6b6460"><ellipse cx="-105" cy="20" rx="20" ry="13"/><ellipse cx="-62" cy="32" rx="20" ry="13"/><ellipse cx="-12" cy="38" rx="20" ry="13"/><ellipse cx="38" cy="35" rx="20" ry="13"/><ellipse cx="85" cy="26" rx="20" ry="13"/><ellipse cx="108" cy="14" rx="16" ry="11"/></g>
    <rect x="-80" y="-4" width="160" height="22" rx="10" fill="#5b371c" transform="rotate(10)"/>
    <rect x="-80" y="-4" width="160" height="22" rx="10" fill="#6d4423" transform="rotate(-10)"/>
    <g class="flames">
      <path class="flame f1" d="M-52 6C-66 -48 -24 -88 0 -160C24 -88 66 -48 52 6Z" fill="#ff7b1c"/>
      <path class="flame f2" d="M-34 6C-42 -36 -14 -70 0 -116C14 -70 42 -36 34 6Z" fill="#ffb52e"/>
      <path class="flame f3" d="M-18 6C-20 -20 -8 -40 0 -70C8 -40 20 -20 18 6Z" fill="#fff1a8"/>
    </g>
    <circle class="ember" cx="0" cy="2" r="14" fill="#ff5a1a"/>
    <circle r="150" cy="-40" fill="transparent"/>
  </g>
  <g class="frames"></g>
</svg>`;

export function createLager(root, { onComplete }) {
  let items = [];
  const urls = new Map();

  root.replaceChildren();
  const bar = el('div', 'lager-bar');
  const file = el('input');
  file.type = 'file';
  file.accept = 'image/png,image/jpeg,image/webp';
  file.multiple = true;
  file.hidden = true;
  file.addEventListener('change', () => addFiles([...file.files]));
  bar.append(
    btn('📝 Schreibauftrag', showTask, 'chip'),
    btn('🖼️ Alle Lager ansehen', showAll, 'chip'),
    btn('➕ Bilder hinzufügen', () => file.click(), 'chip teacher-only'),
    btn('✓ Station abschließen', onComplete, 'chip teacher-only'),
    file
  );

  const scene = el('div', 'lager-scene');
  scene.innerHTML = LAGER_SVG;
  const dark = el('div', 'lager-dark');
  const hint = el('p', 'lager-hint', '🔥 Tippt auf das Feuer, um es anzuzünden!');
  scene.append(dark, hint);
  root.append(bar, scene);

  const svg = scene.querySelector('svg');
  const framesLayer = svg.querySelector('.frames');
  const fire = svg.querySelector('.fire');

  // Lichterkette entlang des Drahts
  const wire = svg.querySelector('.wire');
  const bulbs = svg.querySelector('.bulbs');
  const length = wire.getTotalLength();
  for (let i = 1; i < 22; i++) {
    const p = wire.getPointAtLength(length * i / 22);
    bulbs.append(svgEl('circle', { cx: p.x, cy: p.y + 9, r: 7, class: 'bulb', style: `animation-delay:${(i % 5) * 0.4}s` }));
  }

  const light = () => {
    if (scene.classList.contains('lit')) return;
    scene.classList.add('lit');
    sfx.fire();
  };
  fire.addEventListener('click', light);
  fire.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); light(); } });

  function urlFor(item) {
    if (!urls.has(item.id)) urls.set(item.id, URL.createObjectURL(item.blob));
    return urls.get(item.id);
  }

  function drawFrames() {
    framesLayer.replaceChildren();
    FRAMES.forEach((pos, i) => {
      const item = items[i];
      const g = svgEl('g', { class: `frame${item ? '' : ' empty'}`, transform: `translate(${pos.x} ${pos.y}) rotate(${pos.tilt} ${FRAME_W / 2} 0)`, role: 'button', tabindex: '0' });
      g.setAttribute('aria-label', item ? `Lager: ${item.title}` : 'Leerer Bilderrahmen');
      g.append(svgEl('path', { d: `M${FRAME_W / 2 - 40} 0L${FRAME_W / 2} -34L${FRAME_W / 2 + 40} 0`, class: 'string' }));
      g.append(svgEl('circle', { cx: FRAME_W / 2, cy: -34, r: 5, class: 'nail' }));
      g.append(svgEl('rect', { x: -12, y: -12, width: FRAME_W + 24, height: FRAME_H + 24, rx: 4, class: 'frame-wood' }));
      g.append(svgEl('rect', { x: 0, y: 0, width: FRAME_W, height: FRAME_H, class: 'frame-inner' }));
      if (item) {
        g.append(svgEl('image', { href: urlFor(item), x: 0, y: 0, width: FRAME_W, height: FRAME_H, preserveAspectRatio: 'xMidYMid slice' }));
        const tag = svgEl('g', { transform: `translate(${FRAME_W / 2} ${FRAME_H + 30})` });
        const label = svgEl('text', { class: 'frame-label', y: 6 });
        label.textContent = item.title.length > 24 ? `${item.title.slice(0, 23)}…` : item.title;
        tag.append(svgEl('rect', { x: -100, y: -16, width: 200, height: 30, rx: 4, class: 'frame-tag' }), label);
        g.append(tag);
      } else {
        const q = svgEl('text', { x: FRAME_W / 2, y: FRAME_H / 2 + 6, class: 'frame-empty' });
        q.textContent = '?';
        const small = svgEl('text', { x: FRAME_W / 2, y: FRAME_H - 22, class: 'frame-empty-small' });
        small.textContent = 'Hier hängt bald euer Lager';
        g.append(q, small);
      }
      const open = () => {
        if (item) showItem(items.indexOf(item));
        else if (isTeacher()) file.click();
        else toast('Hier hängt bald ein Bild von eurem Lager.');
      };
      g.addEventListener('click', open);
      g.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
      framesLayer.append(g);
    });
  }

  async function refresh() {
    try { items = await loadAll(); }
    catch { items = []; toast('Der Bildspeicher dieses Browsers ist nicht verfügbar.'); }
    drawFrames();
  }

  async function addFiles(files) {
    file.value = '';
    let added = 0;
    for (const f of files) {
      if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { toast(`${f.name}: nur PNG, JPG oder WebP`); continue; }
      try {
        const blob = await shrink(f);
        await saveItem({ id: crypto.randomUUID(), title: f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '), text: '', blob, order: Date.now() + added });
        added++;
      } catch { toast(`${f.name} konnte nicht gespeichert werden.`); }
    }
    if (added) toast(`${added} Bild${added > 1 ? 'er' : ''} aufgehängt. Antippen, um Titel und Beschreibung einzutragen.`);
    await refresh();
  }

  function showItem(index) {
    const item = items[index];
    if (!item) return;
    const card = el('div', 'card photo-card');
    const img = el('img', 'photo');
    img.src = urlFor(item);
    img.alt = item.title;
    const nav = el('div', 'photo-nav');
    const prev = btn('◀', () => showItem(index - 1), 'chip');
    const next = btn('▶', () => showItem(index + 1), 'chip');
    prev.disabled = index === 0;
    next.disabled = index === items.length - 1;
    nav.append(prev, el('span', '', `${index + 1} / ${items.length}`), next);
    const text = el('div', 'photo-text');
    text.append(el('h2', '', item.title));
    if (item.text) text.append(el('p', 'photo-desc', item.text));
    card.append(img, text, nav);

    if (isTeacher()) {
      const form = el('div', 'photo-edit');
      const title = el('input');
      title.value = item.title;
      title.maxLength = 60;
      title.placeholder = 'Titel, z. B. „Das Lager von Tisch 3“';
      const desc = el('textarea');
      desc.value = item.text;
      desc.rows = 4;
      desc.placeholder = 'Auszug aus der Lagerbeschreibung (optional)';
      form.append(el('label', '', 'Titel'), title, el('label', '', 'Beschreibung'), desc,
        btn('Speichern', async () => {
          item.title = title.value.trim() || 'Ohne Titel';
          item.text = desc.value.trim();
          await saveItem(item);
          await refresh();
          showItem(index);
          toast('Gespeichert.');
        }, 'chip primary'),
        btn('Bild löschen', async () => {
          if (!confirm(`„${item.title}“ wirklich löschen? Das lässt sich nicht rückgängig machen.`)) return;
          await deleteItem(item.id);
          URL.revokeObjectURL(urls.get(item.id));
          urls.delete(item.id);
          closeModal();
          await refresh();
        }, 'chip danger'));
      card.append(form);
    }
    openModal(card, { wide: true });
  }

  function showAll() {
    const card = el('div', 'card gallery-card');
    card.append(el('h2', '', 'Alle Lager der Klasse'));
    if (!items.length) {
      card.append(el('p', 'muted', isTeacher()
        ? 'Noch keine Bilder. Mit „➕ Bilder hinzufügen“ hängt ihr die Bilder zu euren Lagerbeschreibungen auf.'
        : 'Noch keine Bilder aufgehängt.'));
    }
    const grid = el('div', 'gallery-grid');
    items.forEach((item, i) => {
      const tile = btn('', () => showItem(i), 'gallery-tile');
      const img = el('img');
      img.src = urlFor(item);
      img.alt = '';
      tile.append(img, el('span', '', item.title));
      grid.append(tile);
    });
    card.append(grid);
    openModal(card, { wide: true });
  }

  function showTask() {
    const card = el('div', 'card paper-card');
    card.append(el('p', 'kicker', 'Schreibauftrag'), el('h2', '', SCHREIBAUFTRAG.titel), el('p', '', SCHREIBAUFTRAG.text));
    const list = el('ul');
    SCHREIBAUFTRAG.punkte.forEach(p => list.append(el('li', '', p)));
    card.append(list, el('p', 'tip', `💡 ${SCHREIBAUFTRAG.tipp}`));
    openModal(card, { wide: true });
  }

  refresh();
}
