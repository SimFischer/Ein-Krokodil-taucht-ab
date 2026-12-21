import { STATIONS, DEFAULT_OPEN } from './data.js';

// Fortschritt der Klasse, gespeichert im Browser (localStorage).
const KEY = 'abgetaucht.klasse.v1';
const STATUS = ['locked', 'open', 'done'];
const listeners = new Set();

function fresh() {
  return {
    version: 1,
    stations: Object.fromEntries(STATIONS.map(s => [s.id, DEFAULT_OPEN.includes(s.id) ? 'open' : 'locked'])),
    sound: true
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.version === 1 && saved.stations) {
      const state = fresh();
      for (const s of STATIONS) if (STATUS.includes(saved.stations[s.id])) state.stations[s.id] = saved.stations[s.id];
      state.sound = saved.sound !== false;
      return state;
    }
  } catch { /* beschädigter Speicher: neu beginnen */ }
  return fresh();
}

let state = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* Speicher nicht verfügbar */ }
  listeners.forEach(listener => listener(state));
}

export const getState = () => state;
export const subscribe = listener => { listeners.add(listener); return () => listeners.delete(listener); };

export function setStation(id, status) {
  if (!STATUS.includes(status)) return;
  state.stations[id] = status;
  save();
}

// Markiert die Station als erledigt und öffnet die nächste. Gibt die neu geöffnete Station zurück.
export function completeStation(id) {
  state.stations[id] = 'done';
  const next = STATIONS.slice(STATIONS.findIndex(s => s.id === id) + 1).find(s => s.karte !== false);
  let unlocked = null;
  if (next && state.stations[next.id] === 'locked') {
    state.stations[next.id] = 'open';
    unlocked = next;
  }
  save();
  return unlocked;
}

export function setSound(on) { state.sound = on; save(); }

export function resetProgress() { state = fresh(); save(); }
