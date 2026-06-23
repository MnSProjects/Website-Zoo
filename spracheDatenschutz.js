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
    headMain: "Datenschutzerklärung",
    headEins: "I. Allgemeines",
    absatzEins: "Wir nehmen den Schutz Ihrer personenbezogenen Daten ernst und halten uns strikt an die Regeln der Datenschutzgesetze, insbesondere der Datenschutz-Grundverordnung (DSGVO). Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare Person beziehen (z. B. Name, E-Mail-Adresse, IP-Adresse).",
    headZwei: "II. Verantwortliche Stelle",
    absatzZwei: "Verantwortlich für die Datenverarbeitung ist:",
    telefon: "Telefon: +49 130 123456",
    headDrei: "III. Datenschutzbeauftragter",
    absatzDrei: "Unser betrieblicher Datenschutzbeauftragter steht Ihnen unter:",
    absatzDreii: "oder postalisch über die oben genannte Adresse (mit Hinweis „für den Datenschutzbeauftragten“) zur Verfügung.",
    headVier: "IV. Erhebung und Nutzung personenbezogener Daten",
    aufzaehlungEins: "Bei informatorischer Nutzung der Website",
    absatzVier: "Beim bloßen Aufruf der Website werden automatisch folgende Daten erhoben und in Logfiles gespeichert: IP-Adresse, Datum und Uhrzeit des Zugriffs, Browsertyp, Betriebssystem, aufgerufene Seiten. Diese Daten dienen der technischen Stabilität, Sicherheit und Funktionsfähigkeit der Website und werden nach spätestens 7 Tagen gelöscht.",
    aufzaehlungZwei: "Bei Kontaktaufnahme (E-Mail, Kontaktformular)",
    absatzFuenf: "Wenn Sie uns per E-Mail oder Kontaktformular kontaktieren, speichern wir Ihre Angaben (z. B. Name, E-Mail, Nachricht) zur Bearbeitung Ihrer Anfrage. Die Daten werden gelöscht, sobald die Anfrage abschließend bearbeitet ist, sofern keine gesetzlichen Aufbewahrungsfristen bestehen.",
    aufzaehlungDrei: "Bei Bewerbungen, Praktika oder Freiwilligendiensten",
    absatzSechs: "Von Bewerber:innen werden Name, Kontaktdaten, Lebenslauf, Zeugnisse und ggf. Foto erhoben. Diese Daten dienen ausschließlich der Auswahlentscheidung und werden nach spätestens 6 Monaten gelöscht, sofern keine Einwilligung zur längeren Speicherung vorliegt.",
    headFuenf: "V. Einsatz von Cookies",
    absatzSieben: "Unsere Website nutzt Cookies, um die Nutzung zu erleichtern und die Benutzerfreundlichkeit zu verbessern.",
    aufzaehlungVier: "Notwendige Cookies: Für grundlegende Funktionen (z. B. Login).",
    aufzaehlungFuenf: "Performance-Cookies: Anonyme Auswertung der Nutzung (z. B. mit Matomo oder Google Analytics).",
    aufzaehlungSechs: "Marketing-Cookies: Nur mit Ihrer Einwilligung (z. B. für personalisierte Werbung). Sie können die Cookie-Einstellungen jederzeit über den Cookie-Hinweis anpassen.",
    headSechs: "VI. Ihre Rechte",
    absatzAcht: "Sie haben das Recht auf:",
    aufzaehlungSieben: "Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)",
    aufzaehlungAcht: "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
    aufzaehlungNeun: "Löschung Ihrer Daten (Art. 17 DSGVO)",
    aufzaehlungZehn: "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
    aufzaehlungElf: "Datenübertragbarkeit (Art. 20 DSGVO)",
    aufzaehlungZwoelf: "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)",
    aufzaehlungDreizehn: "Beschwerde bei einer Aufsichtsbehörde (z. B. Berliner Beauftragte für Datenschutz)",
    headSieben: "VII. Datensicherheit",
    absatzNeun: "Wir setzen technische und organisatorische Maßnahmen ein, um Ihre Daten vor Verlust, Missbrauch und unberechtigtem Zugriff zu schützen. Die Übertragung erfolgt verschlüsselt (SSL/TLS).",
    headAcht: "VIII. Links zu anderen Websites",
    absatzZehn: "Unsere Website enthält ggf. Links zu externen Seiten (z. B. soziale Medien). Wir haben keinen Einfluss auf deren Datenschutzpraktiken und übernehmen dafür keine Verantwortung.",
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
    headMain: "Privacy Policy",
    headEins: "I. General",
    absatzEins: "We take the protection of your personal data seriously and strictly adhere to the rules of data protection laws, in particular the General Data Protection Regulation (GDPR). Personal data includes all information relating to an identified or identifiable person (e.g., name, email address, IP address).",
    headZwei: "II. Responsible Party",
    absatzZwei: "The entity responsible for data processing is:",
    telefon: "Phone: +49 130 123456",
    headDrei: "III. Data Protection Officer",
    absatzDrei: "Our designated data protection officer is available at:",
    absatzDreii: "or by post via the address above (with the note 'for the data protection officer').",
    headVier: "IV. Collection and Use of Personal Data",
    aufzaehlungEins: "When using the website informatively",
    absatzVier: "When you visit the website, the following data is automatically collected and stored in log files: IP address, date and time of access, browser type, operating system, and pages visited. This data serves to ensure technical stability, security, and functionality of the website and is deleted after a maximum of 7 days.",
    aufzaehlungZwei: "When contacting us (email, contact form)",
    absatzFuenf: "If you contact us via email or contact form, we store your details (e.g., name, email, message) to process your inquiry. The data will be deleted once the inquiry has been fully resolved, unless statutory retention periods apply.",
    aufzaehlungDrei: "When applying for jobs, internships, or volunteer work",
    absatzSechs: "We collect applicants names, contact details, resumes, certificates, and possibly photos. This data is used exclusively for the selection process and will be deleted after a maximum of 6 months, unless consent for longer storage has been given.",
    headFuenf: "V. Use of Cookies",
    absatzSieben: "Our website uses cookies to facilitate usage and improve user-friendliness.",
    aufzaehlungVier: "Essential cookies: For basic functions (e.g., login).",
    aufzaehlungFuenf: "Performance cookies: Anonymous analysis of usage (e.g., via Matomo or Google Analytics).",
    aufzaehlungSechs: "Marketing cookies: Only with your consent (e.g., for personalized advertising). You can adjust your cookie settings at any time via the cookie notice.",
    headSechs: "VI. Your Rights",
    absatzAcht: "You have the right to:",
    aufzaehlungSieben: "Access information about your stored data (Art. 15 GDPR)",
    aufzaehlungAcht: "Rectify inaccurate data (Art. 16 GDPR)",
    aufzaehlungNeun: "Request deletion of your data (Art. 17 GDPR)",
    aufzaehlungZehn: "Restrict processing (Art. 18 GDPR)",
    aufzaehlungElf: "Data portability (Art. 20 GDPR)",
    aufzaehlungZwoelf: "Object to processing (Art. 21 GDPR)",
    aufzaehlungDreizehn: "Lodge a complaint with a supervisory authority (e.g., Berlin Commissioner for Data Protection)",
    headSieben: "VII. Data Security",
    absatzNeun: "We implement technical and organizational measures to protect your data against loss, misuse, and unauthorized access. Data transmission is encrypted (SSL/TLS).",
    headAcht: "VIII. Links to Other Websites",
    absatzZehn: "Our website may contain links to external sites (e.g., social media). We have no influence over their data protection practices and assume no responsibility for them.",   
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