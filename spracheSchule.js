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
    headMain: "Familien & Schulen im Tierstadt Zoo",
    absatzEins: "Der Tierstadt Zoo ist ein lebendiges Klassenzimmer und ein spannendes Ausflugsziel für Familien. Wir bieten vielfältige, altersgerechte Angebote für Schulklassen, Kitas und Familienbesuche.",
    headEins: "Für Schulen & Kitas",
    aufzaehlungEins: "Zoorundgänge für Schulklassen",
    absatzZwei: "Lehrplanbezogene Führungen für Grund- und weiterführende Schulen zu Themen wie Lebensräume, Tierklassen, Ernährung und Artenschutz. Dauer: ca. 90-120 Minuten.",
    absatzDrei: "Beispiele: „Von der Savanne bis zum Regenwald“, „Warum ist der Regenwald wichtig?“, „Tiere im Winter“",
    aufzaehlungZwei: "Projekttage & Workshops",
    absatzVier: "Ganztägige Angebote mit praktischen Stationen: Tierverhalten beobachten, Enrichment basteln, Futter zubereiten, Zoologische Experimente. Ideal für Biologieunterricht oder BNE-Projekte.",
    aufzaehlungDrei: "Kostenlose Materialien für den Unterricht",
    absatzFuenf: "Downloadbare Arbeitsblätter, Quizze und Rallyes zu verschiedenen Tierarten und Themen. Perfekt zur Vorbereitung oder Vertiefung nach dem Zoobesuch.",
    aufzaehlungVier: "Ermäßigter Gruppeneintritt",
    absatzSechs: "Schulen und Kitas erhalten ermäßigten Eintritt. Eine Begleitperson pro 10 Kinder hat freien Zutritt.",
    aufzaehlungFuenf: "Anmeldung",
    absatzSieben: "Buchungen für Führungen und Projekttage bitte mindestens 4 Wochen im Voraus über unser Online-Formular. ",
    headZwei: "Für Familien",
    aufzaehlungSechs: "Familienführungen & Aktionstage",
    absatzAcht: "Gemeinsame Entdeckungstouren für Eltern und Kinder, z. B. „Spurensuche im Zoo“ oder „Zoo-Rallye für kleine Forscher“. Termine finden Sie im Veranstaltungskalender.",
    aufzaehlungSieben: "Kindergeburtstage im Zoo",
    absatzNeun: "Ein unvergessliches Erlebnis: Mit Tierfütterung, Rallye und Geburtstagsüberraschung. Für Kinder ab 6 Jahren. Buchbar nach Anfrage.",
    aufzaehlungAcht: "Ferienprogramm „Zoo-Entdecker“",
    absatzZehn: "In den Schulferien bieten wir wöchentliche Workshops für Kinder an: Basteln, Spielen, Tiere beobachten und viel Wissenswertes aus der Tierwelt.",
    aufzaehlungNeun: "Barrierefreie Angebote",
    absatzElf: "Familien mit Kindern mit besonderen Bedürfnissen sind herzlich willkommen. Auf Anfrage organisieren wir barrierefreie Führungen und Angebote.",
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
    headMain: "Families & Schools at Tierstadt Zoo",
    absatzEins: "Tierstadt Zoo is a living classroom and an exciting day-trip destination for families. We offer a wide range of age-appropriate programs for school classes, kindergartens, and family visits.",
    headEins: "For Schools & Kindergartens",
    aufzaehlungEins: "Guided Zoo Tours for School Classes",
    absatzZwei: "Curriculum-based guided tours for primary and secondary schools on topics such as habitats, animal classes, nutrition, and species conservation. Duration: approx. 90–120 minutes.",
    absatzDrei: "Examples: 'From Savanna to Rainforest', 'Why is the Rainforest Important?', 'Animals in Winter'",
    aufzaehlungZwei: "Project Days & Workshops",
    absatzVier: "Full-day programs with practical stations: observing animal behavior, crafting enrichment items, preparing food, and conducting zoological experiments. Ideal for biology classes or Education for Sustainable Development (ESD) projects.",
    aufzaehlungDrei: "Free Teaching Materials",
    absatzFuenf: "Downloadable worksheets, quizzes, and scavenger hunts on various animal species and topics. Perfect for preparing before or deepening knowledge after a zoo visit.",
    aufzaehlungVier: "Reduced Group Admission",
    absatzSechs: "Schools and kindergartens receive discounted admission. One accompanying adult per 10 children enters free of charge.",
    aufzaehlungFuenf: "Registration",
    absatzSieben: "Bookings for tours and project days must be made at least 4 weeks in advance via our online form.",
    headZwei: "For Families",
    aufzaehlungSechs: "Family Tours & Activity Days",
    absatzAcht: "Joint discovery tours for parents and children, such as 'Tracking Animals in the Zoo' or 'Zoo Scavenger Hunt for Little Explorers'. Dates are listed in the event calendar.",
    aufzaehlungSieben: "Children's Birthday Parties at the Zoo",
    absatzNeun: "An unforgettable experience: includes animal feeding, scavenger hunt, and birthday surprise. For children aged 6 and above. Bookable upon request.",
    aufzaehlungAcht: "Holiday Program 'Zoo Explorers'",
    absatzZehn: "During school holidays, we offer weekly workshops for children: crafting, games, observing animals, and learning fascinating facts about the animal kingdom.",
    aufzaehlungNeun: "Accessible Programs",
    absatzElf: "Families with children with special needs are warmly welcome. Upon request, we organize barrier-free tours and activities.",   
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