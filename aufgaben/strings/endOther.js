aufgabe({
  titel: "Am Ende des anderen",
  funktion: "endOther",
  themen: ["if/else", "boolesche Operatoren", "Strings"],
  parameter: ["a", "b"],
  text: `
    <p>Schreiben Sie eine Funktion <code>endOther()</code>, die zwei Texte bekommt. Sie gibt <code>true</code> zurück, wenn einer der beiden Texte ganz am Ende des anderen steht, sonst <code>false</code>. Groß- und Kleinschreibung spielt dabei keine Rolle.</p>
    <p>Hinweis: <code>text.toLowerCase()</code> liefert den Text in Kleinbuchstaben.</p>
  `,
  tests: [
    { eingabe: ["Hiabc", "abc"], erwartet: true },
    { eingabe: ["AbC", "HiaBc"], erwartet: true },
    { eingabe: ["abc", "abXabc"], erwartet: true },
    { eingabe: ["Hiabc", "abcd"], erwartet: false },
    { eingabe: ["Hiabc", "bc"], erwartet: true },
    { eingabe: ["Hiabcx", "bc"], erwartet: false },
    { eingabe: ["abc", "abc"], erwartet: true },
    { eingabe: ["xyz", "12xyz"], erwartet: true },
    { eingabe: ["yz", "12xz"], erwartet: false },
    { eingabe: ["Z", "12xz"], erwartet: true },
    { eingabe: ["12", "12"], erwartet: true },
    { eingabe: ["abcXYZ", "abcDEF"], erwartet: false },
    { eingabe: ["ab", "ab12"], erwartet: false },
    { eingabe: ["ab", "12ab"], erwartet: true },
  ],
});
