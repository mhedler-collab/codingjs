/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe B1 (Moodle-Aufgabenblatt, Themenblock B).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/b1
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe B1",
  titel: "Eine einfache if-Anweisung",
  art: "konsole",
  tests: [
    { startwerte: { temperatur: 32 }, ausgabe: ["Hitzefrei", "Ende"] },
    { startwerte: { temperatur: 30 }, ausgabe: ["Hitzefrei", "Ende"] },
    { startwerte: { temperatur: 29 }, ausgabe: ["Ende"] },
    { startwerte: { temperatur: 15 }, ausgabe: ["Ende"] },
  ],
});
