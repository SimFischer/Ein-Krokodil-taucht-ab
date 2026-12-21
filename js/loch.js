import { LOCH } from './data.js';
import { el, btn, svgEl, openModal, closeModal, toast, isTeacher } from './ui.js';
import { sfx } from './sfx.js';
import { notes, addNote, updateNote, removeNote, getMeta, setMeta } from './notes.js';
import { getMedia, putMedia, deleteMedia } from './media.js';

// Station „Das Loch im Boden“: Während das Hörkapitel läuft, bricht der Boden Stück für Stück auf,
// bis Orinoko in der Tiefe verschwindet. Danach sammelt die Klasse Wörter, Szenen und offene Fragen.

const AUDIO_KEY = 'loch-hoerkapitel';
const THRESHOLDS = [0.15, 0.35, 0.6, 0.9]; // Fortschritt, ab dem die nächste Stufe beginnt
const HOLE_RX = [0, 0, 0, 62, 128];
const HOLE_RY = [0, 0, 0, 14, 28];
const DARK = [0.94, 0.94, 0.9, 0.55, 0.18];
const BEAM = [0, 0, 0, 0.45, 1];

const SCENE = `
<svg viewBox="0 0 1000 900" class="loch-svg" role="img" aria-label="Ein Loch im Fußboden führt hinab in die Kanalisation">
  <defs>
    <pattern id="h-wall" width="60" height="60" patternUnits="userSpaceOnUse">
      <rect width="60" height="60" fill="#e8d9b8"/><rect width="9" height="60" fill="#dccaa3"/><circle cx="38" cy="30" r="4" fill="#d3bd8f"/>
    </pattern>
    <pattern id="h-planks" width="160" height="36" patternUnits="userSpaceOnUse">
      <rect width="160" height="36" fill="#9a6a3c"/><path d="M0 1H160M0 18H160M2 0V18M82 18V36" stroke="#6e4826" stroke-width="3"/>
    </pattern>
    <pattern id="h-bricks" width="60" height="30" patternUnits="userSpaceOnUse">
      <rect width="60" height="30" fill="#5c3526"/><path d="M0 1H60M0 16H60M1 0V15M31 15V30" stroke="#331a10" stroke-width="2.5"/>
    </pattern>
    <pattern id="h-wave" width="80" height="22" patternUnits="userSpaceOnUse">
      <path d="M0 7 Q20 0 40 7 T80 7 V22 H0Z" fill="#2b8a83"/>
      <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="80 0" dur="4s" repeatCount="indefinite"/>
    </pattern>
    <linearGradient id="h-beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </linearGradient>
    <mask id="h-floor" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="900">
      <rect width="1000" height="900" fill="#fff"/>
      <ellipse class="hole-cut" cx="500" cy="348" rx="0" ry="0" fill="#000"/>
    </mask>
  </defs>

  <!-- Unter dem Boden: Schacht und Kanal -->
  <rect y="340" width="1000" height="560" fill="#3b281b"/>
  <rect x="380" y="340" width="240" height="330" fill="url(#h-bricks)"/>
  <rect x="400" y="340" width="200" height="330" fill="#0c1516"/>
  <path d="M566 400h24v18h-24M566 460h24v18h-24M566 520h24v18h-24M566 580h24v18h-24" stroke="#8a9192" stroke-width="5" fill="none"/>
  <rect y="640" width="1000" height="220" fill="url(#h-bricks)"/>
  <rect y="660" width="1000" height="180" fill="#0c1516"/>
  <rect x="400" y="636" width="200" height="30" fill="#0c1516"/>
  <rect y="772" width="1000" height="68" fill="#1d5a57"/>
  <rect y="762" width="1000" height="22" fill="url(#h-wave)"/>
  <g class="pile"></g>
  <g class="ripples"></g>
  <polygon class="beam" points="420,362 580,362 690,840 310,840" fill="url(#h-beam)" opacity="0"/>
  <rect class="under-dark" y="364" width="1000" height="536" fill="#020607"/>

  <!-- Zimmer -->
  <rect width="1000" height="340" fill="url(#h-wall)"/>
  <rect y="312" width="1000" height="18" fill="#7a5230"/>
  <rect x="80" y="60" width="200" height="160" fill="#203457" stroke="#f4ecd8" stroke-width="12"/>
  <path d="M180 60V220M80 140H280" stroke="#f4ecd8" stroke-width="8"/>
  <circle cx="236" cy="98" r="17" fill="#fff3c4"/>
  <g transform="translate(700 72)">
    <rect width="200" height="140" fill="#f6efe0" stroke="#7a5230" stroke-width="12"/>
    <use href="#croc" x="15" y="42" width="170" height="54"/>
  </g>
  <g class="lamp">
    <path d="M500 0V92" stroke="#333" stroke-width="3"/>
    <path d="M452 124Q500 72 548 124Z" fill="#c0392b"/>
    <circle cx="500" cy="127" r="10" fill="#fff3a8"/>
  </g>

  <!-- Boden mit Loch -->
  <rect y="330" width="1000" height="36" fill="url(#h-planks)" mask="url(#h-floor)"/>
  <ellipse class="hole-rim" cx="500" cy="348" rx="0" ry="0" fill="none" stroke="#3a210f" stroke-width="7"/>
  <g stroke="#2b170a" stroke-width="3.5" fill="none" stroke-linecap="round">
    <path class="crack c1" d="M500 347l-26-4-18 7M500 347l24 6 22-4"/>
    <path class="crack c2" d="M456 350l-34-6-26 9M546 349l30 7 34-5M500 346l4-16 -8-10"/>
    <path class="crack c3" d="M396 353l-44-3-20 6M610 351l46 4 18-6M470 330l-12-12 6-16M530 330l14-12-4-18"/>
  </g>
  <g class="debris">
    <rect class="plank p1" x="428" y="331" width="72" height="16" fill="#9a6a3c"/>
    <rect class="plank p2" x="504" y="333" width="64" height="16" fill="#8d5f34"/>
  </g>

  <g class="stones"></g>
  <g class="bubbles"></g>
  <g class="loch-croc"><use href="#croc" width="230" height="74"/></g>
</svg>`;

const fmt = seconds => {
  if (!Number.isFinite(seconds)) return '–:––';
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function createLoch(root, { onComplete }) {
  let step = 0;
  let progress = 0;
  let stage = -1;
  let audio = null;
  let audioUrl = null;
  let player = null; // Bedienelemente des Hör-Schritts, solange sichtbar

  root.replaceChildren();
  const stepsBar = el('div', 'loch-steps chip-row');
  const layout = el('div', 'loch-layout');
  const sceneBox = el('div', 'loch-scene');
  sceneBox.innerHTML = SCENE;
  const panel = el('div', 'loch-panel');
  layout.append(sceneBox, panel);
  root.append(stepsBar, layout);

  const svg = sceneBox.querySelector('svg');
  const $ = selector => svg.querySelector(selector);
  const croc = $('.loch-croc');
  croc.style.transform = 'translate(110px, 266px)';

  LOCH.schritte.forEach((s, i) => {
    const b = btn(`${i + 1} · ${s.icon} ${s.titel}`, () => { step = i; renderPanel(); }, 'chip');
    b.dataset.index = i;
    stepsBar.append(b);
  });

  // ---------- Szene ----------

  function tween(element, attrs, duration = 1200) {
    const from = Object.fromEntries(Object.keys(attrs).map(k => [k, Number(element.getAttribute(k)) || 0]));
    const start = performance.now();
    cancelAnimationFrame(element._frame);
    const frame = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      for (const [k, to] of Object.entries(attrs)) element.setAttribute(k, from[k] + (to - from[k]) * eased);
      if (t < 1) element._frame = requestAnimationFrame(frame);
    };
    element._frame = requestAnimationFrame(frame);
  }

  function stageFor(p) {
    let s = 0;
    THRESHOLDS.forEach(t => { if (p >= t) s++; });
    return s;
  }

  function applyStage(next, animate) {
    const previous = stage;
    stage = next;
    svg.dataset.stage = next;
    svg.querySelectorAll('.crack').forEach((c, i) => c.classList.toggle('on', next > i));
    const hole = { rx: HOLE_RX[next], ry: HOLE_RY[next] };
    for (const node of [$('.hole-cut'), $('.hole-rim')]) {
      if (animate) tween(node, hole);
      else { node.setAttribute('rx', hole.rx); node.setAttribute('ry', hole.ry); }
    }
    $('.under-dark').style.opacity = DARK[next];
    $('.beam').style.opacity = BEAM[next];
    svg.classList.toggle('shaky', next >= 1 && next < 4);

    if (next === 4) {
      setMeta('lochOffen', true);
      if (animate && previous < 4) { svg.classList.add('collapsing'); dive(); }
      else if (previous < 4) { svg.classList.add('collapsed'); croc.style.opacity = '0'; }
    } else {
      svg.classList.remove('collapsing', 'collapsed');
      croc.getAnimations().forEach(a => a.cancel());
      croc.style.opacity = '1';
    }
    if (animate && next > previous && previous >= 0) {
      sfx.crack();
      sceneBox.animate([{ translate: '0 0' }, { translate: '-7px 3px' }, { translate: '6px -3px' }, { translate: '-3px 2px' }, { translate: '0 0' }], { duration: 450 });
    }
  }

  function setProgress(p, animate = true) {
    progress = Math.max(0, Math.min(1, p));
    const next = stageFor(progress);
    if (next !== stage) applyStage(next, animate);
    if (player?.slider && document.activeElement !== player.slider) player.slider.value = Math.round(progress * 1000);
  }

  function dive() {
    const animation = croc.animate([
      { transform: 'translate(110px, 266px)' },
      { transform: 'translate(290px, 262px)', offset: 0.35 },
      { transform: 'translate(350px, 300px) rotate(50deg)', offset: 0.5 },
      { transform: 'translate(385px, 640px) rotate(88deg)', offset: 0.85 },
      { transform: 'translate(385px, 730px) rotate(90deg)', opacity: 0 }
    ], { duration: 2800, easing: 'ease-in', fill: 'forwards' });
    animation.onfinish = () => {
      splash(500);
      sfx.splash();
      toast('Platsch! Orinoko ist abgetaucht …');
    };
  }

  function splash(x) {
    const ripples = $('.ripples');
    for (let i = 0; i < 3; i++) {
      const ring = svgEl('ellipse', { cx: x, cy: 774, rx: 60, ry: 10, fill: 'none', stroke: '#9fe7ec', 'stroke-width': 3, class: 'ripple' });
      ripples.append(ring);
      ring.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.8)', opacity: 0 }], { duration: 1400, delay: i * 250, fill: 'forwards' })
        .onfinish = () => ring.remove();
    }
  }

  function renderPile() {
    const pile = $('.pile');
    pile.replaceChildren();
    notes('woerter').slice(0, 48).forEach((_, i) => {
      const x = 430 + ((i * 53) % 140);
      const y = 826 - Math.floor(i / 6) * 9;
      pile.append(svgEl('ellipse', { cx: x, cy: y, rx: 16, ry: 9, fill: i % 2 ? '#7d8585' : '#959c9c', stroke: '#3e4545', 'stroke-width': 2 }));
    });
  }

  function dropStone(text) {
    const g = svgEl('g', { class: 'falling-stone' });
    const label = svgEl('text', { y: 6 });
    label.textContent = text.length > 14 ? `${text.slice(0, 13)}…` : text;
    g.append(svgEl('ellipse', { rx: Math.max(42, label.textContent.length * 7 + 16), ry: 24, fill: '#959c9c', stroke: '#3e4545', 'stroke-width': 3 }), label);
    $('.stones').append(g);
    const dx = Math.round(Math.random() * 80 - 40);
    const open = stage >= 3;
    const keyframes = open
      ? [{ transform: 'translate(500px, 150px) rotate(0deg)' }, { transform: `translate(${500 + dx / 3}px, 340px) rotate(30deg)`, offset: 0.35 }, { transform: `translate(${500 + dx}px, 800px) rotate(160deg)`, opacity: 1, offset: 0.92 }, { transform: `translate(${500 + dx}px, 820px) rotate(170deg)`, opacity: 0 }]
      : [{ transform: 'translate(500px, 150px)' }, { transform: 'translate(500px, 318px)', offset: 0.6 }, { transform: 'translate(500px, 290px)', offset: 0.75 }, { transform: 'translate(500px, 318px)', opacity: 1, offset: 0.9 }, { transform: 'translate(500px, 318px)', opacity: 0 }];
    g.animate(keyframes, { duration: open ? 1500 : 1200, easing: 'ease-in', fill: 'forwards' }).onfinish = () => {
      g.remove();
      renderPile();
      if (open) { splash(500 + dx); sfx.drip(); }
    };
  }

  function riseBubble() {
    const g = svgEl('g', { class: 'rising-bubble' });
    const text = svgEl('text', { y: 11 });
    text.textContent = '?';
    g.append(svgEl('circle', { r: 30 }), text);
    $('.bubbles').append(g);
    const x = 460 + Math.round(Math.random() * 80);
    const top = stage >= 3 ? 330 : 700;
    g.animate([
      { transform: `translate(${x}px, 800px) scale(.4)`, opacity: 0 },
      { transform: `translate(${x - 20}px, 700px) scale(1)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${x + 20}px, ${top + 120}px) scale(1.05)`, opacity: 1, offset: 0.75 },
      { transform: `translate(${x}px, ${top}px) scale(1.4)`, opacity: 0 }
    ], { duration: 2600, easing: 'ease-out', fill: 'forwards' }).onfinish = () => g.remove();
    sfx.drip();
  }

  // ---------- Hörkapitel ----------

  async function loadAudio() {
    try {
      const blob = await getMedia(AUDIO_KEY);
      if (blob) useAudio(blob);
    } catch { /* kein Speicher verfügbar */ }
    if (step === 0) renderPanel();
  }

  function useAudio(blob) {
    dropAudio();
    audioUrl = URL.createObjectURL(blob);
    const media = new Audio(audioUrl);
    audio = media;
    audio.preload = 'metadata';
    const sync = () => {
      if (audio !== media) return; // Datei wurde inzwischen entfernt oder ersetzt
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
      updatePlayer();
    };
    audio.addEventListener('timeupdate', sync);
    audio.addEventListener('loadedmetadata', updatePlayer);
    audio.addEventListener('play', updatePlayer);
    audio.addEventListener('pause', updatePlayer);
    audio.addEventListener('ended', () => { if (audio === media) { setProgress(1); updatePlayer(); } });
  }

  function dropAudio() {
    if (audio) { audio.pause(); audio.src = ''; }
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audio = null;
    audioUrl = null;
  }

  function updatePlayer() {
    if (!player?.play || !audio) return;
    player.play.textContent = audio.paused ? '▶' : '⏸';
    player.play.setAttribute('aria-label', audio.paused ? 'Abspielen' : 'Pause');
    player.time.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
  }

  // ---------- Bedienfeld ----------

  function renderPanel() {
    stepsBar.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.index) === step)));
    const info = LOCH.schritte[step];
    player = null;
    panel.replaceChildren(
      el('p', 'kicker', `Schritt ${step + 1} von ${LOCH.schritte.length}`),
      el('h2', '', `${info.icon} ${info.titel}`),
      el('p', 'auftrag', info.auftrag)
    );
    [renderListen, renderWords, renderScenes, renderQuestions][step]();
    const footer = el('div', 'loch-footer');
    if (step < LOCH.schritte.length - 1) footer.append(btn(`Weiter: ${LOCH.schritte[step + 1].titel} →`, () => { step++; renderPanel(); }, 'chip'));
    footer.append(btn('✓ Station abschließen', () => { dropAudio(); onComplete(); }, 'chip primary teacher-only'));
    panel.append(footer);
  }

  function renderListen() {
    panel.append(el('p', 'chapter-title', LOCH.kapitel));
    const box = el('div', 'listen-box');
    if (audio) {
      const play = btn('▶', () => { audio.paused ? audio.play() : audio.pause(); }, 'play-button');
      const time = el('span', 'play-time');
      const slider = el('input', 'progress-slider');
      Object.assign(slider, { type: 'range', min: 0, max: 1000, value: Math.round(progress * 1000) });
      slider.setAttribute('aria-label', 'Position im Hörkapitel');
      slider.addEventListener('input', () => { if (audio.duration) audio.currentTime = slider.value / 1000 * audio.duration; });
      const row = el('div', 'player-row');
      row.append(play, el('div', 'player-track'));
      row.lastChild.append(time, slider);
      box.append(row);
      player = { play, time, slider };
      updatePlayer();
    } else {
      box.append(el('p', 'muted', isTeacher()
        ? 'Noch kein Hörkapitel geladen. Unten die mp3-Datei auswählen – oder selbst vorlesen und mitschieben:'
        : 'Selbst vorlesen? Schiebt mit, wie weit ihr in der Geschichte seid:'));
      const slider = el('input', 'progress-slider');
      Object.assign(slider, { type: 'range', min: 0, max: 1000, value: Math.round(progress * 1000) });
      slider.setAttribute('aria-label', 'Wie weit sind wir in der Geschichte?');
      slider.addEventListener('input', () => setProgress(slider.value / 1000));
      const labels = el('div', 'slider-labels');
      labels.append(el('span', '', 'Anfang'), el('span', '', 'Ende des Kapitels'));
      box.append(slider, labels);
      player = { slider };
    }
    panel.append(box);

    const actions = el('div', 'actions left');
    actions.append(btn('💥 Boden einbrechen lassen', () => setProgress(1), 'chip'));
    actions.append(btn('↺ Boden wieder schließen', () => {
      if (audio) { audio.pause(); audio.currentTime = 0; }
      setMeta('lochOffen', false);
      setProgress(0);
    }, 'chip teacher-only'));
    panel.append(actions);

    const teacher = el('div', 'teacher-only teacher-box');
    const file = el('input');
    Object.assign(file, { type: 'file', accept: 'audio/*', hidden: true });
    file.addEventListener('change', async () => {
      const chosen = file.files[0];
      file.value = '';
      if (!chosen) return;
      try {
        await putMedia(AUDIO_KEY, chosen);
        useAudio(chosen);
        toast('Hörkapitel gespeichert.');
      } catch { toast('Das Hörkapitel konnte nicht gespeichert werden.'); }
      renderPanel();
    });
    teacher.append(btn(audio ? '🎵 Anderes Hörkapitel laden' : '🎵 Hörkapitel laden (mp3)', () => file.click(), 'chip'), file);
    if (audio) teacher.append(btn('Hörkapitel entfernen', async () => {
      if (!confirm('Hörkapitel aus diesem Browser entfernen?')) return;
      await deleteMedia(AUDIO_KEY);
      dropAudio();
      renderPanel();
    }, 'chip danger'));
    teacher.append(el('p', 'muted small', 'Die Datei bleibt nur in diesem Browser gespeichert. Sie wird nicht veröffentlicht und gehört nicht ins GitHub-Repository.'));
    panel.append(teacher);
  }

  function entryRow(placeholder, buttonText, onAdd, multiline = false) {
    const row = el('form', 'entry-row');
    const input = el(multiline ? 'textarea' : 'input');
    input.placeholder = placeholder;
    input.maxLength = multiline ? 400 : 60;
    if (multiline) input.rows = 3;
    const add = btn(buttonText, () => {}, 'chip primary');
    add.type = 'submit';
    row.append(input, add);
    row.addEventListener('submit', event => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      onAdd(text);
      input.value = '';
      input.focus();
    });
    if (multiline) input.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); row.requestSubmit(); }
    });
    return row;
  }

  // Antippbare Karte (kein <button>, damit der Löschknopf darin erlaubt ist).
  function tapCard(className, onTap) {
    const card = el('div', className);
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    card.addEventListener('click', onTap);
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onTap(); } });
    return card;
  }

  function deleteButton(kind, entry) {
    const del = btn('×', event => {
      event.stopPropagation();
      if (!confirm(`„${entry.text}“ löschen?`)) return;
      removeNote(kind, entry.id);
      if (kind === 'woerter') renderPile();
      renderPanel();
    }, 'note-delete teacher-only');
    del.setAttribute('aria-label', `${entry.text} löschen`);
    return del;
  }

  function renderWords() {
    panel.append(entryRow('Schwieriges Wort, z. B. Steigeisen', '🪨 Ins Loch werfen', text => {
      addNote('woerter', { text, bedeutung: '' });
      dropStone(text);
      if (stage < 3) toast('Das Loch ist noch zu – der Stein bleibt erst einmal liegen. Gespeichert ist das Wort trotzdem.');
      renderPanel();
    }));
    const list = el('div', 'stone-list');
    const words = notes('woerter');
    if (!words.length) list.append(el('p', 'muted', 'Noch keine Wörter im Wortschatzspeicher.'));
    words.forEach(entry => {
      const stone = tapCard(`stone${entry.bedeutung ? ' explained' : ''}`, () => explainWord(entry));
      stone.append(el('span', '', entry.text), deleteButton('woerter', entry));
      stone.title = entry.bedeutung || 'Antippen, um die Bedeutung einzutragen';
      list.append(stone);
    });
    panel.append(el('p', 'count', `${words.length} Wörter im Wortschatzspeicher`), list,
      el('p', 'muted small', 'Tippt ein Wort an, um seine Bedeutung zu notieren. Die Wörter tauchen später bei den Fundstücken im Kanal wieder auf.'));
  }

  function explainWord(entry) {
    const card = el('div', 'card paper-card word-card');
    card.append(el('p', 'kicker', 'Wortschatzspeicher'), el('h2', '', entry.text));
    const meaning = el('textarea');
    meaning.rows = 3;
    meaning.maxLength = 300;
    meaning.placeholder = 'Was bedeutet das Wort? Erklärt es mit eigenen Worten.';
    meaning.value = entry.bedeutung || '';
    const save = btn('Speichern', () => {
      updateNote('woerter', entry.id, { bedeutung: meaning.value.trim() });
      closeModal();
      renderPanel();
    }, 'chip primary');
    card.append(meaning, save);
    openModal(card, { wide: false });
    meaning.focus();
  }

  function renderScenes() {
    const starters = el('div', 'starters');
    LOCH.satzanfaenge.forEach(s => starters.append(el('span', 'starter', s)));
    panel.append(starters, entryRow('Die wichtigste Szene ist, als …', '📌 Anpinnen', text => {
      addNote('szenen', { text });
      sfx.click();
      renderPanel();
    }, true));
    const board = el('div', 'sticky-board');
    notes('szenen').forEach((entry, i) => {
      const note = tapCard('sticky', () => {
        const card = el('div', 'card sticky-big');
        card.append(el('p', '', entry.text));
        openModal(card);
      });
      note.style.rotate = `${(i % 3 - 1) * 1.5}deg`;
      note.append(el('span', '', entry.text), deleteButton('szenen', entry));
      board.append(note);
    });
    if (!notes('szenen').length) board.append(el('p', 'muted', 'Noch keine Szene angepinnt.'));
    panel.append(board);
  }

  function renderQuestions() {
    panel.append(entryRow('Warum …? Wer …? Was passiert mit …?', '🫧 Aufsteigen lassen', text => {
      addNote('fragen', { text: text.endsWith('?') ? text : `${text}?`, beantwortet: false });
      riseBubble();
      renderPanel();
    }));
    const list = el('div', 'bubble-list');
    const questions = notes('fragen');
    questions.forEach(entry => {
      const bubble = tapCard(`bubble${entry.beantwortet ? ' done' : ''}`, () => {
        updateNote('fragen', entry.id, { beantwortet: !entry.beantwortet });
        if (!entry.beantwortet) sfx.right();
        renderPanel();
      });
      bubble.append(el('span', 'bubble-mark', entry.beantwortet ? '✓' : '?'), el('span', '', entry.text), deleteButton('fragen', entry));
      list.append(bubble);
    });
    if (!questions.length) list.append(el('p', 'muted', 'Noch keine offenen Fragen.'));
    const open = questions.filter(q => !q.beantwortet).length;
    panel.append(el('p', 'count', `${open} offen · ${questions.length - open} beantwortet`), list, el('p', 'muted small', LOCH.fragenHinweis));
  }

  // ---------- Start ----------

  if (getMeta('lochOffen')) setProgress(1, false);
  else setProgress(0, false);
  renderPile();
  renderPanel();
  loadAudio();

  return { destroy: dropAudio };
}
