# PGP-Keygenerator (Lokal)

Eine App zum Erstellen von PGP-Schlüsselpaaren (OpenPGP). Sie läuft vollständig lokal im Browser, es werden keine Daten übertragen (die App verbietet Netzwerkzugriffe per Content-Security-Policy) und keine Internetverbindung benötigt. Eingegebene Daten und erzeugte Schlüssel werden weder dauerhaft gespeichert noch an Server oder externe Dienste übermittelt; Schlüssel werden nur auf deinen ausdrücklichen Wunsch als Datei exportiert oder in die Zwischenablage kopiert.

- **Plattformen:** Windows, Linux, macOS. Die App besteht aus einer HTML-Datei – auf allen Systemen identisch. Einfach `PGP-Keygenerator.html` im Browser öffnen.
- **Sprachen:** Deutsch und Englisch.

## Funktionen

**Schlüsselerzeugung**
- RSA mit 4096 oder 8192 Bit
- ECC mit NIST P-384, NIST P-521, Curve25519 oder Brainpool P256r1/P384r1/P512r1
- Passwortlänge: mindestens 16 Zeichen
- Erstellungs- und Ablaufdatum des Schlüsselpaares, inklusive Hinweistext

**Export & Bedienung**
- Öffentlicher und privater Schlüssel als ZIP-Datei oder einzeln exportierbar
- Kopieren in die Zwischenablage mit einem Klick
- Anzeige von Fingerprint und Long Key ID
- Sicheres Zurücksetzen aller Eingabefelder
- Benutzeroberfläche auf Deutsch und Englisch

**Datenschutz & Technik**
- 100 % lokal im Browser, keine Server-Kommunikation (per CSP erzwungen)
- Funktioniert komplett offline nach dem Download
- Als einzelne HTML-Datei nutzbar, OpenPGP.js v6.3.3 und JSZip v3.10.2 eingebettet

## Unterstützte Schlüsseltypen

- RSA - 4096 Bit
- RSA - 8192 Bit
- ECC – NIST P-384
- ECC – NIST P-521
- ECC - Curve25519
- ECC – Brainpool P256r1
- ECC – Brainpool P384r1
- ECC – Brainpool P512r1

## Produktbilder

<img src="assets/img/1.png" alt="Produktbild 1" width="500">

## Lizenz

Dieses Projekt steht unter der **GNU Lesser General Public License v3.0 or later (LGPL-3.0-or-later)**. Der vollständige Lizenztext: [gnu.org/licenses/lgpl-3.0](https://www.gnu.org/licenses/lgpl-3.0.html).

Eingebettete Bibliotheken: **OpenPGP.js v6.3.3** (LGPL-3.0-or-later) und **JSZip v3.10.2** (MIT). Details siehe `NOTICE`, [openpgpjs.org](https://openpgpjs.org/) und [github.com/openpgpjs/openpgpjs](https://github.com/openpgpjs/openpgpjs).
