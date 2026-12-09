/*
 * Prüfdatei zu Kapitel 5, Selbstlernaufgabe D5 (Moodle-Aufgabenblatt, Themenblock D).
 * Der Aufgabentext steht nur im Aufgabenblatt. Prüfseite:
 *   pruefen.html?a=kapitel-05/d5
 */
aufgabe({
  quelle: "Kapitel 5 · Selbstlernaufgaben · Aufgabe D5",
  titel: "Fahrradverleih",
  art: "konsole",
  tests: [
    { startwerte: { stunden: 6, tarif: "mitglied" }, ausgabe: ["Kosten: 18 €"] },
    { startwerte: { stunden: 6, tarif: "normal" }, ausgabe: ["Kosten: 20 €"] },
    { startwerte: { stunden: 4, tarif: "normal" }, ausgabe: ["Kosten: 16 €"] },
    { startwerte: { stunden: 5, tarif: "normal" }, ausgabe: ["Kosten: 20 €"] },
    { startwerte: { stunden: 8, tarif: "kind" }, ausgabe: ["Kosten: 16 €"] },
    { startwerte: { stunden: 7, tarif: "mitglied" }, ausgabe: ["Kosten: 20 €"] },
    { startwerte: { stunden: 3, tarif: "kind" }, ausgabe: ["Kosten: 6 €"] },
  ],
});
