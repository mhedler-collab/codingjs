/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe A1 (Moodle-Aufgabenblatt, Themenblock A).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/a1
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe A1",
  titel: "Vergleiche ausgeben",
  art: "konsole",
  tests: [
    { startwerte: { punkte: 75 }, ausgabe: ["true", "true", "true"] },
    { startwerte: { punkte: 50 }, ausgabe: ["true", "true", "false"] },
    { startwerte: { punkte: 100 }, ausgabe: ["true", "false", "false"] },
    { startwerte: { punkte: 30 }, ausgabe: ["false", "true", "false"] },
    { startwerte: { punkte: 80 }, ausgabe: ["true", "true", "false"] },
  ],
});
