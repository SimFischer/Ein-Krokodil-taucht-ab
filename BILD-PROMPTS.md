# Bild-Prompts für „Abgetaucht!“

Mit diesen Prompts erstellst du die Illustrationen für die App. Fertige Bilder speicherst du unter dem angegebenen **Dateinamen** im Ordner `img/`. Die App findet sie dann von allein:

| Bildart | Ordner | Format | Wo es erscheint |
|---|---|---|---|
| Karte | `img/karte.png` | 16:9 (z. B. 1600 × 900) | Hintergrund der Startkarte |
| Figuren | `img/figuren/<name>.png` | 1:1 (z. B. 1024 × 1024) | Figurenkarten (Haus), Bandenwand, Steckbriefe |
| Stationen | `img/stationen/<id>.png` | 1:1 (z. B. 1024 × 1024) | runde Stationsknöpfe auf der Karte und großes Bild über den Knopf „🖼️ Bild“ |

- Erlaubt sind `.png` und `.jpg`.
- Fehlt ein Bild, zeigt die App weiter die gezeichnete Grafik oder das Emoji. Du kannst also nach und nach ergänzen.
- Halte die Dateien klein: unter 500 KB, z. B. mit [squoosh.app](https://squoosh.app).

---

## 1. So bekommst du einheitliche Bilder

1. **Stilblock immer mitschicken.** Setze den Stilblock aus Abschnitt 2 vor jeden Prompt, oder schreibe in einem laufenden Chat „gleicher Stil wie vorher“.
2. **Erst die Hauptfiguren.** Beginne mit Orinoko und Paul. Sind sie gelungen, lade sie bei den nächsten Bildern als **Referenzbild** hoch: „Use the attached character exactly as shown.“ So sehen die Figuren überall gleich aus.
3. **Ein Chat für alles.** In ChatGPT oder Gemini erzeugst du am besten alle Bilder im selben Gespräch. Dann bleibt der Stil gleich.
4. **Kein Text im Bild.** Bildgeneratoren schreiben oft fehlerhafte Buchstaben. Beschriftungen macht die App.
5. **Datenschutzfreundliche Schul-Tools:** fobizz und to-teach.ai bieten Bildgeneratoren für Schulen an. Adobe Firefly geht auch.

> **Urheberrecht:** Das Originalcover und die Buchillustrationen bitte **nicht** hochladen oder kopieren. Die Prompts beschreiben nur den *Stil* (kräftige Tuschelinien, flache, knallige Farben). So erkennen die Kinder die Welt wieder, die Bilder sind aber eigene Werke. Schreib auch keine Künstlernamen in die Prompts.

---

## 2. Stilblock (vor jeden Prompt setzen)

```
Style: humorous children's book illustration for 10-year-olds, hand-drawn look with bold, slightly scratchy black ink outlines, flat bright colours with a subtle crayon and risograph print texture. Limited palette: vermilion red-orange, grass green, light sky blue, sunny yellow, cream, cool grey pipes and deep black. Playful cartoon proportions, expressive faces with big eyes, funny little details, lively composition, clean background. No text, no letters, no logos, no watermark.
```

Für dunkle Kanal-Szenen ergänzt du:

```
Underground scenes: dark sewer tunnels in black and deep blue-grey, lit by warm yellow flashlight cones and headlamps, red-brown brick walls, light-blue water reflections.
```

---

## 3. Figuren-Steckbriefe (für gleichbleibendes Aussehen)

Füge die passende Beschreibung in die Prompts ein, wenn eine Figur vorkommt. Wo das Buch nichts zum Aussehen sagt, habe ich etwas ergänzt (*kursiv*). Ändere es, falls im Buch etwas anderes steht.

- **Orinoko:** young Mississippi alligator, 86 cm long, *rounded broad alligator snout (not a pointy crocodile snout)*, grass-green with a lighter yellow-green belly, cross-hatched scales, big yellow eyes, cheeky friendly grin, loves being scratched under the chin.
- **Paul (10):** *slim boy with short messy brown hair, freckles, striped T-shirt, shorts*, always carries a small notebook and pencil (he is a young reptile researcher). In the sewers: headlamp and green rubber boots, ski goggles pushed up on his forehead.
- **Konstantin Bach (Pauls Vater):** reptile researcher, *tall, glasses, khaki field vest with many pockets*, friendly but distracted, often looking at his phone.
- **Katharina:** opera singer, long fiery red curls, *elegant, dramatic gestures, colourful dress*.
- **Elektra (ca. 10):** blue eyes, long red curls, *confident, slightly stubborn look*, holds her tiny dog Princess (*small fluffy white dog with a pink bow*).
- **Die Kanalbande, gemeinsame Merkmale:** children who live in the sewers, *pale skin, patched and practical clothes, rubber boots, headlamps or flashlights*, ski goggles on their foreheads (sie tragen sie im Tageslicht, S. 100).
  - **Leo:** the leader, big dark eyes, shoulder-length messy black hair, pale skin, calm and serious, *holds a rolled-up map of the sewer system*.
  - **Linus:** chubby, friendly brown button eyes, *short hair, wears an apron and holds a big ladle* (the gang's cook).
  - **Vanessa:** neat, freshly combed blond hair, chequered rubber boots, clean fingernails, *a bit posh, small notebook full of swear words from around the world*.
  - **Jakob:** the youngest and smallest, gap-toothed grin, dark green rubber boots, cut-off trousers, *messy hair*.
  - **Anna:** Jakob's older sister, short messy hair, gap tooth, dark green rubber boots, *protective, arm around her little brother*.
  - **Tom und Ole:** identical twins, sturdy, wild curly mane (*red*), face full of freckles, *suspicious look, arms crossed*. Damit man sie unterscheiden kann: *Tom mit rotem Halstuch, Ole mit blauem Halstuch*.
  - **Kara:** shy girl, brown curls, black rubber boots, all-black clothing, *looks down a little, quiet smile*.

---

## 4. Figurenporträts → `img/figuren/`

Format **1:1**. Jeder Prompt beginnt mit dem Stilblock und endet mit:

```
Portrait from the chest up, facing the viewer, centred, plain cream background with a soft red-orange circle behind the head.
```

Die Porträts erscheinen rund oder quadratisch, deshalb gehört der Kopf in die Mitte.

| Datei | Prompt (nach dem Stilblock) |
|---|---|
| `orinoko.png` | Orinoko the young alligator (see description), sitting upright like a proud pet, chin raised to be scratched, happy closed-eyes smile. |
| `paul.png` | Paul (see description), curious and a little worried, holding his research notebook, pencil behind his ear. |
| `vater.png` | Konstantin Bach (see description), absent-minded smile, holding a terrarium thermometer in one hand and his phone in the other. |
| `katharina.png` | Katharina (see description), mid-song with one hand on her chest, dramatic and cheerful. |
| `elektra.png` | Elektra (see description), raised eyebrow, holding her tiny dog Princess. |
| `leo.png` | Leo (see description), leader of a sewer gang, headlamp on, serious, trustworthy look. |
| `linus.png` | Linus (see description), proudly holding a steaming pot of spaghetti. |
| `vanessa.png` | Vanessa (see description), checking her clean fingernails, confident smile. |
| `jakob.png` | Jakob (see description), big gap-toothed grin, waving. |
| `anna.png` | Anna (see description), determined look, flashlight in her hand. |
| `tom.png` | Tom (see description, red neckerchief), arms crossed, suspicious squint. |
| `ole.png` | Ole (see description, blue neckerchief), arms crossed, suspicious squint, mirrored pose. |
| `kara.png` | Kara (see description), shy, half hidden behind her curls, small smile. |

---

## 5. Stationsbilder → `img/stationen/`

Format **1:1**, das Hauptmotiv groß in der Mitte, denn auf der Karte erscheint nur ein runder Ausschnitt. Über den Knopf „🖼️ Bild“ zeigt die App das ganze Bild als **Erzählanlass** („Was seht ihr? Was passiert hier?“). Deshalb verraten die Bilder nur so viel wie das jeweilige Kapitel.

| Datei | Kap. | Prompt (nach dem Stilblock) |
|---|---|---|
| `forschung.png` | ab 2 | An open, well-used research notebook on a desk, filled with sketches of an alligator, measurements, arrows and taped-in photos, a magnifying glass and a pencil next to it. |
| `loch.png` | 1 | Paul kneeling at the edge of a jagged hole in the floor, shining a flashlight down into a dark sewer, cold air and drops of water rising, his face full of curiosity. |
| `haus.png` | 2 | Chaos in a small bathroom: Orinoko the alligator sliding headfirst into the toilet with a big splash, Paul diving to catch him too late, a tiny fluffy dog barking, a red-haired girl screaming in the doorway, water swirling. Funny, dynamic, slapstick. |
| `fundstuecke.png` | 3–4 | Flashlight cone in a dark sewer tunnel revealing strange lost things floating or stuck at the edges: a rubber duck, a single shoe, a toy car, keys, a long nylon stocking that looks spooky. Mysterious but funny. |
| `rohre.png` | 4–8 | Bird's-eye view of a maze of grey sewer pipes, with Orinoko the alligator swimming happily through one of them, little arrows and water splashes. |
| `bande.png` | 5–6 | A group of eight sewer kids standing in a dim brick tunnel, only partly lit by their headlamps, looking at the viewer with curiosity and mistrust; ski goggles on their foreheads. Faces mysterious, mostly in shadow. |
| `lager.png` | 5 | A huge medieval brick vault underground with thick square pillars, a small fire burning in an iron basket in the middle, old worn armchairs in a circle, sleeping places with pillows and blankets, wooden crates as bedside tables; cosy, warm light. |
| `eid.png` | 6 | Sewer kids standing in a circle around a fire in the brick vault, each raising the right hand to swear an oath, solemn faces lit by torches, a new boy among them hesitating. |
| `vorrat.png` | 7–8 | A cosy underground storage corner: shelves made of old crates full of tins, bread, apples and jars, a boy cook stirring a big pot of spaghetti on a camping stove. |
| `tonne.png` | 8 | Night behind a supermarket: a big green waste container with its lid open, perfectly good bread, apples and vegetables inside, two kids with headlamps carefully looking in, moon above. |
| `baumarkt.png` | 9–10 | Inside a dark hardware store at night: kids with flashlights sneaking between tall shelves of wooden boards, ropes and tools, a nervous boy in front, tension and suspense. |
| `floss.png` | 11 | Kids building a raft in a wide sewer tunnel from planks, ropes and empty plastic canisters, the front shaped like an alligator head, warm headlamp light. |
| `wahrheiten.png` | 14–15 | A split picture: on the left Paul, on the right the red-haired girl Elektra, both looking at the same situation with completely different expressions, a zigzag line between them. |
| `waerme.png` | 18–19 | A steamy, warm basin in an old industrial laundry underground, warm orange light, Orinoko the alligator lying comfortably in the warm water; drawn like a thermal image fading from blue to orange. |
| `dilemma.png` | 20–22 | Paul standing at a fork between two tunnels: in one the sewer gang raising their oath hands, in the other Orinoko looking at him; Paul's face torn, thinking hard. |
| `auftauchen.png` | 23–25 | A manhole cover being pushed open from below, bright daylight streaming in, a hand and an alligator snout appearing, city street and sky above. |
| `brief.png` | nach dem Buch | A message in a bottle floating in sewer water, a rolled letter inside, a small paper boat and a pencil drifting next to it, warm hopeful light from above. |

---

## 6. Hintergrundkarte → `img/karte.png`

Format **16:9**, so groß wie möglich (am besten 2400 × 1350 oder mehr). Die Karte ist das größte Bild der App und füllt das ganze Smartboard. Ist sie da, schaltet die App die Dunkelheit unter der Erde ab, und das ganze Bild ist zu sehen.

Die Stationsknöpfe liegen an festen Stellen über dem Bild. Deshalb gibt der Prompt die Aufteilung in Prozent vor (von links / von oben). Bildgeneratoren halten sich nie ganz genau daran, die Reihenfolge der Bereiche sollte aber stimmen.

Kinder schauen genau hin. Deshalb enthält der Prompt **Logikregeln**: Jede Leiter, jedes Rohr und jede Tür muss irgendwo sinnvoll hinführen.

### Prompt für ein neues Bild

```
[Stilblock aus Abschnitt 2]

Very wide 16:9 cut-away cross-section of a German city street and the sewer system underneath, like a detailed wimmelbild for children. Highest possible resolution, lots of small details. No people, no text.

SURFACE (top 25 % of the picture), a street at dusk, seen from the side:
- Far left (0–25 %): a small old apartment house with warm lit windows (Paul's home). In the pavement in front of it an OPEN manhole, its round cover pushed aside.
- Middle (35–60 %): more city houses, a tree and a street lamp. A closed round manhole cover in the road.
- Right (65–82 %): a supermarket with green waste containers. Far right (82–100 %): a hardware store with boards and tools in the window.
- Street drains (small rectangular iron grates in the gutter) at the places where pipes go down.

SHAFTS: three vertical brick shafts with iron ladders (at about 28 %, 50 % and 88 % from the left). Each shaft starts at a manhole cover in the street, goes down through openings in the ceiling of the upper tunnel, crosses the upper tunnel, goes on through openings into the lower tunnel, and the ladder stands firmly on the walkway of the LOWER tunnel. You must be able to climb from the street all the way down without a gap.

UPPER SEWER (about 45–58 % from the top) and LOWER SEWER (about 64–76 % from the top): two long horizontal brick tunnels with walkways on the side and light-blue water, across the whole width.

UNDERGROUND ROOMS (bottom 22 %), each with an open arched doorway or short stairs from the walkway of the lower tunnel, so you can see how to walk in:
- Bottom left (10–30 %): a small storage room with shelves of tins, jars, sacks and crates.
- Bottom centre to right (40–75 %), THE BIGGEST ROOM: a medieval vaulted hall, the secret hideout of a children's gang. Two rows of thick square pillars, main hall and two side aisles. A fire burns in an iron basket at the far end; around it a loose circle of at least eight old armchairs, sofas and chairs. Sleeping places with mattresses and blankets behind the pillars, crates as bedside tables, crates for clothes, a camping kitchen, a sewer map on the wall, a bicycle on a stand with dynamos and a spotlight.
- Bottom right (80–100 %): a steamy warm water basin under an old laundry. Warm water pours in from a thick pipe coming from the right edge of the picture.

LIFE IN THE SEWER: rats running along the walkways and peeking out of holes, a spider web in a corner, a few cockroaches, a frog on a ledge, a bat hanging from a ceiling, a rubber duck and a lost shoe drifting in the water.

LOGIC RULES – please check every one:
1. Every ladder is connected at the top to a manhole cover and at the bottom stands on a walkway. No ladder ends in a wall or in mid-air.
2. Every pipe starts at something that collects water (a street drain grate, a gutter downpipe of a house) and ends with an open outlet in a tunnel wall where water visibly flows out. No pipe starts under plain paving or ends in solid brick.
3. Tree roots only directly below a tree.
4. Every room has a visible open entrance. No room is closed off by a wall.
5. The water in both tunnels flows in the same direction.
```

### Korrektur-Prompts für dein aktuelles Bild

Dein Bild ist schon sehr nah dran. Lade es in ChatGPT oder Gemini hoch und schick die Korrekturen **einzeln nacheinander**. Mehrere Änderungen in einer Nachricht klappen selten.

**1. Leitern unten anschließen**
```
Keep the whole picture exactly as it is, same style and layout. Only change the three ladders: each ladder must go down through an opening in the floor of the upper tunnel, through an opening in the ceiling of the lower tunnel, and stand firmly on the walkway of the lower tunnel. At the bottom of each ladder add a small stone landing. No ladder may end in the brick wall.
```

**2. Vorratsraum öffnen**
```
Keep everything else exactly the same. The storage room at the bottom left is closed off by a wall. Replace that wall with an open arched doorway and three stone steps leading up to the walkway of the lower tunnel, so that it is clear how to walk into the storage room.
```

**3. Rohre logisch machen**
```
Keep everything else exactly the same. Fix the grey pipes in the earth: each pipe must start at a small iron street drain grate in the gutter of the street (add these grates on the surface) and must end in an open round outlet in the wall of the upper tunnel, with a little stream of water pouring into the tunnel. No pipe may start under plain paving or end in solid brick.
```

**4. Wurzeln nur unter Bäumen**
```
Keep everything else exactly the same. Tree roots may only be in the earth directly below a tree. Remove all roots that have no tree above them.
```

**5. Mehr Leben im Kanal**
```
Keep everything else exactly the same. Add small funny details of life in the sewer: several rats running along the walkways and peeking out of holes in the walls, a spider web in a corner, a few cockroaches, a frog sitting on a ledge, a bat hanging from a tunnel ceiling, a yellow rubber duck and an old shoe drifting in the water. Keep them small, like in a wimmelbild.
```

**6. Zum Schluss: hochskalieren**
```
Upscale this image to the highest possible resolution without changing anything.
```

> **Wimmelbild-Idee:** Bitte die KI zusätzlich, einen kleinen grünen Alligator irgendwo im Wasser zu verstecken („hide a tiny green alligator somewhere in the water, only its eyes and snout visible“). Dann können die Kinder auf der Startkarte Orinoko suchen.

## 7. Erzählkarte: Die Karte verändert sich mit der Geschichte → `img/karte-teile/`

Mit jeder freigeschalteten Station verändert sich ein Stück der Karte. Der Gully geht auf, Orinoko schwimmt im Kanal, die Bande sitzt am Feuer. Am Ende erzählt die Karte das ganze Buch.

### So geht's

1. **Grundbild erstellen** (Prompt unten): Das ist deine Karte im leeren Anfangszustand. Speichere sie als `img/karte.jpg` oder schick sie mir.
2. **Pro Station eine Bearbeitung:** Lade jedes Mal **das Grundbild** hoch, nicht das Ergebnis der letzten Bearbeitung. Am besten nutzt du ChatGPT mit dem **Auswahlpinsel**: nur die genannte Stelle anmalen, dann den Prompt schicken. Das Bild muss 16:9 bleiben.
3. **Speichern:** Lege alle Ergebnisse in einen Ordner. Benenne jede Datei nach der Station, also `loch.png`, `haus.png`, `rohre.png` usw. (die Namen stehen in der Tabelle).
4. **Ausschneiden:** Schick mir den Ordner, oder führe das Skript selbst aus:
   ```powershell
   .\tools\karten-teile.ps1 -Quelle "C:\Pfad\zum\Ordner"
   ```
   Es vergleicht jedes Bild mit dem Grundbild, findet selbst, was sich verändert hat, und schneidet nur diese Stellen mit weichem Rand aus. Die Ausschnitte landen in `img/karte-teile/`, die Bereiche trägt es in `js/karte-teile.js` ein. Die App blendet jeden Ausschnitt ein, sobald die Station freigeschaltet ist.

**Wichtig:** Das Grundbild in `img/karte.jpg` muss genau das Bild sein, von dem du die Bearbeitungen gemacht hast. Kleine Nebenveränderungen, die die KI zufällig mitmacht, filtert das Skript heraus. Ist eine Bearbeitung misslungen, lass sie einfach weg. Dann bleibt die Karte bei dieser Station unverändert.

Die Stationsknöpfe stehen bei einem Kartenbild an eigenen Stellen neben den Szenen (`BILD_POS` in `js/map.js`). Wird eine Szene einmal von einem Knopf verdeckt, lassen sich diese Positionen dort anpassen.

### Prompt für das Grundbild

```
Keep this picture exactly as it is: same style, same layout, same size, same colours. Only make these changes so that it shows the quiet starting state:
- The open manhole in front of the house on the left is now closed, its round cover lies in place.
- Remove the yellow rubber duck and the red shoe from the water.
- The shelves in the storage room at the bottom left are almost empty, only a few dusty jars.
- All armchairs and sofas in the big vaulted hall are empty.
- The warm water basin at the bottom right is empty of animals.
Change nothing else.
```

### Bearbeitungs-Prompts pro Station

Jeder Prompt beginnt mit diesem Satz. Kopiere ihn jedes Mal davor:

```
Keep the whole picture exactly as it is, same style, same layout, same size. Change only the marked area as described, everything else stays pixel-identical:
```

| Datei | Wo malst du an? | Prompt (nach dem Anfangssatz) |
|---|---|---|
| `haus.png` | Pauls Haus oben links | `Warm light in the ground-floor window of the house on the left. Through the window you can see a boy with brown messy hair and a striped shirt arguing with his older sister, she has her hands on her hips.` |
| `loch.png` | Gully vor Pauls Haus | `The manhole in front of the house is open, its cover pushed aside. A bright cone of torchlight shines from above down into the shaft.` |
| `auftauchen.png` | Gully in der Straßenmitte | `The manhole in the middle of the street is open. Bright warm daylight falls down into the shaft in a wide beam, with dust glittering in the light.` |
| `tonne.png` | Container vor dem Supermarkt | `The lids of the green waste containers are open. Two children with head torches lean over them and look inside, one holds up a bag of bread rolls.` |
| `baumarkt.png` | Baumarkt oben rechts | `The hardware store is dark inside. Beams of flashlights move between the shelves, and a flashing blue light shines on the wall.` |
| `fundstuecke.png` | oberer Kanal, links | `Strange lost things drift in the water: a yellow rubber duck, an old red sneaker, a pair of tights, a plastic bottle and a small toy car.` |
| `bande.png` | oberer Kanal, links der Mitte | `Several children with head torches stand on the walkway, their lights pointing at the viewer. Behind them, faces of more children peek out of the dark.` |
| `rohre.png` | oberer Kanal, Mitte | `A small green alligator swims in the water of the tunnel, only its back, eyes and snout above the surface, leaving little ripples behind.` |
| `wahrheiten.png` | oberer Kanal, rechts der Mitte | `A teenage girl with a small fluffy white dog in her arms climbs carefully down the ladder onto the walkway.` |
| `brief.png` | oberer Kanal, rechts | `A glass bottle with a rolled-up letter inside drifts in the water, gleaming in the lamplight.` |
| `dilemma.png` | unterer Kanal, links | `Two groups of children stand facing each other on the walkway, arguing, one group points towards the water, the other towards the hideout.` |
| `eid.png` | unterer Kanal, Mitte | `A large stone tablet with carved lines of illegible scribbles hangs on the tunnel wall, lit by two burning torches.` |
| `floss.png` | unterer Kanal, rechts | `A home-made raft of boards, empty barrels and rope floats in the water, with a small flag on a stick.` |
| `vorrat.png` | Vorratsraum unten links | `The shelves of the storage room are full: tins, jars of jam, bread, apples, pasta packets and crates of vegetables.` |
| `lager.png` | großer Saal unten Mitte | `Children sit in the armchairs and sofas around the fire, laughing and talking, some with blankets over their knees, one holds a mug of tea.` |
| `waerme.png` | warmes Becken unten rechts | `A green alligator lies happily in the warm steaming water basin, eyes half closed, only head and back above the water.` |

> **Figuren wiedererkennen:** Wenn die Kinder bestimmte Figuren erkennen sollen, kopiere die Beschreibung aus der Figuren-Bibel (Abschnitt 3) in den Prompt, zum Beispiel für Tom das rote und für Ole das blaue Halstuch.
