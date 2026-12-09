/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe D4 (Moodle-Aufgabenblatt, Themenblock D).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/d4
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe D4",
  titel: "Die Reihenfolge reparieren",
  art: "konsole",
  tests: [
    { startwerte: { temperatur: 35 }, ausgabe: ["heiß"] },
    { startwerte: { temperatur: 25 }, ausgabe: ["warm"] },
    { startwerte: { temperatur: 15 }, ausgabe: ["kühl"] },
    { startwerte: { temperatur: 5 }, ausgabe: ["kalt"] },
    { startwerte: { temperatur: 30 }, ausgabe: ["warm"] },
    { startwerte: { temperatur: 20 }, ausgabe: ["kühl"] },
    { startwerte: { temperatur: 10 }, ausgabe: ["kalt"] },
  ],
});
