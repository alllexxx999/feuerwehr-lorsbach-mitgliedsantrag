# Antrag auf fördernde Mitgliedschaft – Freiwillige Feuerwehr Lorsbach e.V.

Interaktiver Online-Antrag zur Beantragung der fördernden Mitgliedschaft bei der **Freiwilligen Feuerwehr Lorsbach e.V.** Der Antrag führt Antragsteller in fünf einfachen Schritten durch das Formular und übermittelt den Antrag elektronisch per E-Mail an den Vorstand.

## Funktionen

- **Mehrstufiger Wizard** mit Fortschrittsanzeige (5 Schritte)
- **Elektronische Einreichung** – kein Ausdrucken, kein Unterschreiben, kein Postweg
- **Vollständige Datenschutzerklärung** und **SEPA-Lastschriftmandat** im Wortlaut
- **IBAN-Validierung** mit echtem mod-97-Check (DSGVO/SEPA-konform)
- **Automatischer E-Mail-Versand** via PHP-Backend (PHPMailer / IONOS SMTP)
- **Mobile responsive** – funktioniert auf Smartphone, Tablet und Desktop

## Workflow für Antragsteller

1. Formular online ausfüllen (~2 Minuten)
2. Datenschutz und SEPA-Lastschriftmandat bestätigen
3. Antrag mit einem Klick digital einreichen
4. Bestätigungs-E-Mail wird automatisch an die angegebene Adresse gesendet
5. Vorstand erhält den vollständigen Antrag inkl. Vorstandsbeschluss-Abschnitt

## Technische Architektur

- **Frontend:** `index.html` – HTML5 / CSS3 / Vanilla JavaScript (kein Build-Schritt)
- **Backend:** `send-mail.php` – PHP mit PHPMailer, SMTP über IONOS (`smtp.ionos.de:587`)
- **Schriften:** Google Fonts (Oswald, Inter) mit lokalem woff2-Fallback in `fonts/`
- **Design:** Eingebundenes Stylesheet `css/main.css` der Feuerwehr-Website

## Deployment

Siehe `INSTALLATIONSANLEITUNG.md` im ZIP-Paket für den vollständigen Installationsablauf.

Kurzfassung:
1. Dateien auf den Webserver hochladen
2. PHPMailer in `phpmailer/src/` ablegen
3. SMTP-Passwort in `send-mail.php` eintragen
4. `bilder/Logo_Gold.png` und `bilder/favicon.ico` vom Hauptserver kopieren

## Kontakt

**Freiwillige Feuerwehr Lorsbach e.V.**  
Im Lorsbachtal 13  
65719 Hofheim am Taunus  
E-Mail: verein@feuerwehr-lorsbach.de  
Web: https://www.feuerwehr-lorsbach.de

Gläubiger-Identifikationsnummer: DE35ZZZ00000281997
