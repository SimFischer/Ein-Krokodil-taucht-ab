import { STATIONS } from './data.js';
import { getState, setStation, setSound, resetProgress } from './state.js';
import { el, btn } from './ui.js';

const LABELS = { locked: '🔒 zu', open: '🔓 offen', done: '✓ erledigt' };

export function initTeacher() {
  const dialog = document.querySelector('#teacher-dialog');
  const content = dialog.querySelector('.teacher-content');
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());

  function render() {
    const state = getState();
    content.replaceChildren();

    const tools = el('section', 'teacher-section');
    tools.append(el('h3', '', 'Werkzeuge an den Stationen'));
    const toolRow = el('label', 'switch-row');
    const toolBox = el('input');
    toolBox.type = 'checkbox';
    toolBox.checked = document.body.classList.contains('teacher');
    toolBox.addEventListener('change', () => document.body.classList.toggle('teacher', toolBox.checked));
    toolRow.append(toolBox, el('span', '', 'Lehrkraft-Knöpfe zeigen (Bilder hinzufügen, Station abschließen …)'));
    const soundRow = el('label', 'switch-row');
    const soundBox = el('input');
    soundBox.type = 'checkbox';
    soundBox.checked = state.sound;
    soundBox.addEventListener('change', () => setSound(soundBox.checked));
    soundRow.append(soundBox, el('span', '', 'Geräusche'));
    tools.append(toolRow, soundRow);

    const stations = el('section', 'teacher-section');
    stations.append(el('h3', '', 'Stationen freischalten'),
      el('p', 'muted', 'Wird eine Station abgeschlossen, öffnet sich automatisch die nächste. Hier lässt sich alles von Hand steuern.'));
    const list = el('div', 'station-list');
    STATIONS.forEach(station => {
      const row = el('div', 'station-row');
      const name = el('div', 'station-name');
      name.append(el('strong', '', `${station.icon} ${station.name}`), el('span', 'muted', [station.kapitel, station.stunden].filter(Boolean).join(' · ')));
      const seg = el('div', 'segmented');
      Object.entries(LABELS).forEach(([status, label]) => {
        const b = btn(label, () => { setStation(station.id, status); render(); });
        b.setAttribute('aria-pressed', String(state.stations[station.id] === status));
        seg.append(b);
      });
      row.append(name, seg);
      list.append(row);
    });
    stations.append(list);

    const reset = el('section', 'teacher-section');
    reset.append(el('h3', '', 'Neu beginnen'), el('p', 'muted', 'Setzt die Freischaltungen zurück. Die Bilder im Bandenlager bleiben erhalten.'),
      btn('Fortschritt zurücksetzen', () => {
        if (confirm('Fortschritt wirklich zurücksetzen?')) { resetProgress(); render(); }
      }, 'danger'));

    content.append(tools, stations, reset);
  }

  return () => { render(); dialog.showModal(); };
}
