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
            aquarium: 650,
            gondoletta: 900,
            excursion: 12000,
            yAdult: 4500,
            yChild: 2500,
            yReduced: 4000,
            yKAdult: 6000,
            yKChild: 4000,
            yKReduced: 5500
        };

        // Zähler-Objekt
        let counts = { adult: 0, child: 0, child_free: 0, reduced: 0, 
            family: 0, gAdult: 0, gChild: 0, gSchool: 0, gAquarium: 0,
            gGondoletta: 0, gAquariumGondoletta: 0, kAdult: 0, kChild: 0, 
            kReduced: 0, aquarium: 0, gondoletta: 0, excursion: 0, yAdult: 0,
            yChild: 0, yReduced: 0, yKAdult: 0, yKChild: 0, yKReduced: 0};

        // Funktion zum Ändern der Anzahl
        function changeCount(type, delta) {
            counts[type] = Math.max(0, counts[type] + delta);
            document.getElementById('count_' + type).textContent = counts[type];
            updateTotals();
        }

                