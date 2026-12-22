/*
 * Prüfdatei zu Kapitel 11, Selbstlernaufgabe 1 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-11/aufgabe-1
 */
aufgabe({
  quelle: "Kapitel 11 · Selbstlernaufgaben · Aufgabe 1",
  titel: "Zeichen lesen",
  art: "konsole",
  tests: [
    { startwerte: { stadt: "Stuttgart" }, ausgabe: ["S", "t", "9", "t"] },
    { startwerte: { stadt: "Heilbronn" }, ausgabe: ["H", "b", "9", "n"] },
    { startwerte: { stadt: "Pforzheim" }, ausgabe: ["P", "z", "9", "m"] },
    { startwerte: { stadt: "Ludwigsburg" }, ausgabe: ["L", "i", "11", "g"] },
    { startwerte: { stadt: "Tübingen" }, ausgabe: ["T", "n", "8", "n"] },
  ],
});
