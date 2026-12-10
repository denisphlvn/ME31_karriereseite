/* Projekt Mitgliederentwicklung 2031 – Steuerung der Seite
   Alles Wichtige zum Anpassen steht in diesem Konfigurationsblock. */
(function () {
  'use strict';

  var CONFIG = {
    // Link zur Ausschreibung im Jobportal. Solange leer, springen die Buttons zum Abschnitt „Von der Bewerbung zur Einstellung“.
    APPLY_URL: 'https://jobs.verdi.de/',
    // Bewerbungsfenster (Europe/Berlin): Zustand der Seite wird automatisch aus dem Datum abgeleitet.
    OPEN_FROM: '2026-12-22',   // erster Bewerbungstag
    OPEN_UNTIL: '2027-01-26'   // letzter Bewerbungstag (einschließlich)
  };

  function berlinToday() {
    // Datum als YYYY-MM-DD in der Zeitzone Europe/Berlin (en-CA liefert dieses Format)
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }

  var phase;
  var today = berlinToday();
  if (today < CONFIG.OPEN_FROM) phase = 'vor';
  else if (today <= CONFIG.OPEN_UNTIL) phase = 'offen';
  else phase = 'nach';

  // Vorschau zum Testen: index.html?phase=vor | offen | nach
  var m = /[?&]phase=(vor|offen|nach)\b/.exec(window.location.search);
  if (m) phase = m[1];

  document.body.setAttribute('data-phase', phase);

  if (CONFIG.APPLY_URL) {
    var links = document.querySelectorAll('a[data-apply]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', CONFIG.APPLY_URL);
      links[i].setAttribute('target', '_blank');
      links[i].setAttribute('rel', 'noopener');
    }
  }
})();

// Anmeldehinweis auf der Karriere-Startseite schließen
(function () {
  var b = document.querySelector('.hinweis button');
  if (b) b.addEventListener('click', function () { b.parentNode.style.display = 'none'; });
})();
