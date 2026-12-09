/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe A5 (Moodle-Aufgabenblatt, Themenblock A).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/a5
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe A5",
  titel: "Rechnen in der Bedingung",
  art: "konsole",
  tests: [
    { startwerte: { zahl: 30 }, ausgabe: ["true", "false", "true", "false"] },
    { startwerte: { zahl: 35 }, ausgabe: ["false", "true", "false", "true"] },
    { startwerte: { zahl: 14 }, ausgabe: ["true", "true", "false", "false"] },
    { startwerte: { zahl: 31 }, ausgabe: ["false", "false", "false", "true"] },
    { startwerte: { zahl: 20 }, ausgabe: ["true", "false", "true", "false"] },
    { startwerte: { zahl: 49 }, ausgabe: ["false", "true", "false", "true"] },
  ],
});
