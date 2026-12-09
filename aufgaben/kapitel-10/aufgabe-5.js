/*
 * Prüfdatei zu Kapitel 10, Selbstlernaufgabe 5 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-10/aufgabe-5
 */
aufgabe({
  quelle: "Kapitel 10 · Selbstlernaufgaben · Aufgabe 5",
  titel: "Die Messwerte als Tabelle",
  art: "konsole",
  tests: [
    { startwerte: { temperaturen: [[12, 15, 18, 14], [10, 13, 17, 16], [9, 11, 14, 12]] },
      ausgabe: ["Tag 0: 12 15 18 14 ", "Tag 1: 10 13 17 16 ", "Tag 2: 9 11 14 12 "] },
    { startwerte: { temperaturen: [[5, 8, 11, 9, 6], [4, 7, 12, 10, 7]] },
      ausgabe: ["Tag 0: 5 8 11 9 6 ", "Tag 1: 4 7 12 10 7 "] },
    { startwerte: { temperaturen: [[-2, 1, 3], [-5, 0, 2], [-4, -1, 1], [0, 2, 5]] },
      ausgabe: ["Tag 0: -2 1 3 ", "Tag 1: -5 0 2 ", "Tag 2: -4 -1 1 ", "Tag 3: 0 2 5 "] },
  ],
});
