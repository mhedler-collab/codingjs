aufgabe({
  titel: "Beginnt mit 1",
  funktion: "start1",
  themen: ["if/else", "boolesche Operatoren", "Arrays"],
  parameter: ["a", "b"],
  text: `
    <p>Schreiben Sie eine Funktion <code>start1()</code>, die zwei Arrays mit Zahlen bekommt. Die Arrays können beliebig lang sein, auch leer.</p>
    <p>Sie gibt zurück, wie viele der beiden Arrays als erstes Element eine 1 haben.</p>
  `,
  tests: [
    { eingabe: [[1, 2, 3], [1, 3]], erwartet: 2 },
    { eingabe: [[7, 2, 3], [1]], erwartet: 1 },
    { eingabe: [[1, 2], []], erwartet: 1 },
    { eingabe: [[], [1, 2]], erwartet: 1 },
    { eingabe: [[7], []], erwartet: 0 },
    { eingabe: [[7], [1]], erwartet: 1 },
    { eingabe: [[1], [1]], erwartet: 2 },
    { eingabe: [[7], [8]], erwartet: 0 },
    { eingabe: [[], []], erwartet: 0 },
    { eingabe: [[1, 3], [1]], erwartet: 2 },
  ],
});
