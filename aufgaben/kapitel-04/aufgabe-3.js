/*
 * Prüfdatei zu Kapitel 4, Selbstlernaufgabe 3 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Die Studierenden schreiben den Code
 * im p5 Web Editor und kopieren ihn auf die Prüfseite:
 *   pruefen.html?a=kapitel-04/aufgabe-3
 * Diese Datei steht nicht in uebersicht.js und erscheint deshalb nicht auf der Startseite.
 */
aufgabe({
  quelle: "Kapitel 4 · Selbstlernaufgaben Teil 1 · Aufgabe 3",
  titel: "Mit Variablen rechnen",
  art: "konsole",
  tests: [
    { startwerte: { breite: 8, hoehe: 5 }, ausgabe: ["Fläche: 40", "Umfang: 26"] },
    { startwerte: { breite: 10, hoehe: 5 }, ausgabe: ["Fläche: 50", "Umfang: 30"] },
    { startwerte: { breite: 3, hoehe: 7 }, ausgabe: ["Fläche: 21", "Umfang: 20"] },
    { startwerte: { breite: 12, hoehe: 4 }, ausgabe: ["Fläche: 48", "Umfang: 32"] },
    { startwerte: { breite: 2.5, hoehe: 4 }, ausgabe: ["Fläche: 10", "Umfang: 13"] },
  ],
});
