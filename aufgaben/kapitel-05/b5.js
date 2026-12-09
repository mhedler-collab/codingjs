/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe B5 (Moodle-Aufgabenblatt, Themenblock B).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/b5
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe B5",
  titel: "Treuepunkte",
  art: "konsole",
  tests: [
    { startwerte: { einkaeufe: 6, punkte: 85 }, ausgabe: ["Punkte: 5 Gutschein: 5 €"] },
    { startwerte: { einkaeufe: 4, punkte: 85 }, ausgabe: ["Punkte: 85 Gutschein: 0 €"] },
    { startwerte: { einkaeufe: 5, punkte: 80 }, ausgabe: ["Punkte: 0 Gutschein: 5 €"] },
    { startwerte: { einkaeufe: 5, punkte: 79 }, ausgabe: ["Punkte: 99 Gutschein: 0 €"] },
    { startwerte: { einkaeufe: 2, punkte: 120 }, ausgabe: ["Punkte: 20 Gutschein: 5 €"] },
  ],
});
