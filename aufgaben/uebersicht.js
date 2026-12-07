/*
 * Übersicht aller Kategorien und Aufgaben.
 * Eine neue Aufgabe: Datei in den Ordner der Kategorie legen und den Dateinamen
 * (ohne .js) hier in die Liste "aufgaben" eintragen. Die Reihenfolge hier
 * ist die Reihenfolge auf der Seite.
 */

// Schlagwörter für den Filter auf der Startseite, in dieser Reihenfolge.
// Jede Aufgabe nennt in "themen" die Schlagwörter, die ihre Lösung braucht.
themenListe([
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
  titel: "Basics",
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
  ordner: "advanced",
  aufgaben: [
    "last2",
    "starOut",
    "noTeenSum",
  ],
});
