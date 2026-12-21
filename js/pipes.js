import { FRAGEN, TEAMS } from './data.js';
import { el, btn, openModal, closeModal } from './ui.js';
import { sfx } from './sfx.js';

// Rohrlabyrinth: Rohre drehen, bis Orinoko vom Einlauf links zum Ausgang rechts schwimmen kann.
// Rostige Ventile öffnen sich erst, wenn die Klasse eine Frage zum Buch beantwortet hat.

const COLS = 8;
const ROWS = 5;
const N = 1, E = 2, S = 4, W = 8;
const DIRS = [[N, -1, 0], [E, 0, 1], [S, 1, 0], [W, 0, -1]];
const OPPOSITE = { [N]: S, [E]: W, [S]: N, [W]: E };
const DECOYS = [5, 10, 3, 6, 12, 9, 7, 13];

const random = n => Math.floor(Math.random() * n);
const shuffle = list => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = random(i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};
const rotate = (mask, turns) => {
  for (let i = 0; i < ((turns % 4) + 4) % 4; i++) mask = ((mask << 1) | (mask >> 3)) & 15;
  return mask;
};
const direction = ([r1, c1], [r2, c2]) => r2 < r1 ? N : c2 > c1 ? E : r2 > r1 ? S : W;

function pipeSvg(mask) {
  const ends = { [N]: [50, 0], [E]: [100, 50], [S]: [50, 100], [W]: [0, 50] };
  const lines = (cls, width) => Object.entries(ends)
    .filter(([bit]) => mask & bit)
    .map(([, [x, y]]) => `<line class="${cls}" x1="50" y1="50" x2="${x}" y2="${y}" stroke-width="${width}"/>`)
    .join('') + `<circle class="${cls}-joint" cx="50" cy="50" r="${width / 2}"/>`;
  const flanges = Object.entries(ends).filter(([bit]) => mask & bit).map(([bit]) => {
    const b = Number(bit);
    return b === N || b === S
      ? `<rect class="flange" x="28" y="${b === N ? 0 : 92}" width="44" height="8" rx="2"/>`
      : `<rect class="flange" x="${b === W ? 0 : 92}" y="28" width="8" height="44" rx="2"/>`;
  }).join('');
  return `<svg viewBox="0 0 100 100" class="pipe" aria-hidden="true">${lines('outline', 36)}${lines('metal', 26)}${lines('water', 12)}${flanges}</svg>`;
}

const VALVE_SVG = `<svg viewBox="0 0 100 100" aria-hidden="true">
  <circle cx="50" cy="50" r="40" fill="none" stroke="#8a3b1c" stroke-width="10"/>
  <circle cx="50" cy="50" r="40" fill="none" stroke="#c8652f" stroke-width="5" stroke-dasharray="14 9"/>
  <path d="M50 12V88M12 50H88M23 23L77 77M77 23L23 77" stroke="#a4492173" stroke-width="7"/>
  <circle cx="50" cy="50" r="22" fill="#b5562b" stroke="#6e2a10" stroke-width="5"/>
  <text x="50" y="62" text-anchor="middle" font-size="34" font-weight="800" fill="#fff3d6">?</text>
</svg>`;

const CROC = '<svg viewBox="0 0 220 70" aria-hidden="true"><use href="#croc"/></svg>';

export function createPipes(root, { onComplete }) {
  let setIndex = 0;
  let teamsOn = false;
  let game;

  root.replaceChildren();

  const bar = el('div', 'pipes-bar');
  const sets = el('div', 'chip-row');
  FRAGEN.forEach((set, i) => {
    const b = btn(set.titel, () => { setIndex = i; newGame(); }, 'chip');
    b.dataset.index = i;
    sets.append(b);
  });
  const info = el('div', 'pipes-info');
  const score = el('span', 'pipes-score');
  const gauge = el('div', 'gauge');
  const gaugeFill = el('div', 'gauge-fill');
  gauge.append(gaugeFill);
  gauge.title = 'Wasserstand: steigt bei jeder falschen Antwort';
  const gaugeBox = el('label', 'gauge-box');
  gaugeBox.append(el('span', '', '💧 Wasserstand'), gauge);
  const teamBox = el('div', 'team-box');
  const teamToggle = btn('👥 Teams', () => { teamsOn = !teamsOn; teamToggle.setAttribute('aria-pressed', teamsOn); newGame(); }, 'chip');
  teamToggle.setAttribute('aria-pressed', 'false');
  info.append(score, gaugeBox, teamToggle, teamBox, btn('🔄 Neues Labyrinth', () => newGame(), 'chip'),
    btn('💡 Lösung zeigen', showSolution, 'chip teacher-only'));
  bar.append(sets, info);

  const stage = el('div', 'pipes-stage');
  const wrap = el('div', 'board-wrap');
  const board = el('div', 'board');
  const inlet = el('div', 'port inlet wet');
  inlet.innerHTML = pipeSvg(W | E) + '<span class="port-label">Start</span>';
  const outlet = el('div', 'port outlet');
  outlet.innerHTML = pipeSvg(W | E) + '<span class="port-label">Zum Lager →</span>';
  const runner = el('div', 'croc-runner');
  runner.innerHTML = CROC;
  wrap.append(board, inlet, outlet, runner);
  stage.append(wrap);

  const hint = el('p', 'pipes-hint', 'Tippt auf ein Rohr, um es zu drehen. Rostige Ventile öffnen sich erst, wenn ihr die Frage dazu beantwortet habt.');
  root.append(bar, stage, hint);

  function newGame() {
    const questions = shuffle([...FRAGEN[setIndex].fragen]);
    sets.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.index) === setIndex)));

    // Lösungsweg erzeugen: Spalte für Spalte nach rechts, dazwischen auf und ab.
    let row = random(ROWS);
    const entry = row;
    const path = [[row, 0]];
    for (let col = 0; col < COLS; col++) {
      const target = Math.max(0, Math.min(ROWS - 1, row + random(5) - 2));
      while (row !== target) { row += target > row ? 1 : -1; path.push([row, col]); }
      if (col < COLS - 1) path.push([row, col + 1]);
    }
    const exit = row;

    const tiles = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    path.forEach((cell, i) => {
      const mask = (i ? direction(cell, path[i - 1]) : W) | (i < path.length - 1 ? direction(cell, path[i + 1]) : E);
      tiles[cell[0]][cell[1]] = { base: mask, rot: 1 + random(3), valve: false, open: false };
    });
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      tiles[r][c] ??= { base: DECOYS[random(DECOYS.length)], rot: random(4), valve: false, open: false };
    }

    // Ventile gleichmäßig über den Lösungsweg verteilen.
    const step = path.length / questions.length;
    questions.forEach((question, i) => {
      const [r, c] = path[Math.min(path.length - 1, Math.floor(i * step + random(Math.max(1, Math.floor(step)))))];
      const tile = tiles[r][c];
      if (tile.valve) return;
      Object.assign(tile, { valve: true, question });
    });

    game = { tiles, path, entry, exit, total: tiles.flat().filter(t => t.valve).length, opened: 0, right: 0, wrong: 0, solved: false, busy: false, team: 0, points: [0, 0] };
    render();
  }

  function render() {
    board.replaceChildren();
    game.tiles.forEach((row, r) => row.forEach((tile, c) => {
      const node = el('button', `tile${tile.valve ? ' valve-closed' : ''}`);
      node.type = 'button';
      node.setAttribute('aria-label', tile.valve ? 'Rostiges Ventil – Frage öffnen' : 'Rohr drehen');
      const rotor = el('div', 'rotor');
      rotor.innerHTML = pipeSvg(tile.base);
      rotor.style.transform = `rotate(${tile.rot * 90}deg)`;
      node.append(rotor);
      if (tile.valve) {
        const valve = el('div', 'valve');
        valve.innerHTML = VALVE_SVG;
        node.append(valve);
      }
      node.addEventListener('click', () => turn(tile));
      tile.node = node;
      tile.rotor = rotor;
      tile.r = r;
      tile.c = c;
      board.append(node);
    }));
    inlet.style.top = `calc(var(--tile) * ${game.entry})`;
    outlet.style.top = `calc(var(--tile) * ${game.exit})`;
    outlet.classList.remove('wet');
    runner.className = 'croc-runner idle';
    runner.style.transition = 'none';
    requestAnimationFrame(() => placeRunner(-1, game.entry, 0));
    updateInfo();
    flow();
  }

  // Lehrkraft-Hilfe: dreht alle Rohre des Lösungswegs richtig. Ventile bleiben zu.
  function showSolution() {
    if (game.solved) return;
    game.path.forEach(([r, c]) => {
      const tile = game.tiles[r][c];
      tile.rot = Math.ceil(tile.rot / 4) * 4;
      tile.rotor.style.transform = `rotate(${tile.rot * 90}deg)`;
      tile.node.classList.add('hint');
    });
    flow();
  }

  function turn(tile) {
    if (game.busy || game.solved) return;
    if (tile.valve && !tile.open) { ask(tile); return; }
    tile.rot += 1;
    tile.rotor.style.transform = `rotate(${tile.rot * 90}deg)`;
    sfx.click();
    flow();
  }

  function flow() {
    const { tiles, entry, exit } = game;
    const effective = t => rotate(t.base, t.rot);
    const passable = t => !t.valve || t.open;
    const key = (r, c) => r * COLS + c;
    const seen = new Set();
    const parent = new Map();
    const start = tiles[entry][0];
    if (passable(start) && effective(start) & W) {
      const queue = [[entry, 0]];
      seen.add(key(entry, 0));
      while (queue.length) {
        const [r, c] = queue.shift();
        const mask = effective(tiles[r][c]);
        for (const [d, dr, dc] of DIRS) {
          const nr = r + dr, nc = c + dc;
          if (!(mask & d) || nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
          const next = tiles[nr][nc];
          if (seen.has(key(nr, nc)) || !passable(next) || !(effective(next) & OPPOSITE[d])) continue;
          seen.add(key(nr, nc));
          parent.set(key(nr, nc), [r, c]);
          queue.push([nr, nc]);
        }
      }
    }
    tiles.flat().forEach(t => t.node.classList.toggle('wet', seen.has(key(t.r, t.c))));
    const solved = seen.has(key(exit, COLS - 1)) && effective(tiles[exit][COLS - 1]) & E;
    if (solved) {
      const route = [[exit, COLS - 1]];
      while (route[0][0] !== entry || route[0][1] !== 0) route.unshift(parent.get(key(...route[0])));
      win(route);
    }
  }

  function ask(tile) {
    const q = tile.question;
    const card = el('div', 'card q-card');
    const team = TEAMS[game.team];
    card.append(
      el('p', 'kicker', teamsOn ? `Rostiges Ventil · ${team.icon} ${team.name} ist dran` : 'Rostiges Ventil · Stimmt das?'),
      el('h2', 'q-text', q.s)
    );
    const answers = el('div', 'q-answers');
    const result = el('div', 'q-result');
    result.hidden = true;
    const yes = btn('👍 Wahr', () => answer(true), 'answer yes');
    const no = btn('👎 Falsch', () => answer(false), 'answer no');
    answers.append(yes, no);
    card.append(answers, result);

    function answer(value) {
      yes.disabled = no.disabled = true;
      const correct = value === q.a;
      (value ? yes : no).classList.add('chosen');
      (q.a ? yes : no).classList.add('right');
      if (correct) { game.right++; sfx.right(); if (teamsOn) game.points[game.team]++; }
      else { game.wrong++; sfx.wrong(); }
      if (teamsOn) game.team = 1 - game.team;
      const verdict = el('p', `verdict ${correct ? 'good' : 'bad'}`, correct ? '✓ Richtig!' : `✗ Leider nicht – die Aussage ist ${q.a ? 'wahr' : 'falsch'}.`);
      const quote = el('blockquote', 'quote', q.z);
      quote.append(el('cite', '', q.p));
      result.replaceChildren(verdict, el('p', 'quote-intro', 'Im Buch steht:'), quote, btn('⚙ Ventil öffnen', () => { closeModal(); openValve(tile); }, 'big-action'));
      result.hidden = false;
      updateInfo();
    }
    openModal(card, { dismissable: false });
  }

  function openValve(tile) {
    tile.open = true;
    game.opened++;
    tile.node.classList.add('opening');
    tile.node.setAttribute('aria-label', 'Rohr drehen');
    sfx.valve();
    setTimeout(() => {
      tile.node.classList.remove('valve-closed', 'opening');
      tile.node.querySelector('.valve')?.remove();
    }, 700);
    updateInfo();
    flow();
  }

  function updateInfo() {
    score.textContent = `⚙ Ventile ${game.opened}/${game.total} · ✓ ${game.right} richtig`;
    gaugeFill.style.width = `${Math.min(100, game.wrong / Math.max(1, game.total) * 100)}%`;
    teamBox.replaceChildren();
    if (teamsOn) TEAMS.forEach((team, i) => {
      const chip = el('span', `team-chip${i === game.team ? ' active' : ''}`, `${team.icon} ${game.points[i]}`);
      chip.title = team.name;
      teamBox.append(chip);
    });
  }

  function placeRunner(col, row, angle, flip = false) {
    const size = board.getBoundingClientRect().width / COLS;
    const x = (col + 1.5) * size;
    const y = (row + 0.5) * size;
    runner.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${angle}deg) scaleY(${flip ? -1 : 1})`;
  }

  function win(route) {
    game.solved = true;
    game.busy = true;
    outlet.classList.add('wet');
    sfx.splash();
    const points = [[game.entry, -1], ...route, [game.exit, COLS], [game.exit, COLS + 1]];
    runner.className = 'croc-runner swimming';
    let i = 0;
    const stepTime = 380;
    const move = () => {
      if (i >= points.length) { setTimeout(showWin, 250); return; }
      const [r, c] = points[i];
      const [pr, pc] = points[Math.max(0, i - 1)];
      const angle = r < pr ? -90 : r > pr ? 90 : c < pc ? 180 : 0;
      runner.style.transition = `transform ${stepTime}ms linear`;
      placeRunner(c, r, angle, angle === 180);
      i++;
      setTimeout(move, stepTime);
    };
    setTimeout(move, 400);
  }

  function showWin() {
    sfx.win();
    runner.className = 'croc-runner gone';
    const card = el('div', 'card win-card');
    const croc = el('div', 'win-croc');
    croc.innerHTML = CROC;
    card.append(croc, el('h2', '', 'Geschafft!'), el('p', '', 'Orinoko ist durch das Rohrlabyrinth geschwommen.'),
      el('p', 'win-stats', `${game.right} von ${game.total} Fragen richtig beantwortet.`));
    if (teamsOn) {
      const [a, b] = game.points;
      const text = a === b ? `Unentschieden – ${a} : ${b}` : `${TEAMS[a > b ? 0 : 1].icon} ${TEAMS[a > b ? 0 : 1].name} gewinnt ${Math.max(a, b)} : ${Math.min(a, b)}!`;
      card.append(el('p', 'win-stats', text));
    }
    const actions = el('div', 'actions');
    if (setIndex < FRAGEN.length - 1) actions.append(btn('➡ Nächster Abschnitt', () => { closeModal(); setIndex++; newGame(); }, 'chip'));
    actions.append(btn('🔄 Nochmal spielen', () => { closeModal(); newGame(); }, 'chip'),
      btn('✓ Station abschließen', () => { closeModal(); onComplete(); }, 'chip primary'));
    card.append(actions);
    openModal(card, { dismissable: true });
  }

  newGame();
}
