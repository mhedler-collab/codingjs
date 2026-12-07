aufgabe({
  titel: "Summe der geraden Zahlen",
  funktion: "summeGeradeBis",
  themen: ["if/else", "Schleifen"],
  parameter: ["n"],
  text: `
    <p>Schreiben Sie eine Funktion <code>summeGeradeBis()</code>, die eine ganze Zahl <code>n</code> bekommt und die Summe aller geraden Zahlen von 1 bis n zurückgibt.</p>
    <p>Gibt es keine gerade Zahl im Bereich, ist die Summe 0.</p>
  `,
  tests: [
    { eingabe: [6], erwartet: 12 },
    { eingabe: [7], erwartet: 12 },
    { eingabe: [1], erwartet: 0 },
    { eingabe: [10], erwartet: 30 },
    { eingabe: [2], erwartet: 2 },
    { eingabe: [0], erwartet: 0 },
  ],
});
