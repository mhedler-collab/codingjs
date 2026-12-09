/*
 * Prüfdatei zu Kapitel 10, Selbstlernaufgabe 7 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-10/aufgabe-7
 */
aufgabe({
  quelle: "Kapitel 10 · Selbstlernaufgaben · Aufgabe 7",
  titel: "Messfehler korrigieren",
  art: "konsole",
  tests: [
    { startwerte: { temperaturen: [[12, 15, 18, 14], [10, 13, 17, 16], [9, 11, 14, 12]] },
      ausgabe: ["[10, 13, 16, 12]", "[8, 11, 15, 14]", "[7, 9, 12, 10]"] },
    { startwerte: { temperaturen: [[20, 24, 27, 22], [18, 21, 25, 24], [16, 19, 22, 19]] },
      ausgabe: ["[18, 22, 25, 20]", "[16, 19, 23, 22]", "[14, 17, 20, 17]"] },
    { startwerte: { temperaturen: [[5, 8, 11, 9, 6], [4, 7, 12, 10, 7], [1, 0, 3, 2, 4]] },
      ausgabe: ["[3, 6, 9, 7, 4]", "[2, 5, 10, 8, 5]", "[-1, -2, 1, 0, 2]"] },
  ],
});
