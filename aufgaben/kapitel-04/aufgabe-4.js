/*
 * Prüfdatei zu Kapitel 4, Selbstlernaufgabe 4 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-04/aufgabe-4
 */
aufgabe({
  quelle: "Kapitel 4 · Selbstlernaufgaben Teil 1 · Aufgabe 4",
  titel: "Einen Wert schrittweise verändern",
  art: "konsole",
  tests: [
    { startwerte: { leben: 3 }, ausgabe: ["Leben: 3", "Leben: 4", "Leben: 6", "Leben: 5"] },
    { startwerte: { leben: 10 }, ausgabe: ["Leben: 10", "Leben: 11", "Leben: 13", "Leben: 12"] },
    { startwerte: { leben: 0 }, ausgabe: ["Leben: 0", "Leben: 1", "Leben: 3", "Leben: 2"] },
  ],
});
