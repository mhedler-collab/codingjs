aufgabe({
  titel: "Minuten in Sekunden",
  funktion: "minutenInSekunden",
  themen: ["Rechnen"],
  parameter: ["minuten"],
  text: `
    <p>Schreiben Sie eine Funktion <code>minutenInSekunden()</code>, die eine Anzahl Minuten bekommt und zurückgibt, wie viele Sekunden das sind.</p>
  `,
  tests: [
    { eingabe: [1], erwartet: 60 },
    { eingabe: [0], erwartet: 0 },
    { eingabe: [3], erwartet: 180 },
    { eingabe: [2.5], erwartet: 150 },
    { eingabe: [60], erwartet: 3600 },
    { eingabe: [0.25], erwartet: 15 },
  ],
});
