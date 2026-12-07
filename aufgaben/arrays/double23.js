aufgabe({
  titel: "Zweimal 2 oder zweimal 3",
  funktion: "double23",
  themen: ["boolesche Operatoren", "Arrays"],
  parameter: ["zahlen"],
  text: `
    <p>Schreiben Sie eine Funktion <code>double23()</code>, die ein Array mit Zahlen bekommt. Sie gibt <code>true</code> zurück, wenn das Array zweimal die 2 oder zweimal die 3 enthält, sonst <code>false</code>.</p>
    <p>Das Array hat die Länge 0, 1 oder 2.</p>
  `,
  tests: [
    { eingabe: [[2, 2]], erwartet: true },
    { eingabe: [[3, 3]], erwartet: true },
    { eingabe: [[2, 3]], erwartet: false },
    { eingabe: [[3, 2]], erwartet: false },
    { eingabe: [[4, 5]], erwartet: false },
    { eingabe: [[2]], erwartet: false },
    { eingabe: [[3]], erwartet: false },
    { eingabe: [[]], erwartet: false },
    { eingabe: [[3, 4]], erwartet: false },
  ],
});
