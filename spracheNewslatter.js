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
    headMain: "Abonnieren Sie unseren Newslatter",
    absatzEins: "Bleiben Sie immer auf dem Laufenden! Mit unserem Newsletter erhalten Sie regelmäßig aktuelle Informationen aus dem Tierstadt Zoo.",
    headEins: "Was erwartet Sie?",
    aufzaehlungEins: "Exklusive Einblicke hinter die Kulissen",
    aufzaehlungZwei: "Wissenswertes zu unseren Tieren und Artenschutzprojekten",
    aufzaehlungDrei: "Termine zu Führungen, Veranstaltungen und Ferienprogrammen",
    aufzaehlungVier: "Sonderaktionen und Gewinnspiele",
    headZwei: "So einfach geht's:",
    absatzZwei: "Geben Sie Ihre E-Mail-Adresse in das Anmeldefeld ein und bestätigen Sie Ihre Anmeldung mit einem Klick auf den Link in der Bestätigungs-E-Mail.",
    absatzDrei: "Ihre Daten behandeln wir selbstverständlich vertraulich und nutzen sie ausschließlich für den Versand unseres Newsletters. Eine Abmeldung ist jederzeit über den Link im Newsletter möglich.",
    anrede: "Anrede*",
    aAHerr: "Herr",
    aAFrau: "Frau",
    aADivers: "Divers",
    vorname: "Vorname*",
    nachname: "Nachname*",
    emailA: "E-Mail*",
    emailB: "E-Mail Bestätigung*",
    pflicht: "*Pflichtangaben",
    abobutton: "Abonnieren", 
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
    headMain: "Subscribe to Our Newsletter",
    absatzEins: "Stay up to date! With our newsletter, you'll regularly receive the latest news and updates from Tierstadt Zoo.",
    headEins: "What to Expect?",
    aufzaehlungEins: "Exclusive behind-the-scenes insights",
    aufzaehlungZwei: "Fascinating facts about our animals and conservation projects",
    aufzaehlungDrei: "Dates for guided tours, events, and holiday programs",
    aufzaehlungVier: "Special offers and giveaways",
    headZwei: "How It Works:",
    absatzZwei: "Enter your email address in the registration field and confirm your subscription by clicking the link in the confirmation email.",
    absatzDrei: "We naturally treat your data confidentially and use it exclusively to send our newsletter. You can unsubscribe at any time using the link in the newsletter.",
    anrede: "Salutation*",
    aAHerr: "Mr.",
    aAFrau: "Ms.",
    aADivers: "Diverse",
    vorname: "First Name*",
    nachname: "Last Name*",
    emailA: "Email*",
    emailB: "Email Confirmation*",
    pflicht: "*Required fields",
    abobutton: "Subscribe",   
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