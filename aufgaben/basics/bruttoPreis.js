aufgabe({
  titel: "Bruttopreis",
  funktion: "bruttoPreis",
  themen: ["Rechnen"],
  parameter: ["netto"],
  text: `
    <p>Schreiben Sie eine Funktion <code>bruttoPreis()</code>, die einen Nettopreis bekommt und den Preis mit 19 % Mehrwertsteuer zurückgibt.</p>
    <p>Kommazahlen schreiben Sie in JavaScript mit Punkt, zum Beispiel <code>2.5</code>.</p>
  `,
  tests: [
    { eingabe: [100], erwartet: 119 },
    { eingabe: [0], erwartet: 0 },
    { eingabe: [50], erwartet: 59.5 },
    { eingabe: [10], erwartet: 11.9 },
    { eingabe: [200], erwartet: 238 },
    { eingabe: [1], erwartet: 1.19 },
  ],
});
