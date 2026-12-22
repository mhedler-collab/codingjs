/*
 * Ausführungskomponente: führt den Code der Studierenden in einem Web Worker aus
 * und vergleicht die Rückgabewerte mit den erwarteten Ergebnissen einer Aufgabe.
 * Bei Aufgaben der Art "konsole" vergleicht sie stattdessen die Konsolenausgabe,
 * jeweils mit anderen Startwerten in den vorgegebenen let-Zeilen.
 * Sie kennt keine einzelnen Aufgaben. Alles Aufgabenspezifische kommt aus aufgaben/.
 */
(function () {
  "use strict";

  const ZEITLIMIT_MS = 2000;

  // Stellt einen Wert so dar, wie man ihn in JavaScript schreiben würde.
  function format(wert, tiefe) {
    tiefe = tiefe || 0;
    if (tiefe > 5) return "…";
    if (wert === undefined) return "undefined";
    if (wert === null) return "null";
    if (typeof wert === "string") return JSON.stringify(wert);
    if (typeof wert === "number") return Object.is(wert, -0) ? "0" : String(wert);
    if (typeof wert === "function") return "function " + (wert.name || "") + "() {…}";
    if (Array.isArray(wert)) {
      return "[" + wert.map((w) => format(w, tiefe + 1)).join(", ") + "]";
    }
    if (typeof wert === "object") {
      const teile = Object.keys(wert).map((k) => k + ": " + format(wert[k], tiefe + 1));
      return "{" + teile.join(", ") + "}";
    }
    return String(wert);
  }

  // Dieser Teil läuft im Worker. Er wird als Text in einen Blob geschrieben,
  // damit die Seite auch ohne Webserver (direkt als Datei geöffnet) funktioniert.
  function workerHauptteil() {
    const MAX_AUSGABEN = 200;

    function formatKonsole(wert) {
      return typeof wert === "string" ? wert : format(wert);
    }

    function gleich(a, b) {
      if (typeof a === "number" && typeof b === "number") {
        if (Number.isNaN(a) && Number.isNaN(b)) return true;
        return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
      }
      if (Array.isArray(a) || Array.isArray(b)) {
        if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
        for (let i = 0; i < a.length; i++) {
          if (!gleich(a[i], b[i])) return false;
        }
        return true;
      }
      if (a && b && typeof a === "object" && typeof b === "object") {
        const ka = Object.keys(a);
        const kb = Object.keys(b);
        if (ka.length !== kb.length) return false;
        return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && gleich(a[k], b[k]));
      }
      return a === b;
    }

    // Zeile für den Vergleich vereinheitlichen: Leerzeichen am Rand weg, mehrere
    // Leerzeichen zu einem, Zahlen in Normalform (2.50 und 2.5 gelten als gleich).
    // Groß-/Kleinschreibung und Reihenfolge zählen.
    function normiere(zeile) {
      return String(zeile)
        .trim()
        .replace(/\s+/g, " ")
        .replace(/-?\d+(?:[.,]\d+)?/g, function (zahl) {
          const z = Number(zahl.replace(",", "."));
          return Number.isFinite(z) ? String(Math.round(z * 1e9) / 1e9) : zahl;
        });
    }

    // Ersetzt in "let name = …;" den Startwert. Liefert null, wenn die Zeile fehlt.
    // Beginnt der Startwert mit [ oder {, reicht er bis zur passenden schließenden
    // Klammer, auch über mehrere Zeilen (z. B. ein zweidimensionales Array).
    function setzeStartwert(code, name, wert) {
      const muster = new RegExp("^\\s*let\\s+" + name + "\\s*=\\s*", "m");
      const treffer = muster.exec(code);
      if (!treffer) return null;
      const anfang = treffer.index + treffer[0].length;
      let ende = anfang;
      if (code[anfang] === "[" || code[anfang] === "{") {
        let tiefe = 0;
        let zeichenkette = null;
        for (; ende < code.length; ende++) {
          const z = code[ende];
          if (zeichenkette) {
            if (z === "\\") ende++;
            else if (z === zeichenkette) zeichenkette = null;
          } else if (z === '"' || z === "'" || z === "`") {
            zeichenkette = z;
          } else if (z === "[" || z === "{") {
            tiefe++;
          } else if (z === "]" || z === "}") {
            tiefe--;
            if (tiefe === 0) { ende++; break; }
          }
        }
      } else {
        while (ende < code.length && code[ende] !== ";" && code[ende] !== "\n") ende++;
      }
      return code.slice(0, anfang) + format(wert) + code.slice(ende);
    }

    function pruefeKonsole(auftrag) {
      const ergebnisse = [];
      for (const test of auftrag.tests) {
        const startwerte = test.startwerte || {};
        const namen = Object.keys(startwerte);
        const beschriftung = namen.length
          ? namen.map(function (n) { return n + " = " + format(startwerte[n]); }).join(", ")
          : "Programm";
        const zeile = { aufruf: beschriftung, erwartet: test.ausgabe.join("\n") };

        let code = auftrag.code;
        const fehlend = [];
        namen.forEach(function (n) {
          const neu = setzeStartwert(code, n, startwerte[n]);
          if (neu === null) fehlend.push(n);
          else code = neu;
        });
        if (fehlend.length) {
          return {
            fehler: "Die Zeile „let " + fehlend[0] + " = …;“ fehlt. Legen Sie die Variable " + fehlend[0] +
              " mit let an, genau wie in der Aufgabe. Beim Prüfen werden dort andere Startwerte eingesetzt.",
            ausgaben: [],
            ohneVorsatz: true,
          };
        }

        const ausgaben = [];
        const merke = function () {
          if (ausgaben.length < MAX_AUSGABEN) ausgaben.push(Array.prototype.map.call(arguments, formatKonsole).join(" "));
        };
        console.log = merke; console.info = merke; console.warn = merke; console.error = merke;
        try {
          // print() aus p5 verhält sich hier wie console.log.
          new Function("print", code)(merke);
        } catch (fehler) {
          if (fehler instanceof SyntaxError) return { fehler: String(fehler), ausgaben: [] };
          ausgaben.push(String(fehler));
          zeile.laufzeitfehler = true;
        }

        zeile.erhalten = ausgaben.join("\n");
        const soll = test.ausgabe.map(normiere);
        const ist = ausgaben.map(normiere);
        zeile.ok = !zeile.laufzeitfehler && soll.length === ist.length &&
          soll.every(function (z, i) { return z === ist[i]; });
        if (!zeile.ok && !zeile.laufzeitfehler) {
          if (ist.length === 0) zeile.hinweis = "keine Ausgabe";
          else if (ist.length !== soll.length) zeile.hinweis = ist.length + " statt " + soll.length + " Zeilen";
        }
        ergebnisse.push(zeile);
      }
      return { ergebnisse: ergebnisse, ausgaben: [], konsole: true };
    }

    function kopie(wert) {
      return JSON.parse(JSON.stringify(wert));
    }

    self.onmessage = function (nachricht) {
      const auftrag = nachricht.data;
      const ausgaben = [];
      const protokolliere = function () {
        if (ausgaben.length < MAX_AUSGABEN) {
          ausgaben.push(Array.prototype.map.call(arguments, formatKonsole).join(" "));
        } else if (ausgaben.length === MAX_AUSGABEN) {
          ausgaben.push("… (weitere Ausgaben abgeschnitten)");
        }
      };
      console.log = protokolliere;
      console.info = protokolliere;
      console.warn = protokolliere;
      console.error = protokolliere;

      if (auftrag.art === "konsole") {
        self.postMessage(pruefeKonsole(auftrag));
        return;
      }

      let funktion;
      try {
        const name = auftrag.funktion;
        // print() aus p5 verhält sich auch hier wie console.log.
        funktion = new Function(
          "print",
          auftrag.code + "\n;return typeof " + name + ' === "function" ? ' + name + " : undefined;"
        )(protokolliere);
      } catch (fehler) {
        self.postMessage({ fehler: String(fehler), ausgaben: ausgaben });
        return;
      }

      if (typeof funktion !== "function") {
        self.postMessage({ fehlendeFunktion: true, ausgaben: ausgaben });
        return;
      }

      const ergebnisse = auftrag.tests.map(function (test) {
        const argumente = kopie(test.eingabe);
        const aufruf = auftrag.funktion + "(" + test.eingabe.map((w) => format(w)).join(", ") + ")";
        const zeile = { aufruf: aufruf, erwartet: format(test.erwartet) };
        try {
          const rueckgabe = funktion.apply(null, argumente);
          zeile.erhalten = format(rueckgabe);
          zeile.ok = gleich(rueckgabe, test.erwartet);
          zeile.undefiniert = rueckgabe === undefined && test.erwartet !== undefined;
          if (auftrag.eingabeUnveraendert && !gleich(argumente, test.eingabe)) {
            zeile.ok = false;
            zeile.hinweis = "Eingabe wurde verändert";
          }
        } catch (fehler) {
          zeile.erhalten = String(fehler);
          zeile.ok = false;
          zeile.laufzeitfehler = true;
        }
        return zeile;
      });

      self.postMessage({ ergebnisse: ergebnisse, ausgaben: ausgaben });
    };
  }

  let workerUrl = null;

  function erzeugeWorker() {
    if (!workerUrl) {
      const quelltext =
        format.toString() + "\n(" + workerHauptteil.toString() + ")();";
      workerUrl = URL.createObjectURL(new Blob([quelltext], { type: "text/javascript" }));
    }
    return new Worker(workerUrl);
  }

  /**
   * Führt den Code aus und prüft ihn gegen die Tests der Aufgabe.
   * Liefert ein Promise mit { ergebnisse, ausgaben } oder { fehler } oder
   * { fehlendeFunktion } oder { zeitueberschreitung }.
   */
  function pruefe(code, aufgabe) {
    return new Promise(function (fertig) {
      const worker = erzeugeWorker();
      const uhr = setTimeout(function () {
        worker.terminate();
        fertig({ zeitueberschreitung: true, ausgaben: [] });
      }, ZEITLIMIT_MS);

      worker.onmessage = function (nachricht) {
        clearTimeout(uhr);
        worker.terminate();
        fertig(nachricht.data);
      };
      worker.onerror = function (ereignis) {
        clearTimeout(uhr);
        worker.terminate();
        ereignis.preventDefault();
        fertig({ fehler: ereignis.message || "Unbekannter Fehler", ausgaben: [] });
      };

      worker.postMessage({
        code: code,
        art: aufgabe.art || "funktion",
        funktion: aufgabe.funktion,
        tests: aufgabe.tests,
        eingabeUnveraendert: !!aufgabe.eingabeUnveraendert,
      });
    });
  }

  window.Pruefer = { pruefe: pruefe, format: format, ZEITLIMIT_MS: ZEITLIMIT_MS };
})();
