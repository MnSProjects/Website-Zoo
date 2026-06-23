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
    headMain: "Unsere Artenschutzprojekte",
    headSA: "Andenbären-Schutz (Südamerika)",
    headSAEins: "Projekt „Tapiru“ - Schutz des Andenbären in Ecuador",
    headSAZwei: "Forschung und Monitoring",
    headSADrei: "Habitatvernetzung und Korridorprojekt",
    headSAVier: "Konfliktminderung und Bildung",
    headSAFuenf: "Zoo-Bezug und Spenden",
    absatzSAEins: "Der Zoo Tierstadt engagiert sich seit 2023 im Andenhochland Ecuadors für den Schutz des Andenbären (Tremarctos ornatus), der aufgrund von Lebensraumverlust, Konflikten mit Kleinbauern und illegaler Jagd als „gefährdet“ (IUCN) gilt. Das Projekt Tapiru - „Bär“ in Kichwa -verbindet wissenschaftliche Forschung, Habitatvernetzung und Gemeindearbeit zu einem ganzheitlichen Schutzansatz.",
    absatzSAZwei: "In Kooperation mit der Universidad San Francisco de Quito und lokalen NGOs werden Kamerafallen in den Nebelwäldern der Provinzen Pichincha und Imbabura installiert. Diese liefern Daten zu Bewegungsmustern, Populationsschätzung und Ernährungsgewohnheiten. Bislang wurden über 60 Individuen identifiziert. Zusätzlich werden ausgesuchte Tiere mit GPS-Halsbändern ausgestattet, um ihre Wanderwege zu kartieren und kritische Korridore zu identifizieren.",
    absatzSADrei: "Ein zentraler Baustein ist der Andenbären-Korridor „Yaku Wasi“ („Haus des Wassers“), ein vernetztes Schutzgebiet von 65.000 Hektar, das die Nationalparks Cayambe-Coca und Antisana miteinander verbindet. Durch die Schaffung von grünen Brücken über Straßen und die Aufforstung mit beheimischen Pflanzen wie Chuquiraga und Polylepis wird die Fragmentierung der Populationen verringert. Das Projekt finanziert zudem die Rückgabe von Weideland an den Urwald, um neue Lebensräume zu schaffen.",
    absatzSAVier: "Da Andenbären oft in Maisfelder eindringen, unterstützt Tapiru die Einführung bärfreundlicher Landwirtschaft: Bauern erhalten Zäune aus elektrischem Draht und Entschädigungen für Ernteverluste.  Außerdem werden Wildbienenstöcke gefördert, um Einkommensalternativen zu schaffen.  Im Bildungsbereich arbeitet das Projekt mit Schulen zusammen - Schüler:innen gestalten Wandmalereien, führen Theaterstücke auf und besuchen den Zoo Tierstadt virtuell, um über den Bären zu lernen.",
    absatzSAFuenf: "Der Zoo Tierstadt betreibt ein europäisches Erhaltungszuchtprogramm (EEP) für Andenbären und stellt jährlich 120.000 Euro aus Spenden, Patenschaften und dem „Artenschutz-Euro“ am Kassenautomaten bereit. Besucher:innen können online den Bewegungen der GPS-markierten Bären folgen.",
    headA: "Pfeilgiftfrosch-Projekt (Afrika)",
    headAEins: "Projekt „Nkwele“ - Wiederansiedlung des Roten Pfeilgiftfroschs in Kamerun",
    headAZwei: "Zucht und Auswilderung",
    headADrei: "Krankheitsbekämpfung und Habitatpflege",
    headAVier: "Gemeindebeteiligung und Alternativen",
    headAFuenf: "Öffentlichkeitsarbeit und Forschung",
    absatzAEins: "Im Regenwald des Mount Manengouba in Kamerun setzt sich der Zoo Tierstadt für den Roten Pfeilgiftfrosch (Phyllobates rubriventralis) ein - eine endemische Art, die durch Chytridiomykose, Abholzung und Feldjagd vom Aussterben bedroht ist. Das Projekt Nkwele („Leben“ in Bafut) kombiniert ex-situ-Zucht, in-situ-Auswilderung und lokale Gemeindeentwicklung.",
    absatzAZwei: "Im Zoo Tierstadt wird der Frosch im Rahmen eines europäischen Zuchtprogramms (ESB) nachgezüchtet. Die Nachzuchten werden in einer Forschungsstation am Fuße des Mount Manengouba an lokale Bedingungen gewöhnt. In Kooperation mit dem Institut für Biodiversität und Umweltforschung Kameruns (IRBB) werden jährlich 50-100 Jungfrösche in vorgewählte Mikrohabitate ausgesetzt - feuchte, schattige Hanglagen mit hohem Laubstreuanteil. Die Tiere tragen mikroskopisch kleine Farbmarkierungen zur Wiedererkennung.",
    absatzADrei: "Ein Schwerpunkt liegt auf der Bekämpfung der Chytrid-Pilzinfektion. Die Station betreibt ein Labor zur Entwicklung von Probiotika-Bädern, die die Hautflora der Frösche stärken. Zusätzlich werden künstliche Brutpfützen aus natürlichen Materialien angelegt, um die Fortpflanzung zu unterstützen. Die umliegenden Wälder werden von Gemeindemitgliedern vor illegaler Holznutzung geschützt.",
    absatzAVier: "Da Amphibien in der Region als Nahrungsquelle gejagt werden, fördert Nkwele nachhaltige Proteinquellen: Die Gemeinde Bafut erhält Zuchtgehege für Goliath-Riesenratten (Cricetomys) und Bienenstöcke. Im Gegenzug verpflichten sich die Dorfbewohner, auf Froschjagd zu verzichten. Zudem wird eine traditionelle „Froschschutz-Zeremonie“ wiederbelebt, um kulturelle Wertschätzung zu stärken.",
    absatzAFuenf: "Der Zoo Tierstadt bietet digitale Schulklassenführungen aus Kamerun an und veröffentlicht jährlich einen Projektbericht mit Erfolgskennzahlen. Eine Frosch-App informiert über Artenvielfalt und meldet Funde."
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
    headMain: "Our conservation projects",
    headSA: "Andean Bear Conservation (South America)",
    headSAEins: "Project „Tapiru“ - Protecting the Andean Bear in Ecuador",
    headSAZwei: "Research and Monitoring",
    headSADrei: "Habitat Connectivity and Corridor Project",
    headSAVier: "Conflict Mitigation and Education",
    headSAFuenf: "Zoo Involvement and Donations",
    absatzSAEins: "Since 2023, Zoo Tierstadt has been committed to protecting the Andean bear (Tremarctos ornatus) in the highlands of Ecuador, a species classified as „vulnerable“ (IUCN) due to habitat loss, conflicts with small-scale farmers, and illegal hunting. Project Tapiru - “bear” in Kichwa - combines scientific research, habitat connectivity, and community engagement into a holistic conservation approach. ",
    absatzSAZwei: "In cooperation with the Universidad San Francisco de Quito and local NGOs, camera traps are installed in the cloud forests of the provinces Pichincha and Imbabura. These provide data on movement patterns, population estimates, and dietary habits. To date, over 60 individuals have been identified. Additionally, selected animals are fitted with GPS collars to map their migration routes and identify critical corridors.",
    absatzSADrei: "A central component is the Andean bear corridor „Yaku Wasi” („House of Water”), a connected protected area of 65,000 hectares linking Cayambe-Coca and Antisana National Parks. By creating green bridges over roads and reforesting with native plants such as Chuquiraga and Polylepis, population fragmentation is reduced. The project also finances the return of pastureland to rainforest to create new habitats. ",
    absatzSAVier: "As Andean bears often enter cornfields, Tapiru supports bear-friendly farming: farmers receive electric fences and compensation for crop losses. Additionally, wild beehives are promoted to provide alternative income. In education, the project collaborates with schools-students create murals, perform plays, and visit Zoo Tierstadt virtually to learn about the bear.",
    absatzSAFuenf: "Zoo Tierstadt runs a European Endangered Species Programme (EEP) for Andean bears and contributes 120,000 euros annually from donations, sponsorships, and the „Species Conservation Euro” from ticket kiosks. Visitors can follow the movements of GPS-tagged bears online.",
    headA: "Poison Dart Frog Project (Africa)",
    headAEins: "Project „Nkwele“ - Reintroduction of the Red Poison Dart Frog in Cameroon",
    headAZwei: "Breeding and Reintroduction",
    headADrei: "Disease Control and Habitat Management",
    headAVier: "Community Involvement and Sustainable Alternatives",
    headAFuenf: "Public Outreach and Research",
    absatzAEins: "In the rainforest of Mount Manengouba in Cameroon, Zoo Tierstadt is committed to the conservation of the Red Poison Dart Frog (Phyllobates rubriventralis) - an endemic species threatened by chytridiomycosis, deforestation, and bushmeat hunting. The Nkwele project („life“ in Bafut) combines ex-situ breeding, in-situ reintroduction, and local community development.",
    absatzAZwei: "At Zoo Tierstadt, the frogs are bred as part of a European Endangered Species Programme (EEP). The offspring are acclimatized to local conditions at a research station at the foot of Mount Manengouba. In cooperation with Cameroons Institute for Biodiversity and Environmental Research (IRBB), 50-100 juvenile frogs are released annually into selected microhabitats - moist, shaded slopes with abundant leaf litter. The frogs are marked with microscopic color codes for identification. ",
    absatzADrei: "A key focus is combating chytrid fungal infection. The station operates a laboratory developing probiotic baths to strengthen the frogs skin microbiome. Additionally, artificial breeding pools made from natural materials are constructed to support reproduction. Local community members protect the surrounding forests from illegal logging.",
    absatzAVier: "Since amphibians are traditionally hunted as a food source in the region, Nkwele promotes sustainable protein alternatives: the Bafut community receives breeding enclosures for Giant Gambian Pouched Rats (Cricetomys) and beehives. In return, villagers commit to abstaining from frog hunting. Furthermore, a traditional „frog protection ceremony“ is being revived to reinforce cultural appreciation.",
    absatzAFuenf: "Zoo Tierstadt offers digital school tours broadcast from Cameroon and publishes an annual project report with key performance indicators. A dedicated frog app informs users about amphibian biodiversity and enables reporting of sightings."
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