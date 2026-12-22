// Erzählkarte: Bereiche der Karte (in Kartenkoordinaten 1600 × 900), an denen sich etwas verändert,
// sobald die Station freigeschaltet ist. [x, y, breite, höhe]
// Wird von tools/karten-teile.ps1 automatisch geschrieben (siehe BILD-PROMPTS.md, Abschnitt 7).
// Die Bilder dazu liegen in img/karte-teile/<id>.png.
export const TEILE = {
  auftauchen: [684, 166.7, 278, 371.3],
  bande: [396.7, 306, 430, 186.7],
  baumarkt: [1342.7, 38.7, 257.3, 192.7],
  brief: [1403.3, 411.3, 130.7, 75.3],
  dilemma: [41.3, 484, 762.7, 152.7],
  eid: [833.3, 474, 194.7, 109.3],
  floss: [1081.3, 508.7, 234.7, 115.3],
  fundstuecke: [68, 410.7, 328, 79.3],
  haus: [12, 7.3, 128, 161.3],
  lager: [498, 682, 362, 210.7],
  loch: [263.3, 170.7, 210.7, 174],
  rohre: [868, 412, 209.3, 76.7],
  tonne: [912.7, 82, 197.3, 155.3],
  vorrat: [16, 651.3, 205.3, 240.7],
  waerme: [1370, 755.3, 189.3, 88.7],
  wahrheiten: [1282, 302, 149.3, 250]
};
