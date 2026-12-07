aufgabe({
  titel: "Die Zweien ergeben 8",
  funktion: "sum28",
  themen: ["if/else", "Schleifen", "Arrays"],
  parameter: ["zahlen"],
  text: `
    <p>Schreiben Sie eine Funktion <code>sum28()</code>, die ein Array mit Zahlen bekommt. Sie gibt <code>true</code> zurück, wenn die Summe aller Zweien im Array genau 8 ist, sonst <code>false</code>.</p>
  `,
  tests: [
    { eingabe: [[2, 3, 2, 2, 4, 2]], erwartet: true },
    { eingabe: [[2, 3, 2, 2, 4, 2, 2]], erwartet: false },
    { eingabe: [[1, 2, 3, 4]], erwartet: false },
    { eingabe: [[2, 2, 2, 2]], erwartet: true },
    { eingabe: [[1, 2, 2, 2, 2, 4]], erwartet: true },
    { eingabe: [[]], erwartet: false },
    { eingabe: [[2]], erwartet: false },
    { eingabe: [[8]], erwartet: false },
    { eingabe: [[2, 2, 2]], erwartet: false },
    { eingabe: [[2, 2, 2, 2, 2]], erwartet: false },
    { eingabe: [[1, 2, 2, 1, 2, 2]], erwartet: true },
    { eingabe: [[5, 2, 2, 2, 4, 2]], erwartet: true },
  ],
});
