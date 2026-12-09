/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe C5 (Moodle-Aufgabenblatt, Themenblock C).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/c5
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe C5",
  titel: "Achterbahn: eine if-Anweisung in der anderen",
  art: "konsole",
  tests: [
    { startwerte: { groesse: 135 }, ausgabe: ["Einsteigen erlaubt", "Nur mit Begleitung"] },
    { startwerte: { groesse: 119 }, ausgabe: ["Leider zu klein"] },
    { startwerte: { groesse: 120 }, ausgabe: ["Einsteigen erlaubt", "Nur mit Begleitung"] },
    { startwerte: { groesse: 139 }, ausgabe: ["Einsteigen erlaubt", "Nur mit Begleitung"] },
    { startwerte: { groesse: 140 }, ausgabe: ["Einsteigen erlaubt"] },
    { startwerte: { groesse: 180 }, ausgabe: ["Einsteigen erlaubt"] },
  ],
});
