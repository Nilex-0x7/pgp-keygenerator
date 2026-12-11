(function () {
  "use strict";

  const keyProfiles = Object.freeze({
    "4096": Object.freeze({ type: "rsa", rsaBits: 4096 }),
    "8192": Object.freeze({ type: "rsa", rsaBits: 8192 }),
    "ecc-curve25519": Object.freeze({ type: "ecc", curve: "curve25519" }),
    "ecc-nistP384": Object.freeze({ type: "ecc", curve: "nistP384" }),
    "ecc-nistP521": Object.freeze({ type: "ecc", curve: "nistP521" }),
    "ecc-brainpoolP256r1": Object.freeze({ type: "ecc", curve: "brainpoolP256r1" }),
    "ecc-brainpoolP384r1": Object.freeze({ type: "ecc", curve: "brainpoolP384r1" }),
    "ecc-brainpoolP512r1": Object.freeze({ type: "ecc", curve: "brainpoolP512r1" }),
  });

  window.PGPKeyGeneratorConfig = Object.freeze({
    appVersion: "v1.3.2",
    showUpdateNotice: true,
    libraryLabels: Object.freeze({
      jszip: "JSZip.js v3.10.2",
      openpgp: "OpenPGP.js v.6.3.2",
    }),
    updateNoticeFromVersion: "v1.3.1",
    updateNoticeId: "v1.3.1-to-v1.3.2",
    updateNoticeStorageKey: "secunis_pgp_keygenerator_seen_update_notice",
    copyrightYear: 2026,
    keyProfiles,
  });
})();
