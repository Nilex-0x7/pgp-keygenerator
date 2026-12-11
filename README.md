# PGP-Keygenerator (Lokal)

Ein Mini-Programm zum Erstellen von PGP-Schlüsselpaaren (OpenPGP). Es läuft vollständig lokal im Browser, es werden keine Daten übertragen (die App verbietet Netzwerkzugriffe per Content-Security-Policy).

- **Version:** 1.3.2
- **Plattformen:** Windows, Linux, macOS. Eine einzelne HTML-Datei, auf allen Systemen identisch. Einfach im Browser öffnen (Doppelklick oder Datei > Öffnen).
- **Offline:** Ja, nach dem Download ist keine Internetverbindung nötig.
- **Sprachen:** Deutsch und Englisch.

## Download

Fertige Datei: `index.html` in diesem Repo (Download-Button auf der Dateiseite) bzw. unter Releases.
Direkter Link: `https://raw.githubusercontent.com/Nilex-0x7/pgp-keygenerator/main/index.html`

## Nutzung

1. `index.html` herunterladen.
2. Datei im Browser öffnen (Chrome, Edge, Firefox, Safari).
3. Schlüsselpaar in der Oberfläche erzeugen und exportieren (Kopieren oder ZIP-Download).

## Repo-Struktur

```
index.html                  Fertige Einzeldatei-App (so auslieferbar, alles eingebettet)
assets/
  css/pgp-keygenerator.css  Stylesheet
  js/
    config.js               Zentrale Konfiguration (Version, Schlüsselprofile)
    translations.js         Alle Texte (DE/EN)
    library-check.js        Laufzeitprüfung der Bibliotheken (OpenPGP.js, JSZip, WebCrypto)
    pgp-keygenerator.js     Hauptlogik der App
    vendor/
      openpgp.min.js        OpenPGP.js v6.3.2 (LGPL, siehe NOTICE)
      jszip.min.js          JSZip v3.10.2 (MIT)
README.md
LICENSE                     GNU LGPL v3.0 or later
NOTICE                      Lizenzhinweise der eingebetteten Bibliotheken
```

## Lizenz

Dieses Projekt steht unter der **GNU Lesser General Public License v3.0 or later (LGPL-3.0-or-later)**. Der vollständige Lizenztext: [gnu.org/licenses/lgpl-3.0](https://www.gnu.org/licenses/lgpl-3.0.html).

Eingebettete Bibliotheken: **OpenPGP.js v6.3.2** (LGPL-3.0-or-later) und **JSZip v3.10.2** (MIT). Details siehe `NOTICE`, [openpgpjs.org](https://openpgpjs.org/) und [github.com/openpgpjs/openpgpjs](https://github.com/openpgpjs/openpgpjs).
