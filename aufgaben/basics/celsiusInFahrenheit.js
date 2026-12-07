aufgabe({
  titel: "Celsius in Fahrenheit",
  funktion: "celsiusInFahrenheit",
  themen: ["Rechnen"],
  parameter: ["celsius"],
  text: `
    <p>Schreiben Sie eine Funktion <code>celsiusInFahrenheit()</code>, die eine Temperatur in Grad Celsius bekommt und die Temperatur in Grad Fahrenheit zurückgibt.</p>
    <p>Es gilt: Fahrenheit = Celsius · 1,8 + 32.</p>
  `,
  tests: [
    { eingabe: [0], erwartet: 32 },
    { eingabe: [100], erwartet: 212 },
    { eingabe: [-40], erwartet: -40 },
    { eingabe: [37], erwartet: 98.6 },
    { eingabe: [20], erwartet: 68 },
    { eingabe: [-10], erwartet: 14 },
  ],
});
