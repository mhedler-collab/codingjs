aufgabe({
  titel: "Die ersten n Wörter",
  funktion: "wordsFront",
  themen: ["Schleifen", "Arrays", "Strings"],
  parameter: ["woerter", "n"],
  eingabeUnveraendert: true,
  text: `
    <p>Schreiben Sie eine Funktion <code>wordsFront()</code>, die ein Array mit Wörtern und eine Zahl <code>n</code> bekommt. Sie gibt ein neues Array mit den ersten <code>n</code> Wörtern zurück.</p>
    <p><code>n</code> liegt zwischen 1 und der Länge des Arrays. Das übergebene Array bleibt unverändert.</p>
  `,
  tests: [
    { eingabe: [["a", "b", "c", "d"], 1], erwartet: ["a"] },
    { eingabe: [["a", "b", "c", "d"], 2], erwartet: ["a", "b"] },
    { eingabe: [["a", "b", "c", "d"], 3], erwartet: ["a", "b", "c"] },
    { eingabe: [["a", "b", "c", "d"], 4], erwartet: ["a", "b", "c", "d"] },
    { eingabe: [["Hi", "There"], 1], erwartet: ["Hi"] },
  ],
});
