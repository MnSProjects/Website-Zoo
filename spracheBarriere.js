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
    headMain: "Barrierefreiheit im Tierstadt Zoo",
    absatzEins: "Der Tierstadt Zoo ist für alle Besucher zugänglich und bemüht sich um eine möglichst barrierefreie Gestaltung des gesamten Geländes.",
    headEins: "Zugänglichkeit",
    aufzaehlungEins: "Die Hauptwege sind befestigt, weitgehend eben und mit einer maximalen Steigung von 6 % angelegt.",
    aufzaehlungZwei: "Stufen werden durch Rampen oder Aufzüge ersetzt (z. B. im Menschenafengehege und im Streichelzoo).",
    aufzaehlungDrei: "Aussichtsplattformen und Tierhäuser sind in der Regel barrierefrei erreichbar. Ausnahmen (z. B. historische Gebäude) werden im Zooplan gekennzeichnet.",
    aufzaehlungVier: "Bodentiefe Glasscheiben ermöglichen auch im Sitzen einen freien Blick in die Gehege.",
    headZwei: "Service-Angebote",
    aufzaehlungFuenf: "Rollstuhlverleih: An der Kasse können Rollstühle gegen 20 € Pfand ausgeliehen werden.",
    aufzaehlungSechs: "Behindertenparkplätze: Direkt am Haupteingang stehen mehrere gekennzeichnete Parkplätze zur Verfügung.",
    aufzaehlungSieben: "Toiletten: Barrierefreie WCs befinden sich am Eingang, im Café „Savanne“ und im Zoocafé.",
    aufzaehlungAcht: "Begleitpersonen: Menschen mit Schwerbehindertenausweis und Merkzeichen „B“ zahlen ermäßigt; die Begleitperson erhält freien Eintritt.",
    aufzaehlungNeun: "Assistenzhunde: Assistenzhunde sind im gesamten Zoo willkommen und dürfen alle Bereiche betreten.",
    headDrei: "Weitere Angebote",
    aufzaehlungZehn: "Infotafeln mit großen Schriftzeichen und Piktogrammen",
    aufzaehlungElf: "Leichte Sprache bei ausgewählten Informationstafeln",
    aufzaehlungZwoelf: "Führungen für Menschen mit Seh- oder Hörbehinderung auf Anfrage",
    aufzaehlungDreizehn: "Taststationen und Sinnespfade im Naturerlebnisbereich",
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
    headMain: "Accessibility at Tierstadt Zoo",
    absatzEins: "Tierstadt Zoo is accessible to all visitors and strives to make the entire premises as barrier-free as possible.",
    headEins: "Accessibility",
    aufzaehlungEins: "Main pathways are paved, largely level, and have a maximum slope of 6%.",
    aufzaehlungZwei: "Steps are replaced by ramps or elevators (e.g., in the primate enclosure and petting zoo).",
    aufzaehlungDrei: "Viewing platforms and animal houses are generally accessible. Exceptions (e.g., historic buildings) are marked on the zoo map.",
    aufzaehlungVier: "Floor-to-ceiling glass panels allow unobstructed views into enclosures, even when seated.",
    headZwei: "Service Offerings",
    aufzaehlungFuenf: "Wheelchair rental: Wheelchairs are available for loan at the ticket counter for a 20 € deposit.",
    aufzaehlungSechs: "Disabled parking: Several designated parking spaces are available directly at the main entrance.",
    aufzaehlungSieben: "Toilets: Accessible restrooms are located at the entrance, Café „Savanne“, and Zoocafé.",
    aufzaehlungAcht: "Companion guests: Visitors with a disability ID card showing the „B“ endorsement receive discounted admission; one accompanying person enters free of charge.",
    aufzaehlungNeun: "Assistance dogs: Assistance dogs are welcome throughout the zoo and may access all areas.",
    headDrei: "Additional Offers",
    aufzaehlungZehn: "Information boards with large print and pictograms",
    aufzaehlungElf: "Easy-to-read language on selected information panels",
    aufzaehlungZwoelf: "Guided tours for visitors with visual or hearing impairments upon request",
    aufzaehlungDreizehn: "Tactile stations and sensory trails in the nature experience area",   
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