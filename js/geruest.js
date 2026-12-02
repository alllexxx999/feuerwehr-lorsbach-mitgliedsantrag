/* =========================================================
   website_v2 – Kopf, Menü und Fuß für alle Seiten
   Einbindung je Seite (Kopf und Fuß AUSSERHALB von <main>, weil der
   Editor genau den <main>-Bereich in die Datei zurückschreibt):
     <body data-seite="einsatzabteilung.html">
     <div id="kopf"></div>  <main> … Inhalt … </main>  <div id="fuss"></div>
     <script src="js/konfig.js"></script><script src="js/geruest.js"></script>
   Option am <div id="kopf">: data-fest  → Kopf mit eigener Fläche
   (für Seiten ohne großes Bild oben, z. B. Impressum).
   ========================================================= */
(function () {
  "use strict";
  var K = FFW.konfig;
  var seite = document.body.getAttribute("data-seite") ||
              (location.pathname.split("/").pop() || "index.html");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function aktuell(href) { return href.split("#")[0] === seite; }

  /* ---------- Kopf ---------- */
  function baueKopf(ziel) {
    var nav = K.menue.map(function (m, i) {
      if (!m.unter) {
        return '<a href="' + esc(m.href) + '"' + (aktuell(m.href) ? ' aria-current="page"' : "") + ">" + esc(m.text) + "</a>";
      }
      var aktiv = m.unter.some(function (u) { return aktuell(u.href); });
      return '<div class="nav__gruppe' + (aktiv ? " aktiv" : "") + '">' +
        '<button type="button" aria-expanded="false" aria-controls="unter-' + i + '">' + esc(m.text) + "</button>" +
        '<div class="nav__unter" id="unter-' + i + '">' +
        m.unter.map(function (u) {
          return '<a href="' + esc(u.href) + '"' + (u.eingerueckt ? ' class="nav__eingerueckt"' : "") + (aktuell(u.href) && u.href.indexOf("#") < 0 ? ' aria-current="page"' : "") + ">" + esc(u.text) + "</a>";
        }).join("") + "</div></div>";
    }).join("");

    var kopf = document.createElement("header");
    kopf.className = "kopf" + (ziel.hasAttribute("data-fest") ? " kopf--fest" : "");
    kopf.innerHTML =
      '<div class="kopf__innen">' +
        '<a class="kopf__logo" href="index.html"><img src="' + esc(K.pfade.logo) + '" alt="' + esc(K.name) + ' – zur Startseite"></a>' +
        '<button type="button" class="kopf__menu" aria-expanded="false" aria-controls="hauptmenue">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menü</button>' +
        '<nav class="nav" id="hauptmenue" aria-label="Hauptmenü">' + nav + "</nav>" +
        '<a class="knopf knopf--gold kopf__mitmachen" href="' + esc(K.mitmachen.href) + '">' + esc(K.mitmachen.text) + "</a>" +
      "</div>";
    ziel.replaceWith(kopf);

    // Handy-Menü
    var menuKnopf = kopf.querySelector(".kopf__menu");
    menuKnopf.addEventListener("click", function () {
      var offen = kopf.classList.toggle("menu-offen");
      menuKnopf.setAttribute("aria-expanded", offen);
    });
    // Aufklappmenüs (Desktop)
    kopf.querySelectorAll(".nav__gruppe").forEach(function (g) {
      var b = g.querySelector("button");
      b.addEventListener("click", function () {
        var offen = !g.classList.contains("offen");
        schliesseAlle();
        g.classList.toggle("offen", offen);
        b.setAttribute("aria-expanded", offen);
      });
      g.addEventListener("mouseenter", function () { if (breit()) { g.classList.add("offen"); b.setAttribute("aria-expanded", true); } });
      g.addEventListener("mouseleave", function () { if (breit()) { g.classList.remove("offen"); b.setAttribute("aria-expanded", false); } });
    });
    function breit() { return window.matchMedia("(min-width: 1101px)").matches; }
    function schliesseAlle() {
      kopf.querySelectorAll(".nav__gruppe.offen").forEach(function (g) {
        g.classList.remove("offen"); g.querySelector("button").setAttribute("aria-expanded", false);
      });
    }
    document.addEventListener("click", function (e) { if (!kopf.contains(e.target)) { schliesseAlle(); kopf.classList.remove("menu-offen"); menuKnopf.setAttribute("aria-expanded", false); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { schliesseAlle(); kopf.classList.remove("menu-offen"); menuKnopf.setAttribute("aria-expanded", false); } });
    // Sprungmarken im Menü schließen das Handy-Menü
    kopf.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", function () { kopf.classList.remove("menu-offen"); }); });
  }

  /* ---------- Fuß ---------- */
  function baueFuss(ziel) {
    var fuss = document.createElement("footer");
    fuss.className = "fuss";
    fuss.innerHTML =
      '<div class="innen">' +
        '<img src="' + esc(K.pfade.logo) + '" alt="' + esc(K.name) + '">' +
        '<nav aria-label="Fußzeile">' +
          K.fuss.map(function (f) { return '<a href="' + esc(f.href) + '">' + esc(f.text) + "</a>"; }).join("") +
        "</nav>" +
        "<span>© " + new Date().getFullYear() + " " + esc(K.name) + " · " + esc(K.adresse) + "</span>" +
      "</div>";
    ziel.replaceWith(fuss);
  }

  /* ---------- Favicon ---------- */
  if (K.pfade.favicon && !document.querySelector('link[rel="icon"]')) {
    var fav = document.createElement("link"); fav.rel = "icon"; fav.href = K.pfade.favicon;
    document.head.appendChild(fav);
  }

  /* ---------- Editor (wie bisher) ----------
     Nur wenn dieses Gerät als Editor angemeldet ist (editor-login.php),
     wird js/bearbeiten.js nachgeladen. Besucher sehen nie einen Knopf. */
  fetch(K.pfade.editorStatus, { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (status) {
      if (status && status.eingeloggt) {
        var skript = document.createElement("script");
        skript.src = K.pfade.editorSkript;
        document.body.appendChild(skript);
      }
    })
    .catch(function () { /* PHP nicht erreichbar (z. B. lokal geöffnet) – kein Editor */ });

  var k = document.getElementById("kopf"); if (k) baueKopf(k);
  var f = document.getElementById("fuss"); if (f) baueFuss(f);
})();