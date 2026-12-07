aufgabe({
  titel: "Summe eines Arrays",
  funktion: "summeArray",
  themen: ["Rechnen", "Schleifen", "Arrays"],
  parameter: ["zahlen"],
  text: `
    <p>Schreiben Sie eine Funktion <code>summeArray()</code>, die ein Array mit Zahlen bekommt und die Summe aller Werte im Array zurückgibt.</p>
    <p>Für ein leeres Array ist die Summe 0.</p>
  `,
  eingabeUnveraendert: true,
  tests: [
    { eingabe: [[1, 2, 3]], erwartet: 6 },
    { eingabe: [[5]], erwartet: 5 },
    { eingabe: [[]], erwartet: 0 },
    { eingabe: [[-2, 2]], erwartet: 0 },
    { eingabe: [[10, 20, 30, 40]], erwartet: 100 },
    { eingabe: [[0, 0, 7]], erwartet: 7 },
  ],
});
