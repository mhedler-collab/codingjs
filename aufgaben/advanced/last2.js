aufgabe({
  titel: "Die letzten zwei Zeichen",
  funktion: "last2",
  themen: ["if/else", "Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>last2()</code>, die einen Text bekommt. Sie gibt zurück, wie oft die letzten zwei Zeichen des Textes weiter vorne im Text vorkommen. Das Vorkommen ganz am Ende zählt nicht mit.</p>
    <p>Für <code>"hixxhi"</code> ist das Ergebnis 1.</p>
  `,
  tests: [
    { eingabe: ["hixxhi"], erwartet: 1 },
    { eingabe: ["xaxxaxaxx"], erwartet: 1 },
    { eingabe: ["axxaaxx"], erwartet: 1 },
    { eingabe: ["xxaxxaxxaxx"], erwartet: 3 },
    { eingabe: ["xaxaxaa"], erwartet: 0 },
    { eingabe: ["xxxx"], erwartet: 2 },
    { eingabe: ["13121312"], erwartet: 1 },
    { eingabe: ["11212"], erwartet: 1 },
    { eingabe: ["13121311"], erwartet: 0 },
    { eingabe: ["hi"], erwartet: 0 },
    { eingabe: ["h"], erwartet: 0 },
    { eingabe: [""], erwartet: 0 },
  ],
});
