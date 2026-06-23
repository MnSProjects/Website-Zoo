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
    headMain: "Gondolettasaison im Tierstadt Zoo",
    absatzEins: "Erleben Sie den Zoo aus einer ganz neuen Perspektive! Unsere Gondoletta ist eine geruhsame Wasserbahn, bei der kleine, überdachte Boote lautlos über den Zoo-See gleiten - ideal für Familien und alle, die den Alltag hinter sich lassen möchten.",
    headEins: "Saisonzeit 2026",
    absatzZwei: "Die Gondolettasaison startet pünktlich zu Ostern am 3.  April und läuft bis Mitte Oktober.  Die Boote sind täglich von 11:00 bis 18:00 Uhr in Betrieb und an Wochenenden von 11:00 bis 17:00 Uhr.",
    headZwei: "Fahrtinfos",
    aufzaehlungEins: "Fahrtdauer: ca. 80 Minuten + 10 Minuten Unterbrechung",
    aufzaehlungZwei: "Strecke: Über den Stadtgarten- und Schwanensee, vorbei an Tiergehegen mit Elefanten, Pelikanen, Enten und Karpfen",
    aufzaehlungDrei: "Kapazität: 4-12 Personen pro Boot",
    headDrei: "Besonderheiten",
    aufzaehlungVier: "Die Boote werden von einem unter Wasser geführten Seil gezogen - umweltfreundlich und geräuschlos",
    aufzaehlungFuenf: "Auch bei leichtem Regen in Betrieb (Boote sind überdacht)",
    aufzaehlungSechs: "Rollstuhlgerechte Boote auf Anfrage verfügbar",
    headVier: "Anreise & Tickets",
    absatzDrei: "Die Einstiegsstationen befinden sich an der Nord- und Süd-Kasse des Zoos. Tickets erhalten Sie direkt vor Ort. Gruppen ab 10 Personen können ihre Fahrt vorab telefonisch oder online reservieren.",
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
    headMain: "Gondola Season at Tierstadt Zoo",
    absatzEins: "Experience the zoo from a whole new perspective! Our gondola is a peaceful water ride where small, covered boats glide silently across the zoo lake - perfect for families and anyone looking to leave everyday life behind.",
    headEins: "Season 2026",
    absatzZwei: "The gondola season starts punctually at Easter on April 3 and runs until mid-October. Boats operate daily from 11:00 a.m. to 6:00 p.m., and on weekends from 11:00 a.m. to 5:00 p.m.",
    headZwei: "Ride Information",
    aufzaehlungEins: "Ride duration: approx. 80 minutes + 10 minutes break",
    aufzaehlungZwei: "Route: Across the Stadtgarten and Schwanensee lakes, passing animal enclosures with elephants, pelicans, ducks, and carp",
    aufzaehlungDrei: "Capacity: 4-12 persons per boat",
    headDrei: "Special Features",
    aufzaehlungVier: "Boats are pulled by an underwater cable system - environmentally friendly and silent",
    aufzaehlungFuenf: "Operational even in light rain (boats are covered)",
    aufzaehlungSechs: "Wheelchair-accessible boats available upon request",
    headVier: "Getting There & Tickets",
    absatzDrei: "Boarding stations are located at the north and south ticket offices of the zoo. Tickets are available on site. Groups of 10 or more can reserve their ride in advance by phone or online.",   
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