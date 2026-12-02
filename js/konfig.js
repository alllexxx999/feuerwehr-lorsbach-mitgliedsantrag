/* =========================================================
   website_v2 – zentrale Einstellungen
   Pfade zu Kalender, App und Daten NICHT ändern, ohne Kalender
   und App mitzuziehen (siehe v030, „Muss erhalten bleiben“).
   ========================================================= */
window.FFW = window.FFW || {};

FFW.konfig = {
  name: "Freiwillige Feuerwehr Lorsbach",

  /* Datenpfade – alle an EINER Stelle. Liegt website_v2 zum Testen in
     einem Unterordner (z. B. /v2/), hier "../daten/…" eintragen. */
  pfade: {
    feed: "daten/termine-public.json",   // vom Kalender geschrieben
    statistik: "daten/statistik.json",   // Einsätze pro Jahr
    einsaetze: "daten/einsaetze.xlsx",   // Einsatzliste (Spalte „Besonders“)
    app: "/app/",
    kalender: "kalender/",
    logo: "bilder/Logo_Gold.png",        // „Logo Gold“ (Bestand)
    favicon: "bilder/favicon.ico",
    editorStatus: "editor-status.php",   // Editor-Login (Bestand, unverändert)
    editorSkript: "js/bearbeiten.js"     // Editor (Bestand, unverändert)
  },

  /* Hauptmenü. "unter" = Aufklappmenü. Dateinamen = Seiten in diesem Ordner. */
  menue: [
    { text: "Feuerwehr", unter: [
      { text: "Feuerwehr", href: "feuerwehr.html" },
      { text: "Einsatzabteilung", href: "einsatzabteilung.html" },
      { text: "Alters- und Ehrenabteilung", href: "aueabteilung.html", eingerueckt: true },
      { text: "Jugendfeuerwehr", href: "jugend.html" },
      { text: "Löschtiger", href: "loeschtiger.html" },
      { text: "Geschichte", href: "geschichte.html" }
    ]},
    { text: "Einsätze", href: "einsaetze.html" },
    { text: "Termine", href: "termine.html" },
    { text: "Fahrzeuge", href: "fahrzeuge.html" },
    { text: "Verein", unter: [
      { text: "Förderverein", href: "verein.html" },
      { text: "125 Jahre", href: "special.html" }
    ]},
    { text: "Brandschutzinfos", href: "brandschutz.html" }
  ],
  mitmachen: { text: "Mach mit!", href: "mitglied.html" },

  fuss: [
    { text: "125 Jahre", href: "special.html" },
    { text: "Fördern & Spenden", href: "mitglied.html#foerdermitgliedschaft" },
    { text: "Kontakt", href: "impressum.html#kontakt" },
    { text: "Instagram", href: "https://www.instagram.com/freiwillige_feuerwehr_lorsbach/" },
    { text: "Facebook", href: "https://www.facebook.com/FreiwilligeFeuerwehrLorsbach/" },
    { text: "Interner Bereich (App)", href: "/app/" },
    { text: "Impressum", href: "impressum.html" },
    { text: "Datenschutz", href: "impressum.html#datenschutz" }
  ],
  adresse: "Im Lorsbachtal 13 · 65719 Hofheim am Taunus",

  /* Feed: Bezeichnungen für Bereiche und Typen.
     Der öffentliche Feed enthält heute nur "kategorie" (kat-einsatz, kat-jugend,
     kat-loeschtiger, kat-vorstand), "bereich" ist meist leer. feed.js leitet den
     Bereich deshalb aus bereich → typ → kategorie ab. */
  bereiche: {
    einsatz: "Einsatz", aktive: "Aktive", jugend: "Jugend", kinder: "Löschtiger", verein: "Verein", sonstige: "Termin"
  },
  typen: {
    uebung: "Übung", kurz: "Kurzübung", theorie: "Theorie", wartung: "Gerätewartung",
    jugend: "Jugend", loeschtiger: "Löschtiger", vorstand: "Vorstand", custom: "Termin"
  },

  /* Diese Typen erscheinen nur in der Karte der Einsatzabteilung
     (data-mit-wartung), nicht in den übrigen Terminlisten. */
  nurDienste: ["wartung"],

  /* Bezeichnung links in der Terminkarte (Einsatzabteilung, Jugend,
     Löschtiger, Verein). Einzeltermine (custom) zeigen ihren Titel. */
  kartenTitel: {
    uebung: "Übung", kurz: "Kurzübung", theorie: "Theorie", wartung: "Gerätewartung",
    jugend: "Dienstabend", loeschtiger: "Treffen", vorstand: "Vorstand"
  },
  /* Standardtitel der Regeltermine im Kalender (Einstellungen → Titel auf der
     Website). Nur diese werden durch kartenTitel ersetzt; jeder andere Titel
     (z. B. „Atemschutznotfalltasche“, „Weihnachtsbaumsammlung“) bleibt stehen. */
  standardTitel: ["Übung", "Kurzübung", "Versammlung / Unterricht", "Vorstandssitzung",
    "Fahrzeug- und Gerätewartung", "Jugendfeuerwehr", "Löschtiger"],

};
