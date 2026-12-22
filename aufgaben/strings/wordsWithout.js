aufgabe({
  titel: "Ohne ein bestimmtes Wort",
  funktion: "wordsWithout",
  themen: ["if/else", "Schleifen", "Arrays", "Strings"],
  parameter: ["woerter", "ziel"],
  eingabeUnveraendert: true,
  text: `
    <p>Schreiben Sie eine Funktion <code>wordsWithout()</code>, die ein Array mit Wörtern und ein Wort <code>ziel</code> bekommt. Sie gibt ein neues Array zurück, in dem alle Wörter fehlen, die gleich <code>ziel</code> sind.</p>
    <p>Das übergebene Array bleibt unverändert.</p>
  `,
  tests: [
    { eingabe: [["a", "b", "c", "a"], "a"], erwartet: ["b", "c"] },
    { eingabe: [["a", "b", "c", "a"], "b"], erwartet: ["a", "c", "a"] },
    { eingabe: [["a", "b", "c", "a"], "c"], erwartet: ["a", "b", "a"] },
    { eingabe: [["b", "c", "a", "a"], "b"], erwartet: ["c", "a", "a"] },
    { eingabe: [["xx", "yyy", "x", "yy", "x"], "x"], erwartet: ["xx", "yyy", "yy"] },
    { eingabe: [["xx", "yyy", "x", "yy", "x"], "yy"], erwartet: ["xx", "yyy", "x", "x"] },
    { eingabe: [["aa", "ab", "ac", "aa"], "aa"], erwartet: ["ab", "ac"] },
  ],
});
