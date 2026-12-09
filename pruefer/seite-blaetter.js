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

  function zeichne() {
    const ziel = document.getElementById("blattliste");
    ziel.innerHTML = "";
    if (blaetter.length === 0) {
      ziel.appendChild(element("p", "leer", "Noch keine Aufgabenblätter."));
      return;
    }
    blaetter.forEach(function (b) {
      const abschnitt = element("section", "kategorie");
      const ids = b.aufgaben.map(function (name) { return b.ordner + "/" + name; });
      const geloest = ids.filter(gespeichertGeloest).length;
      const kopf = element("div", "kategoriekopf");
      kopf.appendChild(element("h2", "", b.titel));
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
})();
