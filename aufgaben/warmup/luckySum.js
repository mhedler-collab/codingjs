aufgabe({
  titel: "Glückssumme",
  funktion: "luckySum",
  themen: ["Rechnen", "Mehrfachverzweigung"],
  parameter: ["a", "b", "c"],
  text: `
    <p>Schreiben Sie eine Funktion <code>luckySum()</code>, die drei ganze Zahlen bekommt und ihre Summe zurückgibt.</p>
    <p>Ist eine der Zahlen 13, zählt sie nicht mit, und auch die Zahlen rechts davon zählen nicht mehr. Ist zum Beispiel <code>b</code> gleich 13, zählen <code>b</code> und <code>c</code> nicht.</p>
  `,
  tests: [
    { eingabe: [1, 2, 3], erwartet: 6 },
    { eingabe: [1, 2, 13], erwartet: 3 },
    { eingabe: [1, 13, 3], erwartet: 1 },
    { eingabe: [1, 13, 13], erwartet: 1 },
    { eingabe: [6, 5, 2], erwartet: 13 },
    { eingabe: [13, 2, 3], erwartet: 0 },
    { eingabe: [13, 2, 13], erwartet: 0 },
    { eingabe: [13, 13, 2], erwartet: 0 },
    { eingabe: [9, 4, 13], erwartet: 13 },
    { eingabe: [8, 13, 2], erwartet: 8 },
    { eingabe: [7, 2, 1], erwartet: 10 },
    { eingabe: [3, 3, 13], erwartet: 6 },
  ],
});
