/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe C1 (Moodle-Aufgabenblatt, Themenblock C).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/c1
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe C1",
  titel: "Erst entscheiden, dann rechnen",
  art: "konsole",
  tests: [
    { startwerte: { stunde: 23, km: 10 }, ausgabe: ["Fahrpreis: 34 €"] },
    { startwerte: { stunde: 21, km: 10 }, ausgabe: ["Fahrpreis: 24 €"] },
    { startwerte: { stunde: 22, km: 10 }, ausgabe: ["Fahrpreis: 34 €"] },
    { startwerte: { stunde: 8, km: 3 }, ausgabe: ["Fahrpreis: 10 €"] },
    { startwerte: { stunde: 22, km: 0 }, ausgabe: ["Fahrpreis: 4 €"] },
  ],
});
