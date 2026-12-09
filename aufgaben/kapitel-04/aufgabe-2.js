/*
 * Prüfdatei zu Kapitel 4, Selbstlernaufgabe 2 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-04/aufgabe-2
 */
// Nur der Startwert in "let punkte = …" wird ersetzt, "punkte = 25;" bleibt.
aufgabe({
  quelle: "Kapitel 4 · Selbstlernaufgaben Teil 1 · Aufgabe 2",
  titel: "Den Wert ändern",
  art: "konsole",
  tests: [
    { startwerte: { punkte: 10 }, ausgabe: ["Punkte: 10", "Punkte: 25"] },
    { startwerte: { punkte: 3 }, ausgabe: ["Punkte: 3", "Punkte: 25"] },
    { startwerte: { punkte: 40 }, ausgabe: ["Punkte: 40", "Punkte: 25"] },
  ],
});
