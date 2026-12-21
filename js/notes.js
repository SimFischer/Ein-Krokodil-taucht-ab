// Notizen der Klasse (schwierige Wörter, Szenen, offene Fragen), gespeichert im Browser.
const KEY = 'abgetaucht.notizen.v1';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && typeof saved === 'object') return { lists: saved.lists || {}, meta: saved.meta || {} };
  } catch { /* neu beginnen */ }
  return { lists: {}, meta: {} };
}

let data = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* Speicher voll oder gesperrt */ } };

export const notes = kind => (data.lists[kind] ??= []);

export function addNote(kind, fields) {
  const entry = { id: crypto.randomUUID(), created: Date.now(), ...fields };
  notes(kind).push(entry);
  save();
  return entry;
}

export function updateNote(kind, id, patch) {
  const entry = notes(kind).find(n => n.id === id);
  if (entry) { Object.assign(entry, patch); save(); }
}

export function removeNote(kind, id) {
  data.lists[kind] = notes(kind).filter(n => n.id !== id);
  save();
}

export const getMeta = key => data.meta[key];
export function setMeta(key, value) { data.meta[key] = value; save(); }
