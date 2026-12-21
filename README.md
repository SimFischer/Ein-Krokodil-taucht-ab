# Abgetaucht! · Ein Krokodil taucht ab

Statische Browser-App für die Ganzschrift „Ein Krokodil taucht ab“ in Klasse 5, gedacht für das Smartboard. Aufbau wie beim Bestiarium: kein Build-Schritt, kein Backend. `index.html` lädt ES-Module aus `js/`, die Gestaltung steht in `css/app.css`.

## Starten

ES-Module laufen nicht per Doppelklick (`file://`). Deshalb entweder über GitHub Pages bereitstellen oder lokal einen kleinen Server starten, z. B. im Ordner:

```
npx http-server -p 8080
```

## Aufbau

- **Karte (`js/map.js`):** Querschnitt durch die Stadt. Freigeschaltete Stationen erleuchten die Dunkelheit unter der Erde. Finger oder Maus wirken als Taschenlampe, und in den Kanälen schwimmen Krokodile.
- **Das Haus (`js/haus.js`, Kap. 2):** Links das Badezimmer, rechts sechs Reiter. Bei den Figuren sammelt die Klasse Steckbrief-Infos mit Seitenzahl, unter Hören laufen die Hörtexte „Paul und sein Vater“ und „Pauls und Elektras Streit“. In der Kettenreaktion ordnet die Klasse, wie Orinoko im Klo landet: Jede richtige Karte spielt die Szene weiter, und es entsteht das Lösungswort ALLIGATOR. Unter „Absicht?“ stimmt die Klasse per Handzeichen ab, ob Elektra Paul mit Absicht geschubst hat. Beim Monolog gibt es Satzanfänge, eine Checkliste und eine Vorlesebühne. Das Stimmungsbarometer zeigt, wie Paul zu den anderen steht, und festgehaltene Stände lassen sich später vergleichen.
- **Das Loch im Boden (`js/loch.js`):** Vier Schritte wie in der 2. Stunde. Beim Hören bricht der Boden passend zum Fortschritt des Hörkapitels Stück für Stück auf, am Ende taucht Orinoko ins Kanalwasser ab. Ohne Hördatei schiebt man beim Vorlesen mit. Danach werden schwierige Wörter als Steine ins Loch geworfen (mit Bedeutung zum Eintragen), die wichtigste Szene wird als Zettel angepinnt, und offene Fragen steigen als Blasen auf und lassen sich beim Weiterlesen abhaken.
- **Fundstücke im Kanal (`js/fund.js`):** Ein dunkler Kanal, in dem Fundstücke im Schlamm liegen. Mit der Taschenlampe (Finger oder Maus) sucht die Klasse sie. Jedes Fundstück verbirgt ein schwieriges Wort: erst gemeinsam erklären, dann die Bedeutung aufdecken und das Wort ins Fundbuch legen. Die Wörter stammen aus den Folien (S. 25–39) und aus der Station „Loch im Boden“, weitere lassen sich ergänzen. Dazu gibt es eine Rätselrunde (Bedeutung zeigen, Wort erraten). Im Wasser leuchten Orinokos Augen, und kommt das Licht zu nah, taucht er ab.
- **Die Kanalbande (`js/bande.js`, Kap. 5–6):** Eine Mitgliederwand mit acht Schattenrissen. Die Klasse liest Hinweise, sucht im Buch und deckt die Karte auf. Danach sammelt sie Infos für den Bandenausweis, mit Seitenzahl. Sind alle acht erkannt, kommt Paul als Mitglied Nr. 9 dazu. Zu Kapitel 25 dreht die Lehrkraft die Karten um („Was ist aus mir geworden?“), mit Leitfragen für jedes Mitglied.
- **Der Eid (`js/eid.js`, Kap. 6):** Eine Steintafel zwischen zwei Fackeln. Die Reiter: „Was ist ein Eid?“, die Kernideen des Bandeneids in Stichworten (den Wortlaut lest ihr im Buch nach, S. 71) mit Abstimmung, ein eigener Klasseneid, der Satz für Satz in die Tafel gemeißelt wird, und eine Schwur-Zeremonie. Unter „Nachdenken“ gibt es Leitfragen und eine Pinnwand. Der Eid kehrt bei „Eid oder Orinoko?“ zurück.
- **Die Vorratskammer (`js/vorrat.js`, Kap. 7–8):** Thema Lebensmittelverschwendung. Zum Einstieg wachsen 55 Kilo-Tüten heran. Danach räumt die Klasse 26 Lebensmittel in Kühlschrank, Vorratsschrank, Brotkasten und Obstschale ein, auf Wunsch als Teamspiel. Es folgen ein MHD-/Verbrauchsdatum-Quiz und eine Ideenwand „Retten statt wegwerfen“. Die Lagerorte folgen dem Bastelbogen „Zu gut für die Tonne!“ (BMEL).
- **Die Mülltonne (`js/tonne.js`, Kap. 8):** Thema Containern. Nachts im Hinterhof holt die Klasse Argumente aus dem Container und sortiert sie in Pro und Contra, eigene Argumente kommen dazu. Eine Meinungswaage vergleicht die Abstimmung vor und nach den Argumenten. Dazu gibt es Satzanfänge zum Begründen und eine einfache Erklärung der Rechtslage.
- **Der Baumarkt (`js/baumarkt.js`, Kap. 9–10):** Hörtext „Der Einbruch in den Baumarkt“ (Datei im Lehrkraftmodus hochladen) und ein Codeschloss mit acht Fragen. Jede richtige Antwort knackt einen Buchstaben von FLOSSBAU, dann springt das Tor auf und es blinkt Blaulicht. Dazu kommen Pauls Heldengeschichte mit einer Adjektiv-Pumpe (Positiv, Komparativ, Superlativ) und eine Abstimmung, ob der Einbruch in Ordnung ist.
- **Rohrlabyrinth (`js/pipes.js`):** Rohre drehen, bis Orinoko vom Start zum Ausgang schwimmen kann. Rostige Ventile öffnen sich nach einer Wahr-/Falsch-Frage mit Beleg aus dem Buch. Es gibt vier Abschnitte (S. 39–107), einen Team-Modus und einen Wasserstand für falsche Antworten.
- **Bandenlager (`js/lager.js`):** Feuer antippen, das Lager wird hell. In die Bilderrahmen kommen die (KI-)Bilder zu den Lagerbeschreibungen der Klasse, jeweils mit Titel und Textauszug. Dazu gibt es den Schreibauftrag.
- **Weitere Stationen** decken das ganze Buch ab und sind als „im Bau“ angelegt: Pauls Forschungsbuch (Begleiter in der Kopfleiste, Alligator-Fakten), Floß mit Schattenkino, Zwei Wahrheiten, Die Wärmesuche, Eid oder Orinoko?, Auftauchen und Flaschenpost (Brief an Herrn Stoll).
- **Hörtexte (`js/hoertext.js`):** ein Player für alle Stationen. Die Lehrkraft lädt die mp3 einmal hoch.

## Bilder

Die App läuft ohne Bilder und zeigt dann gezeichnete Grafiken und Emojis. Legst du Illustrationen in den Ordner `img/`, erscheinen sie automatisch: als Hintergrundkarte, als Figurenporträts und als Stationsbilder mit dem Knopf „🖼️ Bild“. Dateinamen und fertige Prompts stehen in [BILD-PROMPTS.md](BILD-PROMPTS.md).

**Erzählkarte:** Liegen in `img/karte-teile/` Ausschnitte der Karte (`loch.png`, `lager.png` …), blendet die App sie ein, sobald die Station freigeschaltet ist. So verändert sich die Karte mit der Geschichte. Die Ausschnitte erzeugt das Skript `tools/karten-teile.ps1` aus bearbeiteten Gesamtbildern (siehe BILD-PROMPTS.md, Abschnitt 7). Die Bereiche stehen in `js/karte-teile.js`.

## Lehrkraftmodus

Den Titel „Abgetaucht!“ oben links antippen. Dort lassen sich:
- Stationen auf zu / offen / erledigt stellen. Wird eine Station abgeschlossen, öffnet sich die nächste automatisch.
- die Lehrkraft-Knöpfe einblenden: Hörkapitel laden, Boden wieder schließen, Einträge löschen, Bilder hinzufügen, Station abschließen, Lösung im Rohrlabyrinth zeigen.
- die Geräusche abschalten und der Fortschritt zurücksetzen.

## Inhalte anpassen

Alles Inhaltliche steht in `js/data.js`: Stationen (Name, Symbol, Position, Kapitel, Stunden), Inhalte der Station „Das Haus“, Quizfragen mit Belegstellen, Aufträge der Station „Loch im Boden“, Teamnamen und Schreibauftrag.

## Speicher

Der Fortschritt liegt im localStorage (`abgetaucht.klasse.v1`), ebenso die Notizen der Klasse wie Wörter, Szenen und Fragen (`abgetaucht.notizen.v1`). Die Lager-Bilder liegen in der IndexedDB (`abgetaucht-lager`), die Hörtexte ebenfalls in der IndexedDB (`abgetaucht-medien`). Beides gilt nur für diesen Browser auf diesem Gerät. Bilder also am Gerät hochladen, das am Smartboard hängt. Große Bilder werden automatisch auf höchstens 2000 px verkleinert.

Die Hörtexte werden über die Lehrkraft-Knöpfe in den Browser geladen und gehören **nicht** ins GitHub-Repository, denn die Aufnahmen sind urheberrechtlich geschützt. Dasselbe gilt für das Verlagsmaterial von Oetinger: Die App übernimmt daraus nur Ideen und Fakten, in eigenen Worten.
