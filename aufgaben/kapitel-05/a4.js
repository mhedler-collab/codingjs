/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe A4 (Moodle-Aufgabenblatt, Themenblock A).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/a4
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe A4",
  titel: "Regeln selbst formulieren",
  art: "konsole",
  tests: [
    { startwerte: { akku: 15, bestellwert: 50, note: 4.0, eingabe: "Geheim" }, ausgabe: ["true", "true", "true", "true"] },
    { startwerte: { akku: 20, bestellwert: 49.99, note: 4.3, eingabe: "geheim" }, ausgabe: ["false", "false", "false", "false"] },
    { startwerte: { akku: 19, bestellwert: 50.01, note: 1.3, eingabe: "hallo" }, ausgabe: ["true", "true", "true", "true"] },
    { startwerte: { akku: 0, bestellwert: 120, note: 4.0, eingabe: "geheim" }, ausgabe: ["true", "true", "true", "false"] },
    { startwerte: { akku: 85, bestellwert: 10, note: 5.0, eingabe: "GEHEIM" }, ausgabe: ["false", "false", "false", "true"] },
  ],
});
