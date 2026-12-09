/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe C2 (Moodle-Aufgabenblatt, Themenblock C).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/c2
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe C2",
  titel: "Zwei Wege mit else",
  art: "konsole",
  tests: [
    { startwerte: { zahl: 14 }, ausgabe: ["14 ist gerade"] },
    { startwerte: { zahl: 7 }, ausgabe: ["7 ist ungerade"] },
    { startwerte: { zahl: 0 }, ausgabe: ["0 ist gerade"] },
    { startwerte: { zahl: 1 }, ausgabe: ["1 ist ungerade"] },
    { startwerte: { zahl: 100 }, ausgabe: ["100 ist gerade"] },
  ],
});
