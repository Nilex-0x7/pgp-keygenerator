(() => {
  "use strict";

  const keyReady = Boolean(window.openpgp &&
    ["generateKey", "readKey", "readPrivateKey"].every((method) =>
      typeof window.openpgp[method] === "function"));
  const zipReady = typeof window.JSZip === "function" &&
    typeof window.JSZip.prototype.generateAsync === "function";
  const cryptoReady = Boolean(window.crypto?.subtle && window.crypto?.getRandomValues);
  // Read versions from loaded libraries instead of maintaining copies in HTML.
  const openpgpVersion = window.openpgp?.config?.versionString || "OpenPGP.js";
  const zipVersion = window.JSZip?.version ? `JSZip.js ${window.JSZip.version}` : "JSZip.js";

  function render(lang = "de") {
    const german = lang === "de";
    const issues = [];
    if (!keyReady) issues.push(german
      ? "OpenPGP.js fehlt oder ist inkompatibel. Prüfe assets/js/vendor/openpgp.min.js (vollständige Browser-Version)."
      : "OpenPGP.js is missing or incompatible. Check assets/js/vendor/openpgp.min.js (full browser build).");
    if (!cryptoReady) issues.push(german
      ? "Die Web-Crypto-Funktionen sind nicht verfügbar. Öffne index.html in einem aktuellen Firefox, Edge oder Chrome."
      : "Web Crypto is unavailable. Open index.html in a recent Firefox, Edge or Chrome.");
    if (!zipReady) issues.push(german
      ? "JSZip fehlt oder ist inkompatibel. Prüfe assets/js/vendor/jszip.min.js. Der ZIP-Export ist deaktiviert; einzelne Schlüssel können gespeichert werden."
      : "JSZip is missing or incompatible. Check assets/js/vendor/jszip.min.js. ZIP export is disabled; individual keys can still be saved.");
    if (issues.length) console.error(issues.join(" "));
    const openpgpLabel = document.getElementById("openPgpVersion");
    const zipLabel = document.getElementById("jsZipVersion");
    const labels = window.PGPKeyGeneratorConfig?.libraryLabels;
    if (openpgpLabel) openpgpLabel.textContent = labels?.openpgp || openpgpVersion;
    if (zipLabel) zipLabel.textContent = labels?.jszip || zipVersion;
  }

  window.PGPKeyGeneratorRuntime = Object.freeze({
    ready: keyReady && cryptoReady,
    zipReady,
    render,
  });
  document.addEventListener("DOMContentLoaded", () => render(
    document.getElementById("languageSelector")?.value || "de"));
})();
