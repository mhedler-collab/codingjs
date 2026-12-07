aufgabe({
  titel: "Katze und Hund",
  funktion: "catDog",
  themen: ["if/else", "Schleifen", "Strings"],
  parameter: ["text"],
  text: `
    <p>Schreiben Sie eine Funktion <code>catDog()</code>, die einen Text bekommt. Sie gibt <code>true</code> zurück, wenn <code>"cat"</code> und <code>"dog"</code> gleich oft darin vorkommen, sonst <code>false</code>.</p>
  `,
  tests: [
    { eingabe: ["catdog"], erwartet: true },
    { eingabe: ["catcat"], erwartet: false },
    { eingabe: ["1cat1cadodog"], erwartet: true },
    { eingabe: ["catxxdogxxxdog"], erwartet: false },
    { eingabe: ["catxdogxdogxcat"], erwartet: true },
    { eingabe: ["catxdogxdogxca"], erwartet: false },
    { eingabe: ["dogdogcat"], erwartet: false },
    { eingabe: ["dogogcat"], erwartet: true },
    { eingabe: ["dog"], erwartet: false },
    { eingabe: ["cat"], erwartet: false },
    { eingabe: ["ca"], erwartet: true },
    { eingabe: ["c"], erwartet: true },
    { eingabe: [""], erwartet: true },
  ],
});
