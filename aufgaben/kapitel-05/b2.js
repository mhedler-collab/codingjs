/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe B2 (Moodle-Aufgabenblatt, Themenblock B).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/b2
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe B2",
  titel: "Im Block eine Variable ändern",
  art: "konsole",
  tests: [
    { startwerte: { alter: 15 }, ausgabe: ["Preis: 5"] },
    { startwerte: { alter: 17 }, ausgabe: ["Preis: 5"] },
    { startwerte: { alter: 18 }, ausgabe: ["Preis: 10"] },
    { startwerte: { alter: 30 }, ausgabe: ["Preis: 10"] },
  ],
});
