/*
 * Prüfdatei zu Kapitel 10, Selbstlernaufgabe 4 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-10/aufgabe-4
 */
aufgabe({
  quelle: "Kapitel 10 · Selbstlernaufgaben · Aufgabe 4",
  titel: "Ein Tag und eine Uhrzeit",
  art: "konsole",
  tests: [
    { startwerte: { temperaturen: [[12, 15, 18, 14], [10, 13, 17, 16], [9, 11, 14, 12]] },
      ausgabe: ["Durchschnitt Tag 1: 14", "Tag 0, 6 Uhr: 12", "Tag 1, 6 Uhr: 10", "Tag 2, 6 Uhr: 9"] },
    { startwerte: { temperaturen: [[20, 24, 27, 22], [18, 21, 25, 24], [16, 19, 22, 19]] },
      ausgabe: ["Durchschnitt Tag 1: 22", "Tag 0, 6 Uhr: 20", "Tag 1, 6 Uhr: 18", "Tag 2, 6 Uhr: 16"] },
    { startwerte: { temperaturen: [[5, 8, 11, 9, 6], [4, 7, 12, 10, 7]] },
      ausgabe: ["Durchschnitt Tag 1: 8", "Tag 0, 6 Uhr: 5", "Tag 1, 6 Uhr: 4"] },
    { startwerte: { temperaturen: [[-2, 1, 3], [-5, 0, 2], [-4, -1, 1], [0, 2, 5]] },
      ausgabe: ["Durchschnitt Tag 1: -1", "Tag 0, 6 Uhr: -2", "Tag 1, 6 Uhr: -5", "Tag 2, 6 Uhr: -4", "Tag 3, 6 Uhr: 0"] },
  ],
});
