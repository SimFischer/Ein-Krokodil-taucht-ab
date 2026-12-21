// Erzählkarte: Bereiche der Karte (in Kartenkoordinaten 1600 × 900), die sich verändern,
// sobald die Station freigeschaltet ist. [x, y, breite, höhe]
// Die Bilder dazu liegen in img/karte-teile/<id>.png und werden mit tools/karten-teile.ps1
// aus den bearbeiteten Gesamtbildern ausgeschnitten (siehe BILD-PROMPTS.md, Abschnitt 7).
// Die Bereiche dürfen sich nicht überlappen.
export const TEILE = {
  haus: [0, 0, 300, 190],
  loch: [300, 160, 190, 200],
  auftauchen: [720, 150, 200, 200],
  tonne: [930, 60, 260, 190],
  baumarkt: [1330, 0, 270, 250],
  fundstuecke: [40, 360, 290, 135],
  bande: [330, 360, 270, 135],
  rohre: [600, 360, 260, 135],
  wahrheiten: [860, 360, 200, 135],
  brief: [1060, 360, 240, 135],
  dilemma: [180, 500, 340, 120],
  eid: [620, 500, 280, 120],
  floss: [1180, 500, 300, 120],
  vorrat: [0, 640, 330, 260],
  lager: [480, 640, 420, 260],
  waerme: [1300, 640, 300, 260]
};
