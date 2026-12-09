/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe D3 (Moodle-Aufgabenblatt, Themenblock D).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/d3
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe D3",
  titel: "Eine Meldung statt zwei",
  art: "konsole",
  tests: [
    { startwerte: { bestellwert: 120 }, ausgabe: ["10 % Rabatt"] },
    { startwerte: { bestellwert: 100 }, ausgabe: ["10 % Rabatt"] },
    { startwerte: { bestellwert: 99 }, ausgabe: ["5 % Rabatt"] },
    { startwerte: { bestellwert: 50 }, ausgabe: ["5 % Rabatt"] },
    { startwerte: { bestellwert: 49 }, ausgabe: ["Kein Rabatt"] },
    { startwerte: { bestellwert: 0 }, ausgabe: ["Kein Rabatt"] },
  ],
});
