aufgabe({
  titel: "Jedes Zeichen doppelt",
  funktion: "doubleChar",
  themen: ["Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>doubleChar()</code>, die einen Text bekommt und einen neuen Text zurückgibt, in dem jedes Zeichen zweimal steht. Aus <code>"The"</code> wird <code>"TThhee"</code>.</p>
  `,
  tests: [
    { eingabe: ["The"], erwartet: "TThhee" },
    { eingabe: ["AAbb"], erwartet: "AAAAbbbb" },
    { eingabe: ["Hi-There"], erwartet: "HHii--TThheerree" },
    { eingabe: ["Word!"], erwartet: "WWoorrdd!!" },
    { eingabe: ["!!"], erwartet: "!!!!" },
    { eingabe: [""], erwartet: "" },
    { eingabe: ["a"], erwartet: "aa" },
    { eingabe: ["."], erwartet: ".." },
    { eingabe: ["aa"], erwartet: "aaaa" },
  ],
});
