aufgabe({
  titel: "Anfang mehrmals",
  funktion: "frontTimes",
  themen: ["if/else", "Schleifen", "Strings"],
  parameter: ["text", "n"],
  text: `
    <p>Der Anfang eines Textes sind seine ersten 3 Zeichen, oder der ganze Text, wenn er kürzer ist.</p>
    <p>Schreiben Sie eine Funktion <code>frontTimes()</code>, die einen Text und eine nicht negative Zahl <code>n</code> bekommt und den Anfang <code>n</code>-mal hintereinander zurückgibt.</p>
  `,
  tests: [
    { eingabe: ["Chocolate", 2], erwartet: "ChoCho" },
    { eingabe: ["Chocolate", 3], erwartet: "ChoChoCho" },
    { eingabe: ["Abc", 3], erwartet: "AbcAbcAbc" },
    { eingabe: ["Ab", 4], erwartet: "AbAbAbAb" },
    { eingabe: ["A", 4], erwartet: "AAAA" },
    { eingabe: ["", 4], erwartet: "" },
    { eingabe: ["Abc", 0], erwartet: "" },
  ],
});
