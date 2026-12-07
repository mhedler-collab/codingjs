aufgabe({
  titel: "Summe bis n",
  funktion: "summeBis",
  themen: ["Rechnen", "Schleifen"],
  parameter: ["n"],
  text: `
    <p>Schreiben Sie eine Funktion <code>summeBis()</code>, die eine ganze Zahl <code>n</code> bekommt und die Summe 1 + 2 + … + n zurückgibt.</p>
    <p>Für n = 0 ist die Summe 0.</p>
  `,
  tests: [
    { eingabe: [1], erwartet: 1 },
    { eingabe: [3], erwartet: 6 },
    { eingabe: [10], erwartet: 55 },
    { eingabe: [0], erwartet: 0 },
    { eingabe: [5], erwartet: 15 },
    { eingabe: [100], erwartet: 5050 },
  ],
});
