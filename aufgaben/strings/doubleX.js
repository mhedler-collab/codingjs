aufgabe({
  titel: "Doppeltes x",
  funktion: "doubleX",
  themen: ["if/else", "boolesche Operatoren", "Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>doubleX()</code>, die einen Text bekommt. Sie gibt <code>true</code> zurück, wenn auf das erste <code>"x"</code> im Text direkt ein weiteres <code>"x"</code> folgt, sonst <code>false</code>.</p>
  `,
  tests: [
    { eingabe: ["axxbb"], erwartet: true },
    { eingabe: ["axaxax"], erwartet: false },
    { eingabe: ["xxxxx"], erwartet: true },
    { eingabe: ["xaxxx"], erwartet: false },
    { eingabe: ["aaaax"], erwartet: false },
    { eingabe: [""], erwartet: false },
    { eingabe: ["abc"], erwartet: false },
    { eingabe: ["x"], erwartet: false },
    { eingabe: ["xx"], erwartet: true },
    { eingabe: ["xaxx"], erwartet: false },
  ],
});
