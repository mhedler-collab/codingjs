/*
 * Prüfdatei zu Kapitel 10, Selbstlernaufgabe 6 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-10/aufgabe-6
 */
aufgabe({
  quelle: "Kapitel 10 · Selbstlernaufgaben · Aufgabe 6",
  titel: "Der wärmste Wert jedes Tages",
  art: "konsole",
  tests: [
    { startwerte: { temperaturen: [[12, 15, 18, 14], [10, 13, 17, 16], [9, 11, 14, 12]] },
      ausgabe: ["Tag 0, höchster Wert: 18", "Tag 1, höchster Wert: 17", "Tag 2, höchster Wert: 14"] },
    { startwerte: { temperaturen: [[22, 19, 17, 15], [14, 18, 21, 25], [16, 16, 16, 16]] },
      ausgabe: ["Tag 0, höchster Wert: 22", "Tag 1, höchster Wert: 25", "Tag 2, höchster Wert: 16"] },
    { startwerte: { temperaturen: [[5, 8, 11, 9, 6], [4, 7, 12, 10, 7]] },
      ausgabe: ["Tag 0, höchster Wert: 11", "Tag 1, höchster Wert: 12"] },
    { startwerte: { temperaturen: [[-6, -2, -1, -4], [-8, -5, -3, -7], [-9, -6, -4, -5]] },
      ausgabe: ["Tag 0, höchster Wert: -1", "Tag 1, höchster Wert: -3", "Tag 2, höchster Wert: -4"] },
  ],
});
