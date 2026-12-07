aufgabe({
  titel: "Ohne Wörter einer Länge",
  funktion: "wordsWithoutList",
  themen: ["if/else", "Schleifen", "Arrays", "Strings"],
  parameter: ["woerter", "laenge"],
  eingabeUnveraendert: true,
  text: `
    <p>Schreiben Sie eine Funktion <code>wordsWithoutList()</code>, die ein Array mit Wörtern und eine Zahl <code>laenge</code> bekommt. Sie gibt ein neues Array zurück, in dem alle Wörter mit genau dieser Länge fehlen.</p>
    <p>Das übergebene Array bleibt unverändert.</p>
  `,
  tests: [
    { eingabe: [["a", "bb", "b", "ccc"], 1], erwartet: ["bb", "ccc"] },
    { eingabe: [["a", "bb", "b", "ccc"], 3], erwartet: ["a", "bb", "b"] },
    { eingabe: [["a", "bb", "b", "ccc"], 4], erwartet: ["a", "bb", "b", "ccc"] },
    { eingabe: [["xx", "yyy", "x", "yy", "z"], 1], erwartet: ["xx", "yyy", "yy"] },
  ],
});
