aufgabe({
  titel: "Zwei Zweien nebeneinander",
  funktion: "has22",
  themen: ["if/else", "boolesche Operatoren", "Schleifen", "Arrays"],
  parameter: ["zahlen"],
  text: `
    <p>Schreiben Sie eine Funktion <code>has22()</code>, die ein Array mit Zahlen bekommt. Sie gibt <code>true</code> zurück, wenn irgendwo im Array eine 2 direkt neben einer 2 steht, sonst <code>false</code>.</p>
  `,
  tests: [
    { eingabe: [[1, 2, 2]], erwartet: true },
    { eingabe: [[1, 2, 1, 2]], erwartet: false },
    { eingabe: [[2, 1, 2]], erwartet: false },
    { eingabe: [[2, 2, 1, 2]], erwartet: true },
    { eingabe: [[1, 3, 2]], erwartet: false },
    { eingabe: [[1, 3, 2, 2]], erwartet: true },
    { eingabe: [[2, 3, 2, 2]], erwartet: true },
    { eingabe: [[4, 2, 4, 2, 2, 5]], erwartet: true },
    { eingabe: [[1, 2]], erwartet: false },
    { eingabe: [[2, 2]], erwartet: true },
    { eingabe: [[2]], erwartet: false },
    { eingabe: [[]], erwartet: false },
    { eingabe: [[3, 3, 2, 2]], erwartet: true },
    { eingabe: [[5, 2, 5, 2]], erwartet: false },
  ],
});
