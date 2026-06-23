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
    headMain: "Veranstaltungen im Tierstadt Zoo",
    absatzEins: "Der Tierstadt Zoo bietet ein vielfältiges Veranstaltungsprogramm für Besucher jeden Alters - von Führungen und Aktionstagen bis hin zu Ferienprogrammen und besonderen Erlebnissen.",
    headEins: "Tägliche Highlights",
    aufzaehlungEins: "Kommentierte Fütterungen",
    absatzZwei: "Beobachten Sie unsere Tierpfleger bei der Arbeit: Pinguine, Seehunde, Löwen und Affen werden täglich zu festen Zeiten gefüttert. Die Pfleger geben spannende Einblicke in die Ernährung, Verhaltensweisen und Artenschutzmaßnahmen.",
    absatzDrei: "Täglich um 11:00 Uhr (Seehunde), 14:30 Uhr (Pinguine), 15:30 Uhr (Löwen)",
    aufzaehlungZwei: "Zoorundgänge & Info-Führungen",
    absatzVier: "Lernen Sie den Zoo aus nächster Nähe kennen - mit Themenführungen wie „Lebensraum Savanne“, „Geheimnisvolle Dschungelwelt“ oder „Nachtaktive Tiere“.",
    absatzFuenf: "Dauer: ca. 90-120 Min., Treffpunkt: Haupteingang, Anmeldung online/telefonisch erforderlich",
    headZwei: "Spezialveranstaltungen",
    aufzaehlungDrei: "Frühstück mit den Gorillas",
    absatzSechs: "Ein exklusives Erlebnis für Erwachsene: Genießen Sie ein Frühstück im Blick auf die Gorillawelt.",
    absatzSieben: "Termine: Samstag & Sonntag im Monat, Anmeldung an der Kasse",
    aufzaehlungVier: "Zoo by Night - Abendführungen",
    absatzAcht: "Entdecken Sie den Zoo in der Dämmerung: erleben Sie, wie sich die Tiere auf die Nacht vorbereiten.",
    absatzNeun: "Jeden letzten Mittwoch im Monat, ab 18:00 Uhr",
    aufzaehlungFuenf: "Cosplay im Zoo",
    absatzZehn: "Kostümierte Besucher sind herzlich willkommen! Fototouren, Fan-Treffen und tierische Überraschungen.",
    absatzElf: "Einmal jährlich im Juni",
    headDrei: "Saisonale & jährliche Events",
    aufzaehlungSechs: "Osterfest im Zoo",
    absatzZwoelf: "Bastelstationen, Oster-Rallye und eine spezielle Fütterung mit Osterhasen-Versteckspiel für Kinder.",
    absatzDreizehn: "Jedes Jahr in der Osterwoche",
    aufzaehlungSieben: "Sommerferienprogramm „Tierisch gut“",
    absatzVierzehn: "Für Kinder von 6-12 Jahren: Tägliche Workshops zu Tierpflege, Artenschutz und Naturerlebnis.",
    absatzFuenfzehn: "In den Sommerferien, Anmeldung erforderlich",
    aufzaehlungAcht: "Tag der offenen Tür - „Blick hinter die Kulissen“",
    absatzSechzehn: "Erleben Sie den Arbeitsalltag der Tierpfleger: von der Futterküche bis zum Tierarzt.",
    absatzSiebzehn: "Einmal jährlich im Herbst",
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
    headMain: "Events at Tierstadt Zoo",
    absatzEins: "Tierstadt Zoo offers a diverse event program for visitors of all ages – from guided tours and action days to holiday programs and special experiences.",
    headEins: "Daily Highlights",
    aufzaehlungEins: "Commentated Feedings",
    absatzZwei: "Watch our animal keepers in action: seals, penguins, lions, and apes are fed at scheduled times each day. Keepers provide fascinating insights into animal diets, behaviors, and conservation efforts.",
    absatzDrei: "Daily at 11:00 a.m. (seals), 2:30 p.m. (penguins), 3:30 p.m. (lions)",
    aufzaehlungZwei: "Zoo Tours & Info Walks",
    absatzVier: "Get to know the zoo up close with themed tours such as 'Savanna Habitat', 'Mysterious Jungle World', or 'Nocturnal Animals'.",
    absatzFuenf: "Duration: approx. 90-120 min, Meeting point: Main entrance, Registration required online/by phone",
    headZwei: "Special Events",
    aufzaehlungDrei: "Breakfast with the Gorillas",
    absatzSechs: "An exclusive experience for adults: enjoy breakfast with a view of the gorilla enclosure.",
    absatzSieben: "Dates: Saturdays and Sundays each month, registration at the ticket counter",
    aufzaehlungVier: "Zoo by Night - Evening Tours",
    absatzAcht: "Discover the zoo at dusk: experience how animals prepare for the night.",
    absatzNeun: "Last Wednesday of every month, starting at 6:00 p.m.",
    aufzaehlungFuenf: "Cosplay in the Zoo",
    absatzZehn: "Costumed visitors are warmly welcome! Photo tours, fan meetups, and animal-themed surprises.",
    absatzElf: "Once annually in June",
    headDrei: "Seasonal & Annual Events",
    aufzaehlungSechs: "Easter Festival at the Zoo",
    absatzZwoelf: "Craft stations, Easter scavenger hunt, and a special feeding event with an Easter bunny hide-and-seek game for children.",
    absatzDreizehn: "Each year during Easter week",
    aufzaehlungSieben: "Summer Holiday Program 'Wildly Great'",
    absatzVierzehn: "For children aged 6-12: daily workshops on animal care, species conservation, and nature experiences.",
    absatzFuenfzehn: "During summer holidays, registration required",
    aufzaehlungAcht: "Open House Day - 'Behind the Scenes'",
    absatzSechzehn: "Experience a day in the life of zookeepers: from the kitchen to the veterinary clinic.",
    absatzSiebzehn: "Once annually in autumn",   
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