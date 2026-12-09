/* Startseite: zeigt alle Aufgaben, gruppiert nach Kategorien, mit Filter nach Themen. */
(function () {
  "use strict";

  function gespeichertGeloest(id) {
    try {
      return localStorage.getItem("geloest:" + id) === "ja";
    } catch (e) {
      return false;
    }
  }

  const ziel = document.getElementById("kategorien");
  const filterLeiste = document.getElementById("filter");
  const filterInfo = document.getElementById("filterinfo");
  const sprungleiste = document.getElementById("sprungleiste");
  const parameter = new URLSearchParams(location.search);
  const nurKategorie = parameter.get("kategorie");

  // Gewählte Themen stehen in der Adresse, z. B. index.html?themen=Arrays,Schleifen
  const gewaehlt = new Set(
    (parameter.get("themen") || "").split(",").filter(function (t) { return Aufgaben.themen.indexOf(t) >= 0; })
  );

  const kategorien = Aufgaben.kategorien.filter(function (k) {
    return !nurKategorie || k.ordner === nurKategorie;
  });
  const alleIds = [];
  kategorien.forEach(function (k) {
    k.aufgaben.forEach(function (name) { alleIds.push(k.ordner + "/" + name); });
  });

  const blaetter = nurKategorie ? [] : Aufgaben.blaetter;
  blaetter.forEach(function (b) {
    b.aufgaben.forEach(function (name) { alleIds.push(b.ordner + "/" + name); });
  });

  Aufgaben.ladeAufgaben(alleIds).then(function () {
    zeichneFilter();
    zeichneListe();
  });

  function passt(a) {
    const t = a.themen || [];
    for (const thema of gewaehlt) {
      if (t.indexOf(thema) < 0) return false;
    }
    return true;
  }

  function adresseAktualisieren() {
    const p = new URLSearchParams(location.search);
    if (gewaehlt.size) p.set("themen", Aufgaben.themen.filter(function (t) { return gewaehlt.has(t); }).join(","));
    else p.delete("themen");
    const q = p.toString().replace(/%2C/g, ",").replace(/%2F/g, "/");
    history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
  }

  function zeichneFilter() {
    filterLeiste.innerHTML = "";
    Aufgaben.themen.forEach(function (thema) {
      const knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "thema" + (gewaehlt.has(thema) ? " aktiv" : "");
      knopf.textContent = thema;
      knopf.setAttribute("aria-pressed", gewaehlt.has(thema) ? "true" : "false");
      knopf.addEventListener("click", function () {
        if (gewaehlt.has(thema)) gewaehlt.delete(thema);
        else gewaehlt.add(thema);
        adresseAktualisieren();
        zeichneFilter();
        zeichneListe();
      });
      filterLeiste.appendChild(knopf);
    });
    if (gewaehlt.size) {
      const zurueck = document.createElement("button");
      zurueck.type = "button";
      zurueck.className = "filter-zuruecksetzen";
      zurueck.textContent = "Filter zurücksetzen";
      zurueck.addEventListener("click", function () {
        gewaehlt.clear();
        adresseAktualisieren();
        zeichneFilter();
        zeichneListe();
      });
      filterLeiste.appendChild(zurueck);
    }
  }

  function element(tag, klasse, text) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // Prüfseiten zu den Aufgabenblättern: ohne Themen, deshalb beim Filtern ausgeblendet.
  function zeichneBlaetter() {
    const bereich = document.getElementById("blaetter");
    const ziel = document.getElementById("blattliste");
    ziel.innerHTML = "";
    bereich.hidden = blaetter.length === 0 || gewaehlt.size > 0;
    if (bereich.hidden) return;

    const sprung = element("a");
    sprung.href = "#blaetter";
    sprung.textContent = "Aufgabenblätter";
    sprungleiste.appendChild(sprung);

    blaetter.forEach(function (b) {
      const abschnitt = element("section", "kategorie");
      const ids = b.aufgaben.map(function (name) { return b.ordner + "/" + name; });
      const geloest = ids.filter(gespeichertGeloest).length;
      const kopf = element("div", "kategoriekopf");
      kopf.appendChild(element("h3", "", b.titel));
      kopf.appendChild(element("span", "fortschritt",
        ids.length + (ids.length === 1 ? " Aufgabe" : " Aufgaben") + (geloest ? ", " + geloest + " gelöst" : "")));
      abschnitt.appendChild(kopf);
      const liste = element("ul", "kacheln");
      abschnitt.appendChild(liste);
      ids.forEach(function (id, i) {
        const a = Aufgaben.nachId(id);
        if (!a) {
          liste.appendChild(element("li", "kachel fehlt", id + " (Datei fehlt)"));
          return;
        }
        const li = element("li", "kachel" + (gespeichertGeloest(id) ? " geloest" : ""));
        const link = element("a");
        link.href = "pruefen.html?a=" + encodeURIComponent(id).replace(/%2F/g, "/");
        link.appendChild(element("span", "ktitel", a.titel));
        const nummer = (b.aufgaben[i].match(/\d+$/) || [])[0];
        link.appendChild(element("span", "kfunktion", (nummer ? "Aufgabe " + nummer + " · " : "") + "Code einfügen"));
        if (gespeichertGeloest(id)) {
          const haken = element("span", "khaken", "✓");
          haken.title = "In diesem Browser schon gelöst";
          link.appendChild(haken);
        }
        li.appendChild(link);
        liste.appendChild(li);
      });
      ziel.appendChild(abschnitt);
    });
  }

  function zeichneListe() {
    ziel.innerHTML = "";
    sprungleiste.innerHTML = "";
    let anzahl = 0;
    let gesamt = 0;

    kategorien.forEach(function (k) {
      const ids = k.aufgaben.map(function (name) { return k.ordner + "/" + name; });
      const aufgaben = ids.map(function (id) { return Aufgaben.nachId(id); });
      gesamt += aufgaben.length;
      const sichtbar = aufgaben.map(function (a, i) { return { a: a, id: ids[i] }; })
        .filter(function (e) { return !e.a || passt(e.a); });
      anzahl += sichtbar.filter(function (e) { return e.a; }).length;

      // Beim Filtern leere Kategorien ausblenden
      if (gewaehlt.size && sichtbar.length === 0) return;

      const geloest = aufgaben.filter(function (a) { return a && gespeichertGeloest(a.id); }).length;

      // Sprungleiste
      const sprung = element("a");
      sprung.href = "#k-" + k.ordner;
      sprung.appendChild(document.createTextNode(k.titel + " "));
      sprung.appendChild(element("span", "zahl", String(gewaehlt.size ? sichtbar.length : aufgaben.length)));
      sprungleiste.appendChild(sprung);

      const abschnitt = element("section", "kategorie");
      abschnitt.id = "k-" + k.ordner;
      const kopf = element("div", "kategoriekopf");
      kopf.appendChild(element("h2", "", k.titel));
      if (aufgaben.length) {
        kopf.appendChild(element("span", "fortschritt",
          gewaehlt.size
            ? sichtbar.length + " von " + aufgaben.length + " Aufgaben"
            : aufgaben.length + (aufgaben.length === 1 ? " Aufgabe" : " Aufgaben") + (geloest ? ", " + geloest + " gelöst" : "")));
      }
      if (k.beschreibung) kopf.appendChild(element("p", "kbeschreibung", k.beschreibung));
      abschnitt.appendChild(kopf);
      ziel.appendChild(abschnitt);

      if (sichtbar.length === 0) {
        abschnitt.appendChild(element("p", "leer", "Noch keine Aufgaben."));
        return;
      }

      const liste = element("ul", "kacheln");
      abschnitt.appendChild(liste);

      sichtbar.forEach(function (e) {
        const a = e.a;
        if (!a) {
          liste.appendChild(element("li", "kachel fehlt", e.id + " (Datei fehlt)"));
          return;
        }
        const li = element("li", "kachel" + (gespeichertGeloest(a.id) ? " geloest" : ""));
        const link = element("a");
        link.href = "aufgabe.html?a=" + encodeURIComponent(a.id);
        link.appendChild(element("span", "ktitel", a.titel));
        link.appendChild(element("span", "kfunktion", a.art === "konsole" ? "Konsolenausgabe" : a.funktion + "()"));
        const themen = element("span", "kthemen");
        (a.themen || []).forEach(function (t, i) {
          if (i > 0) themen.appendChild(document.createTextNode(" · "));
          themen.appendChild(element("span", gewaehlt.has(t) ? "aktiv" : "", t));
        });
        link.appendChild(themen);
        if (gespeichertGeloest(a.id)) {
          const haken = element("span", "khaken", "✓");
          haken.title = "In diesem Browser schon gelöst";
          link.appendChild(haken);
        }
        li.appendChild(link);
        liste.appendChild(li);
      });
    });

    zeichneBlaetter();

    if (gewaehlt.size) {
      filterInfo.className = "filterinfo aktiv";
      filterInfo.textContent = anzahl === 0
        ? "Keine Aufgabe braucht alle gewählten Themen zusammen. Nehmen Sie ein Thema heraus."
        : anzahl + " von " + gesamt + " Aufgaben brauchen alle gewählten Themen.";
    } else {
      filterInfo.className = "filterinfo";
      filterInfo.textContent = "Wählen Sie ein oder mehrere Themen: Es erscheinen nur Aufgaben, die alle davon brauchen.";
    }
  }
})();
