aufgabe({
  titel: "Plus zehn",
  funktion: "plusZehn",
  themen: ["Rechnen"],
  parameter: ["zahl"],
  text: `
    <p>Schreiben Sie eine Funktion <code>plusZehn()</code>, die eine Zahl bekommt und die Zahl plus 10 zurückgibt.</p>
  `,
  tests: [
    { eingabe: [5], erwartet: 15 },
    { eingabe: [0], erwartet: 10 },
    { eingabe: [-3], erwartet: 7 },
    { eingabe: [2.5], erwartet: 12.5 },
    { eingabe: [100], erwartet: 110 },
    { eingabe: [-10], erwartet: 0 },
  ],
});
