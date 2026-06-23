// === Preise in Cent (z. B. 1500 = 15,00 €)
const prices = {
    adult: 1500,
    child: 750,
    child_free: 0,
    reduced: 950,
    family: 3500,
    gAdult: 1250,
    gChild: 600,
    gSchool: 0,
    gAquarium: 450,
    gGondoletta: 700,
    gAquariumGondoletta: 1150,
    kAdult: 2500,
    kChild: 1750,
    kReduced: 1950,
    kFamily: 4500,
    aquarium: 650,
    gondoletta: 900,
    excursion: 12000,
    yAdult: 5500,
    yChild: 3250,
    yReduced: 3850,
    yFamily: 11500,
    yKAdult: 8250,
    yKChild: 6250,
    yKReduced: 6850,
    yKFamily: 14500,
};

// === Bezeichnungen für Tickettypen (für Anzeige)
const ticketLabels = {
    adult: 'adult_ticket',
    child: 'child_ticket',
    child_free: 'child_free_ticket',
    reduced: 'reduced_ticket',
    family: 'family_ticket',
    gAdult: 'gAdult_ticket',
    gChild: 'gChild_ticket',
    gSchool: 'gSchool_ticket',
    gAquarium: 'gAquarium_ticket',
    gGondoletta: 'gGondoletta_ticket',
    gAquariumGondoletta: 'gAquariumGondoletta_ticket',
    kAdult: 'kAdult_ticket',
    kChild: 'kChild_ticket',
    kReduced: 'kReduced_ticket',
    kFamily: 'kFamily_ticket',
    aquarium: 'aquarium_ticket',
    gondoletta: 'gondoletta_ticket',
    excursion: 'excursion_ticket',
    yAdult: 'yAdult_ticket',
    yChild: 'yChild_ticket',
    yReduced: 'yReduced_ticket',
    yFamily: 'yFamily_ticket',
    yKAdult: 'yKAdult_ticket',
    yKChild: 'yKChild_ticket',
    yKReduced: 'yKReduced_ticket',
    yKFamily: 'yKFamily_ticket'
};

// === Zähler für jeden Tickettyp
let counts = {};
for (let type in prices) {
    counts[type] = 0;
}

// === Funktion: Anzahl ändern und Tabelle aktualisieren
function changeCount(type, delta) {
    counts[type] = Math.max(0, counts[type] + delta);
    document.getElementById('count_' + type).textContent = counts[type];
    updateTable();
}
 

// === Tabelle dynamisch aktualisieren
function updateTable() {
    const tbody = document.getElementById('ticket-tbody');
    const totalRow = document.getElementById('total-row');

    // Alle Zeilen außer Gesamtzeile entfernen
    while (tbody.firstChild !== totalRow) {
        tbody.removeChild(tbody.firstChild);
    }

    let totalAmount = 0;
    let totalCount = 0;

    // Aktuelle Anzahl Kinder
    const childCount = counts.gChild || 0;

    // Berechne maximale Anzahl kostenloser Begleitpersonen: 1 pro 10 Kinder
    const maxFreeGuides = Math.floor(childCount / 10);

    // Aktuelle Anzahl Begleitpersonen (gSchool)
    const currentGuides = counts.gSchool || 0;

    // Prüfen: Sind mehr Begleitpersonen ausgewählt als erlaubt?
    if (currentGuides > maxFreeGuides) {
        // Optional: Warnung anzeigen oder automatisch korrigieren
        // Hier: automatisch auf maxFreeGuides begrenzen
        counts.gSchool = maxFreeGuides;
    } else if (currentGuides < maxFreeGuides) {
        // Optional: automatisch auffüllen
        // counts.gSchool = maxFreeGuides; // nur wenn gewünscht
    }

    // Für jeden Tickettyp: Zeile hinzufügen, wenn Anzahl > 0
    for (let type in counts) {
        if (counts[type] > 0) {
            const price = prices[type];
            const sum = counts[type] * price;
            totalAmount += sum;
            totalCount += counts[type];

            const row = document.createElement('tr');

            // Ticketname
            const nameCell = document.createElement('td');
            nameCell.setAttribute("data-i18n", ticketLabels[type] || type);
            nameCell.classList.add('td1');
            row.appendChild(nameCell);

            // Anzahl
            const countCell = document.createElement('td');
            countCell.textContent = counts[type];
            countCell.classList.add('td3');
            row.appendChild(countCell);

            // Einzelsumme (formatiert)
            const sumCell = document.createElement('td');
            sumCell.textContent = (sum / 100).toFixed(2).replace('.', ',') + ' €';
            sumCell.classList.add('td2');
            row.appendChild(sumCell);

            // Zeile vor der Gesamtzeile einfügen
            tbody.insertBefore(row, totalRow);
        }
        updateLanguageCart();
    }


    // Gesamt aktualisieren
    document.getElementById('total_count').textContent = totalCount;
    document.getElementById('total_price').textContent = (totalAmount / 100).toFixed(2).replace('.', ',') + ' €';
}   

function updateLanguageCart() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        element.textContent = i18n[language][key] || key;
    });
}  
// === Initiale Anzeige (leer, bis Auswahl getroffen wird)
document.addEventListener('DOMContentLoaded', function () {
    updateTable();
});   