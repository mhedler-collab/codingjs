aufgabe({
  titel: "Wie oft hi?",
  funktion: "countHi",
  themen: ["if/else", "boolesche Operatoren", "Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>countHi()</code>, die einen Text bekommt und zurückgibt, wie oft <code>"hi"</code> darin vorkommt. Groß- und Kleinschreibung zählt: <code>"Hi"</code> ist kein <code>"hi"</code>.</p>
  `,
  tests: [
    { eingabe: ["abc hi ho"], erwartet: 1 },
    { eingabe: ["ABChi hi"], erwartet: 2 },
    { eingabe: ["hihi"], erwartet: 2 },
    { eingabe: ["hiHIhi"], erwartet: 2 },
    { eingabe: [""], erwartet: 0 },
    { eingabe: ["h"], erwartet: 0 },
    { eingabe: ["hi"], erwartet: 1 },
    { eingabe: ["Hi is no HI on ahI"], erwartet: 0 },
    { eingabe: ["hiho not HOHIhi"], erwartet: 2 },
  ],
});
