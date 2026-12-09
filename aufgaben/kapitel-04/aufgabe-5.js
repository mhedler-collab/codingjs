/*
 * Prüfdatei zu Kapitel 4, Selbstlernaufgabe 5 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-04/aufgabe-5
 */
// Geprüft wird der Endstand der Aufgabe, also mit der Zeile für hausnummer.
aufgabe({
  quelle: "Kapitel 4 · Selbstlernaufgaben Teil 1 · Aufgabe 5",
  titel: "Zahl, Text oder Wahrheitswert?",
  art: "konsole",
  tests: [
    { startwerte: { alter: 20, vorname: "Mia", istAngemeldet: true, hausnummer: "12" },
      ausgabe: ["number string boolean", "string"] },
    { startwerte: { alter: 35, vorname: "Tom", istAngemeldet: false, hausnummer: "7" },
      ausgabe: ["number string boolean", "string"] },
  ],
});
