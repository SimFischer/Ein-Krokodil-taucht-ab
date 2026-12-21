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

Format **16:9**, so groß wie möglich (am besten 2400 × 1350 oder mehr). Die Karte ist das größte Bild der App und füllt das ganze Smartboard.

Die Stationsknöpfe liegen an festen Stellen über dem Bild. Damit Bild und Knöpfe zusammenpassen, gibt der Prompt die Aufteilung in Prozent vor (von links / von oben). Bildgeneratoren halten sich nie ganz genau daran, die Reihenfolge der Bereiche sollte aber stimmen.

### Prompt

```
[Stilblock aus Abschnitt 2]

Very wide 16:9 cut-away cross-section of a German city street and the sewer system underneath, like a detailed wimmelbild for children. Highest possible resolution, lots of small details. No people, no animals, no text.

SURFACE (top 25 % of the picture), a street at dusk, seen from the side:
- Far left (0–25 % from the left): a small old apartment house with warm lit windows (Paul's home). Directly in front of it, in the pavement, an OPEN manhole with its round cover pushed aside.
- Middle (35–60 %): more city houses and a street lamp. In the middle of the road a second round manhole cover (closed).
- Right (65–82 %): a supermarket with green waste containers at its side.
- Far right (82–100 %): a hardware store with wooden boards and tools in the window.
- Between the buildings there should be some space – they are neighbours on one long street, not glued together.

SHAFTS: three vertical brick shafts with iron ladders (at about 28 %, 50 % and 88 % from the left). Each ladder goes ALL THE WAY UP through the earth and ends directly under a round manhole cover in the street, so it is clear that these are the entrances from the street. Nothing is bricked up at the top, no lamp at the top of the shafts.

UPPER SEWER (about 45–58 % from the top): a long horizontal brick tunnel with a walkway and light-blue water, running across the whole width.

LOWER SEWER (about 64–76 % from the top): a second, parallel brick tunnel with water. Short shafts connect the two tunnels.

UNDERGROUND ROOMS (bottom 22 % of the picture), reachable from the lower tunnel through arched doorways:
- Bottom left (10–30 %): a small storage room with shelves of tins, jars, sacks and wooden crates.
- Bottom centre to right (40–75 %), THE BIGGEST ROOM: the secret hideout of a children's gang in an old medieval vaulted hall, much bigger and deeper than the other rooms. Two rows of mighty square brick pillars divide it into a main hall and two narrow side aisles. At the far end of the main hall a small fire burns in an iron fire basket. Around the fire, in a loose circle, MANY old worn armchairs, sofas and chairs (at least eight seats). Behind the pillars on one side: sleeping places with mattresses, pillows and blankets, little bedside tables made of old crates and cardboard boxes. On the other side: a row of wooden crates for clean clothes and towels, a camping kitchen with a big pot, a map of the sewers pinned to the wall, and an old bicycle on a stand with many dynamos and cables leading to a spotlight. Warm, cosy firelight.
- Bottom right (80–100 %): a steamy, warm water basin under an old industrial laundry. The warm water flows in from a thick pipe that comes from the laundry above (from the right edge of the picture) – NOT from a ladder or shaft. Steam, washing machines in the background.

Light: the surface in soft dusk colours; underground dark with warm yellow lamps and firelight, so the hideout glows.
```

### Wenn das Bild schon fast passt: Korrektur-Prompts

Statt alles neu zu erzeugen, kannst du in ChatGPT oder Gemini dein bisheriges Bild hochladen und einzelne Stellen ändern lassen. Immer nur **eine Änderung pro Nachricht**, dann klappt es am besten.

```
Keep the whole picture exactly as it is, same style and layout. Only change this: extend all three ladders upwards through the earth and the street surface, so that each ladder ends directly under a round manhole cover in the street. Remove the lamps and the brickwork at the top of the shafts.
```

```
Keep everything else exactly the same. Make the gang's hideout at the bottom centre much bigger: a wide medieval vaulted hall with two rows of thick square brick pillars, a fire basket at the far end, a loose circle of at least eight old armchairs, sofas and chairs around it, sleeping places with mattresses and blankets behind the pillars, wooden crates, a camping kitchen and a bicycle with dynamos connected to a spotlight. The storage room on the left and the warm basin on the right may become a little narrower.
```

```
Keep everything else exactly the same. In the room at the bottom right, remove the pipe that comes out of the ladder shaft. Instead, the warm water flows into the basin from a thick pipe coming in from the right edge of the picture, as if from a laundry building next door.
```

```
Keep everything else exactly the same. Put an open manhole in the pavement in front of the house on the left, with the round cover pushed aside, and make the street a bit longer so that there is more space between the house and the supermarket.
```

```
Upscale this image to the highest possible resolution without changing anything.
```

> **Hinweis zur App:** Unter der Erde liegt in der App eine Dunkelheit, die die Taschenlampe aufdeckt. Oben ist das Bild immer zu sehen, unten nur im Lichtkegel. Möchtest du das ganze Bild immer sichtbar haben, sag Bescheid, dann schalte ich die Dunkelheit ab, sobald ein Kartenbild da ist.
