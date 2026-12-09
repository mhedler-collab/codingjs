/*
 * Prüfdatei zu Kapitel 10, Selbstlernaufgabe 8 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-10/aufgabe-8
 */
aufgabe({
  quelle: "Kapitel 10 · Selbstlernaufgaben · Aufgabe 8",
  titel: "Korrektur als Funktion",
  art: "konsole",
  tests: [
    { startwerte: { temperaturen: [[12, 15, 18, 14], [10, 13, 17, 16], [9, 11, 14, 12]], messung: [[5, 6, 7], [8, 9, 10]] },
      ausgabe: ["[10, 13, 16, 12]", "[7, 8, 9]", "[8, 11, 14, 10]"] },
    { startwerte: { temperaturen: [[20, 24, 27, 22], [18, 21, 25, 24], [16, 19, 22, 19]], messung: [[3, 4], [5, 6], [7, 8]] },
      ausgabe: ["[18, 22, 25, 20]", "[4, 5]", "[16, 20, 23, 18]"] },
    { startwerte: { temperaturen: [[5, 8, 11], [4, 7, 12], [1, 0, 3]], messung: [[10, 20, 30, 40], [50, 60, 70, 80]] },
      ausgabe: ["[3, 6, 9]", "[49, 59, 69, 79]", "[1, 4, 7]"] },
  ],
});
