aufgabe({
  titel: "Quadrat",
  funktion: "quadrat",
  themen: ["Rechnen"],
  parameter: ["zahl"],
  text: `
    <p>Schreiben Sie eine Funktion <code>quadrat()</code>, die eine Zahl bekommt und die Zahl mal sich selbst zurückgibt.</p>
  `,
  tests: [
    { eingabe: [3], erwartet: 9 },
    { eingabe: [0], erwartet: 0 },
    { eingabe: [-4], erwartet: 16 },
    { eingabe: [10], erwartet: 100 },
    { eingabe: [1], erwartet: 1 },
    { eingabe: [0.5], erwartet: 0.25 },
  ],
});
