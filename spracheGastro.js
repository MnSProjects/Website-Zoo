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
    headZwei: "Kulinarik mitten in der Tierwelt",
    headDrei: "Unser Angebot",
    headVier: "Zur Speisekarte",
    absatzEins: "Machen Sie eine Pause zwischen Ihren Entdeckungstouren und genießen Sie bei uns eine vielfältige Auswahl an Speisen und Getränken. Unser Café bietet den perfekten Rückzugsort für Jung und Alt - mit Blick aufs Tierleben und in entspannter Atmosphäre",
    absatzZwei: "Die komplette Speisekarte mit allen Gerichten und Getränken finden Sie direkt hier, aktuell, übersichtlich und für alle Altersgruppen geeignet.",
    satzEins: "Snacks & Vorspeisen: Frische Salate, Brötchenvariationen, Pommes und mehr.",
    satzZwei: "Hauptgerichte: Deutsche Klassiker, afrikanische Aromen und südamerikanische Spezialitäten - für jeden Geschmack etwas dabei.",
    satzDrei: "Getränke: Kaffee, Softdrinks, frische Säfte, heiße Schokolade sowie alkoholische Getränke für Erwachsene.",
    satzVier: "Für die Kleinen: Kinderteller, Eis und süße Überraschungen."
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
    headZwei: "Culinary Experience in the Heart of the Animal World",
    headDrei: "Our Offer",
    headVier: "To the Menu",
    absatzEins: "Take a break between your explorations and enjoy a diverse selection of food and drinks with us. Our café offers the perfect retreat for young and old alike - offering views of the animal world and a relaxed atmosphere",
    absatzZwei: "The complete menu with all dishes and drinks is available here - up to date, clearly presented and suitable for all age groups.",
    satzEins: "Snacks & Appetizers: Fresh salads, a variety of sandwiches, fries, and more.",
    satzZwei: "Main Dishes: German classics, African flavors and South American specialties - something for every taste.",
    satzDrei: "Beverages: Coffee, soft drinks, fresh juices, hot chocolate and alcoholic drinks for adults.",
    satzVier: "For Children: Kids' meals, ice cream and sweet surprises."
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