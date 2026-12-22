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

// Prüfseiten zu Aufgabenblättern im Skript (Moodle). Der Aufgabentext steht dort,
// die Studierenden schreiben den Code im p5 Web Editor und fügen ihn auf der
// Prüfseite ein. Diese Blätter stehen auf der Startseite unter den Kategorien.
// kapitel: Überschrift (Blätter mit gleichem Kapitel stehen darunter zusammen)
// rubrik:  Zwischenüberschrift über den Kacheln, wie im Aufgabenblatt
blatt({
  kapitel: "Kapitel 4 · Variablen",
  rubrik: "Selbstlernaufgaben · Teil 1: Variablen in der Konsole",
  ordner: "kapitel-04",
  aufgaben: [
    "aufgabe-1",
    "aufgabe-2",
    "aufgabe-3",
    "aufgabe-4",
    "aufgabe-5",
  ],
});

blatt({
  kapitel: "Kapitel 5 · if-Anweisung",
  rubrik: "Selbstlernaufgaben · Themenblock A: Bedingungen formulieren",
  ordner: "kapitel-05",
  aufgaben: ["a1", "a3", "a4", "a5"],
});

blatt({
  kapitel: "Kapitel 5 · if-Anweisung",
  rubrik: "Selbstlernaufgaben · Themenblock B: Die einfache if-Anweisung",
  ordner: "kapitel-05",
  aufgaben: ["b1", "b2", "b4", "b5"],
});

blatt({
  kapitel: "Kapitel 5 · if-Anweisung",
  rubrik: "Selbstlernaufgaben · Themenblock C: if und else",
  ordner: "kapitel-05",
  aufgaben: ["c1", "c2", "c3", "c4", "c5"],
});

blatt({
  kapitel: "Kapitel 5 · if-Anweisung",
  rubrik: "Selbstlernaufgaben · Themenblock D: Mehrere Fälle mit else if",
  ordner: "kapitel-05",
  aufgaben: ["d2", "d3", "d4", "d5"],
});

blatt({
  kapitel: "Kapitel 10 · Zweidimensionale Arrays",
  rubrik: "Selbstlernaufgaben",
  ordner: "kapitel-10",
  aufgaben: [
    "aufgabe-3",
    "aufgabe-4",
    "aufgabe-5",
    "aufgabe-6",
    "aufgabe-7",
    "aufgabe-8",
  ],
});

blatt({
  kapitel: "Kapitel 11 · Strings",
  rubrik: "Selbstlernaufgaben",
  ordner: "kapitel-11",
  aufgaben: ["aufgabe-1", "aufgabe-5", "aufgabe-6", "aufgabe-7"],
});
