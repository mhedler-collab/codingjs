/* Seite „Aufgabenblätter“: Prüfseiten zu den Moodle-Aufgabenblättern, je Blatt ein Abschnitt. */
(function () {
  "use strict";

  function gespeichertGeloest(id) {
    try {
      return localStorage.getItem("geloest:" + id) === "ja";
    } catch (e) {
      return false;
    }
  }

  function element(tag, klasse, text) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  const blaetter = Aufgaben.blaetter;
  const ids = [];
  blaetter.forEach(function (b) {
    b.aufgaben.forEach(function (name) { ids.push(b.ordner + "/" + name); });
  });

  Aufgaben.ladeAufgaben(ids).then(zeichne);

  function offenLaden(kapitel) {
    try { return localStorage.getItem("offen:" + kapitel) === "ja"; } catch (e) { return false; }
  }
  function offenSpeichern(kapitel, offen) {
    try {
      if (offen) localStorage.setItem("offen:" + kapitel, "ja");
      else localStorage.removeItem("offen:" + kapitel);
    } catch (e) { /* egal */ }
  }

  // Ein Kapitel ist ein aufklappbarer Abschnitt. Im Kopf stehen Titel und Fortschritt.
  // Ob es offen ist, merkt sich der Browser.
  function neuesKapitel(kapitel) {
    const abschnitt = element("details", "blattkapitel");
    abschnitt.open = offenLaden(kapitel);
    const kopf = element("summary");
    kopf.appendChild(element("h2", "", kapitel || "Aufgabenblatt"));
    const info = element("span", "fortschritt");
    kopf.appendChild(info);
    abschnitt.appendChild(kopf);
    abschnitt.addEventListener("toggle", function () { offenSpeichern(kapitel, abschnitt.open); });
    let gesamt = 0;
    let geloest = 0;
    abschnitt.zaehle = function (ids) {
      gesamt += ids.length;
      geloest += ids.filter(gespeichertGeloest).length;
      info.textContent = gesamt + (gesamt === 1 ? " Aufgabe" : " Aufgaben") + (geloest ? ", " + geloest + " gelöst" : "");
    };
    return abschnitt;
  }

  function zeichne() {
    const ziel = document.getElementById("blattliste");
    ziel.innerHTML = "";
    if (blaetter.length === 0) {
      ziel.appendChild(element("p", "leer", "Noch keine Aufgabenblätter."));
      return;
    }
    let kapitelAbschnitt = null;
    let letztesKapitel = null;
    blaetter.forEach(function (b) {
      const kapitel = b.kapitel || b.titel || "";
      if (!kapitelAbschnitt || kapitel !== letztesKapitel) {
        kapitelAbschnitt = neuesKapitel(kapitel);
        ziel.appendChild(kapitelAbschnitt);
        letztesKapitel = kapitel;
      }
      kapitelAbschnitt.zaehle(b.aufgaben.map(function (name) { return b.ordner + "/" + name; }));
      const abschnitt = element("div", "kategorie");
      const ids = b.aufgaben.map(function (name) { return b.ordner + "/" + name; });
      const geloest = ids.filter(gespeichertGeloest).length;
      const kopf = element("div", "kategoriekopf");
      if (b.rubrik) kopf.appendChild(element("h3", "", b.rubrik));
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
        // "aufgabe-3" → Aufgabe 3, "a1" → Aufgabe A1
        const nummer = (b.aufgaben[i].match(/([a-z]?\d+)$/i) || [])[1];
        if (nummer) link.appendChild(element("span", "knummer", "Aufgabe " + nummer.toUpperCase()));
        link.appendChild(element("span", "ktitel", a.titel));
        if (gespeichertGeloest(id)) {
          const haken = element("span", "khaken", "✓");
          haken.title = "In diesem Browser schon gelöst";
          link.appendChild(haken);
        }
        li.appendChild(link);
        liste.appendChild(li);
      });
      kapitelAbschnitt.appendChild(abschnitt);
    });
  }
})();
