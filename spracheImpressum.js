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
    headEins: "Impressum",
    headZwei: "Anbieterkennzeichnung gemäß § 5 Digitale-Dienste-Gesetz (DDG)",
    absatzEins: "Deutschland",
    absatzZwei: "Telefon: +49 30 123456",
    absatzDrei: "E-Mail: info@tierstadt-zoo.de",
    absatzVier: "Geschäftsführer: Benjamin Riversong",
    absatzFuenf: "Registergericht: Amtsgericht Tierstadt",
    absatzSechs: "Registernummer: HRB 40210",
    absatzSieben: "Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: DE 28 1234567",
    headDrei: "Zuständige Aufsichtsbehörde:",
    absatzAcht: "Bezirksamt Tierstadt",
    absatzNeun: "Abteilung Veterinärwesen und Artenschutz",
    headVier: "Inhaltlich Verantwortlicher gemäß § 55 Abs. 2 RStV:",
    headFuenf: "Streitbeilegung",
    absatzZehn: "Wir sind bereit, an einem außergerichtlichen Schlichtungsverfahren teilzunehmen. Plattform der EU-Kommission zur Online-Streitbeilegung:",
    absatzElf: "https://ec.europa.eu/consumers/odr",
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
    headEins: "Imprint",
    headZwei: "Provider Identification pursuant to § 5 Digital Services Act (DDG)",
    absatzEins: "Germany",
    absatzZwei: "Phone: +49 30 123456",
    absatzDrei: "Email: info@tierstadt-zoo.de",
    absatzVier: "Managing Director: Benjamin Riversong",
    absatzFuenf: "Commercial Register: District Court of Tierstadt",
    absatzSechs: "Registration Number: HRB 40210",
    absatzSieben: "VAT Identification Number pursuant to § 27 a UStG: DE 28 1234567",
    headDrei: "Supervisory Authority:",
    absatzAcht: "District Office of Tierstadt",
    absatzNeun: "Department of Veterinary Affairs and Species Conservation",
    headVier: "Responsible Party pursuant to § 55 para. 2 RStV:",
    headFuenf: "Dispute Resolution",
    absatzZehn: "We are willing to participate in out-of-court dispute resolution proceedings. EU Commission’s online dispute resolution platform:",
    absatzElf: "https://ec.europa.eu/consumers/odr",   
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