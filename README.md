# PGP-Keygenerator (Lokal)

Ein Mini-Programm zum Erstellen von PGP-Schlüsselpaaren (OpenPGP). Es läuft vollständig lokal im Browser, es werden keine Daten übertragen (die App verbietet Netzwerkzugriffe per Content-Security-Policy).

- **Version:** 1.3.3
- **Plattformen:** Windows, Linux, macOS. Die App besteht aus einer HTML-Datei plus Ordner – auf allen Systemen identisch. Einfach `PGP-Keygenerator.html` im Browser öffnen.
- **Offline:** Ja, nach dem Download ist keine Internetverbindung nötig.
- **Sprachen:** Deutsch und Englisch.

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

<img src="assets/img/2.png" alt="Produktbild 2" width="500">

<img src="assets/img/3.png" alt="Produktbild 3" width="500">

## Download

Den kompletten Ordner findest du in diesem Repo. Fertige Einzeldatei zum Weitergeben: `dist/PGP-Keygenerator-v1.3.3.html` (alles eingebettet, siehe Releases).

## Nutzung

1. Repo herunterladen (Code > Download ZIP) oder klonen.
2. `PGP-Keygenerator.html` im Browser öffnen (Chrome, Edge, Firefox, Safari).
3. Schlüsselpaar in der Oberfläche erzeugen und exportieren (Kopieren oder ZIP-Download).

## Lizenz

Dieses Projekt steht unter der **GNU Lesser General Public License v3.0 or later (LGPL-3.0-or-later)**. Der vollständige Lizenztext: [gnu.org/licenses/lgpl-3.0](https://www.gnu.org/licenses/lgpl-3.0.html).

Eingebettete Bibliotheken: **OpenPGP.js v6.3.3** (LGPL-3.0-or-later) und **JSZip v3.10.2** (MIT). Details siehe `NOTICE`, [openpgpjs.org](https://openpgpjs.org/) und [github.com/openpgpjs/openpgpjs](https://github.com/openpgpjs/openpgpjs).
