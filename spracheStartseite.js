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
    headMain: "Erleben Sie Tierstadt!",
    absatzEins: "Der Zoo Tierstadt ist viel mehr als nur ein Tierpark, er ist ein Ort des Staunens, Lernens und gemeinsamer Erlebnisse für jung und alt. Ob Sie mit neugierigen Kinderaugen die Giraffen beim Blätternaschen beobachten oder als Erwachsener die ruhige Würde der Nashörner bewundern, hier kommt jeder auf seine Kosten.",
    absatzZwei: "Erleben Sie die modernen Tiergehege, die natürliche Lebensräume nachbilden von der afrikanischen Savanne mit Löwen, Zebras und Elefanten bis zum dichten Regenwald, in dem Affen durch die Baumkronen springen und bunte Papageien durch die Luft fliegen. An unseren täglichen Tierpfleger-Vorträgen erfahren Sie spannende Fakten über das Verhalten und die Bedürfnisse unserer Tiere. ",
    absatzDrei: "Für die kleinen Besucher gibt es einen Abenteuerspielplatz und Mitmach-Aktionen, während Erwachsene die Ruhe genießen und sich von der Schönheit der Natur verzaubern lassen können. Genießen Sie eine Pause im Café Savanne mit Blick auf die freilaufenden Hörnchen oder planen Sie Ihren nächsten Besuch anhand der aktuellen Veranstaltungen wie dem „Tag der Pinguine“ oder der „Nacht im Zoo“. ",
    absatzVier: "Kleine Entdecker erwartet das Mitmach-Camp, ein interaktives Lernparadies, in dem sie auf spielerische Weise Wissen über Artenschutz und Lebensräume sammeln können.  Basteln, Mini-Führungen und wechselnde Stationen machen Wissenschaft lebendig. Für die ganz Kleinen gibt es zudem einen Streichelzoo mit zutraulichen Zwergziegen und Kaninchen. ",
    absatzFuenf: "Abgerundet wird das Erlebnis durch die Gondolettasaison, die jedes Jahr pünktlich zu Ostern beginnt.  Lassen Sie sich bei einer 40-minütigen Rundfahrt über den Stadtgartensee und Schwanensee entspannt durch die verschiedenen Gehege schippern und entdecken Sie die Tiere aus einem ganz neuen Blickwinkel. ",
    absatzSechs: "Im Zoo Tierstadt verbinden sich Spaß, Bildung und Artenschutz. Jeder Besuch trägt dazu bei, mehr über unsere faszinierenden Mitgeschöpfe zu lernen und deren Schutz in der Wildbahn zu unterstützen."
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
    headMain: "Experience Tierstadt Zoo!",
    absatzEins: " Tierstadt Zoo is much more than just a zoo - it's a place of wonder, learning, and shared experiences for young and old. Whether you're watching giraffes munch leaves with wide-eyed curiosity or admiring the quiet dignity of rhinos as an adult, there's something here for everyone.",
    absatzZwei: "Explore modern enclosures that recreate natural habitats - from the African savanna, home to lions, zebras, and elephants, to the dense rainforest where monkeys leap through the treetops and colorful parrots soar overhead. Join our daily keeper talks to discover fascinating facts about our animals behavior and needs.",
    absatzDrei: "Young visitors can enjoy an adventure playground and interactive activities, while adults relax and soak in the beauty of nature. Take a break at Café Savanne, with views of roaming squirrel, or plan your next visit around special events like “Penguin Day” or the “Night at the Zoo.”",
    absatzVier: "Little explorers will love the hands-on Discovery Camp, an interactive learning paradise where they gain playful knowledge about species conservation and habitats. Crafts, mini-tours, and rotating stations bring science to life. The youngest guests can also visit the petting zoo with friendly dwarf goats and rabbits. ",
    absatzFuenf: "The experience is completed by the Gondola season, which begins each year at Easter. Enjoy a relaxing 40-minute boat ride across the Stadtgarten Lake and Schwanensee, gliding past various enclosures and discovering the animals from a whole new perspective.",
    absatzSechs: "At Tierstadt Zoo fun, education, and conservation come together. Every visit helps deepen understanding of our fascinating fellow creatures and supports their protection in the wild."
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