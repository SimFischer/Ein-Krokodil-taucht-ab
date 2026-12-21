import { STATIONS } from './data.js';
import { getState, subscribe, completeStation } from './state.js';
import { el, btn, toast, initModal, closeModal } from './ui.js';
import { createMap } from './map.js';
import { createPipes } from './pipes.js';
import { createLager } from './lager.js';
import { createLoch } from './loch.js';
import { createFund } from './fund.js';
import { createHaus } from './haus.js';
import { createBande } from './bande.js';
import { createEid } from './eid.js';
import { createVorrat } from './vorrat.js';
import { createTonne } from './tonne.js';
import { createBaumarkt } from './baumarkt.js';
import { initTeacher } from './teacher.js';
import { BILD, findeBild, portrait } from './bilder.js';

const mapView = document.querySelector('#map-view');
const stationView = document.querySelector('#station-view');
const stationBody = stationView.querySelector('.station-body');
const stationTitle = stationView.querySelector('.station-title');
const depthLabel = document.querySelector('#depth');

initModal();
const openTeacher = initTeacher();
document.querySelector('#app-title').addEventListener('click', openTeacher);

const map = createMap(mapView.querySelector('.scene'), { onOpen: openStation });
const refresh = state => {
  map.update(state);
  depthLabel.textContent = `⬇ Tiefe: ${map.depth(state)} m`;
};
subscribe(refresh);
refresh(getState());

stationView.querySelector('.back').addEventListener('click', showMap);

let activeStation = null; // erlaubt Stationen, beim Verlassen aufzuräumen (z. B. Audio stoppen)

function showMap() {
  closeModal();
  activeStation?.destroy?.();
  activeStation = null;
  stationView.hidden = true;
  mapView.hidden = false;
  stationBody.replaceChildren();
  history.replaceState(null, '', location.pathname);
}

// Großes Bild als Erzählanlass über der ganzen Station
function zeigeBild(src, titel) {
  const overlay = el('div', 'bild-overlay');
  const img = el('img');
  img.src = src;
  img.alt = titel;
  overlay.append(img, el('p', '', 'Was seht ihr? Was passiert hier?'), btn('× Schließen', () => overlay.remove(), 'chip'));
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.body.append(overlay);
}

function openStation(id) {
  const station = STATIONS.find(s => s.id === id);
  if (!station || getState().stations[id] === 'locked') return;
  mapView.hidden = true;
  stationView.hidden = false;
  stationTitle.replaceChildren(el('span', 'station-icon', station.icon), el('span', '', station.name));
  const info = [station.kapitel, station.stunden].filter(Boolean).join(' · ');
  if (info) stationTitle.append(el('small', '', info));
  findeBild(BILD.station(id)).then(src => {
    if (!src || stationView.hidden) return;
    stationTitle.append(btn('🖼️ Bild', () => zeigeBild(src, station.name), 'chip bild-btn'));
  });
  stationBody.className = `station-body type-${station.type}`;
  const onComplete = () => finish(id);
  activeStation?.destroy?.();
  activeStation = null;
  if (station.type === 'pipes') createPipes(stationBody, { onComplete });
  else if (station.type === 'lager') createLager(stationBody, { onComplete });
  else if (station.type === 'loch') activeStation = createLoch(stationBody, { onComplete });
  else if (station.type === 'fund') createFund(stationBody, { onComplete });
  else if (station.type === 'baumarkt') activeStation = createBaumarkt(stationBody, { onComplete });
  else if (station.type === 'tonne') activeStation = createTonne(stationBody, { onComplete });
  else if (station.type === 'vorrat') createVorrat(stationBody, { onComplete });
  else if (station.type === 'eid') activeStation = createEid(stationBody, { onComplete });
  else if (station.type === 'bande') createBande(stationBody, { onComplete });
  else if (station.type === 'haus') activeStation = createHaus(stationBody, { onComplete });
  else renderPlanned(station, onComplete);
  history.replaceState(null, '', `#${id}`);
}

function renderPlanned(station, onComplete) {
  const card = el('div', 'card planned-card');
  card.append(el('div', 'planned-icon', station.icon), el('p', 'kicker', '🚧 Diese Station wird gerade gebaut'),
    el('h2', '', station.name), el('p', '', station.plan || ''));
  const done = btn('✓ Station abschließen', onComplete, 'chip primary teacher-only');
  card.append(done);
  stationBody.replaceChildren(card);
}

function finish(id) {
  const unlocked = completeStation(id);
  showMap();
  if (unlocked) {
    map.highlight(unlocked.id);
    refresh(getState());
    toast(`Neue Station entdeckt: ${unlocked.name}!`);
  } else toast('Station abgeschlossen!');
}

// Begleitstationen ohne Kartenpunkt (z. B. Pauls Forschungsbuch) über die Kopfleiste öffnen
const companions = document.querySelector('#companions');
for (const station of STATIONS.filter(s => s.karte === false)) {
  const b = btn(`${station.icon} ${station.name}`, () => openStation(station.id), 'companion');
  companions.append(b);
}
const syncCompanions = state => companions.querySelectorAll('button').forEach((b, i) => {
  b.hidden = state.stations[STATIONS.filter(s => s.karte === false)[i].id] === 'locked';
});
subscribe(syncCompanions);
syncCompanions(getState());

// Vollbild
const fullscreen = document.querySelector('#fullscreen-toggle');
if (document.fullscreenEnabled) {
  fullscreen.hidden = false;
  fullscreen.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());
  document.addEventListener('fullscreenchange', () => fullscreen.setAttribute('aria-pressed', String(!!document.fullscreenElement)));
}

// Direkt zu einer Station springen, z. B. index.html#rohre
const start = location.hash.slice(1);
if (start) openStation(start);

document.body.classList.remove('app-loading');
