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

  function zeichneListe() {
    ziel.innerHTML = "";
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

      const abschnitt = document.createElement("section");
      abschnitt.className = "kategorie";
      const ueberschrift = document.createElement("h2");
      ueberschrift.textContent = k.titel;
      abschnitt.appendChild(ueberschrift);
      ziel.appendChild(abschnitt);

      if (sichtbar.length === 0) {
        const leer = document.createElement("p");
        leer.className = "leer";
        leer.textContent = "Noch keine Aufgaben.";
        abschnitt.appendChild(leer);
        return;
      }

      const liste = document.createElement("ol");
      liste.className = "aufgabenliste";
      abschnitt.appendChild(liste);

      sichtbar.forEach(function (e) {
        const a = e.a;
        const li = document.createElement("li");
        if (!a) {
          li.textContent = e.id + " (Datei fehlt)";
          li.className = "fehlt";
          liste.appendChild(li);
          return;
        }
        const link = document.createElement("a");
        link.href = "aufgabe.html?a=" + encodeURIComponent(a.id);
        link.textContent = a.titel;
        li.appendChild(link);
        const fn = document.createElement("code");
        fn.textContent = " " + a.funktion + "()";
        li.appendChild(fn);
        if (gespeichertGeloest(a.id)) {
          const haken = document.createElement("span");
          haken.className = "haken";
          haken.textContent = " ✓";
          haken.title = "In diesem Browser schon gelöst";
          li.appendChild(haken);
        }
        const themen = document.createElement("span");
        themen.className = "themen";
        (a.themen || []).forEach(function (t) {
          const marke = document.createElement("span");
          marke.className = "marke" + (gewaehlt.has(t) ? " aktiv" : "");
          marke.textContent = t;
          themen.appendChild(marke);
        });
        li.appendChild(themen);
        liste.appendChild(li);
      });
    });

    if (gewaehlt.size) {
      filterInfo.hidden = false;
      filterInfo.textContent = anzahl === 0
        ? "Keine Aufgabe braucht alle gewählten Themen zusammen. Nehmen Sie ein Thema heraus."
        : anzahl + " von " + gesamt + " Aufgaben brauchen alle gewählten Themen.";
    } else {
      filterInfo.hidden = true;
    }
  }
})();
