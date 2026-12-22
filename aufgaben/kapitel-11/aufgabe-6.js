/*
 * Prüfdatei zu Kapitel 11, Selbstlernaufgabe 6 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-11/aufgabe-6
 */
aufgabe({
  quelle: "Kapitel 11 · Selbstlernaufgaben · Aufgabe 6",
  titel: "Ist der Benutzername erlaubt?",
  funktion: "hatLeerzeichen",
  parameter: ["text"],
  tests: [
    { eingabe: ["anna_s"], erwartet: false },
    { eingabe: ["anna s"], erwartet: true },
    { eingabe: ["anna "], erwartet: true },
    { eingabe: [""], erwartet: false },
    { eingabe: [" anna"], erwartet: true },
    { eingabe: ["annaschmidt"], erwartet: false },
  ],
});
