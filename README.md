# PGP-Keygenerator (Lokal)

Ein Mini-Programm zum Erstellen von PGP-Schlüsselpaaren. Es läuft vollständig lokal in deinem Browser, es werden keine Daten übertragen (die App verbietet Netzwerkzugriffe per Content-Security-Policy).

- **Version:** 1.3.2
- **Datei:** `index.html` (einzige Datei, enthält die Krypto-Bibliothek eingebettet)
- **Plattformen:** Windows, Linux, macOS. Es handelt sich um eine einzelne HTML-Datei, die auf allen drei Systemen identisch ist. Einfach im Browser öffnen (Doppelklick oder Datei > Öffnen).
- **Offline:** Ja, nach dem Download ist keine Internetverbindung nötig.

## Download

Die fertige Datei findest du als `index.html` in diesem Repo (Download-Button auf der Dateiseite) bzw. unter Releases.

## Nutzung

1. `index.html` herunterladen.
2. Datei im Browser öffnen (Chrome, Edge, Firefox, Safari).
3. Schlüsselpaar in der Oberfläche erzeugen und exportieren.

## Lizenz

Dieses Projekt steht unter der **GNU Lesser General Public License v3.0 or later (LGPL-3.0-or-later)**. Der vollständige Lizenztext: [gnu.org/licenses/lgpl-3.0](https://www.gnu.org/licenses/lgpl-3.0.html).

Die eingebettete Bibliothek **OpenPGP.js v6.3.2** ist ebenfalls LGPL-lizenziert. Urheber und Lizenzhinweise siehe `NOTICE` sowie [openpgpjs.org](https://openpgpjs.org/) bzw. [github.com/openpgpjs/openpgpjs](https://github.com/openpgpjs/openpgpjs).
