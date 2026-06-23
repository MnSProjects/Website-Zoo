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
    headMain: "Besuchen Sie uns noch heute!",
    shoplink: "» Hier gehts zum Online-Ticketverkauf.",
    headTag: "Tagestickets",
    tagKat: "Kategorie",
    tagPr: "Preise",
    tagErw: "Erwachsene",
    tagKin: "Kinder (4-15 Jahre)",
    tagKindU: "Kinder unter 4 Jahren",
    tagKindUPr: "kostenlos",
    tagErm: "Ermäßigt (Senioren ab 65, Schüler, Studenten, Schwerbehinderte)",
    tagFam: "Familienticket (2 Erwachsene + bis zu 4 Kinder)",
    headGrp: "Gruppentickets (ab 10 Personen)",
    grpKat: "Kategorie",
    grpPr: "Preise",
    grpErw: "Erwachsene",
    grpKin: "Kinder",
    grpSchule: "Schulklassen",
    grpSchulePr: "1 kostenlose Begleitperson pro 10 Kinder",
    grpAqua: "Aufpreis Aquarium",
    grpGond: "Aufpreis Gondoletta*",
    grpAquaGond: "Aufpreis Aquarium + Gondoletta*",
    headKombi: "Kombitickets",
    kombiKat: "Kategorie",
    kombiPr: "Preise",
    kombiErw: "Erwachsene (Aquarium + Gondoletta*)",
    kombiKin: "Kinder (Aquarium + Gondoletta*)",
    kombiErm: "Ermäßigt (Aquarium + Gondoletta*)",
    kombiFam: "Familie (Aquarium + Gondoletta*)",
    headJahr: "Jahreskarten",
    jahrKat: "Kategorie",
    jahrPr: "Preise",
    jahrErw: "Erwachsene",
    jahrKin: "Kinder",
    jahrErm: "Ermäßigt",
    jahrFam: "Familie",
    jahrKErw: "Kombi-Erwachsene (Aquarium + Gondoletta*)",
    jahrKKin: "Kombi-Kinder (Aquarium + Gondoletta*)",
    jahrKErm: "Kombi-Ermäßigt (Aquarium + Gondoletta*)",
    jahrKFam: "Kombi-Familie (Aquarium + Gondoletta*)",
    headServ: "Service & Hinweise",
    servKat: "Kategorie",
    servPr: "Preise",
    servAqua: "Aquarium pro Person",
    servGond: "Gondoletta* pro Person",
    servfueh: "Führungen pro Gruppe (online/telefonisch buchbar)",
    absatzEins: "*Gondoletta nur während der Saison verfügbar."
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
    headMain: "Visit us today!",
    shoplink: "» Go to online ticket sales.",
    headTag: "Day Tickets",
    tagKat: "Category",
    tagPr: "Prices",
    tagErw: "Adults",
    tagKin: "Children (4-15 years)",
    tagKindU: "Children under 4 years",
    tagKindUPr: "free",
    tagErm: "Reduced (seniors from 65, pupils, students, disabled persons)",
    tagFam: "Family ticket (2 adults + up to 4 children)",
    headGrp: "Group Tickets (from 10 persons)",
    grpKat: "Category",
    grpPr: "Prices",
    grpErw: "Adults",
    grpKin: "Children",
    grpSchule: "School classes",
    grpSchulePr: "1 free companion per 10 children",
    grpAqua: "Aquarium surcharge",
    grpGond: "Gondoletta* surcharge",
    grpAquaGond: "Aquarium + Gondoletta* surcharge",
    headKombi: "Combination Tickets",
    kombiKat: "Category",
    kombiPr: "Prices",
    kombiErw: "Adults (Aquarium + Gondoletta*)",
    kombiKin: "Children (Aquarium + Gondoletta*)",
    kombiErm: "Reduced (Aquarium + Gondoletta*)",
    kombiFam: "Family (Aquarium + Gondoletta*)",
    headJahr: "Annual Passes",
    jahrKat: "Category",
    jahrPr: "Prices",
    jahrErw: "Adults",
    jahrKin: "Children",
    jahrErm: "Reduced",
    jahrFam: "Family",
    jahrKErw: "Combo Adults (Aquarium + Gondoletta*)",
    jahrKKin: "Combo Children (Aquarium + Gondoletta*)",
    jahrKErm: "Combo Reduced (Aquarium + Gondoletta*)",
    jahrKFam: "Combo Family (Aquarium + Gondoletta*)",
    headServ: "Service & Notes",
    servKat: "Category",
    servPr: "Prices",
    servAqua: "Aquarium per person",
    servGond: "Gondoletta* per person",
    servfueh: "Tours per group (bookable online/phone)",
    absatzEins: "*Gondoletta only available during season."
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