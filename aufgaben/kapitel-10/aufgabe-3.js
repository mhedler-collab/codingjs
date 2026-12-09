/*
 * Prüfdatei zu Kapitel 10, Selbstlernaufgabe 3 (Moodle-Aufgabenblatt).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-10/aufgabe-3
 */
aufgabe({
  quelle: "Kapitel 10 · Selbstlernaufgaben · Aufgabe 3",
  titel: "Den Stundenplan ändern",
  art: "konsole",
  tests: [
    { startwerte: { plan: [["Mathe", "Deutsch", "Sport"], ["Englisch", "Mathe", "Kunst"]] },
      ausgabe: ["Musik", "Mathe (Raum 12)", "3", "Sport"] },
    { startwerte: { plan: [["Physik", "Chemie", "Bio"], ["Sport", "Kunst", "Englisch"]] },
      ausgabe: ["Musik", "Physik (Raum 12)", "3", "Sport"] },
    { startwerte: { plan: [["Deutsch", "Mathe", "Geschichte", "Sport"], ["Erdkunde", "Englisch", "Kunst", "Mathe"]] },
      ausgabe: ["Musik", "Deutsch (Raum 12)", "3", "Sport"] },
  ],
});
