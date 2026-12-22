/*
 * Prüfdatei zu Kapitel 11, Selbstlernaufgabe 5 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-11/aufgabe-5
 */
aufgabe({
  quelle: "Kapitel 11 · Selbstlernaufgaben · Aufgabe 5",
  titel: "Leerzeichen zählen",
  funktion: "zaehleLeerzeichen",
  parameter: ["text"],
  tests: [
    { eingabe: ["Hallo Welt"], erwartet: 1 },
    { eingabe: ["Ich lerne heute Strings"], erwartet: 3 },
    { eingabe: ["Hallo"], erwartet: 0 },
    { eingabe: [""], erwartet: 0 },
    { eingabe: ["a b c d"], erwartet: 3 },
    { eingabe: [" "], erwartet: 1 },
    { eingabe: ["Ende "], erwartet: 1 },
  ],
});
