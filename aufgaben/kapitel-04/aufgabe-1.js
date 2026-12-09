/*
 * Prüfdatei zu Kapitel 4, Selbstlernaufgabe 1 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-04/aufgabe-1
 */
aufgabe({
  quelle: "Kapitel 4 · Selbstlernaufgaben Teil 1 · Aufgabe 1",
  titel: "Eine Variable anlegen und ausgeben",
  art: "konsole",
  tests: [
    { startwerte: { punkte: 10 }, ausgabe: ["Punkte: 10"] },
    { startwerte: { punkte: 7 }, ausgabe: ["Punkte: 7"] },
    { startwerte: { punkte: 0 }, ausgabe: ["Punkte: 0"] },
  ],
});
