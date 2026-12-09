/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe D2 (Moodle-Aufgabenblatt, Themenblock D).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/d2
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe D2",
  titel: "Drei Fälle mit else if",
  art: "konsole",
  tests: [
    { startwerte: { stunde: 14 }, ausgabe: ["Guten Tag"] },
    { startwerte: { stunde: 11 }, ausgabe: ["Guten Morgen"] },
    { startwerte: { stunde: 12 }, ausgabe: ["Guten Tag"] },
    { startwerte: { stunde: 17 }, ausgabe: ["Guten Tag"] },
    { startwerte: { stunde: 18 }, ausgabe: ["Guten Abend"] },
    { startwerte: { stunde: 0 }, ausgabe: ["Guten Morgen"] },
  ],
});
