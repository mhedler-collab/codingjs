aufgabe({
  titel: "Wecker",
  funktion: "alarmClock",
  themen: ["Mehrfachverzweigung", "boolesche Operatoren"],
  parameter: ["tag", "urlaub"],
  text: `
    <p>Ein Wochentag ist als Zahl gegeben: 0 = Sonntag, 1 = Montag, 2 = Dienstag, … 6 = Samstag. Dazu kommt ein Wahrheitswert, ob gerade Urlaub ist.</p>
    <p>An Werktagen klingelt der Wecker um <code>"7:00"</code>, am Wochenende um <code>"10:00"</code>. Im Urlaub klingelt er an Werktagen um <code>"10:00"</code> und am Wochenende gar nicht (<code>"off"</code>).</p>
    <p>Schreiben Sie eine Funktion <code>alarmClock()</code>, die die Weckzeit als Text zurückgibt.</p>
  `,
  tests: [
    { eingabe: [1, false], erwartet: "7:00" },
    { eingabe: [5, false], erwartet: "7:00" },
    { eingabe: [0, false], erwartet: "10:00" },
    { eingabe: [6, false], erwartet: "10:00" },
    { eingabe: [0, true], erwartet: "off" },
    { eingabe: [6, true], erwartet: "off" },
    { eingabe: [1, true], erwartet: "10:00" },
    { eingabe: [3, true], erwartet: "10:00" },
    { eingabe: [5, true], erwartet: "10:00" },
  ],
});
