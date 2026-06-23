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
    adult: 'Tagesticket Erwachsener',
    child: 'Tagesticket Kind (4-15 Jahre)',
    child_free: 'Tagesticket Kind (unter 4 Jahren, gratis)',
    reduced: 'Tagesticket Ermäßigt',
    family: 'Tagesticket Familie',
    gAdult: 'Gruppenticket Erwachsener',
    gChild: 'Gruppenticket Kind',
    gSchool: 'Begleitperson Schulklasse (gratis)',
    gAquarium: 'Gruppen Aufpreis Aquarium',
    gGondoletta: 'Gruppen Aufpreis Gondoletta',
    gAquariumGondoletta: 'Gruppen Aufpreis Aquarium + Gondoletta',
    kAdult: 'Kombiticket Erwachsener',
    kChild: 'Kombiticket Kind',
    kReduced: 'Kombiticket Ermäßigt',
    kFamily: 'Kombiticket Familie',
    aquarium: 'Aquarium Aufpreis',
    gondoletta: 'Gondoletta Aufpreis',
    excursion: 'Führung',
    yAdult: 'Jahresticket Erwachsener',
    yChild: 'Jahresticket Kind',
    yReduced: 'Jahresticket Ermäßigt',
    yFamily: 'Jahresticket Familie',
    yKAdult: 'Jahresticket Kombi-Erwachsener',
    yKChild: 'Jahresticket Kombi-Kind',
    yKReduced: 'Jahresticket Kombi-Ermäßigt',
    yKFamily: 'Jahresticket Kombi-Familie'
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
            nameCell.textContent = ticketLabels[type] || type;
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
    }

    // Gesamt aktualisieren
    document.getElementById('total_count').textContent = totalCount;
    document.getElementById('total_price').textContent = (totalAmount / 100).toFixed(2).replace('.', ',') + ' €';
}   

// === Initiale Anzeige (leer, bis Auswahl getroffen wird)
document.addEventListener('DOMContentLoaded', function () {
    updateTable();
});   