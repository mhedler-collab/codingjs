aufgabe({
  titel: "Tisch im Restaurant",
  funktion: "dateFashion",
  themen: ["Mehrfachverzweigung", "boolesche Operatoren"],
  parameter: ["du", "begleitung"],
  text: `
    <p>Sie und Ihre Begleitung möchten einen Tisch in einem Restaurant. <code>du</code> ist, wie schick Ihre Kleidung ist, <code>begleitung</code> wie schick die Kleidung Ihrer Begleitung ist, jeweils von 0 bis 10.</p>
    <p>Das Ergebnis ist eine Zahl: 0 = nein, 1 = vielleicht, 2 = ja. Ist einer von Ihnen sehr schick (8 oder mehr), ist das Ergebnis 2. Ausnahme: Hat einer von Ihnen 2 oder weniger, ist das Ergebnis 0. Sonst ist das Ergebnis 1.</p>
    <p>Schreiben Sie eine Funktion <code>dateFashion()</code>, die das Ergebnis zurückgibt.</p>
  `,
  tests: [
    { eingabe: [5, 10], erwartet: 2 },
    { eingabe: [5, 2], erwartet: 0 },
    { eingabe: [5, 5], erwartet: 1 },
    { eingabe: [3, 3], erwartet: 1 },
    { eingabe: [10, 2], erwartet: 0 },
    { eingabe: [2, 9], erwartet: 0 },
    { eingabe: [9, 9], erwartet: 2 },
    { eingabe: [10, 5], erwartet: 2 },
    { eingabe: [2, 2], erwartet: 0 },
    { eingabe: [3, 7], erwartet: 1 },
    { eingabe: [2, 7], erwartet: 0 },
    { eingabe: [6, 2], erwartet: 0 },
  ],
});
