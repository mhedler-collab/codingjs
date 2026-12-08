aufgabe({
  titel: "Rabatt an der Kasse",
  art: "konsole",
  themen: ["Variablen", "Ausgabe", "Rechnen", "if/else", "boolesche Operatoren"],
  // Diese Zeilen stehen am Anfang im Editor. Beim Prüfen werden die Werte
  // hinter "let preis =" und "let istMitglied =" je Test ersetzt.
  vorgabe: "let preis = 80;\nlet istMitglied = true;\n\n",
  text: `
    <p>Ein Laden gibt Rabatt: Mitglieder erhalten immer 10 % Rabatt. Alle anderen erhalten 5 % Rabatt,
    wenn der Preis mindestens 100 € beträgt, sonst keinen.</p>
    <p>Schreiben Sie ein Programm, das zuerst den Rabatt und dann den zu zahlenden Betrag in der Konsole
    ausgibt, genau in dieser Form:</p>
    <pre>Rabatt: 8 €
Zu zahlen: 72 €</pre>
    <p>Die Zeilen mit <code>preis</code> und <code>istMitglied</code> sind vorgegeben. Beim Prüfen setzt die
    Seite dort andere Werte ein. Lassen Sie die beiden Zeilen deshalb stehen und rechnen Sie mit den Variablen.</p>
  `,
  tests: [
    { startwerte: { preis: 80, istMitglied: true }, ausgabe: ["Rabatt: 8 €", "Zu zahlen: 72 €"] },
    { startwerte: { preis: 80, istMitglied: false }, ausgabe: ["Rabatt: 0 €", "Zu zahlen: 80 €"] },
    { startwerte: { preis: 100, istMitglied: false }, ausgabe: ["Rabatt: 5 €", "Zu zahlen: 95 €"] },
    { startwerte: { preis: 99, istMitglied: false }, ausgabe: ["Rabatt: 0 €", "Zu zahlen: 99 €"] },
    { startwerte: { preis: 120, istMitglied: true }, ausgabe: ["Rabatt: 12 €", "Zu zahlen: 108 €"] },
    { startwerte: { preis: 45, istMitglied: true }, ausgabe: ["Rabatt: 4.5 €", "Zu zahlen: 40.5 €"] },
  ],
});
