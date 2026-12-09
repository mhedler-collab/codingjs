/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe A3 (Moodle-Aufgabenblatt, Themenblock A).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/a3
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe A3",
  titel: "Grenzwerte genau übersetzen",
  art: "konsole",
  tests: [
    { startwerte: { alter: 18, preis: 12, budget: 30 }, ausgabe: ["true", "false", "true", "false"] },
    { startwerte: { alter: 17, preis: 15, budget: 30 }, ausgabe: ["false", "false", "true", "false"] },
    { startwerte: { alter: 19, preis: 10, budget: 30 }, ausgabe: ["true", "true", "true", "true"] },
    { startwerte: { alter: 18, preis: 12, budget: 36 }, ausgabe: ["true", "false", "true", "true"] },
    { startwerte: { alter: 30, preis: 20, budget: 40 }, ausgabe: ["true", "true", "true", "false"] },
  ],
});
