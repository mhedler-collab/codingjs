/*
 * Prüfdatei zu Kapitel 11, Selbstlernaufgabe 7 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-11/aufgabe-7
 */
aufgabe({
  quelle: "Kapitel 11 · Selbstlernaufgaben · Aufgabe 7",
  titel: "Leerzeichen ersetzen",
  funktion: "unterstriche",
  parameter: ["text"],
  tests: [
    { eingabe: ["Hallo Welt"], erwartet: "Hallo_Welt" },
    { eingabe: ["mein erster sketch"], erwartet: "mein_erster_sketch" },
    { eingabe: ["Hallo"], erwartet: "Hallo" },
    { eingabe: [""], erwartet: "" },
    { eingabe: [" Anfang"], erwartet: "_Anfang" },
    { eingabe: ["a  b"], erwartet: "a__b" },
  ],
});
