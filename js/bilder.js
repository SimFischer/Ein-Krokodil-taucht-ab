// Optionale Illustrationen aus dem Ordner img/ (siehe BILD-PROMPTS.md).
// Fehlt ein Bild, bleibt die gezeichnete Grafik bzw. das Emoji stehen.
const ENDUNGEN = ['jpg', 'png'];
const cache = new Map();

function probe(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Liefert den Pfad des ersten vorhandenen Bildes (z. B. img/figuren/paul.png) oder null.
export function findeBild(basis, endungen = ENDUNGEN) {
  if (!cache.has(basis)) {
    cache.set(basis, (async () => {
      for (const e of endungen) {
        const src = await probe(`${basis}.${e}`);
        if (src) return src;
      }
      return null;
    })());
  }
  return cache.get(basis);
}

export const BILD = {
  karte: 'img/karte',
  figur: id => `img/figuren/${id}`,
  station: id => `img/stationen/${id}`,
  teil: id => `img/karte-teile/${id}`
};

// Ersetzt den Platzhalter (z. B. ein Emoji) durch ein Porträt, sobald das Bild gefunden wurde.
export function portrait(basis, platzhalter, cls = 'portrait') {
  findeBild(basis).then(src => {
    if (!src || !platzhalter.parentNode) return;
    const img = document.createElement('img');
    img.className = cls;
    img.src = src;
    img.alt = '';
    platzhalter.replaceWith(img);
  });
  return platzhalter;
}
