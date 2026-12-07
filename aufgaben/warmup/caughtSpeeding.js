aufgabe({
  titel: "Zu schnell gefahren",
  funktion: "caughtSpeeding",
  themen: ["Mehrfachverzweigung"],
  parameter: ["tempo", "istGeburtstag"],
  text: `
    <p>Sie fahren etwas zu schnell und werden angehalten. Das Ergebnis ist eine Zahl: 0 = kein Strafzettel, 1 = kleiner Strafzettel, 2 = großer Strafzettel.</p>
    <p>Bei einem Tempo bis einschließlich 60 ist das Ergebnis 0, von 61 bis einschließlich 80 ist es 1, ab 81 ist es 2. An Ihrem Geburtstag dürfen Sie in allen Fällen 5 schneller fahren.</p>
    <p>Schreiben Sie eine Funktion <code>caughtSpeeding()</code>, die das Ergebnis zurückgibt.</p>
  `,
  tests: [
    { eingabe: [60, false], erwartet: 0 },
    { eingabe: [65, false], erwartet: 1 },
    { eingabe: [65, true], erwartet: 0 },
    { eingabe: [80, false], erwartet: 1 },
    { eingabe: [85, false], erwartet: 2 },
    { eingabe: [85, true], erwartet: 1 },
    { eingabe: [70, false], erwartet: 1 },
    { eingabe: [75, false], erwartet: 1 },
    { eingabe: [75, true], erwartet: 1 },
    { eingabe: [40, false], erwartet: 0 },
    { eingabe: [40, true], erwartet: 0 },
    { eingabe: [90, false], erwartet: 2 },
  ],
});
