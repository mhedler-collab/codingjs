aufgabe({
  titel: "Abwechselnde Paare",
  funktion: "altPairs",
  themen: ["Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>altPairs()</code>, die einen Text bekommt. Sie gibt einen neuen Text aus den Zeichen an den Stellen 0, 1, 4, 5, 8, 9 … zurück. Aus <code>"kittens"</code> wird so <code>"kien"</code>.</p>
  `,
  tests: [
    { eingabe: ["kitten"], erwartet: "kien" },
    { eingabe: ["Chocolate"], erwartet: "Chole" },
    { eingabe: ["CodingHorror"], erwartet: "Congrr" },
    { eingabe: ["yak"], erwartet: "ya" },
    { eingabe: ["ya"], erwartet: "ya" },
    { eingabe: ["y"], erwartet: "y" },
    { eingabe: [""], erwartet: "" },
    { eingabe: ["ThisThatTheOther"], erwartet: "ThThThth" },
  ],
});
