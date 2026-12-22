/* Aufgabenseite: Aufgabentext, Editor, Prüfen-Knopf und Ergebnistabelle. */
(function () {
  "use strict";

  const $ = function (id) { return document.getElementById(id); };

  function speichern(schluessel, wert) {
    try { localStorage.setItem(schluessel, wert); } catch (e) { /* egal */ }
  }
  function laden(schluessel) {
    try { return localStorage.getItem(schluessel); } catch (e) { return null; }
  }
  function entfernen(schluessel) {
    try { localStorage.removeItem(schluessel); } catch (e) { /* egal */ }
  }

  function zeigeMeldung(text) {
    $("aufgabe").hidden = true;
    $("meldung").hidden = false;
    $("meldung").textContent = text;
  }

  const id = new URLSearchParams(location.search).get("a");

  // Prüfseite (pruefen.html): nur Einfügefeld und Testtabelle, kein Aufgabentext.
  // Der Text steht im Moodle-Aufgabenblatt, der Code wird im p5 Web Editor geschrieben.
  const nurPruefen = document.body.dataset.modus === "pruefen";

  if (nurPruefen) {
    if (!id || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(id)) {
      zeigeMeldung("Diese Prüfseite gibt es nicht. Bitte den Link aus dem Aufgabenblatt verwenden.");
      return;
    }
    Aufgaben.ladeAufgaben([id]).then(function (liste) {
      if (!liste[0]) {
        zeigeMeldung("Diese Prüfseite gibt es nicht. Bitte den Link aus dem Aufgabenblatt verwenden.");
        return;
      }
      zeigeAufgabe(liste[0], null);
    });
  } else {
    const alle = Aufgaben.alleIds();
    const position = alle.findIndex(function (e) { return e.id === id; });

    if (position < 0) {
      zeigeMeldung("Diese Aufgabe gibt es nicht. Zurück zur Übersicht und eine Aufgabe auswählen.");
      return;
    }

    // Navigation
    const setzeLink = function (element, eintrag) {
      if (eintrag) {
        element.href = "aufgabe.html?a=" + encodeURIComponent(eintrag.id);
      } else {
        element.classList.add("deaktiviert");
        element.removeAttribute("href");
      }
    };
    setzeLink($("vorherige"), alle[position - 1]);
    setzeLink($("naechste"), alle[position + 1]);
    $("uebersicht").href = "index.html?kategorie=" + encodeURIComponent(alle[position].kategorie.ordner);

    Aufgaben.ladeAufgaben([id]).then(function (liste) {
      const aufgabe = liste[0];
      if (!aufgabe) {
        zeigeMeldung("Die Aufgabendatei aufgaben/" + id + ".js wurde nicht gefunden.");
        return;
      }
      zeigeAufgabe(aufgabe, alle[position].kategorie);
    });
  }

  function startcode(aufgabe) {
    if (nurPruefen) return "";
    if (aufgabe.vorgabe !== undefined) return aufgabe.vorgabe;
    const parameter = aufgabe.parameter || [];
    return "function " + aufgabe.funktion + "(" + parameter.join(", ") + ") {\n  \n}\n";
  }

  function zeigeAufgabe(aufgabe, kategorie) {
    document.title = aufgabe.titel + " · SE1 Selbstkontrolle";
    $("kategoriename").textContent = kategorie ? kategorie.titel : (aufgabe.quelle || "Lösung prüfen");
    $("titel").textContent = aufgabe.titel;
    if (nurPruefen) {
      $("text").innerHTML = pruefText(aufgabe);
    } else {
      $("text").innerHTML = aufgabe.text; // Aufgabentexte stammen aus dem Repository
    }
    const istKonsole = aufgabe.art === "konsole";
    if (istKonsole && !nurPruefen) {
      $("platzhalter").textContent = "Schreiben Sie Ihr Programm und klicken Sie auf Prüfen. " +
        "Es wird mit verschiedenen Startwerten ausgeführt, und hier erscheint, ob die Konsolenausgabe jeweils stimmt.";
    } else if (!istKonsole && $("funktionsname")) {
      $("funktionsname").textContent = aufgabe.funktion + "()";
    }

    // Beispiele
    const anzahlBeispiele = nurPruefen ? 0 : aufgabe.beispiele === undefined ? (aufgabe.art === "konsole" ? 2 : 3) : aufgabe.beispiele;
    const beispielListe = $("beispiele");
    aufgabe.tests.slice(0, anzahlBeispiele).forEach(function (t) {
      const li = document.createElement("li");
      if (istKonsole) {
        const werte = Object.keys(t.startwerte || {}).map(function (n) {
          return n + " = " + Pruefer.format(t.startwerte[n]);
        }).join(", ");
        li.textContent = (werte ? "Mit " + werte + ":\n" : "") + t.ausgabe.join("\n");
        li.className = "konsolenbeispiel";
      } else {
        li.textContent = aufgabe.funktion + "(" + t.eingabe.map(function (w) { return Pruefer.format(w); }).join(", ") +
          ") → " + Pruefer.format(t.erwartet);
      }
      beispielListe.appendChild(li);
    });
    $("beispielbereich").hidden = anzahlBeispiele === 0;

    // Editor
    const speicherSchluessel = "code:" + aufgabe.id;
    const editor = CodeMirror.fromTextArea($("code"), {
      lineNumbers: true,
      matchBrackets: true,
      autoCloseBrackets: true,
      mode: "javascript",
      indentUnit: 2,
      tabSize: 2,
      extraKeys: {
        "Ctrl-Enter": pruefen,
        "Cmd-Enter": pruefen,
        "Ctrl-/": "toggleComment",
        "Cmd-/": "toggleComment",
        Tab: function (cm) { cm.execCommand("indentMore"); },
        "Shift-Tab": function (cm) { cm.execCommand("indentLess"); },
      },
    });
    // Leerer gespeicherter Code zählt nicht: dann wieder mit dem Funktionskopf starten.
    let gespeichert = laden(speicherSchluessel);
    if (gespeichert !== null && gespeichert.trim() === "" && !nurPruefen) gespeichert = null;
    editor.setValue(gespeichert !== null ? gespeichert : startcode(aufgabe));
    if (gespeichert === null && aufgabe.vorgabe === undefined && !nurPruefen) editor.setCursor({ line: 1, ch: 2 });
    editor.on("change", function () { speichern(speicherSchluessel, editor.getValue()); });
    editor.focus();

    $("pruefen").addEventListener("click", pruefen);
    if (nurPruefen) $("zuruecksetzen").textContent = "Feld leeren";
    $("zuruecksetzen").addEventListener("click", function () {
      if (!window.confirm(nurPruefen ? "Den eingefügten Code löschen?" : "Ihren Code löschen und mit der Vorlage neu beginnen?")) return;
      entfernen(speicherSchluessel);
      editor.setValue(startcode(aufgabe));
      $("ergebnis").hidden = true;
      $("platzhalter").hidden = false;
      editor.focus();
    });

    function pruefen() {
      $("pruefen").disabled = true;
      $("ergebnis").hidden = false;
      $("platzhalter").hidden = true;
      $("zusammenfassung").className = "";
      $("zusammenfassung").textContent = "Wird geprüft …";
      Pruefer.pruefe(editor.getValue(), aufgabe).then(function (antwort) {
        $("pruefen").disabled = false;
        zeigeErgebnis(aufgabe, antwort);
      });
    }
  }

  // Erklärung auf der Prüfseite, aus den Variablennamen der Tests erzeugt.
  function pruefText(aufgabe) {
    const namen = [];
    aufgabe.tests.forEach(function (t) {
      Object.keys(t.startwerte || {}).forEach(function (n) {
        if (namen.indexOf(n) < 0) namen.push(n);
      });
    });
    let text = "<p>Kopieren Sie Ihren Code aus dem p5 Web Editor (Strg + A, Strg + C) in das Feld " +
      "und klicken Sie auf <strong>Prüfen</strong>.</p>";
    if (aufgabe.art !== "konsole" && aufgabe.funktion) {
      text += "<p>Ihre Funktion <code>" + aufgabe.funktion + "</code> wird mit mehreren Werten aufgerufen. " +
        "Sie muss deshalb genau so heißen wie in der Aufgabe und das Ergebnis mit <code>return</code> zurückgeben.</p>";
    }
    if (namen.length) {
      const liste = namen.map(function (n) { return "<code>" + n + "</code>"; });
      const aufzaehlung = liste.length === 1 ? liste[0]
        : liste.slice(0, -1).join(", ") + " und " + liste[liste.length - 1];
      text += "<p>Ihr Programm wird mehrmals ausgeführt, jedes Mal mit anderen Startwerten für " + aufzaehlung +
        ". Die Variablen müssen deshalb genau so heißen wie in der Aufgabe und mit <code>let</code> angelegt werden.</p>";
    }
    return text;
  }

  function zeigeErgebnis(aufgabe, antwort) {
    const zusammenfassung = $("zusammenfassung");
    const tabelle = $("tests");
    tabelle.innerHTML = "";
    $("testtabelle").hidden = true;
    $("hinweis").textContent = "";

    // Konsolenausgaben
    const ausgaben = antwort.ausgaben || [];
    $("konsolenbereich").hidden = ausgaben.length === 0;
    $("konsole").textContent = ausgaben.join("\n");

    if (antwort.zeitueberschreitung) {
      zusammenfassung.className = "fehler";
      zusammenfassung.textContent = "Abgebrochen: Ihr Code lief länger als " + Pruefer.ZEITLIMIT_MS / 1000 +
        " Sekunden. Läuft irgendwo eine Endlosschleife?";
      return;
    }
    if (antwort.fehler) {
      zusammenfassung.className = "fehler";
      zusammenfassung.textContent = (antwort.ohneVorsatz ? "" : "Fehler im Code: ") + antwort.fehler;
      return;
    }
    if (antwort.fehlendeFunktion) {
      zusammenfassung.className = "fehler";
      zusammenfassung.textContent = "Keine Funktion mit dem Namen " + aufgabe.funktion +
        " gefunden. Achten Sie auf die genaue Schreibweise.";
      return;
    }

    const ergebnisse = antwort.ergebnisse;
    const bestanden = ergebnisse.filter(function (e) { return e.ok; }).length;
    $("testtabelle").hidden = false;
    $("kopf-aufruf").textContent = antwort.konsole ? "Startwerte" : "Aufruf";
    $("kopf-erwartet").textContent = antwort.konsole ? "erwartete Ausgabe" : "erwartet";
    $("kopf-erhalten").textContent = antwort.konsole ? "Ihre Ausgabe" : "erhalten";

    ergebnisse.forEach(function (e) {
      const zeile = document.createElement("tr");
      zeile.className = e.ok ? "ok" : "falsch";
      const erhalten = antwort.konsole
        ? (e.erhalten || "") + (e.hinweis ? "\n(" + e.hinweis + ")" : "")
        : e.erhalten + (e.hinweis ? " (" + e.hinweis + ")" : "");
      [e.aufruf, e.erwartet, erhalten, e.ok ? "✔" : "✘"]
        .forEach(function (inhalt, i) {
          const zelle = document.createElement("td");
          zelle.textContent = inhalt;
          if (i < 3) zelle.className = "codezelle";
          if (i === 3) zelle.className = "status";
          zeile.appendChild(zelle);
        });
      tabelle.appendChild(zeile);
    });

    if (bestanden === ergebnisse.length) {
      zusammenfassung.className = "geschafft";
      zusammenfassung.textContent = "Alle " + ergebnisse.length + " Tests bestanden. Gut gemacht!";
      speichern("geloest:" + aufgabe.id, "ja");
    } else {
      zusammenfassung.className = "teilweise";
      zusammenfassung.textContent = bestanden + " von " + ergebnisse.length + " Tests bestanden.";
      if (antwort.konsole && ergebnisse.some(function (e) { return e.laufzeitfehler; })) {
        $("hinweis").textContent = "Ihr Programm bricht mit einem Fehler ab. Die Meldung steht in der Spalte „Ihre Ausgabe“.";
      } else if (antwort.konsole) {
        $("hinweis").textContent = "Vergleichen Sie Ihre Ausgabe Zeile für Zeile mit der erwarteten. " +
          "Groß- und Kleinschreibung zählen. Rechnen Sie mit den Variablen statt mit festen Zahlen?";
      } else if (ergebnisse.some(function (e) { return e.undefiniert; })) {
        $("hinweis").textContent = "Ihre Funktion liefert undefined. Gibt sie das Ergebnis wirklich zurück?";
      } else if (ergebnisse.some(function (e) { return e.hinweis; })) {
        $("hinweis").textContent = "Ihre Funktion verändert das übergebene Array. Das soll sie hier nicht.";
      }
    }
  }
})();
