/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe C3 (Moodle-Aufgabenblatt, Themenblock C).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/c3
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe C3",
  titel: "Texte vergleichen",
  art: "konsole",
  tests: [
    { startwerte: { eingabe: "sesam" }, ausgabe: ["Zugang erlaubt"] },
    { startwerte: { eingabe: "Sesam" }, ausgabe: ["Zugang verweigert"] },
    { startwerte: { eingabe: "sesam " }, ausgabe: ["Zugang verweigert"] },
    { startwerte: { eingabe: "geheim" }, ausgabe: ["Zugang verweigert"] },
  ],
});
