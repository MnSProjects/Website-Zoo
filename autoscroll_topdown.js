const container = document.getElementById('gridTiere');
let scrollPosition = 0;

function autoScroll() {
  container.scrollTop = scrollPosition;
  scrollPosition += 1; // Geschwindigkeit anpassen

  if (scrollPosition >= container.scrollHeight - container.clientHeight) {
    scrollPosition = 0; // Zurück zum Anfang
  }
}

setInterval(autoScroll, 100); // Geschwindigkeit der Animation   