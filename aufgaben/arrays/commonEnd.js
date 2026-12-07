aufgabe({
  titel: "Gleicher Anfang oder gleiches Ende",
  funktion: "commonEnd",
  themen: ["boolesche Operatoren", "Arrays"],
  parameter: ["a", "b"],
  text: `
    <p>Schreiben Sie eine Funktion <code>commonEnd()</code>, die zwei Arrays mit Zahlen bekommt. Sie gibt <code>true</code> zurück, wenn beide Arrays dasselbe erste Element oder dasselbe letzte Element haben, sonst <code>false</code>.</p>
    <p>Beide Arrays haben mindestens ein Element.</p>
  `,
  tests: [
    { eingabe: [[1, 2, 3], [7, 3]], erwartet: true },
    { eingabe: [[1, 2, 3], [7, 3, 2]], erwartet: false },
    { eingabe: [[1, 2, 3], [1, 3]], erwartet: true },
    { eingabe: [[1, 2, 3], [1]], erwartet: true },
    { eingabe: [[1, 2, 3], [2]], erwartet: false },
  ],
});
