aufgabe({
  titel: "Sterne entfernen",
  funktion: "starOut",
  themen: ["if/else", "boolesche Operatoren", "Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>starOut()</code>, die einen Text bekommt und einen neuen Text zurückgibt. Darin fehlt jeder Stern (<code>*</code>) und auch das Zeichen direkt links und direkt rechts davon.</p>
    <p>Aus <code>"ab*cd"</code> wird <code>"ad"</code>, aus <code>"ab**cd"</code> ebenfalls <code>"ad"</code>.</p>
  `,
  tests: [
    { eingabe: ["ab*cd"], erwartet: "ad" },
    { eingabe: ["ab**cd"], erwartet: "ad" },
    { eingabe: ["sm*eilly"], erwartet: "silly" },
    { eingabe: ["sm*eil*ly"], erwartet: "siy" },
    { eingabe: ["sm**eil*ly"], erwartet: "siy" },
    { eingabe: ["sm***eil*ly"], erwartet: "siy" },
    { eingabe: ["stringy*"], erwartet: "string" },
    { eingabe: ["*stringy"], erwartet: "tringy" },
    { eingabe: ["*str*in*gy"], erwartet: "ty" },
    { eingabe: ["abc"], erwartet: "abc" },
    { eingabe: ["a*bc"], erwartet: "c" },
    { eingabe: ["ab"], erwartet: "ab" },
    { eingabe: ["a*b"], erwartet: "" },
    { eingabe: ["a"], erwartet: "a" },
    { eingabe: ["a*"], erwartet: "" },
    { eingabe: ["*a"], erwartet: "" },
    { eingabe: ["*"], erwartet: "" },
    { eingabe: [""], erwartet: "" },
  ],
});
