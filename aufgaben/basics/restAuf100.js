aufgabe({
  titel: "Rest bis 100",
  funktion: "restAuf100",
  themen: ["Rechnen"],
  parameter: ["zahl"],
  text: `
    <p>Schreiben Sie eine Funktion <code>restAuf100()</code>, die eine Zahl bekommt und zurückgibt, wie viel bis 100 fehlt.</p>
  `,
  tests: [
    { eingabe: [30], erwartet: 70 },
    { eingabe: [100], erwartet: 0 },
    { eingabe: [0], erwartet: 100 },
    { eingabe: [120], erwartet: -20 },
    { eingabe: [99], erwartet: 1 },
    { eingabe: [-5], erwartet: 105 },
  ],
});
