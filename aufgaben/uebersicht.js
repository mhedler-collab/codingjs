/*
 * Übersicht aller Kategorien und Aufgaben.
 * Eine neue Aufgabe: Datei in den Ordner der Kategorie legen und den Dateinamen
 * (ohne .js) hier in die Liste "aufgaben" eintragen. Die Reihenfolge hier
 * ist die Reihenfolge auf der Seite.
 */

// Schlagwörter für den Filter auf der Startseite, in dieser Reihenfolge.
// Jede Aufgabe nennt in "themen" die Schlagwörter, die ihre Lösung braucht.
themenListe([
  "Variablen",
  "Ausgabe",
  "Rechnen",
  "if/else",
  "Mehrfachverzweigung",
  "boolesche Operatoren",
  "Schleifen",
  "Arrays",
  "Strings",
  "Hilfsfunktion",
]);

kategorie({
  titel: "Erste Schritte",
  beschreibung: "Ohne eigene Funktionen: Variablen, Ausgaben, Bedingungen und Schleifen. Geprüft wird die Konsolenausgabe.",
  ordner: "erste-schritte",
  aufgaben: [
    "rabatt",
  ],
});

kategorie({
  titel: "Basics",
  beschreibung: "Einfache Rechnungen und erstes Aufaddieren mit Schleifen.",
  ordner: "basics",
  aufgaben: [
    "plusZehn",
    "verdopple",
    "quadrat",
    "minutenInSekunden",
    "bruttoPreis",
    "celsiusInFahrenheit",
    "restAuf100",
    "summeBis",
    "summeArray",
    "summeGeradeBis",
  ],
});

kategorie({
  titel: "Warmup",
  beschreibung: "Bedingungen und Logik mit Zahlen und Wahrheitswerten.",
  ordner: "warmup",
  aufgaben: [
    "firstLast6",
    "sum3",
    "fix23",
    "cigarParty",
    "inOrderEqual",
    "squirrelPlay",
    "twoAsOne",
    "greenTicket",
    "berechneParkgebuehr",
    "istSchaltjahr",
    "blueTicket",
    "caughtSpeeding",
    "dateFashion",
    "sortaSum",
    "alarmClock",
    "in1To10",
    "specialEleven",
    "luckySum",
  ],
});

kategorie({
  titel: "Arrays",
  beschreibung: "Arrays durchlaufen, auswerten und neue Arrays zurückgeben.",
  ordner: "arrays",
  aufgaben: [
    "nurZwischen",
    "double23",
    "has22",
    "start1",
    "sum28",
    "commonEnd",
    "scoresIncreasing",
    "wordsFront",
    "wordsWithout",
    "wordsWithoutList",
  ],
});

kategorie({
  titel: "Strings",
  beschreibung: "Texte Zeichen für Zeichen untersuchen und zusammensetzen.",
  ordner: "strings",
  aufgaben: [
    "altPairs",
    "doubleX",
    "frontTimes",
    "doubleChar",
    "countHi",
    "catDog",
    "endOther",
  ],
});

kategorie({
  titel: "Advanced",
  beschreibung: "Kniffligere Aufgaben zum Knobeln.",
  ordner: "advanced",
  aufgaben: [
    "last2",
    "starOut",
    "noTeenSum",
  ],
});
