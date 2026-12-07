aufgabe({
  titel: "Fast eine Summe",
  funktion: "sortaSum",
  themen: ["Rechnen", "if/else", "boolesche Operatoren"],
  parameter: ["a", "b"],
  text: `
    <p>Schreiben Sie eine Funktion <code>sortaSum()</code>, die zwei ganze Zahlen bekommt und ihre Summe zurückgibt.</p>
    <p>Summen von 10 bis einschließlich 19 sind allerdings verboten: Dann gibt die Funktion stattdessen 20 zurück.</p>
  `,
  tests: [
    { eingabe: [3, 4], erwartet: 7 },
    { eingabe: [9, 4], erwartet: 20 },
    { eingabe: [10, 11], erwartet: 21 },
    { eingabe: [12, -3], erwartet: 9 },
    { eingabe: [-3, 12], erwartet: 9 },
    { eingabe: [4, 5], erwartet: 9 },
    { eingabe: [4, 6], erwartet: 20 },
    { eingabe: [14, 7], erwartet: 21 },
    { eingabe: [14, 6], erwartet: 20 },
  ],
});
