# PGP-Keygenerator (Lokal)

Eine App zum Erstellen von PGP-Schlüsselpaaren (OpenPGP) – 100 % lokal im Browser, ohne Server und ohne Datenübertragung (per Content-Security-Policy erzwungen). Ein lokales Krypto-Tool für OpenPGP ohne externe Dienste.

<img src="assets/img/1.png" alt="Produktbild 1" width="500">

## Funktionen

**Schlüsselerzeugung**
- RSA - 4096 Bit
- RSA - 8192 Bit
- ECC – NIST P-384
- ECC – NIST P-521
- ECC - Curve25519
- ECC – Brainpool P256r1
- ECC – Brainpool P384r1
- ECC – Brainpool P512r1

**Ausblick:** Post-Quanten-Kryptografie (PQC) wird mit kommenden OpenPGP-Standards (crypto-refresh) unterstützt, sobald OpenPGP.js entsprechende Algorithmen stabil bereitstellt.

**Passwort & Gültigkeit**
- Passwortlänge: mindestens 16 Zeichen
- Erstellungs- und Ablaufdatum des Schlüsselpaares, inklusive Hinweistext

**Export & Bedienung**
- Öffentlicher und privater Schlüssel als ZIP-Datei oder einzeln exportierbar
- Kopieren in die Zwischenablage mit einem Klick
- Anzeige von Fingerprint und Long Key ID
- Sicheres Zurücksetzen aller Eingabefelder

**Plattformen & Sprachen**
- Windows, Linux, macOS – die App besteht aus einer HTML-Datei, auf allen Systemen identisch; einfach `PGP-Keygenerator.html` im Browser öffnen
- Benutzeroberfläche auf Deutsch und Englisch

**Datenschutz & Technik**
- 100 % lokal im Browser, keine Server-Kommunikation (per CSP erzwungen)
- Funktioniert komplett offline nach dem Download
- Als einzelne HTML-Datei nutzbar, OpenPGP.js v6.3.3 und JSZip v3.10.2 eingebettet

## Wofür nutzbar?

- **E-Mail-Verschlüsselung** – z. B. mit Thunderbird, Outlook (GpgOL) oder Apple Mail; Inhalte und Anhänge werden Ende-zu-Ende verschlüsselt (OpenPGP/MIME).
- **Dateiverschlüsselung** – einzelne Dateien oder ganze Ordner lokal verschlüsseln, z. B. mit Gpg4win, Kleopatra oder `gpg -c`/`-e`.
- **Signieren von Software & Releases** – Open-Source-Projekte signieren Releases/Tags, damit Nutzer prüfen können, dass nichts manipuliert wurde (z. B. Git-Tags mit `git tag -s`).
- **Code-Signing & Commits** – Git-Commits signieren (`git commit -S`), um die Urheberschaft kryptografisch zu belegen.
- **Authentifizierung bei SSH** – der private Schlüssel wird über `ssh-keygen`/`gpg-agent` für verschlüsselte Server-Logins genutzt.
- **Verschlüsselte Backups & Cloud-Speicher** – Backups vor dem Upload in die Cloud verschlüsseln, sodass nur der Schlüsselinhaber sie lesen kann.
- **Passwort-Manager & Secrets** – z. B. `pass` (password-store) verschlüsselt gespeicherte Zugangsdaten mit PGP.
- **Messenger & Chat** – einige Clients (z. B. Delta Chat) nutzen OpenPGP für verschlüsselte Kommunikation.

## Sicherheit

- **Content-Security-Policy (CSP):** `default-src 'none'`, `connect-src 'none'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-src 'none'`, `worker-src 'none'` – die App kann keine Netzwerkverbindungen aufbauen, keine externen Skripte laden und keine Formulare absenden.
- **Kein Inline-JavaScript:** Alle Skripte werden lokal aus `assets/js/` geladen (`script-src 'self'`).
- **Keine Netzwerk-APIs im Code:** Weder `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon` noch `EventSource` werden verwendet (in HTML und JS geprüft).
- **Keine dauerhafte Speicherung:** Weder `localStorage`, `sessionStorage`, `indexedDB` noch Cookies – Schlüssel und Eingaben bleiben nur im Arbeitsspeicher des Browser-Tabs.
- **Keine kryptographisch unsicheren Zufallszahlen:** Kein `Math.random` in App-Code und HTML; die Schlüsselerzeugung läuft über OpenPGP.js v6.3.3 (WebCrypto).
- **Bibliotheks-Prüfung:** `assets/js/library-check.js` verifiziert beim Start, dass OpenPGP.js und JSZip korrekt geladen wurden und die nötigen Methoden vorhanden sind.
- **Export nur auf ausdrücklichen Wunsch:** Schlüssel werden ausschließlich auf Klick als Datei (ZIP) exportiert oder in die Zwischenablage kopiert.

## Lizenz

Dieses Projekt steht unter der **GNU Lesser General Public License v3.0 or later (LGPL-3.0-or-later)**. Der vollständige Lizenztext: [gnu.org/licenses/lgpl-3.0](https://www.gnu.org/licenses/lgpl-3.0.html).

Eingebettete Bibliotheken: **OpenPGP.js v6.3.3** (LGPL-3.0-or-later) und **JSZip v3.10.2** (MIT). Details siehe `NOTICE`, [openpgpjs.org](https://openpgpjs.org/) und [github.com/openpgpjs/openpgpjs](https://github.com/openpgpjs/openpgpjs).
