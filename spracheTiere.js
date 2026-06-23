const toggleLanguageBtn = document.getElementById("toggleLanguage");

// Unterstützte Sprachen
const supportedLanguages = ["de", "en"];

// Sprache initial festlegen
function detectInitialLanguage() {
  const saved = localStorage.getItem("language");
  if (saved && supportedLanguages.includes(saved)) return saved;

  const browserLang = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (supportedLanguages.includes(browserLang)) return browserLang;

  return "en";
}
let language = detectInitialLanguage();

// Übersetzungen
const i18n = {
  de: {
    languageLabel: "Language: EN",
    headTop: "Ein Tierpark der modernen Welt",
    startseite: "» Startseite",
    besuch: "» Besuch",
    tiere: "» Tiere & Gehege",
    veranstaltungen: "» Veranstaltungen",
    familie: "» Für Familien & Schulen",
    gondoletta: "» Gondolettasaison",
    artenschutz: "» Artenschutzprojekte",
    gastro: "» Café & Gastronomie",
    newslatter: "» Newsletter abonnieren",
    karriere: "» Karriere",
    barriere: "» Barrierefreiheit",
    kontakt: "Kontakt",
    oeffnung: "Öffnungszeiten",
    wochenzeitEins: "Mo - Fr 09:00 - 19:00 Uhr",
    wochenzeitZwei: "Sa - So 10:00 - 18:00 Uhr",
    fusszeile: "© 2034 Zoo Tierstadt - Alle Rechte vorbehalten. Besuchen Sie uns täglich und erleben Sie die faszinierende Welt der modernen Tiere hautnah.",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    agb: "AGB",
    headMain: "Willkommen in der verrückten Tierwelt - wo Fantasie auf Pfoten wandert!",
    absatzEins: "Tauchen Sie ein in eine bunte Welt, in der Fantasie die Realität sanft umarmt! Hier im Tierstadt Zoo zeigen wir Ihnen Tiere nicht nur, wie sie sind - sondern wie ein Kind sie sieht: voller Neugier, übersprudelnder Phantasie, ungefilterter Freude und unbegrenzter Kreativität. Begleiten Sie uns auf eine Reise durch spielerisch gestaltete Gehege, wo Pinguine spannende Fußballspiele austragen, Elefanten fröhlich Seil springen, Gottesanbeterinnen akrobatisch turnen und Delfine wie feine Gourmets bei stilvollen Unterwasser-Dinners sitzen. Jedes Bild erzählt eine kleine Geschichte - humorvoll, kindlich und mit einem Augenzwinkern für Erwachsene. Entdecken Sie die Tierwelt mit neuen Augen!",
    tierEinsT: "Das schrägste Schachturnier der Tierwelt! Die Äffchen, flink und fokussiert, zucken mit den Ohren und wippen nervös mit den Füßen, während sie über ihren nächsten Zug grübeln. Die Faultiere hingegen - ach, die nehmen es wie immer gelassen. Mit einem sanften Lächeln auf den Lippen starren sie ins Leere, als würde die Zeit in ihrer Welt einfach stehen bleiben. Eine Runde dauert locker einen halben Vormittag, aber hey - wer hat schon Eile, wenn man gerade König und Turm in einem Meisterzug opfern kann?",
    tierZweiT: "Habt Ihr schon von dem Bärenlounge-Club gehört? Wo Eisbären, Braunbären und Schwarzbären gemütlich an der Shisha ziehen. Hier wird nicht gejagt, sondern gechillt: mit kühlen Beats, kuscheligen Decken und dem besten Honig-Tabak der Stadt. Die Bären quatschen über Wolken, träumen von riesigen Beerenfeldern und streiten sich, wer den längsten Rauchring pusten kann. Kein Mensch, kein Stress - nur Bären, die mal so richtig Bären sein dürfen. Willkommen im entspanntesten Gehege des Zoos!",
    tierDreiT: "Im Tierstadt Zoo öffnet das „Le Grand Poisson“ - ein edles Unterwasser-Restaurant, wo Delfine in Anzügen mit Fliege am Tisch speisen und Haie in weißen Schürzen als Kellner durchs Korallenmenü schwimmen. Hier wird Gourmet-Kaviar serviert - mit Algenbrot und Seepferdchen-Butter - und jeder Bissen kommt mit Meerblick. Bestellen Sie das Hausgericht: „Shark Surprise“ - niemand weiß, was drin ist, aber es lächelt zurück!",
    tierVierT: "Bei uns steigt die ultimative Nerd-Session: Eine Bande Eichhörnchen hat sich in ihrer Baumhöhle zur ultimativen Gamer-Zone umgebaut! Mit riesigen Hoodies, blinkenden Konsolen und einer Sammlung von Retro-Spielen zocken sie sich durch Pokémon, Mario Kart und Co. - natürlich mit extra vielen Snacks. Hier wird kein Chip nur gegessen, er wird auch gewonnen. Wer will, kann reingucken - aber nur mit Eintritt in die „Hörnchen Bude“!",
    tierFuenfT: "Die diesjährige Jump Rope Championship steigt - und wer wagt schon zu hüpften? Genau: Elefanten! Mit ihren Rüsseln peitschen sie Schlangen wie Seile durch die Luft, drehen Doppel-Flip-Flops und schlagen Purzelbäume im Galopp. Der Papagei-Kommentator kreischt, Affen johlen, Löwen wippen mit den Ohren, und selbst das Faultier hat für drei Sekunden die Augen offen. Wer gewinnt? Der mit dem coolsten Move: Rüssel-Roll, Schlange-Swing, Bauchklatscher - BÄM! Willst du dabei sein, wenn die Schwerkraft mal wieder Urlaub nimmt?",
    tierSechsT: "Im Tierstadt Zoo läuft die „Baby-Sitter-Show“: Großartige Raubkatzen-Babysitter beobachten fasziniert, wie kleine Kätzchen mit flinken Mäusen spielen. Kein Biss, kein Kratzer - nur staunende Pfoten und sanfte Rüssel. Hier wird nicht gejagt, sondern gelacht: über Purzelbäume, Mäuse-Haarschneiden und Kuschelwettbewerbe. Wer will da noch erwachsen sein? Komm vorbei und lass dich von der niedlichsten Katzengang der Welt verzaubern!",
    tierSiebenT: "Das sportliche Highlight der Saison: Giraffenteams duellieren sich im High-Volley unter freiem Himmel - mit Riesensprüngen, Nacken-Pass und Kopfbällen à la Giraffenpower! Umgeben von jubelnden Tieren aus ganz Afrika, tobt das Match am Rande der Savanne, wo Nashörner als Schiedsrichter fungieren und Erdmännchen die Seitenlinien bewachen. Wer gewinnt? Das Team mit den längsten Beinen oder das mit dem besten Teamspirit? Eins ist sicher: Hier wird jeder Punkt gefeiert - und wer verliert, darf danach auf dem Rücken der Gegner nach Hause reiten!",
    tierAchtT: "Die Spannung steigt: Die Gottesanbeter-Elite trainiert hart für die bevorstehenden Turnmeisterschaften! Mit akrobatischen Dehnübungen, blitzschnellen Fangarm-Schlägen und perfekten Balance-Posen bereiten sich die grünen Athleten vor - unterstützt von ihrem legendären Trainer, einem vielfachen Nationalsieger (und selbst eine Gottesanbeterin mit Karate-Grad). Wer wird die Jury mit Eleganz und Präzision überzeugen? Kommen Sie vorbei und erleben Sie, wie aus einer Lauerjägerin ein Turnstar wird!",
    tierNeunT: "Beim wöchentlichen Great Animal Derby geben Pferde, Kamele, Hirsche und Elche alles - Hufe donnern, Geweihe funkeln, und die Wetten laufen heiß!  Wer sprintet als Erster über die Ziellinie? Das flinke Pony mit Glitzerzaum? Das stoische Kamel mit Sonnenbrille? Oder doch der Elch mit den längsten Beinen der Liga? Die gesamte Tierwelt fiebert mit - und du auch, wenn du kommst!",
    tierZehnT: "Der jährliche Antarctic Cup steht wieder an! Pinguine in glänzenden Trikots duellieren sich im Fußball - und als Ball dient ein aufgeblasener, quietschbunter Kugelfisch, der bei jedem Schuss kurz „Plopp!“ macht. Umgeben von jubelnden Zuschauern aus Haien, Delfinen, Seelöwen und neugierigen Quallen wird hier unter Wasser Geschichte geschrieben. Wer gewinnt? Das Team mit den besten Dribbling-Techniken oder das mit dem glücklichen Pinguin-Torhüter? Komm vorbei - und halte die Flossen bereit für den Jubel!",
    tierElfT: "Im Tierstadt Zoo öffnet die „Schweine-Gymnasium“-Filiale: Ein fein gekleideter Wolf mit Brille und Aktenkoffer erklärt an der Tafel, wie man mit aerodynamischer Perfektion, Windkraftberechnung und Druckwellenlehre ein Häuschen effizient umpustet. Die jungen Schweinchen notieren fleißig - wer weiß, wann man das im echten Leben mal braucht? Ob Physikunterricht oder Baustellen-Praktikum: Hier wird gründlich gebaut… und noch gründlicher geblasen!",
    tierZwoelfT: "Hier öffnet sich die Tür zum verrücktesten Terrarium der Welt: Die Spider Skate Club Arena! In einem Labyrinth aus miteinander verbundenen Glaskästen düsen Spinnen auf winzigen Rollschuhen über gespannte Spinnennetze, ziehen Slides, machen Handstand-Loops und checken sich gegenseitig aus - ihr Motto: „Wer zuerst kommt, webt zuerst!“ Jede Spinne trägt ihr eigenes Logo und der Club-Chef, ein grün glitzernder Tarantel-Captain, erlaubt keinen Zutritt für Außenstehende. Komm vorbei, klopf an die Scheibe - aber wehe, du willst reinkommen!",
    tierDreizehnT: "Der große Filmabend ist eröffnet: Im Urwald der Sofakissen hocken Papagei, Adler, Falke und sogar der grummelige Geier gemütlich rum, Maiskörner knabbernd wie im Kino - und glotzen eine Doku über Mäuse! Ja, ihr lest richtig: Raubvögel bei Maus-TV. Kein Fliegen, kein Kreischen, nur Popcorn-Pickerei und gelegentlich ein „Pst, leiser!“ aus dem Federkleid. Wer hätte gedacht, dass der Zoo auch flauschig, faul und fernsehverrückt sein kann? Hereinspaziert - das wilde Leben ist heute zum Kuscheln!",
    tierVierzehnT: "Willkommen im „Goatie Fresh, Goatie Barber Saloon“, wo die Ziegen die Klingen schwingen und Frisuren zaubern, vor denen sogar der Wind Respekt hat! Hier wird nicht gemeckert - hier wird gestylt! Mit Meißelpräzision formen sie Hörner zu High-Fades, locken Wolken zu Vokuhilas und föhnen Träume in jedes Fell. Selbst die Frösche hüpfen regelmäßig rein - quietschvergnügt mit Pomade-Perücke und Gelfröschchen-Look. Wer will, kann mitgezählt werden - Hauptsache, man lässt sich nicht die Hörner abschneiden! Geile Ziegen, geile Frisuren - hereinspaziert, wer haarig ist!",
  },
  en: {
    languageLabel: "Sprache: DE",
    headTop: "A Modern World's Animal Park",
    startseite: "» Homepage",
    besuch: "» Visit us",
    tiere: "» Animals & Enclosures",
    veranstaltungen: "» Events",
    familie: "» For Families & Schools",
    gondoletta: "» Gondola Season",
    artenschutz: "» Conservation Projects",
    gastro: "» Café & Gastronomy",
    newslatter: "» Subscribe to Newsletter",
    karriere: "» Careers",
    barriere: "» Accessibility",
    kontakt: "Contact",
    oeffnung: "Opening hours",
    wochenzeitEins: "Mon - Fri 09:00 - 19:00",
    wochenzeitZwei: "Sat - Sun 10:00 - 18:00",
    fusszeile: "© 2034 Zoo Tierstadt - All rights reserved. Visit us daily and experience the fascinating world of modern animals up close.",
    impressum: "Imprint",
    datenschutz: "Privacy Policy",
    agb: "GTCs",
    headMain: "Welcome to the Crazy Animal World - Where Imagination Walks on Paws!",
    absatzEins: "Dive into a colorful world where imagination gently embraces reality! Here at Tierstadt Zoo, we don't just show you animals as they are - but how a child sees them: full of curiosity, overflowing with fantasy, unfiltered joy, and endless creativity. Join us on a journey through playfully designed enclosures, where penguins play exciting football matches, elephants joyfully jump rope, praying mantises perform acrobatics, and dolphins dine like fine gourmets at elegant underwater dinners. Each image tells a little story - humorous, childlike, and with a wink for adults. Discover the animal world with new eyes!",
    tierEinsT: "The quirkiest chess tournament in the animal kingdom! The monkeys, quick and focused, twitch their ears and nervously tap their feet while pondering their next move. The sloths, on the other hand - ah, they take it as always in stride. With a gentle smile on their lips, they stare into the void as if time in their world has simply stopped. A single game easily lasts half a morning, but hey - who's in a hurry when you're about to sacrifice king and rook in a masterstroke?",
    tierZweiT: "Have you heard about the Bear Lounge Club? Where polar bears, brown bears, and black bears comfortably puff on shishas. Here, no hunting - just chilling: with cool beats, cozy blankets, and the finest honey-flavored tobacco in town. The bears chat about clouds, dream of vast berry fields, and argue over who can blow the longest smoke ring. No humans, no stress - just bears being bears. Welcome to the zoo’s most relaxed enclosure!",
    tierDreiT: "At Tierstadt Zoo, 'Le Grand Poisson' opens - an elegant underwater restaurant where dolphins in suits and bowties dine at tables, and sharks in white aprons swim through the coral menu as waiters. Gourmet caviar is served - with seaweed bread and seahorse butter - and every bite comes with an ocean view. Order the house specialty: 'Shark Surprise' - nobody knows what's inside, but it smiles back!",
    tierVierT: "Here, the ultimate nerd session is happening: a gang of squirrels has transformed their tree hollow into the ultimate gaming zone! With oversized hoodies, blinking consoles, and a collection of retro games, they're playing their way through Pokémon, Mario Kart, and more - of course with plenty of snacks. Here, no chip is just eaten - it's also won. You can watch - but only with admission to the 'Squirrel Shack'!",
    tierFuenfT: "This year's Ultimate Jump Rope Championship is here - and who dares to hop? Exactly: elephants! With their trunks, they whip snake-like ropes through the air, perform double backflips, and somersault at full gallop. The parrot commentator screeches, monkeys cheer, lions twitch their ears, and even the sloth opens its eyes for three seconds. Who wins? The one with the coolest move: trunk roll, snake swing, belly flop - BAM! Do you want to be there when gravity takes another vacation?",
    tierSechsT: "At Tierstadt Zoo, the 'Baby-Sitter Show' is on: magnificent big cat babysitters watch in fascination as little kittens play with nimble mice. No bites, no scratches - just amazed paws and gentle trunks. Here, no hunting - only laughter: over somersaults, mouse haircuts, and cuddle contests. Who still wants to grow up? Come by and let yourself be enchanted by the cutest kitten gang in the world!",
    tierSiebenT: "The season's sporting highlight: giraffe teams duel in High-Volley under the open sky - with giant leaps, neck passes, and powerful headbutts! Surrounded by cheering animals from across Africa, the match rages at the edge of the savanna, where rhinos act as referees and meerkats guard the sidelines. Who wins? The team with the longest legs or the one with the best team spirit? One thing is certain: every point is celebrated - and the loser gets to ride home on the winner’s back!",   
    tierAchtT: "The tension rises: The mantis elite is training hard for the upcoming gymnastics championships! With acrobatic stretching exercises, lightning-fast strike movements, and perfect balance poses, the green athletes prepare - guided by their legendary coach, a multiple national champion (and a praying mantis with a black belt in karate). Who will impress the judges with elegance and precision? Come by and witness how a stealth hunter becomes a gymnastics star!",
    tierNeunT: "At the weekly Great Animal Derby, horses, camels, deer, and moose give it their all - hooves thunder, antlers sparkle, and bets run high! Who sprints across the finish line first? The flashy pony with glitter reins? The stoic camel with sunglasses? Or the moose with the longest legs in the league? The entire animal world is on edge - and so will you be, when you come!",
    tierZehnT: "The annual Antarctic Cup is here again! Penguins in shiny jerseys face off in soccer - with an inflated, squeaky-bright pufferfish as the ball, making a quick 'Plopp!' with every kick. Surrounded by cheering fans of sharks, dolphins, seals, and curious jellyfish, history is being made underwater. Who wins? The team with the best dribbling skills or the one with the lucky penguin goalkeeper? Come by - and get your flippers ready for the celebration!",
    tierElfT: "At Tierstadt Zoo, the 'Pig Grammar School' opens its doors: A well-dressed wolf with glasses and a briefcase explains at the blackboard how to efficiently blow down a house using aerodynamic perfection, wind power calculations, and shockwave theory. The little piglets take diligent notes - who knows when you might need this in real life? Whether physics class or construction internship: Here, houses are built thoroughly… and blown down even more thoroughly!",
    tierZwoelfT: "Here, the door opens to the world's craziest terrarium: The Spider Skate Club Arena! In a labyrinth of interconnected glass cases, spiders zoom on tiny roller skates across stretched webs, pull slides, perform handstand loops, and check each other out - their motto: 'First come, first weave!' Each spider wears its own logo, and the club boss, a glittering green tarantula captain, allows no outsiders in. Come by, knock on the glass - but woe to you if you try to get in!",
    tierDreizehnT: "The big movie night is open: In the jungle of sofa cushions, parrots, eagles, falcons, and even the grumpy vulture lounge comfortably, nibbling corn kernels like at the cinema - and watching a documentary about mice! Yes, you read that right: birds of prey watching mouse TV. No flying, no screeching, just popcorn pecking and the occasional 'Psst, shh!' from the feathers. Who would have thought the zoo could also be cozy, lazy, and TV-obsessed? Step right in - the wild life is for cuddling today!",
    tierVierzehnT: "Welcome to 'Goatie Fresh, Goatie Barber Saloon,' where goats wield the clippers and create hairstyles that even the wind respects! Here, no bleating - only styling! With chisel-like precision, they shape horns into high fades, turn fluff into mohawks, and blow-dry dreams into every coat. Even frogs hop in regularly - squeaking with joy in pomade wigs and gel-frog looks. Anyone can join in - just don’t let them cut off your horns! Cool goats, cool hair - step right in, if you're hairy!",   
  }
};

// Statische Texte aktualisieren: alle Elemente mit data-i18n
function updateStaticTexts() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[language][key]) {
      el.textContent = i18n[language][key];
    }
  });
}

// Sprache umschalten
toggleLanguageBtn.addEventListener("click", () => {
  language = language === "de" ? "en" : "de";
  localStorage.setItem("language", language);
  updateStaticTexts();
});

// Initiale Texte beim Laden setzen
document.addEventListener("DOMContentLoaded", () => {
  updateStaticTexts();
});   