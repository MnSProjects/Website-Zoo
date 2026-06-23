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
    headMain: "Kontaktformular",
    anrede: "Anrede*",
    aAHerr: "Herr",
    aAFrau: "Frau",
    aADivers: "Divers",
    vorname: "Vorname*",
    nachname: "Nachname*",
    email: "E-Mail*",
    thema: "Thema*",
    tABuchung: "Buchung Online Shop",
    tAInfo: "Info Tickets",
    tASpende: "Spenden",
    tAFuehrung: "Führungen",
    tABewerbung: "Bewerbung",
    tAVeranstaltung: "Veranstaltungen",
    tAPresse: "Presseanfragen",
    tAFeedback: "Feedback",
    tASonstiges: "Sonstiges",
    anfrage: "Anfrage*",
    pflicht: "*Pflichtangaben",
    datenverarbeitung: "Ich nehme zur Kenntnis, dass die von mir angegebenen personenbezogenen Daten ausschließlich zur Bearbeitung meiner Anfrage genutzt werden. Die Daten werden gelöscht, sobald eine Verarbeitung der Daten nicht mehr erforderlich ist. Meine Einwilligung (Art. 6 Abs. 1 S. 1 lit. f DSGVO) in die Verarbeitung dieser Daten kann ich jederzeit unter datenschutz@tierstadt-zoo.de widerrufen. Unter dieser Mailadresse kann auch die zuständige Datenschutzbeauftragte erreicht werden.",
    kontaktbutton: "Abschicken",    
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
    headMain: "Contact Form",
    anrede: "Salutation*",
    aAHerr: "Mr.",
    aAFrau: "Ms.",
    aADivers: "Mx.",
    vorname: "First Name*",
    nachname: "Last Name*",
    email: "Email*",
    thema: "Subject*",
    tABuchung: "Booking Online Shop",
    tAInfo: "Ticket Info",
    tASpende: "Donations",
    tAFuehrung: "Guided Tours",
    tABewerbung: "Applications",
    tAVeranstaltung: "Events",
    tAPresse: "Press Inquiries",
    tAFeedback: "Feedback",
    tASonstiges: "Other",
    anfrage: "Message*",
    pflicht: "*Required fields",
    datenverarbeitung: "I acknowledge that my personal data will be used exclusively for the purpose of processing my inquiry. The data will be deleted as soon as processing is no longer necessary. I can withdraw my consent (Art. 6 para. 1 p. 1 lit. f GDPR) to the processing of this data at any time by sending an email to datenschutz@tierstadt-zoo.de. The data protection officer can also be reached via this email address.",   
    kontaktbutton: "Submit",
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