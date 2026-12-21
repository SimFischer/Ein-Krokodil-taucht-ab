import { el, btn, toast } from './ui.js';
import { getMedia, putMedia, deleteMedia } from './media.js';

// Wiederverwendbarer Hörtext-Player. Die Lehrkraft lädt die mp3 einmal hoch, sie bleibt nur in diesem
// Browser (IndexedDB) und landet so nie im öffentlichen Repository.
const fmt = s => Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';

export function createHoertext({ key, titel, auftrag }) {
  const node = el('div', 'hoertext');
  let audio = null;
  let url = null;

  function drop() {
    if (audio) { audio.pause(); audio.src = ''; }
    if (url) URL.revokeObjectURL(url);
    audio = null;
    url = null;
  }

  function use(blob) {
    drop();
    url = URL.createObjectURL(blob);
    audio = new Audio(url);
    audio.preload = 'metadata';
  }

  function render() {
    node.replaceChildren(el('h3', '', `🎧 ${titel}`));
    if (auftrag) node.append(el('p', 'hoertext-auftrag', auftrag));
    if (audio) {
      const media = audio;
      const play = btn('▶', () => { media.paused ? media.play() : media.pause(); }, 'play-button');
      const slider = el('input', 'hoertext-slider');
      Object.assign(slider, { type: 'range', min: 0, max: 1000, value: 0 });
      slider.setAttribute('aria-label', 'Stelle im Hörtext');
      const time = el('span', 'hoertext-time', '0:00 / 0:00');
      const sync = () => {
        if (audio !== media) return;
        play.textContent = media.paused ? '▶' : '⏸';
        play.setAttribute('aria-label', media.paused ? 'Abspielen' : 'Pause');
        time.textContent = `${fmt(media.currentTime)} / ${fmt(media.duration)}`;
        if (media.duration && document.activeElement !== slider) slider.value = Math.round(media.currentTime / media.duration * 1000);
      };
      ['timeupdate', 'loadedmetadata', 'play', 'pause', 'ended'].forEach(type => media.addEventListener(type, sync));
      slider.addEventListener('input', () => { if (media.duration) media.currentTime = slider.value / 1000 * media.duration; });
      const row = el('div', 'hoertext-row');
      row.append(play, slider, time);
      node.append(row);
      sync();
    } else {
      node.append(el('p', 'muted', 'Noch kein Hörtext geladen. Die Lehrkraft kann ihn über die Lehrkraft-Knöpfe hinzufügen.'));
    }

    const teacher = el('div', 'hoertext-teacher teacher-only');
    const file = el('input');
    Object.assign(file, { type: 'file', accept: 'audio/*', hidden: true });
    file.addEventListener('change', async () => {
      const chosen = file.files[0];
      file.value = '';
      if (!chosen) return;
      try {
        await putMedia(key, chosen);
        use(chosen);
        toast('Hörtext gespeichert – nur in diesem Browser.');
      } catch {
        toast('Der Hörtext konnte nicht gespeichert werden.');
      }
      render();
    });
    teacher.append(btn(audio ? '🎵 Andere Datei laden' : '🎵 Hörtext laden (mp3)', () => file.click(), 'chip'), file);
    if (audio) teacher.append(btn('Entfernen', async () => {
      if (!confirm(`„${titel}“ aus diesem Browser entfernen?`)) return;
      await deleteMedia(key);
      drop();
      render();
    }, 'chip'));
    teacher.append(el('small', 'muted', 'Die Datei bleibt nur in diesem Browser und wird nicht veröffentlicht.'));
    node.append(teacher);
  }

  render();
  getMedia(key).then(blob => { if (blob) { use(blob); render(); } }).catch(() => {});

  return { node, destroy: drop, pause: () => audio?.pause() };
}
