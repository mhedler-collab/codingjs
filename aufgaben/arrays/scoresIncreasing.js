aufgabe({
  titel: "Steigende Punkte",
  funktion: "scoresIncreasing",
  themen: ["if/else", "Schleifen", "Arrays"],
  parameter: ["punkte"],
  text: `
    <p>Schreiben Sie eine Funktion <code>scoresIncreasing()</code>, die ein Array mit Punktzahlen bekommt. Sie gibt <code>true</code> zurück, wenn jede Punktzahl gleich oder größer als die vorherige ist, sonst <code>false</code>.</p>
    <p>Das Array hat mindestens zwei Elemente.</p>
  `,
  tests: [
    { eingabe: [[1, 3, 4]], erwartet: true },
    { eingabe: [[1, 3, 2]], erwartet: false },
    { eingabe: [[1, 1, 4]], erwartet: true },
    { eingabe: [[1, 1, 2, 4, 4, 7]], erwartet: true },
    { eingabe: [[1, 1, 2, 4, 3, 7]], erwartet: false },
  ],
});
