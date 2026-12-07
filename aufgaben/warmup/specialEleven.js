aufgabe({
  titel: "Besondere Elf",
  funktion: "specialEleven",
  themen: ["Rechnen", "boolesche Operatoren"],
  parameter: ["n"],
  text: `
    <p>Eine Zahl ist besonders, wenn sie ein Vielfaches von 11 ist oder um 1 größer als ein Vielfaches von 11.</p>
    <p>Schreiben Sie eine Funktion <code>specialEleven()</code>, die für eine nicht negative Zahl <code>true</code> zurückgibt, wenn sie besonders ist, sonst <code>false</code>.</p>
  `,
  tests: [
    { eingabe: [22], erwartet: true },
    { eingabe: [23], erwartet: true },
    { eingabe: [24], erwartet: false },
    { eingabe: [21], erwartet: false },
    { eingabe: [11], erwartet: true },
    { eingabe: [12], erwartet: true },
    { eingabe: [10], erwartet: false },
    { eingabe: [9], erwartet: false },
    { eingabe: [8], erwartet: false },
    { eingabe: [0], erwartet: true },
    { eingabe: [1], erwartet: true },
    { eingabe: [2], erwartet: false },
    { eingabe: [121], erwartet: true },
    { eingabe: [122], erwartet: true },
    { eingabe: [123], erwartet: false },
    { eingabe: [46], erwartet: false },
    { eingabe: [49], erwartet: false },
    { eingabe: [52], erwartet: false },
    { eingabe: [54], erwartet: false },
    { eingabe: [55], erwartet: true },
  ],
});
