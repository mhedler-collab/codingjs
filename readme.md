# SE1 Selbstkontrolle

Übungsseite für Funktionen mit Rückgabewert: Studierende schreiben eine Funktion,
klicken auf **Prüfen** und sehen sofort, welche Testfälle stimmen. Alles läuft im
Browser, es wird nichts gespeichert oder übertragen (außer dem eigenen Code im
`localStorage` des Browsers, damit er beim Neuladen nicht verloren geht).

## Aufbau

| Ordner / Datei | Inhalt |
|---|---|
| `aufgaben/uebersicht.js` | Kategorien und Reihenfolge der Aufgaben |
| `aufgaben/<kategorie>/<name>.js` | eine Aufgabe: Text, Funktionsname, Testfälle |
| `pruefer/` | Ausführungskomponente (unabhängig von den Aufgaben) |
| `index.html`, `aufgabe.html` | Startseite und Aufgabenseite |

Es gibt keinen Build-Schritt. Die Seite läuft direkt über GitHub Pages oder lokal
durch Doppelklick auf `index.html`.

## Neue Aufgabe anlegen

1. Datei `aufgaben/warmup/meineFunktion.js` anlegen (Ordner der Kategorie):

```js
aufgabe({
  titel: "Überschrift der Aufgabe",
  funktion: "meineFunktion",            // Name der gesuchten Funktion
  themen: ["if/else", "Arrays"],        // Schlagwörter für den Filter (Liste in uebersicht.js)
  parameter: ["a", "b"],                // Parameter für den vorgegebenen Funktionskopf
  text: `<p>Aufgabentext (HTML erlaubt)</p>`,
  beispiele: 3,                         // optional: so viele Tests als Beispiel zeigen (Standard 3)
  eingabeUnveraendert: true,            // optional: übergebene Arrays dürfen nicht verändert werden
  tests: [
    { eingabe: [1, 2], erwartet: 3 },   // meineFunktion(1, 2) muss 3 zurückgeben
    { eingabe: [[4, 5], 0], erwartet: [4] },
  ],
});
```

2. In `aufgaben/uebersicht.js` den Dateinamen ohne `.js` in die Liste der Kategorie eintragen.

Neue Schlagwörter für den Themenfilter werden in `themenListe([...])` oben in
`aufgaben/uebersicht.js` eingetragen. Der Filter zeigt nur Aufgaben, die alle gewählten
Themen haben. Ein Link wie `index.html?themen=Arrays,Schleifen` öffnet die Seite schon gefiltert.

Eine neue Kategorie ist ein weiterer `kategorie({ titel, ordner, aufgaben })`-Block in `aufgaben/uebersicht.js`.

Der Editor startet immer mit dem Funktionskopf `function meineFunktion(a, b) { }`.
Ein Klick auf **Prüfen** zeigt deshalb sofort die Testtabelle. Hat die Funktion keine
Parameter, `parameter: []` angeben. Mit `vorgabe: "..."` lässt sich stattdessen
beliebiger Startcode vorgeben.

Zahlen werden mit einer kleinen Toleranz verglichen (z. B. `0.1 + 0.2` gilt als `0.3`),
Arrays elementweise. Ein Text `"8"` ist nicht dasselbe wie die Zahl `8`.

### Aufgaben mit Konsolenausgabe

Für Aufgaben ohne eigene Funktion wird die Ausgabe mit `console.log` geprüft.
Die Startwerte stehen als `let`-Zeilen in der Vorgabe. Für jeden Test ersetzt der
Prüfer den Wert in der passenden `let`-Zeile und vergleicht danach die Ausgabe.

```js
aufgabe({
  titel: "Rabatt an der Kasse",
  art: "konsole",
  themen: ["Rechnen", "if/else"],
  vorgabe: "let preis = 80;\nlet istMitglied = true;\n\n",
  text: `<p>Aufgabentext</p>`,
  beispiele: 2,                         // optional (Standard bei Konsolenaufgaben 2)
  tests: [
    { startwerte: { preis: 80, istMitglied: true }, ausgabe: ["Rabatt: 8 €", "Zu zahlen: 72 €"] },
    { startwerte: { preis: 100, istMitglied: false }, ausgabe: ["Rabatt: 5 €", "Zu zahlen: 95 €"] },
  ],
});
```

Verglichen wird Zeile für Zeile. Leerzeichen am Rand und doppelte Leerzeichen zählen nicht,
Groß- und Kleinschreibung und die Reihenfolge der Zeilen schon. Zahlen gelten als gleich,
wenn sie denselben Wert haben (`2.50` = `2.5`). Fehlt eine der `let`-Zeilen, sagt der
Prüfer das, statt Tests durchzuführen.

### Prüfseiten für Aufgaben aus dem Skript (Moodle-Aufgabenblatt)

Für Aufgaben, deren Text im Moodle-Aufgabenblatt steht und die im p5 Web Editor bearbeitet
werden, gibt es `pruefen.html`. Sie zeigt keinen Aufgabentext, nur ein Feld zum Einfügen des
Codes und die Testtabelle. Die Prüfdatei liegt in einem Ordner, der **nicht** in
`uebersicht.js` steht, z. B. `aufgaben/kapitel-04/aufgabe-3.js`:

```js
aufgabe({
  quelle: "Kapitel 4 · Selbstlernaufgabe 3",   // Zeile über dem Titel
  titel: "Mit Variablen rechnen",
  art: "konsole",
  tests: [
    { startwerte: { breite: 8, hoehe: 5 }, ausgabe: ["Fläche: 40", "Umfang: 26"] },
  ],
});
```

Link fürs Aufgabenblatt: `pruefen.html?a=kapitel-04/aufgabe-3`. Damit die Prüfseiten auf der Seite
`aufgabenblaetter.html` (Link oben rechts auf der Startseite) erscheinen, in `uebersicht.js` einen
Block `blatt({ kapitel, rubrik, ordner, aufgaben })` anlegen bzw. ergänzen. Die Erklärung auf der Seite
(welche Variablen mit `let` angelegt sein müssen) wird aus den Startwerten erzeugt.
Leere `setup()`/`draw()` aus dem p5-Sketch stören nicht, `print()` zählt wie `console.log`.

## Prüfung

Der Code wird in einem Web Worker ausgeführt und nach 2 Sekunden abgebrochen
(Endlosschleifen frieren den Browser nicht ein). Ausgaben mit `console.log`
werden unter der Testtabelle angezeigt.

## Herkunft und Lizenz

Basiert auf [CodingJS](https://github.com/the-winter/codingjs) von the-winter und
Mitwirkenden (ISC-Lizenz, siehe `LICENSE`), angelehnt an
[CodingBat](https://codingbat.com/) von Nick Parlante. Der Editor ist
[CodeMirror 5](https://codemirror.net/5/) (MIT-Lizenz, siehe
`pruefer/vendor/codemirror/LICENSE`).
