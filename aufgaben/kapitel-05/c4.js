/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe C4 (Moodle-Aufgabenblatt, Themenblock C).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/c4
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe C4",
  titel: "Eine Fehlermeldung verstehen",
  art: "konsole",
  tests: [
    { startwerte: { akku: 15 }, ausgabe: ["Modus: Stromsparen"] },
    { startwerte: { akku: 20 }, ausgabe: ["Modus: Normal"] },
    { startwerte: { akku: 19 }, ausgabe: ["Modus: Stromsparen"] },
    { startwerte: { akku: 100 }, ausgabe: ["Modus: Normal"] },
  ],
});
