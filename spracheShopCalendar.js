// ============================== 
// DOM-REFERENZEN (HTML-Elemente) 
// ============================== 
const calendarEl = document.getElementById("calendarDays");           // Container für die Tage (Day-Grid) 
const monthTitleEl = document.getElementById("monthTitle");           // Überschrift: Monat + Jahr 
const prevBtn = document.getElementById("prevMonth");                 // Button: vorheriger Monat 
const nextBtn = document.getElementById("nextMonth");                 // Button: nächster Monat 
const weekdaysEl = document.getElementById("calendarWeekdays");       // Container für Wochentage (Mo/Di/...) 
const toggleWeekstartBtn = document.getElementById("toggleWeekstart");// Button: Wochenstart Mo/So umschalten 
const toggleLanguageBtn = document.getElementById("toggleLanguage");  // Button: Sprache umschalten 
const selectedDateEl = document.getElementById("selectedDate");       // Text: ausgewähltes Datum unten 

console.log("origin:", window.location.origin); 

// ============================== 
// GLOBALER STATE (aktueller Zustand der App) 
// ============================== 
// Diese Variablen sind "Speicher", damit Render-Funktionen wissen, was angezeigt werden soll. 
let currentYear = new Date().getFullYear();          // aktuell angezeigtes Jahr (startet mit "heute") 
let currentMonthIndex = new Date().getMonth();       // aktuell angezeigter Monat (0..11) 
let weekStart = localStorage.getItem("weekStart") || "monday"; // merkt sich Wochenstart im Browser (monday/sunday) 
let selectedDate = null;                             // merkt sich den zuletzt angeklickten Tag (oder null) 

// ============================== 
// SPRACHEN / I18N 
// ============================== 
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
    months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", 
      "August", "September", "Oktober", "November", "Dezember"], 
    weekdaysMonStart: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], 
    weekdaysSunStart: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], 
    weekStartMonday: "Wochenstart: Montag", 
    weekStartSunday: "Wochenstart: Sonntag", 
    languageLabel: "Language: EN", 
    prevMonth: "←  Zurück", 
    nextMonth: "Weiter  →", 
    selectedDateLabel: "Ausgewähltes Datum:", 
    noDataSelected: "Kein Tag ausgewählt",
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
    headMainEins: "Ticketshop",
    headMainZwei: "Tagestickets",
    headMainDrei: "Jahrestickets",
    headMainVier: "Warenkorb",
    headTag: "Tagestickets",
    tagKat: "Kategorie",
    tagPr: "Preise",
    tagAnz: "Anzahl",
    tagErw: "Erwachsene",
    tagKin: "Kinder (4-15 Jahre)",
    tagKindU: "Kinder unter 4 Jahren",
    tagKindUPr: "kostenlos",
    tagErm: "Ermäßigt (Senioren ab 65, Schüler, Studenten, Schwerbehinderte)",
    tagFam: "Familienticket (2 Erwachsene + bis zu 4 Kinder)",
    headGrp: "Gruppentickets (ab 10 Personen)",
    grpKat: "Kategorie",
    grpPr: "Preise",
    grpAnz: "Anzahl",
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
    kombiAnz: "Anzahl",
    kombiErw: "Erwachsene (Aquarium + Gondoletta*)",
    kombiKin: "Kinder (Aquarium + Gondoletta*)",
    kombiErm: "Ermäßigt (Aquarium + Gondoletta*)",
    kombiFam: "Familie (Aquarium + Gondoletta*)",
    headTErw: "Ticket Erweiterung",
    tErwKat: "Kategorie",
    tErwPr: "Preise",
    tErwAnz: "Anzahl",
    tErwAqua: "Aquarium pro Person",
    tErwGond: "Gondoletta* pro Person",
    tErwfueh: "Führungen pro Gruppe (online/telefonisch buchbar)",
    headJahr: "Jahreskarten",
    jahrKat: "Kategorie",
    jahrPr: "Preise",
    jahrAnz: "Anzahl",
    jahrErw: "Erwachsene",
    jahrKin: "Kinder",
    jahrErm: "Ermäßigt",
    jahrFam: "Familie",
    jahrKErw: "Kombi-Erwachsene (Aquarium + Gondoletta*)",
    jahrKKin: "Kombi-Kinder (Aquarium + Gondoletta*)",
    jahrKErm: "Kombi-Ermäßigt (Aquarium + Gondoletta*)",
    jahrKFam: "Kombi-Familie (Aquarium + Gondoletta*)",
    headWk: "Warenkorb",
    wkTick: "Tickets",
    wkAnz: "Anzahl",
    wkSum: "Summe",
    wkGs: "Gesamt",
    wkBest: "Bestellen", 
    absatzEins: "*Gondoletta nur während der Saison verfügbar.",
    absatzZwei: "*Gondoletta nur während der Saison verfügbar.",
    absatzDrei: "*Gondoletta nur während der Saison verfügbar.",
    adult_ticket: "Tagesticket Erwachsener",
    child_ticket: "Tagesticket Kind (4-15 Jahre)",
    child_free_ticket: "Tagesticket Kind (unter 4 Jahren, gratis)",
    reduced_ticket: "Tagesticket Ermäßigt",
    family_ticket: "Tagesticket Familie",
    gAdult_ticket: "Gruppenticket Erwachsener",
    gChild_ticket: "Gruppenticket Kind",
    gSchool_ticket: "Begleitperson Schulklasse (gratis)",
    gAquarium_ticket: "Gruppen Aufpreis Aquarium",
    gGondoletta_ticket: "Gruppen Aufpreis Gondoletta",
    gAquariumGondoletta_ticket: "Gruppen Aufpreis Aquarium + Gondoletta",
    kAdult_ticket: "Kombiticket Erwachsener",
    kChild_ticket: "Kombiticket Kind",
    kReduced_ticket: "Kombiticket Ermäßigt",
    kFamily_ticket: "Kombiticket Familie",
    aquarium_ticket: "Aquarium Aufpreis",
    gondoletta_ticket: "Gondoletta Aufpreis",
    excursion_ticket: "Führung",
    yAdult_ticket: "Jahresticket Erwachsener",
    yChild_ticket: "Jahresticket Kind",
    yReduced_ticket: "Jahresticket Ermäßigt",
    yFamily_ticket: "Jahresticket Familie",
    yKAdult_ticket: "Jahresticket Kombi-Erwachsener",
    yKChild_ticket: "Jahresticket Kombi-Kind",
    yKReduced_ticket: "Jahresticket Kombi-Ermäßigt",
    yKFamily_ticket: "Jahresticket Kombi-Familie"

    }, 
  en: { 
    months: ["January", "February", "March", "April", "May", "June", "July", 
      "August", "September", "October", "November", "December"], 
    weekdaysMonStart: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], 
    weekdaysSunStart: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], 
    weekStartMonday: "Week start: Monday", 
    weekStartSunday: "Week start: Sunday", 
    languageLabel: "Sprache: DE", 
    prevMonth: "←  Previous", 
    nextMonth: "Next  →", 
    selectedDateLabel: "Selected Date:", 
    noDataSelected: "No day selected",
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
    headMainEins: "Ticketshop",
    headMainZwei: "Day Tickets",
    headMainDrei: "Annual Passes",
    headMainVier: "Shopping Cart",
    headTag: "Day Tickets",
    tagKat: "Category",
    tagPr: "Prices",
    tagAnz: "Quantity",
    tagErw: "Adults",
    tagKin: "Children (4-15 years)",
    tagKindU: "Children under 4 years",
    tagKindUPr: "free",
    tagErm: "Reduced (seniors from 65, pupils, students, disabled persons)",
    tagFam: "Family ticket (2 adults + up to 4 children)",
    headGrp: "Group Tickets (from 10 persons)",
    grpKat: "Category",
    grpPr: "Prices",
    grpAnz: "Quantity",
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
    kombiAnz: "Quantity",
    kombiErw: "Adults (Aquarium + Gondoletta*)",
    kombiKin: "Children (Aquarium + Gondoletta*)",
    kombiErm: "Reduced (Aquarium + Gondoletta*)",
    kombiFam: "Family (Aquarium + Gondoletta*)",
    headTErw: "Ticket extension",
    tErwKat: "Category",
    tErwPr: "Prices",
    tErwAnz: "Quantity",
    tErwAqua: "Aquarium per person",
    tErwGond: "Gondoletta* per person",
    tErwfueh: "Tours per group (bookable online/phone)",
    headJahr: "Annual Passes",
    jahrKat: "Category",
    jahrPr: "Prices",
    jahrAnz: "Quantity",
    jahrErw: "Adults",
    jahrKin: "Children",
    jahrErm: "Reduced",
    jahrFam: "Family",
    jahrKErw: "Combo Adults (Aquarium + Gondoletta*)",
    jahrKKin: "Combo Children (Aquarium + Gondoletta*)",
    jahrKErm: "Combo Reduced (Aquarium + Gondoletta*)",
    jahrKFam: "Combo Family (Aquarium + Gondoletta*)",
    headWk: "Shopping Cart",
    wkTick: "Tickets",
    wkAnz: "Quantity",
    wkSum: "Total",
    wkGs: "Sum total",
    wkBest: "Order",
    absatzEins: "*Gondoletta only available during season.",
    absatzZwei: "*Gondoletta only available during season.",
    absatzDrei: "*Gondoletta only available during season.",
        adult_ticket: "Day ticket adult",
	child_ticket: "Day ticket child",
    child_free_ticket: "Day ticket child under 4",
    reduced_ticket: "Day ticket reduced",
    family_ticket: "Day ticket family",
    gAdult_ticket: "Group ticket adult",
    gChild_ticket: "Group ticket child",
    gSchool_ticket: "Free companion",
    gAquarium_ticket: "Group aquarium surcharge",
    gGondoletta_ticket: "Group gondoletta surcharge",
    gAquariumGondoletta_ticket: "Groap aquarium + gondoletta surcharge",
    kAdult_ticket: "Combi ticket adult",
    kChild_ticket: "Combi ticket child",
    kReduced_ticket: "Combi ticket reduced",
    kFamily_ticket: "Combi ticket family",
    aquarium_ticket: "Aquarium surcharge",
    gondoletta_ticket: "Gondoletta surcharge",
    excursion_ticket: "Excursion",
    yAdult_ticket: "Annual passes adult",
    yChild_ticket: "Annual passes child",
    yReduced_ticket: "Annual passes reduced",
    yFamily_ticket: "Annual passes family",
    yKAdult_ticket: "Annual passes combi adult",
    yKChild_ticket: "Annual passes combi child",
    yKReduced_ticket: "Annual passes combi reduced",
    yKFamily_ticket: "Annual passes combi family" 
  }, 
}; 
 
// ============================== 
// UI-TEXTE aktualisieren (Buttons / Labels) 
// ============================== 
// Button-Beschriftung für Sprache 
function updateLanguageButtonLabel() { 
  if (!toggleLanguageBtn) return; // Safety, falls Element fehlt 
  toggleLanguageBtn.textContent = i18n[language].languageLabel; 
} 
 
// Button-Beschriftung für Wochenstart 
function updateWeekstartButtonLabel() { 
  if (!toggleWeekstartBtn) return; 
  toggleWeekstartBtn.textContent = 
    weekStart === "monday" 
      ? i18n[language].weekStartMonday 
      : i18n[language].weekStartSunday; 
} 


// ============================== 
// DATUMS-LOGIK (Monatstage / Offset) 
// ============================== 
// Anzahl Tage im Monat ermitteln (z.B. Feb 2024 -> 29) 
function getDaysInMonth(year, monthIndex) { 
  // Trick: Tag 0 des Folgemonats ist der letzte Tag des aktuellen Monats 
  return new Date(year, monthIndex + 1, 0).getDate(); 
} 
 
// Offset berechnen: wie viele leere Zellen vor dem 1. des Monats erscheinen müssen 
function getOffset(year, monthIndex) { 
  const jsDay = new Date(year, monthIndex, 1).getDay(); // 0..6 (So..Sa) 
 
  // Wenn Woche am Montag startet, verschieben wir die Skala: 
  // (So=0) soll ganz nach hinten -> (Mo=0..So=6) 
  if (weekStart === "monday") { 
    return (jsDay + 6) % 7; 
  } 
 
  // Woche startet am Sonntag -> Offset = jsDay 
  return jsDay; 
} 
 

// ============================== 
// Wochentag-Inxed im Kalender (0..6) für ein Datum im aktuellen Month-Grid 
// Nutzt dieselbe Logik wie renderCalendar (offset + day-1) 
// ============================== 
function getWeekdayIndexInCurrentMonth(day) { 
  const offset = getOffset(currentYear, currentMonthIndex); 
  return (offset + (day-1)) % 7; 
} 

// ============================== 
// Wochentage rendern (Mo/Di/.. oder So/Mo/..) 
// ============================== 
function renderWeekdays() { 
  // vorhandene Wochentage entfernen 
  weekdaysEl.innerHTML = ""; 
 
  // passende Liste je nach Wochenstart wählen 
  const weekdays = weekStart === "monday" 
    ? i18n[language].weekdaysMonStart 
    : i18n[language].weekdaysSunStart; 
 
  // jedes Label als <div class="weekday"> einfügen 
  for (const day of weekdays) { 
    const el = document.createElement("div"); 
    el.classList.add("weekday"); 
    el.textContent = day; 
    weekdaysEl.appendChild(el); 
  } 
} 
 
// ============================== 
// Monatstitel setzen (z.B. "Januar 2026") 
// ============================== 
function setMonthTitle(year, monthIndex) { 
  const monthName = i18n[language].months[monthIndex]; 
  monthTitleEl.textContent = `${monthName} ${year}`; 
} 
 
// ============================== 
// Render-Pipeline für einen Monat 
// ============================== 
// renderMonth bündelt alle Schritte, die nötig sind, um die komplette Ansicht neu aufzubauen. 
function renderMonth(year, monthIndex) { 
  updateStaticTexts();          // setzt statische UI-Texte (Login, Buttons, etc.) 
  updateLanguageButtonLabel();  // setzt Sprache-Button 
  updateWeekstartButtonLabel(); // setzt Wochenstart-Button 
  renderWeekdays();             // rendert Wochentagszeile 
  setMonthTitle(year, monthIndex); // rendert Monatstitel 
  updateSelectedDateInfo();     // aktualisiert Text "Ausgewähltes Datum" 
 
  // Offset und Anzahl Tage berechnen und Kalender-Grid bauen 
  const offset = getOffset(year, monthIndex); 
  const daysInMonth = getDaysInMonth(year, monthIndex); 
  renderCalendar(offset, daysInMonth, year, monthIndex); 
} 
 
// ============================== 
// Kalender (Day-Grid) rendern 
// ============================== 
// Baut die leeren Offset-Zellen + alle Tage + Buttons + Markierungen. 
function renderCalendar(offset, daysInMonth, year, monthIndex) {
  // Alte Tage entfernen
  calendarEl.innerHTML = "";

  // Aktuelles Datum für Vergleich
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // Heute, ohne Uhrzeit
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1); // Morgen (inklusive)

  // 1) Offset-Zellen (leere Tage am Monatsanfang)
  for (let i = 0; i < offset; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.classList.add("day", "dayEmpty");
    calendarEl.appendChild(emptyCell);
  }

  // 2) Echte Tage
  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.classList.add("day");

    const dayNumber = document.createElement("div");
    dayNumber.textContent = day;
    cell.appendChild(dayNumber);

    // ==========================
    // Prüfen: Ist der Tag auswählbar? (ab morgen)
    // ==========================
    const currentDay = new Date(year, monthIndex, day);
    const isSelectable = currentDay >= tomorrow;

    if (!isSelectable) {
      cell.classList.add("dayDisabled");
      cell.style.opacity = "0.5"; // optisch deaktivieren
      cell.style.cursor = "not-allowed";
    } else {
      // Nur auswählbare Tage klickbar machen
      cell.addEventListener("click", () => {
        const oldSelected = document.querySelector(".daySelected");
        if (oldSelected) oldSelected.classList.remove("daySelected");

        cell.classList.add("daySelected");
        selectedDate = { year, month: monthIndex, day };
        updateSelectedDateInfo();
      });
    }

    // ==========================
    // Ausgewählten Tag markieren
    // ==========================
    if (
      selectedDate &&
      selectedDate.year === year &&
      selectedDate.month === monthIndex &&
      selectedDate.day === day
    ) {
      cell.classList.add("daySelected");
    }

    // ==========================
    // Wochenende markieren
    // ==========================
    const weekdayIndex = (offset + (day - 1)) % 7;
    const isWeekend = weekStart === "monday"
      ? (weekdayIndex === 5 || weekdayIndex === 6)
      : (weekdayIndex === 0 || weekdayIndex === 6);

    if (isWeekend) cell.classList.add("dayWeekend");

    // ==========================
    // "Heute" markieren
    // ==========================
    if (
      now.getFullYear() === year &&
      now.getMonth() === monthIndex &&
      day === now.getDate()
    ) {
      cell.classList.add("dayToday");
    }

    // Tag in den Kalender einfügen
    calendarEl.appendChild(cell);
  }
}   
 
// ============================== 
// BUTTON-EVENTS: Monat wechseln 
// ============================== 
// prevBtn: einen Monat zurück (und ggf. Jahr anpassen) 
prevBtn.addEventListener("click", () => { 
  currentMonthIndex--; 
 
  if (currentMonthIndex < 0) { 
    currentMonthIndex = 11; 
    currentYear--; 
  } 
 
  // Auswahl zurücksetzen (optional, damit nicht ein "falscher" Tag markiert bleibt) 
  selectedDate = null; 
 
  // UI neu rendern 
  renderMonth(currentYear, currentMonthIndex); 
}); 
 
// nextBtn: einen Monat vor 
nextBtn.addEventListener("click", () => { 
  currentMonthIndex++; 
 
  if (currentMonthIndex > 11) { 
    currentMonthIndex = 0; 
    currentYear++; 
  } 
 
  selectedDate = null; 
  renderMonth(currentYear, currentMonthIndex); 
}); 
 
// ============================== 
// BUTTON-EVENTS: Wochenstart umschalten 
// ============================== 
// Speichert die Einstellung in localStorage, damit sie beim nächsten Besuch noch da ist. 
toggleWeekstartBtn.addEventListener("click", () => { 
  weekStart = weekStart === "monday" ? "sunday" : "monday"; 
  localStorage.setItem("weekStart", weekStart); 
  renderMonth(currentYear, currentMonthIndex); 
}); 
 
// ============================== 
// BUTTON-EVENTS: Sprache umschalten 
// ============================== 


// Statische Texte aktualisieren: alle Elemente mit data-i18n
function updateStaticTexts() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[language][key]) {
      el.textContent = i18n[language][key];
    }
  });
  if (prevBtn) prevBtn.textContent = i18n[language].prevMonth; 
  if (nextBtn) nextBtn.textContent = i18n[language].nextMonth;
}

// Sprache umschalten
toggleLanguageBtn.addEventListener("click", () => {
  language = language === "de" ? "en" : "de";
  localStorage.setItem("language", language);
  updateStaticTexts();
  renderMonth(currentYear, currentMonthIndex);
});

// ============================== 
// Text "Ausgewähltes Datum" aktualisieren 
// ============================== 
// Wird aufgerufen: 
// - bei renderMonth() 
// - bei Klick auf einen Tag 
function updateSelectedDateInfo() { 
  if (!selectedDateEl) return; 
 
  // Wenn kein Tag gewählt ist -> Standardtext anzeigen 
  if (!selectedDate) { 
    selectedDateEl.textContent = 
      `${i18n[language].selectedDateLabel} ${i18n[language].noDataSelected}`; 
    return; 
  } 
 
  // Monatstext aus i18n holen und Datum formatiert anzeigen 
  const monthName = i18n[language].months[selectedDate.month]; 
  selectedDateEl.textContent = 
    `${i18n[language].selectedDateLabel} ${selectedDate.day}. ${monthName} ${selectedDate.year}`; 
} 
 
// Initiale Texte beim Laden setzen
document.addEventListener("DOMContentLoaded", () => {
  updateStaticTexts();
});
// ============================== 
// START: initial rendern 
// ============================== 
// Beim Laden der Seite wird direkt der aktuelle Monat angezeigt. 
renderMonth(currentYear, currentMonthIndex);  