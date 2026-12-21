// Inhalte der App. Hier lassen sich Stationen, Quizfragen und Aufträge anpassen.

// Reihenfolge = Reihenfolge im Buch. Wird eine Station abgeschlossen,
// öffnet sich automatisch die nächste in dieser Liste.
// x/y: Position auf der Karte (Koordinaten 0–1600 × 0–900, Erdoberfläche bei y = 300).
// kapitel: Kapitel im Buch, stunden: Stunden der Einheit (frei anpassbar).
// karte: false = Station hat keinen Punkt auf der Karte (wird über die Kopfleiste geöffnet).
export const STATIONS = [
  { id: 'forschung', name: 'Pauls Forschungsbuch', icon: '📓', type: 'todo', karte: false, kapitel: 'ab Kap. 2',
    plan: 'Jedes Kapitel beginnt im Buch mit einem Alligator-Fakt. Hier sammelt die Klasse Stunde für Stunde Seiten aus Pauls Forschungsbuch – mit dem Spiel „Fakt oder Legende?“ (z. B. die Alligatoren in der Kanalisation von New York).' },
  { id: 'loch', name: 'Das Loch im Boden', icon: '🕳️', x: 470, y: 352, type: 'loch', kapitel: 'Kap. 1', stunden: 'Std. 2' },
  { id: 'haus', name: 'Das Haus', icon: '🏠', x: 215, y: 232, type: 'haus', kapitel: 'Kap. 2', stunden: 'Std. 4–7',
    plan: 'Die Kettenreaktion im Bad: Die Klasse ordnet, wie Orinoko im Klo landet – dann läuft die Szene ab. Dazu Figurenkarten (Paul, Elektra, Katharina, Pauls Vater), ein Stimmungsbarometer und die Hörtexte „Paul und sein Vater“ und „Pauls und Elektras Streit“.' },
  { id: 'fundstuecke', name: 'Fundstücke im Kanal', icon: '🔦', x: 235, y: 465, type: 'fund', kapitel: 'Kap. 3–4', stunden: 'Std. 8–9' },
  { id: 'rohre', name: 'Rohrlabyrinth', icon: '🐊', x: 690, y: 465, type: 'pipes', kapitel: 'Kap. 4–8', stunden: 'Std. 10–14' },
  { id: 'bande', name: 'Die Kanalbande', icon: '🪪', x: 460, y: 465, type: 'bande', kapitel: 'Kap. 5–6',
    plan: 'Die Mitgliederwand: Leo, Linus, Vanessa, Jakob, Anna, Tom, Ole und Kara erscheinen zuerst als Schattenriss. Die Klasse errät aus Hinweisen, wer es ist, und deckt die Karte auf. Am Ende des Buchs kommt die Rückseite dazu: Was ist aus ihnen geworden?' },
  { id: 'lager', name: 'Das Bandenlager', icon: '🔥', x: 1000, y: 800, type: 'lager', kapitel: 'Kap. 5', stunden: 'Std. 12, 16–17' },
  { id: 'eid', name: 'Der Eid', icon: '✋', x: 760, y: 640, type: 'eid', kapitel: 'Kap. 6', stunden: 'Std. 11',
    plan: 'Welcher Satz des Eids ist der wichtigste? Die Klasse stimmt per Handzeichen ab, die Lehrkraft trägt die Stimmen ein. Der Eid erscheint eingeritzt an der Kanalwand – und kehrt später beim Dilemma zurück.' },
  { id: 'vorrat', name: 'Die Vorratskammer', icon: '🥫', x: 340, y: 800, type: 'vorrat', kapitel: 'Kap. 7–8', stunden: 'Std. 13',
    plan: 'Lebensmittel richtig lagern und retten statt wegwerfen: Die Klasse sortiert am Board. Ein Zähler zeigt, wie viel sie gerettet hat.' },
  { id: 'tonne', name: 'Die Mülltonne', icon: '🗑️', x: 1290, y: 222, type: 'tonne', kapitel: 'Kap. 8', stunden: 'Std. 14',
    plan: 'Pro-und-Contra-Waage zum Containern: Argumente in die Waagschalen legen, am Ende stimmt die Klasse ab. Mit Hintergrundinfo zur Rechtslage für die Lehrkraft.' },
  { id: 'baumarkt', name: 'Der Baumarkt', icon: '🔨', x: 1475, y: 222, type: 'baumarkt', kapitel: 'Kap. 9–10', stunden: 'Hörverstehen',
    plan: 'Der Einbruch im Baumarkt: Spannungsstation mit dem Hörtext. Das Codeschloss öffnet sich Buchstabe für Buchstabe mit jeder richtigen Antwort.' },
  { id: 'floss', name: 'Das Floß', icon: '🛶', x: 1330, y: 640, type: 'todo', kapitel: 'Kap. 11',
    plan: 'Das Krokodilfloß entsteht Brett für Brett. Dazu das Schattenkino wie bei Leo: Das Smartboard wird zur leuchtenden Leinwand mit Kanal-Kulisse, die Klasse spielt davor die Floßfahrt.' },
  { id: 'wahrheiten', name: 'Zwei Wahrheiten', icon: '🎭', x: 930, y: 465, type: 'todo', kapitel: 'Kap. 14–15',
    plan: '„Jede Geschichte hat mindestens zwei Wahrheiten“: Dieselbe Szene aus Pauls und aus Elektras Sicht. Dazu Klappkarten „Ich dachte, … doch in Wirklichkeit …“.' },
  { id: 'waerme', name: 'Die Wärmesuche', icon: '🌡️', x: 1430, y: 800, type: 'todo', kapitel: 'Kap. 18–19',
    plan: 'Wo ist Orinoko? Die Klasse sammelt Hinweise aus dem Text. Mit jedem richtigen Hinweis wird die Kanalkarte zum Wärmebild – bis die warme Großwäscherei aufleuchtet.' },
  { id: 'dilemma', name: 'Eid oder Orinoko?', icon: '⚖️', x: 330, y: 640, type: 'todo', kapitel: 'Kap. 20–22',
    plan: 'Das Dilemma: Darf Paul den Eid brechen, um Orinoko zu retten? Am Board erscheint eine Meinungslinie, die Klasse stellt sich im Raum auf, die Lehrkraft setzt die Markierung. Danach Argumente von Elektra und Ole.' },
  { id: 'auftauchen', name: 'Auftauchen', icon: '☀️', x: 820, y: 222, type: 'todo', kapitel: 'Kap. 23–25', stunden: 'Std. 20, 26',
    plan: 'Flucht durch die U-Bahn und Neuigkeiten von der Kanalbande: Die Mitgliederwand bekommt ihre Rückseiten. Dazu Rückblick auf die Karte, Feedback und eine Urkunde für alle neuen Mitglieder der Kanalbande.' },
  { id: 'brief', name: 'Flaschenpost', icon: '✉️', x: 1170, y: 465, type: 'todo', kapitel: 'nach dem Buch', stunden: 'Std. 18–22',
    plan: 'Pauls Brief an Herrn Stoll vom Baumarkt: Briefmerkmale als Flaschenpost packen, Formulierungshilfen als Bausteine, Großschreibung der Anredepronomen.' }
];

// Diese Stationen sind beim allerersten Start offen.
export const DEFAULT_OPEN = ['forschung', 'loch'];

// Quizfragen für das Rohrlabyrinth (aus den Wahr-/Falsch-Folien der Stunden 10–14).
// s = Aussage, a = wahr (true) oder falsch (false), z = Beleg aus dem Buch, p = Seite
export const FRAGEN = [
  { titel: 'Abschnitt 1 · S. 39–63', fragen: [
    { s: 'Während Paul in der Kanalisation schläft, erlebt er Albträume.', a: true, p: 'S. 39',
      z: '„Aber immer dann, wenn es richtig schön wurde, sprangen gemeine Albträume dazwischen und von Mal zu Mal wurden sie schlimmer.“' },
    { s: 'Als er aufwacht, wird er überfallen und von hinten mit einem Seil gefesselt.', a: false, p: 'S. 40',
      z: '„Für den Bruchteil einer Sekunde sah ich noch das Gewölbe und den gleißenden Strahl einer Taschenlampe, dann wurde mir von hinten ein Sack über den Kopf gestülpt.“' },
    { s: 'Die Entführer nehmen Paul mit, damit die Bande entscheiden kann, was mit ihm passiert.', a: true, p: 'S. 43',
      z: '„Wir nehmen dich mit. Die Bande soll entscheiden, was mit dir passiert.“' },
    { s: 'Ein Geräusch erinnert Paul an eine Afrika-Expedition.', a: true, p: 'S. 47',
      z: '„Da fiel mir ein, woher ich dieses Geräusch kannte. Aus Afrika! Vor zwei Jahren hatte ich meinen Vater zu einer Krokodilexpedition an den Sambesi-Fluss begleitet.“' },
    { s: 'Im Lager der Kanalbande angekommen, essen die Kinder erst einmal Pizza.', a: false, p: 'S. 59',
      z: '„Heute gibt es Spaghetti Bolognese à la Linus.“' },
    { s: 'Vanessa hat zerzauste Haare und löchrige Klamotten.', a: false, p: 'S. 62',
      z: '„Ihre Gummistiefel waren schick kariert, ihre Fingernägel blitzblank, und das Haar sah aus, als sei es gerade frisch gekämmt.“' },
    { s: 'Paul muss fünf Mitglieder der Kanalbande überzeugen, damit sie ihn nicht einsam in der Kanalisation zurücklassen.', a: true, p: 'S. 63',
      z: '„Acht Mitglieder gehörten zur Kanalbande. Fünf musste ich überzeugen, um nicht einsam und allein in den Tiefen der Kanalisation zu verhungern.“' }
  ] },
  { titel: 'Abschnitt 2 · S. 65–73', fragen: [
    { s: 'Nachdem Paul seine Geschichte erzählt hat, hat die Kanalbande keine Fragen mehr.', a: false, p: 'S. 65',
      z: '„Eins frage ich mich die ganze Zeit“, durchbrach schließlich einer der Zwillinge das Schweigen.' },
    { s: 'Jakob stimmt dafür, Paul in die Kanalbande aufzunehmen.', a: true, p: 'S. 66',
      z: 'Jakob sprang auf und verkündete: „Also, ich denke, wir sollten Paul aufnehmen und ihm helfen, sein Krokodil zu finden.“' },
    { s: 'Bevor der Anführer seine Stimme abgibt, fragt er Paul, ob Orinoko auch Menschen fressen würde.', a: false, p: 'S. 69',
      z: '„Frisst dein Krokodil auch Ratten?“, fragte er nun und warf beiläufig ein Stöckchen ins Feuer.' },
    { s: 'Ohne zu zögern, spricht Paul den Eid der Kanalbande.', a: false, p: 'S. 71',
      z: 'Ich öffnete den Mund, um ihm nachzusprechen, da blieben die Worte plötzlich in meinem Hals stecken.' },
    { s: 'Das Kanalsystem der Stadt ergibt hintereinander gehängt eine Strecke von knapp 8.000 Kilometern.', a: true, p: 'S. 73',
      z: '„Wenn man alle Röhren hintereinander hängen würde, dann würden sie eine Strecke von knapp 8.000 Kilometern ergeben.“' }
  ] },
  { titel: 'Abschnitt 3 · S. 75–81', fragen: [
    { s: 'Paul weiß, wie man im Notfall ein Floß baut.', a: true, p: 'S. 76',
      z: '„In den Ferien habe ich mal einen Kurs im Wildwasser-Kanufahren gemacht. Da haben wir auch gelernt, wie man im Notfall ein Floß selbst baut.“' },
    { s: 'Leo, der Anführer, nutzt eine App auf seinem iPad als Karte, um Paul zu fragen, wo er gewohnt hat.', a: false, p: 'S. 75',
      z: 'Damit rollte er einen Stadtplan aus und legte ihn über die Karte mit dem Kanalnetz.' },
    { s: 'Die Kanalbande teilt sich ihre Klamotten und lagert sie in Holzkisten.', a: true, p: 'S. 78',
      z: '„Da legen wir immer die sauberen Klamotten und Handtücher rein. Wenn du etwas brauchst, nimm es dir.“' },
    { s: 'Die Kanalbande besitzt eine selbstgebaute Lichtmaschine mit angeschlossenem Scheinwerfer.', a: true, p: 'S. 80 f.',
      z: 'An den Reifen waren unzählige altmodische Dynamos befestigt … und von da zu einem Scheinwerfer weitergeführt.' }
  ] },
  { titel: 'Abschnitt 4 · S. 100–107', fragen: [
    { s: 'Beim Verlassen der Kanalisation setzen die Mitglieder der Kanalbande Skibrillen auf.', a: true, p: 'S. 100',
      z: '„Wir können alle nicht mehr ohne Brille in Tageslicht sehen.“' },
    { s: 'Die Kanalbande möchte am selben Tag das Baumaterial klauen und weggeworfenes Essen aus den Containern besorgen.', a: false, p: 'S. 101 f.',
      z: '„Und ab morgen können wir gucken, dass wir so viel wie möglich aus Containern holen.“' },
    { s: 'Geht ein Bandenmitglied verloren, schauen die anderen jeden Tag um 12 Uhr mittags am Notfalltreffpunkt nach.', a: false, p: 'S. 105',
      z: '„Jede Nacht, immer um 0 Uhr, stehen wir da und warten auf dich.“' },
    { s: 'Paul erschreckt sich vor einer Perlonstrumpfhose, die im Wasser treibt.', a: true, p: 'S. 106 f.',
      z: '„Ein Bein! Eine Leiche!“, schrie ich. … „Das ist nur eine Perlonstrumpfhose“, gluckste Leo.' }
  ] }
];

export const TEAMS = [
  { name: 'Team Krokodil', icon: '🐊' },
  { name: 'Team Ratte', icon: '🐀' }
];

export const SCHREIBAUFTRAG = {
  titel: 'Euer Lager der Kanalbande',
  text: 'Die Kanalbande lebt in einem geheimen Lager tief unter der Stadt. Stellt euch vor, ihr dürftet ein eigenes Lager einrichten. Beschreibt es so genau, dass man es danach malen könnte!',
  punkte: [
    'Wo liegt euer Lager und wie kommt man hinein?',
    'Wie groß ist es? Wie sehen Wände, Boden und Decke aus?',
    'Welche Möbel und Gegenstände gibt es – und wo genau stehen sie?',
    'Woher kommt das Licht? Wie riecht und klingt es dort?',
    'Was ist das Besondere an eurem Lager?'
  ],
  tipp: 'Benutzt treffende Adjektive: feucht, gemütlich, flackernd, verborgen, modrig …'
};

// Station „Das Loch im Boden“ (2. Stunde): Hörkapitel und die drei Arbeitsaufträge.
export const LOCH = {
  kapitel: 'Kapitel 1: Das Loch im Boden',
  schritte: [
    { icon: '🎧', titel: 'Hören', auftrag: 'Hört euch das vorgelesene Kapitel an. Je weiter die Geschichte geht, desto mehr bricht der Boden auf …' },
    { icon: '🪨', titel: 'Schwierige Wörter', auftrag: 'Notiere dir die schwierigen Wörter des Kapitels. Werft sie ins Loch – sie landen in eurem Wortschatzspeicher.' },
    { icon: '🎬', titel: 'Wichtigste Szene', auftrag: 'Notiere die wichtigste Aussage, die wichtigste Szene des Kapitels.' },
    { icon: '❓', titel: 'Offene Fragen', auftrag: 'Formuliere eine Frage, die nach dem Kapitel noch offen bleibt.' }
  ],
  satzanfaenge: ['Die wichtigste Szene ist, als …', 'Sie ist wichtig, weil …', 'Am meisten überrascht hat mich, dass …'],
  fragenHinweis: 'Behaltet die Fragen im Blick: Sobald das Buch eine Frage beantwortet, tippt ihr sie an und hakt sie ab.'
};

// Station „Fundstücke im Kanal“ (Std. 8–9): Wortschatzspeicher als Schatzsuche.
// Die Erklärungen sind Vorschläge und lassen sich im Fundbuch ändern.
// Die Wörter aus der Station „Das Loch im Boden“ kommen automatisch als eigene Gruppe dazu.
export const FUNDSTUECKE = {
  gruppen: [
    { id: 'kap3', titel: 'S. 25–32', woerter: [
      { text: 'verwitterte Backsteine', seite: 'S. 25', bedeutung: 'Ziegelsteine, die durch Wind, Regen und ihr Alter brüchig und abgenutzt sind.' },
      { text: 'Eisenbügel', seite: 'S. 25', bedeutung: 'Ein gebogenes Stück Eisen, an dem man sich festhalten oder auf das man treten kann.' },
      { text: 'Steigeisen', seite: 'S. 25', bedeutung: 'Metallbügel in der Wand eines Schachts. Man klettert daran hinauf und hinunter wie auf einer Leiter.' },
      { text: 'Schauder', seite: 'S. 31', bedeutung: 'Ein kurzes Gefühl von Angst, Ekel oder Kälte, das einem über den Rücken läuft.' },
      { text: 'Zorro', seite: 'S. 32', bedeutung: 'Ein berühmter maskierter Held aus Filmen und Büchern, der mit seinem Degen ein „Z“ zeichnet.' }
    ] },
    { id: 'kap4', titel: 'S. 34–39', woerter: [
      { text: 'Zulaufröhre', seite: 'S. 34', bedeutung: 'Ein Rohr, durch das Wasser in einen größeren Kanal hineinfließt.' },
      { text: 'Patina', seite: 'S. 35', bedeutung: 'Eine grünliche oder dunkle Schicht, die sich mit der Zeit auf Metall bildet, zum Beispiel auf Kupfer.' },
      { text: 'Rinnsal', seite: 'S. 37', bedeutung: 'Ein ganz kleiner, dünner Wasserlauf.' },
      { text: 'Trance', seite: 'S. 39', bedeutung: 'Ein Zustand wie im Halbschlaf oder Traum, in dem man kaum mitbekommt, was um einen herum passiert.' }
    ] }
  ],
  lochGruppe: 'Kapitel 1 (eure Wörter)',
  eigeneGruppe: 'Ergänzt'
};

// Station „Das Haus“ (Kapitel 2 „Das Virus“, Stunden 4–7)
export const HAUS = {
  hoertexte: [
    { key: 'haus-vater', titel: 'Paul und sein Vater', auftrag: 'Achtet darauf: Wie spricht Paul über seinen Vater – und wie fühlt er sich dabei?' },
    { key: 'haus-streit', titel: 'Pauls und Elektras Streit', auftrag: 'Wer fängt an? Notiert zwei Stellen, die zeigen, wie wütend die beiden aufeinander sind.' }
  ],
  // tipps: Hinweise für die Lehrkraft (frei formuliert, mit Seitenangaben)
  figuren: [
    { id: 'paul', name: 'Paul Bach', emoji: '👦', rolle: 'Ich-Erzähler und Nachwuchs-Reptilienforscher',
      tipps: ['ist zehn Jahre alt', 'hat seit drei Monaten nur noch Pech (S. 9)', 'beobachtet Orinoko wie ein Wissenschaftler und schreibt alles auf', 'fühlt sich von seinem Vater übersehen (S. 19 f.)'] },
    { id: 'vater', name: 'Konstantin Bach', emoji: '👨‍🔬', rolle: 'Pauls Vater',
      tipps: ['ist Reptilienforscher am Zoologischen Institut (vgl. S. 11)', 'hat sich in Katharina verliebt', 'hat kaum noch Zeit für Paul'] },
    { id: 'katharina', name: 'Katharina', emoji: '👩‍🎤', rolle: 'die neue Freundin von Pauls Vater',
      tipps: ['ist Opernsängerin (vgl. S. 14)', 'hat lange, feuerrote Locken (vgl. S. 14)', 'zieht mit ihrer Tochter bei Paul ein'] },
    { id: 'elektra', name: 'Elektra', emoji: '👧', rolle: 'Katharinas Tochter',
      tipps: ['ist etwa so alt wie Paul', 'hat blaue Augen und lange rote Locken (vgl. S. 14)', 'hat einen kleinen Hund namens Princess (vgl. S. 16)'] },
    { id: 'orinoko', name: 'Orinoko', emoji: '🐊', rolle: 'Pauls Mississippi-Alligator',
      tipps: ['ist 86 Zentimeter lang (S. 8)', 'ist vier Jahre alt (S. 11)', 'lässt sich am liebsten an der Kehle kraulen (S. 11)', 'braucht Wärme und feste Gewohnheiten'] }
  ],
  // Die Kettenreaktion im Bad. Die Buchstaben ergeben in der richtigen Reihenfolge das Lösungswort.
  kette: [
    { text: 'Elektra tanzt singend ins Badezimmer.', b: 'A' },
    { text: 'Princess rennt hinterher und bellt wie verrückt.', b: 'L' },
    { text: 'Katharina ruft: „Ruhe! Ruhe!“', b: 'L' },
    { text: 'Paul schubst Elektra.', b: 'I' },
    { text: 'Princess springt auf den Wannenrand.', b: 'G' },
    { text: 'Orinoko klettert aus der Wanne und plumpst ins Klo.', b: 'A' },
    { text: 'Elektra schubst Paul zurück.', b: 'T' },
    { text: 'Paul fällt rückwärts auf den Spülknopf.', b: 'O' },
    { text: 'Orinoko verschwindet im Abflussrohr.', b: 'R' }
  ],
  absicht: {
    frage: 'Hat Elektra Paul mit Absicht gegen die Spülung geschubst?',
    impulse: ['Was spricht dafür?', 'Was spricht dagegen?', 'Wie könnte sich Elektra in dem Moment gefühlt haben?', 'Warum ist Paul so sicher, dass es Absicht war?']
  },
  monolog: {
    auftrag: 'Paul empfindet sein Leben seit dem Einzug von Katharina und Elektra als Albtraum. Verfasse einen inneren Monolog: Paul beschreibt, was sich verändert hat, seit die beiden eingezogen sind. Mach deutlich, wie er sich fühlt.',
    checkliste: ['Ich-Form', 'Präsens (Gegenwart)', 'Gefühle beim Namen nennen', 'Fragen an sich selbst stellen', 'Veränderungen seit dem Einzug nennen'],
    satzanfaenge: ['Seit die beiden hier wohnen, …', 'Früher war alles …', 'Papa merkt gar nicht, dass …', 'Am schlimmsten ist …', 'Warum …?', 'Ich fühle mich …']
  },
  barometer: ['vater', 'katharina', 'elektra']
};

// Station „Die Kanalbande“ (Kapitel 5–6, Rückseiten zu Kapitel 25)
// hinweise: vom allgemeinen zum genauen Hinweis. Die Klasse sucht im Buch und rät.
// figur: Form des Schattenrisses (haar: lang | locken | kurz | glatt | strubbel, statur: normal | rund | klein | kraeftig)
// spaeter: Leitfrage für die Rückseite (Kapitel 25)
export const BANDE = {
  mitglieder: [
    { id: 'leo', name: 'Leo', emoji: '🧑🏻', figur: { haar: 'lang', statur: 'normal' },
      hinweise: ['Ohne mich würde es die Bande so nicht geben.', 'Ich habe große dunkle Augen, schulterlange, struppige schwarze Haare und blasse Haut.', 'Ich bin der Anführer – und kenne mich hier unten besser aus als jeder andere.'],
      info: 'der Anführer der Kanalbande, kennt sich unter der Stadt am besten aus (vgl. S. 77)',
      spaeter: 'Was hat Leo nicht mehr ertragen (vgl. S. 311 f.)? Warum geht es ihm jetzt besser?' },
    { id: 'linus', name: 'Linus', emoji: '👨‍🍳', figur: { haar: 'kurz', statur: 'rund' },
      hinweise: ['Ohne mich hätte die Bande ständig Hunger.', 'Ich bin rundlich und habe freundliche braune Knopfaugen.', 'Mein ganzer Name ist Linus-Paavo – heute gibt es Spaghetti à la … mir!'],
      info: 'der Koch der Gruppe (vgl. S. 59)',
      spaeter: 'Worunter hat Linus zu Hause gelitten (vgl. S. 95)? Was hat er seinen Eltern klargemacht?' },
    { id: 'vanessa', name: 'Vanessa', emoji: '👱‍♀️', figur: { haar: 'glatt', statur: 'normal' },
      hinweise: ['Auch im Kanal lege ich Wert auf mein Aussehen.', 'Meine Gummistiefel sind schick kariert, meine Fingernägel blitzblank.', 'Ich kenne Flüche aus aller Welt – ich sammle sie in einem Katalog.'],
      info: 'immer gepflegt, mit blonden, frisch gekämmten Haaren (vgl. S. 62), sammelt internationale Flüche (vgl. S. 91)',
      spaeter: 'Warum geht es Vanessa jetzt besser?' },
    { id: 'jakob', name: 'Jakob', emoji: '🧒', figur: { haar: 'strubbel', statur: 'klein' },
      hinweise: ['Ich bin der Jüngste in der Bande.', 'Ich habe eine Zahnlücke, dunkelgrüne Gummistiefel und eine abgeschnittene Hose.', 'Ich habe als Erster dafür gestimmt, Paul aufzunehmen (vgl. S. 66).'],
      info: 'der Kleinste, Annas Bruder, bekommt in der Bande Unterricht in Lesen, Schreiben und Rechnen (vgl. S. 92)',
      spaeter: 'Wie leben Jakob und seine Schwester jetzt?' },
    { id: 'anna', name: 'Anna', emoji: '👧', figur: { haar: 'strubbel', statur: 'normal' },
      hinweise: ['Ich passe auf meinen kleinen Bruder auf.', 'Ich habe kurze, strubbelige Haare, eine Zahnlücke und dunkelgrüne Gummistiefel.', 'Mein Bruder ist der Jüngste der Bande.'],
      info: 'Jakobs Schwester',
      spaeter: 'Wie leben Anna und ihr Bruder jetzt?' },
    { id: 'tom', name: 'Tom', emoji: '🧑‍🦰', figur: { haar: 'locken', statur: 'kraeftig' },
      hinweise: ['Mich gibt es eigentlich zweimal.', 'Ich bin kräftig, habe eine wilde Lockenmähne und ein Gesicht voller Sommersprossen.', 'Zusammen mit meinem Bruder halte ich Paul zuerst für einen Spion (vgl. S. 52).'],
      info: 'einer der Zwillinge, misstrauisch gegenüber Paul',
      spaeter: 'Wie leben die Zwillinge jetzt?' },
    { id: 'ole', name: 'Ole', emoji: '🧑‍🦰', figur: { haar: 'locken', statur: 'kraeftig' },
      hinweise: ['Ich sehe fast genauso aus wie mein Bruder.', 'Kräftig, wilde Locken, Sommersprossen – verwechselt uns nicht!', 'Ich bin der zweite Zwilling. Später stehe ich fest auf Leos Seite.'],
      info: 'der andere Zwilling, vertritt später Leos Position (vgl. S. 292)',
      spaeter: 'Wie leben die Zwillinge jetzt?' },
    { id: 'kara', name: 'Kara', emoji: '🙍‍♀️', figur: { haar: 'locken', statur: 'normal' },
      hinweise: ['Ich sage nicht viel.', 'Ich habe braune Locken, schwarze Gummistiefel und trage pechschwarze Kleidung.', 'Ich bin das schüchterne Mädchen der Bande.'],
      info: 'das schüchterne Mädchen der Bande',
      spaeter: 'Was hatte Kara überfordert (vgl. S. 245)? Was ist jetzt anders?' }
  ],
  paul: { name: 'Paul', emoji: '🐊', text: 'Willkommen in der Kanalbande, Paul! Jetzt fehlt nur noch der Eid …' }
};

// Station „Der Eid“ (Kapitel 6, Stunde 11)
// Die Kernideen sind bewusst in Stichworten formuliert – den genauen Wortlaut lest ihr im Buch nach.
export const EID = {
  seite: 'S. 71',
  wasIstEid: [
    'Ein Eid ist ein feierliches Versprechen. Wer einen Eid spricht, sagt ganz deutlich: „Ich verspreche das – und ich meine es wirklich ernst.“',
    'Ein Eid ist mehr als ein normaler Satz. Man sagt ihn oft laut vor anderen, damit alle wissen: Darauf kann man sich verlassen.'
  ],
  beispiele: ['⚖️ Vor Gericht schwört jemand, die Wahrheit zu sagen.', '💍 Bei einer Hochzeit versprechen sich zwei Menschen die Treue.', '⚽ Beim Fußball? Fallen euch weitere Beispiele ein?'],
  kernideen: [
    { icon: '🗳️', text: 'Selbst bestimmen – über alles wird abgestimmt' },
    { icon: '⚖️', text: 'Jede Stimme zählt gleich viel' },
    { icon: '🤝', text: 'Immer zusammenhalten' },
    { icon: '💚', text: 'Respekt – und aufeinander achten' },
    { icon: '🙅', text: 'Keiner stellt sich über die anderen' },
    { icon: '🕊️', text: 'Freiheit – solange sie niemanden einengt' },
    { icon: '🔒', text: 'Niemals die Bande verlassen' },
    { icon: '🤐', text: 'Die neue Familie nie verraten' }
  ],
  impulse: [
    'Paul bleiben beim Nachsprechen die Worte im Hals stecken (S. 71). Bei welchem Wort – und warum?',
    'Welche Bedeutung hat der Eid für jedes einzelne Bandenmitglied?',
    'Welche Bedeutung hat der Eid für die Gemeinschaft?',
    'Welche Rolle hat der Anführer, wenn doch keiner über dem anderen stehen darf?',
    'Gibt es einen Satz im Eid, der später Probleme machen könnte?'
  ],
  klasseneidAuftrag: 'Was ist uns als Klasse wichtig? Formuliert gemeinsam Sätze für euren eigenen Klasseneid. Die Lehrkraft meißelt sie in die Steintafel.'
};

// Station „Die Vorratskammer“ (Kapitel 8, Stunde 13) – Lagerorte nach dem Bastelbogen „Zu gut für die Tonne!“ (BMEL)
export const VORRAT = {
  zitat: '„Täglich werden Tausende Tonnen Nahrungsmittel weggeworfen.“',
  fakt: 'Jeder Mensch in Deutschland wirft im Schnitt mindestens 55 Kilogramm Lebensmittel im Jahr weg – oft, weil zu viel gekauft oder falsch gelagert wurde.',
  einstieg: 'Nennt eine Situation, in der ihr erlebt habt, dass noch genießbares Essen weggeworfen wurde.',
  zonen: {
    gefrier: { name: 'Gefrierfach', temp: '−18 °C' },
    mitte: { name: 'Oben & Mitte', temp: '5–7 °C' },
    unten: { name: 'Unten', temp: '0–4 °C' },
    gemuese: { name: 'Gemüsefach', temp: '6–10 °C' },
    tuerOben: { name: 'Tür oben', temp: '10–12 °C' },
    tuerUnten: { name: 'Tür unten', temp: '' },
    vorrat: { name: 'Vorratsschrank', temp: 'dunkel & trocken' },
    brot: { name: 'Brotkasten', temp: '' },
    obst: { name: 'Obstschale', temp: 'hell, Zimmertemperatur' }
  },
  lebensmittel: [
    { e: '🥚', n: 'Eier', z: 'tuerOben', t: 'Eier kommen oben in die Tür.' },
    { e: '🧈', n: 'Butter', z: 'tuerOben', t: 'Butter mag es nicht ganz so kalt – oben in die Tür.' },
    { e: '🫙', n: 'Marmelade (offen)', z: 'tuerOben', t: 'Angebrochene Marmelade kommt oben in die Tür.' },
    { e: '🥛', n: 'Milch', z: 'tuerUnten', t: 'Milch kommt unten in die Tür – und schnell verbrauchen!' },
    { e: '🧃', n: 'Saft (offen)', z: 'tuerUnten', t: 'Offene Säfte unten in die Tür – bald austrinken!' },
    { e: '🥣', n: 'Joghurt', z: 'mitte', t: 'Milchprodukte brauchen es nicht ganz so kalt: oben oder in der Mitte.' },
    { e: '🧀', n: 'Käse', z: 'mitte', t: 'Käse gehört nach oben oder in die Mitte.' },
    { e: '🍲', n: 'Reste vom Mittagessen', z: 'mitte', t: 'Selbstgekochtes kommt gut verpackt nach oben oder in die Mitte.' },
    { e: '🥓', n: 'Wurst', z: 'mitte', t: 'Verarbeitetes Fleisch wie Wurst gehört in die Mitte.' },
    { e: '🥩', n: 'Hackfleisch', z: 'unten', t: 'Fleisch verdirbt leicht – unten ist es am kältesten.' },
    { e: '🐟', n: 'Fisch', z: 'unten', t: 'Fisch verdirbt leicht – gut verpackt ganz nach unten.' },
    { e: '🥬', n: 'Salat', z: 'gemuese', t: 'Obst und Gemüse haben ihr eigenes Fach.' },
    { e: '🥕', n: 'Möhren', z: 'gemuese', t: 'Gemüse kommt ins Gemüsefach.' },
    { e: '🍒', n: 'Kirschen', z: 'gemuese', t: 'Kirschen ins Gemüsefach – aber getrennt, sie geben ein Reifegas ab.' },
    { e: '🍨', n: 'Eiscreme', z: 'gefrier', t: 'Eis gehört natürlich ins Gefrierfach.' },
    { e: '🫛', n: 'Tiefkühlerbsen', z: 'gefrier', t: 'Tiefgekühltes bleibt bei −18 °C lange haltbar.' },
    { e: '🌾', n: 'Müsli', z: 'vorrat', t: 'Müsli kommt in den Vorratsschrank.' },
    { e: '🍫', n: 'Schokolade', z: 'vorrat', t: 'Schokolade lagert im Vorratsschrank.' },
    { e: '🥫', n: 'Konserve (zu)', z: 'vorrat', t: 'Geschlossene Konserven kommen in den Vorratsschrank.' },
    { e: '🥔', n: 'Kartoffeln', z: 'vorrat', t: 'Kartoffeln mögen es dunkel und trocken.' },
    { e: '🧅', n: 'Zwiebeln', z: 'vorrat', t: 'Zwiebeln mögen einen dunklen, trockenen Ort.' },
    { e: '🫒', n: 'Öl', z: 'vorrat', t: 'Öl lagert dunkel und trocken im Vorratsschrank.' },
    { e: '🍞', n: 'Brot', z: 'brot', t: 'Brot kommt in den Brotkasten, damit es nicht austrocknet.' },
    { e: '🥖', n: 'Brötchen', z: 'brot', t: 'Brötchen gehören in den Brotkasten.' },
    { e: '🍌', n: 'Bananen', z: 'obst', t: 'Bananen sind exotisch: hell und bei Zimmertemperatur lagern.' },
    { e: '🍍', n: 'Ananas', z: 'obst', t: 'Ananas mag es hell und bei Zimmertemperatur.' }
  ],
  extraTipp: 'Achtung: Tomaten und Äpfel sollten kühl und für sich allein liegen – sie lassen anderes Obst und Gemüse schneller reifen.',
  mhd: {
    erklaerung: [
      { titel: 'Mindesthaltbarkeitsdatum (MHD)', text: 'Kein Wegwerfdatum, sondern ein Qualitätsdatum: Bis dahin sind Geschmack, Farbe und Konsistenz garantiert – wenn richtig gelagert und ungeöffnet. Danach: sehen, riechen, schmecken. Oft ist es noch gut!' },
      { titel: 'Verbrauchsdatum', text: 'Für leicht verderbliche Lebensmittel wie frischen Fisch, Hackfleisch oder Hähnchen. Ist es abgelaufen: nicht mehr essen! Keime wie Salmonellen können krank machen.' }
    ],
    faelle: [
      { e: '🥣', text: 'Joghurt – das MHD ist seit drei Tagen abgelaufen. Der Becher ist zu.', a: 'pruefen', t: 'MHD ist kein Wegwerfdatum: sehen, riechen, schmecken – oft noch gut.' },
      { e: '🥩', text: 'Hackfleisch – das Verbrauchsdatum war gestern.', a: 'weg', t: 'Verbrauchsdatum abgelaufen: nicht mehr essen!' },
      { e: '🍝', text: 'Nudeln – das MHD ist seit zwei Monaten abgelaufen.', a: 'pruefen', t: 'Trockene Lebensmittel halten oft viel länger. Prüfen!' },
      { e: '🧂', text: 'Salz – auf der Packung steht gar kein Datum.', a: 'essen', t: 'Salz und Zucker brauchen kein MHD, sie halten fast unbegrenzt.' },
      { e: '🍗', text: 'Hähnchen – das Verbrauchsdatum ist abgelaufen, es riecht aber normal.', a: 'weg', t: 'Beim Verbrauchsdatum gilt: abgelaufen ist abgelaufen – Keime riecht man nicht immer.' },
      { e: '🍫', text: 'Schokolade mit einem weißen Belag.', a: 'pruefen', t: 'Der weiße Reif kommt meist von warmer Lagerung – sie ist nicht verdorben.' },
      { e: '🍞', text: 'Brot mit grünen Schimmelflecken.', a: 'weg', t: 'Schimmel breitet sich im ganzen Brot aus – wegwerfen.' },
      { e: '🥖', text: 'Brötchen vom Bäcker ohne Datum.', a: 'essen', t: 'Lose Ware trägt kein MHD. Frisch genießen!' }
    ]
  },
  resteIdeen: ['Aus altem Brot und Tomaten wird ein Brotsalat.', 'Aus Nudeln vom Vortag werden Nudel-Rösti.', 'Reste nach vorne in den Kühlschrank stellen, damit man sie nicht vergisst.', 'Mit Einkaufszettel einkaufen – nur, was man wirklich braucht.'],
  ueberleitung: 'Die Kanalbande hat keinen Kühlschrank – und holt sich Essen aus Containern. Darf man das? Das klärt ihr an der Mülltonne.'
};

// Station „Die Mülltonne“ (Kapitel 8, Stunde 14) – Containern: Pro und Contra
export const TONNE = {
  seite: 'S. 101 f.',
  buchstelle: 'Die Bande plant, sich weggeworfenes Essen aus den Containern der Supermärkte zu holen. Anna findet das weniger riskant als irgendwo einzusteigen.',
  wasIst: 'Beim „Containern“ holen Menschen Lebensmittel aus den Abfallcontainern von Supermärkten. Oft sind sie noch gut – nur das Datum läuft bald ab, die Verpackung ist beschädigt oder das Obst hat eine Delle.',
  frage: 'Sollte Containern erlaubt sein?',
  argumente: [
    { s: 'pro', t: 'Die Lebensmittel sind oft noch völlig in Ordnung.' },
    { s: 'pro', t: 'Weniger Essen landet im Müll – das schont die Umwelt.' },
    { s: 'pro', t: 'Der Supermarkt wollte die Sachen sowieso wegwerfen. Niemandem fehlt etwas.' },
    { s: 'pro', t: 'Menschen mit wenig Geld bekommen so etwas zu essen.' },
    { s: 'pro', t: 'Containern macht auf die Verschwendung aufmerksam.' },
    { s: 'pro', t: 'Für die Herstellung von Essen wurden Wasser, Energie und Arbeit verbraucht – das wäre sonst umsonst.' },
    { s: 'contra', t: 'Man betritt ein fremdes Grundstück ohne Erlaubnis.' },
    { s: 'contra', t: 'Wer einen abgeschlossenen Container aufbricht, beschädigt fremdes Eigentum.' },
    { s: 'contra', t: 'Im Müll können Lebensmittel verdorben oder verschmutzt sein – man kann krank werden.' },
    { s: 'contra', t: 'Der Supermarkt ist verantwortlich, wenn jemandem etwas passiert.' },
    { s: 'contra', t: 'Der Müll gehört noch dem Supermarkt – Wegnehmen kann als Diebstahl gelten.' },
    { s: 'contra', t: 'Es löst das Problem nicht: Besser wäre, wenn gar nicht erst so viel weggeworfen wird.' }
  ],
  rechtslage: [
    'In Deutschland ist Containern bisher meistens nicht erlaubt.',
    'Wer über einen Zaun steigt oder ein Schloss aufbricht, macht sich strafbar.',
    'Gerichte entscheiden aber unterschiedlich – oft werden die Verfahren eingestellt.',
    'Viele Menschen fordern, dass Containern erlaubt wird.',
    'Manche Supermärkte geben übrig gebliebenes Essen freiwillig ab, zum Beispiel an Tafeln oder Foodsharing.'
  ],
  satzanfaenge: [
    'Ich bin dafür, dass Containern erlaubt wird, weil …',
    'Ich bin dagegen, weil …',
    'Ein wichtiges Argument ist, dass …',
    'Außerdem …',
    'Zwar …, aber …',
    'Deshalb finde ich …'
  ],
  meinungen: [
    { id: 'ja', label: 'erlauben', icon: '👍' },
    { id: 'unsicher', label: 'unsicher', icon: '🤷' },
    { id: 'nein', label: 'verbieten', icon: '👎' }
  ],
  ueberleitung: 'Doch die Bande braucht nicht nur Essen – sie will auch Baumaterial besorgen. Wie das ausgeht, erfahrt ihr im Baumarkt.'
};

// Station „Der Baumarkt“ (Kapitel 9–10, Std. 16–17 und Hörverstehen)
export const BAUMARKT = {
  hoertext: { key: 'baumarkt', titel: 'Der Einbruch in den Baumarkt', auftrag: 'Hört genau zu! Ihr braucht die Informationen, um das Codeschloss zu knacken.' },
  code: 'FLOSSBAU',
  fragen: [
    { f: 'Was wartet direkt über dem Kanaldeckel auf die Bande?', a: ['ein knurrender Wachhund', 'ein Wachmann mit Taschenlampe', 'ein Polizeiauto'], s: 'S. 110' },
    { f: 'Tom will den Kanaldeckel auf den Hund fallen lassen. Was sagt Paul?', a: ['Niemals – wir verletzen kein Tier!', 'Gute Idee, aber leise!', 'Lieber Steine werfen.'], s: 'S. 111' },
    { f: 'Wie setzen sie den Hund außer Gefecht?', a: ['Paul legt ihm eine Schlinge aus Karas Gürtel um das Maul.', 'Paul verpasst ihm einen Kinnhaken.', 'Sie binden ihn mit einem Seil fest.'], s: 'S. 114' },
    { f: 'Wie fühlt sich Paul dabei?', a: ['Seine Stimme und seine Finger zittern.', 'Er ist ganz entspannt.', 'Er lacht den Hund aus.'], s: 'S. 114' },
    { f: 'Wer versucht, in das Gebäude zu kommen?', a: ['Leo und Paul', 'die ganze Bande', 'Tom und Ole'], s: 'S. 117' },
    { f: 'Was machen die anderen in der Zeit?', a: ['Sie bringen die Wasserkanister zurück in den Kanal.', 'Sie stehen Schmiere am Eingang.', 'Sie holen Essen aus dem Container.'], s: 'S. 117' },
    { f: 'Warum geht Linus verloren?', a: ['Er wollte schnell noch Töpfe mit Küchenkräutern holen.', 'Er hat sich im Baumarkt verirrt.', 'Er ist eingeschlafen.'], s: 'Kap. 10' },
    { f: 'Wo verstecken sich die Kinder vor der Polizei?', a: ['in einer schmalen Zulaufröhre', 'im Werkzeugregal', 'in einer Holzkiste'], s: 'Kap. 10' }
  ],
  helden: {
    auftrag: 'Paul erzählt später selbst von der Aktion – und übertreibt, um besonders heldenhaft zu wirken. Schreibt Pauls Erzählung in euer Heft. Verwendet viele Adjektive in Steigerungsformen!',
    beispiel: 'Als ich den schweren Kanaldeckel öffnen wollte, sah ich den größten Wachhund der Welt …',
    adjektive: ['schwer', 'groß', 'gefährlich', 'dunkel', 'mutig', 'laut', 'scharf', 'stark', 'schnell', 'gut', 'nah', 'hoch'],
    rueckmeldung: ['Wie hat euch der Text gefallen?', 'Wurden die Adjektive treffend und sinnvoll verwendet?', 'Habt ihr einen Verbesserungstipp?']
  },
  gewissen: {
    frage: 'Paul ist bei der Aktion nicht wohl – aber es geht um Orinokos Leben. Ist der Einbruch in Ordnung?',
    impulse: [
      'Wem gehören die Sachen, die die Bande mitnimmt?',
      'Wer hat am nächsten Morgen den Schaden?',
      'Gibt es einen anderen Weg, an Material für ein Floß zu kommen?',
      'Darf man etwas Verbotenes tun, um ein Tier zu retten?',
      'Wie würdet ihr euch an Pauls Stelle fühlen?'
    ],
    ausblick: 'Merkt euch eure Gedanken: Am Ende schreibt ihr Herrn Stoll vom Baumarkt einen Brief.'
  }
};
