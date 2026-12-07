aufgabe({
  titel: "Blaues Los",
  funktion: "blueTicket",
  themen: ["Rechnen", "Mehrfachverzweigung", "boolesche Operatoren"],
  parameter: ["a", "b", "c"],
  text: `
    <p>Auf einem blauen Los stehen drei ganze Zahlen <code>a</code>, <code>b</code> und <code>c</code>. Daraus ergeben sich drei Paare: ab, bc und ac. Betrachten Sie jeweils die Summe der beiden Zahlen eines Paares.</p>
    <p>Ergibt eines der Paare genau 10, ist das Ergebnis 10. Sonst gilt: Ist die Summe von ab genau um 10 größer als die Summe von bc oder die von ac, ist das Ergebnis 5. Sonst ist das Ergebnis 0.</p>
    <p>Schreiben Sie eine Funktion <code>blueTicket()</code>, die das Ergebnis zurückgibt.</p>
  `,
  tests: [
    { eingabe: [9, 1, 0], erwartet: 10 },
    { eingabe: [9, 2, 0], erwartet: 0 },
    { eingabe: [6, 1, 4], erwartet: 10 },
    { eingabe: [6, 1, 5], erwartet: 0 },
    { eingabe: [10, 0, 0], erwartet: 10 },
    { eingabe: [15, 0, 5], erwartet: 5 },
    { eingabe: [5, 15, 5], erwartet: 10 },
    { eingabe: [4, 11, 1], erwartet: 5 },
    { eingabe: [13, 2, 3], erwartet: 5 },
    { eingabe: [8, 4, 3], erwartet: 0 },
    { eingabe: [8, 4, 2], erwartet: 10 },
    { eingabe: [8, 4, 1], erwartet: 0 },
  ],
});
