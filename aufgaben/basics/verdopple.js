aufgabe({
  titel: "Verdoppeln",
  funktion: "verdopple",
  themen: ["Rechnen"],
  parameter: ["zahl"],
  text: `
    <p>Schreiben Sie eine Funktion <code>verdopple()</code>, die eine Zahl bekommt und das Doppelte der Zahl zurückgibt.</p>
  `,
  tests: [
    { eingabe: [4], erwartet: 8 },
    { eingabe: [0], erwartet: 0 },
    { eingabe: [-6], erwartet: -12 },
    { eingabe: [1.5], erwartet: 3 },
    { eingabe: [50], erwartet: 100 },
    { eingabe: [-0.5], erwartet: -1 },
  ],
});
