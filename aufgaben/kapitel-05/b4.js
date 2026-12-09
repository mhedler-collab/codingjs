/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe B4 (Moodle-Aufgabenblatt, Themenblock B).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/b4
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe B4",
  titel: "Der stille Fehler",
  art: "konsole",
  tests: [
    { startwerte: { bestellwert: 60 }, ausgabe: ["Gesamt: 60"] },
    { startwerte: { bestellwert: 50 }, ausgabe: ["Gesamt: 50"] },
    { startwerte: { bestellwert: 40 }, ausgabe: ["Gesamt: 44.95"] },
    { startwerte: { bestellwert: 45 }, ausgabe: ["Gesamt: 49.95"] },
  ],
});
