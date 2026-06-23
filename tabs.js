  const titles = document.querySelectorAll('.title');
  const contents = document.querySelectorAll('.content');

  titles.forEach(title => {
    title.addEventListener('click', () => {
      const target = title.getAttribute('data-target');

      // Aktiv-Zustand der Titel aktualisieren
      titles.forEach(t => t.classList.remove('active'));
      title.classList.add('active');

      // Inhalte umschalten
      contents.forEach(content => {
        content.style.display = content.id === target ? 'block' : 'none';
      });
    });
  });