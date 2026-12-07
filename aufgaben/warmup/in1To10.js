aufgabe({
  titel: "Zwischen 1 und 10",
  funktion: "in1To10",
  themen: ["if/else", "boolesche Operatoren"],
  parameter: ["n", "aussen"],
  text: `
    <p>Schreiben Sie eine Funktion <code>in1To10()</code>, die eine Zahl <code>n</code> und einen Wahrheitswert <code>aussen</code> bekommt.</p>
    <p>Sie gibt <code>true</code> zurück, wenn <code>n</code> von 1 bis einschließlich 10 liegt. Ist <code>aussen</code> wahr, gibt sie stattdessen <code>true</code> zurück, wenn <code>n</code> kleiner oder gleich 1 oder größer oder gleich 10 ist. Sonst gibt sie <code>false</code> zurück.</p>
  `,
  tests: [
    { eingabe: [5, false], erwartet: true },
    { eingabe: [11, false], erwartet: false },
    { eingabe: [11, true], erwartet: true },
    { eingabe: [10, false], erwartet: true },
    { eingabe: [10, true], erwartet: true },
    { eingabe: [9, false], erwartet: true },
    { eingabe: [9, true], erwartet: false },
    { eingabe: [1, false], erwartet: true },
    { eingabe: [1, true], erwartet: true },
    { eingabe: [0, false], erwartet: false },
    { eingabe: [0, true], erwartet: true },
    { eingabe: [-1, false], erwartet: false },
  ],
});
