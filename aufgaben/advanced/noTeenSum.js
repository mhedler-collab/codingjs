aufgabe({
  titel: "Summe ohne Teenager",
  funktion: "noTeenSum",
  themen: ["Rechnen", "if/else", "boolesche Operatoren", "Hilfsfunktion"],
  parameter: ["a", "b", "c"],
  vorgabe: "function noTeenSum(a, b, c) {\n  \n}\n\nfunction fixTeen(n) {\n  \n}\n",
  text: `
    <p>Schreiben Sie eine Funktion <code>noTeenSum()</code>, die drei ganze Zahlen bekommt und ihre Summe zurückgibt.</p>
    <p>Liegt eine Zahl von 13 bis einschließlich 19, zählt sie als 0. Ausnahme: 15 und 16 zählen normal.</p>
    <p>Schreiben Sie dafür zusätzlich eine Hilfsfunktion <code>fixTeen()</code>, die eine Zahl bekommt und sie nach dieser Regel angepasst zurückgibt. So müssen Sie die Regel nicht dreimal schreiben.</p>
  `,
  tests: [
    { eingabe: [1, 2, 3], erwartet: 6 },
    { eingabe: [2, 13, 1], erwartet: 3 },
    { eingabe: [2, 1, 14], erwartet: 3 },
    { eingabe: [2, 1, 15], erwartet: 18 },
    { eingabe: [2, 1, 16], erwartet: 19 },
    { eingabe: [2, 1, 17], erwartet: 3 },
    { eingabe: [17, 1, 2], erwartet: 3 },
    { eingabe: [2, 15, 2], erwartet: 19 },
    { eingabe: [16, 17, 18], erwartet: 16 },
    { eingabe: [17, 18, 19], erwartet: 0 },
    { eingabe: [15, 16, 1], erwartet: 32 },
    { eingabe: [15, 15, 19], erwartet: 30 },
    { eingabe: [15, 19, 16], erwartet: 31 },
    { eingabe: [5, 17, 18], erwartet: 5 },
    { eingabe: [17, 18, 16], erwartet: 16 },
    { eingabe: [17, 19, 18], erwartet: 0 },
  ],
});
