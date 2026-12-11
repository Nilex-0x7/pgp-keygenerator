"use strict";

const appConfig = window.PGPKeyGeneratorConfig;

const appI18n = window.PGPKeyGeneratorI18n;

if (!appConfig || !appI18n) {
  throw new Error(
    "PGP-Keygenerator konnte nicht initialisiert werden: config.js oder translations.js fehlt.",
  );
}

const {
  appVersion: APP_VERSION,
  updateNoticeFromVersion: UPDATE_NOTICE_FROM_VERSION,
  updateNoticeId: UPDATE_NOTICE_ID,
  updateNoticeStorageKey: UPDATE_NOTICE_STORAGE_KEY,
  copyrightYear: COPYRIGHT_YEAR,
  keyProfiles: KEY_PROFILES,
} = appConfig;

const { updateNotice, translations } = appI18n;

let passwordField,
  passwordConfirmField,
  generateBtn,
  togglePasswordBtn,
  togglePasswordConfirmBtn,
  copyFingerprintBtn,
  copyLongKeyIdBtn,
  copyPublicKeyBtn,
  copyPrivateKeyBtn,
  exportPublicKeyBtn,
  exportPrivateKeyBtn,
  exportKeyPairBtn,
  resetBtn,
  loader;

let isGenerating = false;

let generatedKeyEmail = "";

let passwordMatchMessage, passwordLengthMessage;

let generatedKeyCreationTime = null;

let generatedKeyExpirationTime = null;

let resetDialogPreviousFocus = null;
const LANGUAGE_STORAGE_KEY = "secunis_pgp_keygenerator_language";

function detectInitialLanguage() {
  const storedLanguage = getStoredLanguage();
  if (storedLanguage === "de" || storedLanguage === "en") {
    return storedLanguage;
  }
  const preferredLanguage =
    (Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages[0]
      : navigator.language) || "en";

  return String(preferredLanguage).toLowerCase().startsWith("de")
    ? "de"
    : "en";
}

function getStoredLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch (e) {
    try {
      return sessionStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }
}

function setStoredLanguage(lang) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    return;
  } catch (e) {
    try {
      sessionStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (err) {
      // Storage may be unavailable in restrictive local browser settings.
    }
  }
}

function updateLanguageMenuSelection(lang) {
  document.querySelectorAll(".language-menu-option").forEach((option) => {
    const isActive = option.dataset.value === lang;
    option.classList.toggle("is-active", isActive);
    option.setAttribute("aria-checked", String(isActive));
  });
}

function changeLanguage(lang) {
  const t = translations[lang];
  document.documentElement.lang = lang;

  const languageMenuButton = document.getElementById("customDropdownSelect");
  languageMenuButton.title = t.languageMenuLabel;
  languageMenuButton.setAttribute("aria-label", t.languageMenuLabel);

  const germanOption = document.querySelector('[data-language-label="de"]');
  const englishOption = document.querySelector('[data-language-label="en"]');
  if (germanOption) germanOption.setAttribute("aria-label", t.languageGerman);
  if (englishOption) englishOption.setAttribute("aria-label", t.languageEnglish);
  updateLanguageMenuSelection(lang);

  document.querySelector(".hero h1").innerHTML =
    `${t.mainTitle} <span class="version">${APP_VERSION}</span>`;
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroSubtitleLine1 = document.createElement("span");
  const heroSubtitleLine2 = document.createElement("span");

  heroSubtitleLine1.className = "hero-subtitle-line";
  heroSubtitleLine2.className = "hero-subtitle-line";
  heroSubtitleLine1.textContent = t.heroSubtitleLine1;
  heroSubtitleLine2.textContent = t.heroSubtitleLine2;

  heroSubtitle.replaceChildren(
    heroSubtitleLine1,
    document.createTextNode(" "),
    heroSubtitleLine2,
  );
  document.getElementById("configTitle").textContent = t.configTitle;
  document.getElementById("configIntro").textContent = t.configIntro;
  document.getElementById("publicKeySectionTitle").textContent = t.publicKeySectionTitle;
  document.getElementById("privateKeySectionTitle").textContent = t.privateKeySectionTitle;
  document.getElementById("moreFunctionsTitle").textContent = t.moreFunctionsTitle;
  document.getElementById("nameLabel").textContent = t.nameLabel;
  document.getElementById("name").placeholder = t.namePlaceholder;
  document.getElementById("emailLabel").textContent = t.emailLabel;
  document.getElementById("email").placeholder = t.emailPlaceholder;
  document.getElementById("passwordLabel").textContent = t.passwordLabel;
  document.getElementById("passwordConfirmLabel").textContent = t.passwordConfirmLabel;
  document.getElementById("keySizeLabel").textContent = t.keySizeLabel;
  document.getElementById("keyExpirationLabel").textContent = t.keyExpirationLabel;

  const keySizeSelect = document.getElementById("keySize");
  const keyTypePlaceholderOption = keySizeSelect.querySelector('option[value=""]');
  if (keyTypePlaceholderOption) {
    keyTypePlaceholderOption.textContent = t.keyTypePlaceholder;
  }

  const customKeySizeSelect = document.getElementById("customKeySizeSelect");
  if (keySizeSelect.value === "") {
    customKeySizeSelect.textContent = t.keyTypePlaceholder;
  } else {
    customKeySizeSelect.textContent =
      keySizeSelect.options[keySizeSelect.selectedIndex].textContent;
  }

  const keyExpirationSelect = document.getElementById("keyExpiration");
  const keyExpirationPlaceholderOption =
    keyExpirationSelect.querySelector('option[value=""]');
  if (keyExpirationPlaceholderOption) {
    keyExpirationPlaceholderOption.textContent = t.keyExpirationPlaceholder;
  }

  Array.from(keyExpirationSelect.options).forEach((option) => {
    if (option.value !== "") {
      option.textContent = t.expirationOptions[option.value];
    }
  });

  document.querySelectorAll("#customExpirationOptions li").forEach((option) => {
    option.textContent = t.expirationOptions[option.dataset.value];
  });

  document.getElementById("customExpirationSelect").textContent =
    keyExpirationSelect.value === ""
      ? t.keyExpirationPlaceholder
      : t.expirationOptions[keyExpirationSelect.value];

  document.getElementById("generateBtn").textContent = t.generateBtn;
  document.getElementById("copyPublicKey").title = t.copyPublicKeyTitle;
  document
    .getElementById("copyPublicKey")
    .setAttribute("aria-label", t.copyPublicKeyTitle);
  document.getElementById("copyPrivateKey").title = t.copyPrivateKeyTitle;
  document
    .getElementById("copyPrivateKey")
    .setAttribute("aria-label", t.copyPrivateKeyTitle);
  document.getElementById("exportPublicKey").title = t.savePublicKeyTitle;
  document
    .getElementById("exportPublicKey")
    .setAttribute("aria-label", t.savePublicKeyTitle);
  document.getElementById("exportPrivateKey").title = t.savePrivateKeyTitle;
  document
    .getElementById("exportPrivateKey")
    .setAttribute("aria-label", t.savePrivateKeyTitle);
  document.getElementById("exportKeyPairLabel").textContent = t.exportKeyPair;
  document.getElementById("resetBtnLabel").textContent = t.resetBtn;
  document.getElementById("exportKeyPair").title = t.exportKeyPair;
  document.getElementById("exportKeyPair").setAttribute("aria-label", t.exportKeyPair);
  document.getElementById("resetBtn").title = t.resetBtn;
  document.getElementById("resetBtn").setAttribute("aria-label", t.resetBtn);
  document.getElementById("resetConfirmBadge").textContent = t.resetDialogBadge;
  document.getElementById("resetConfirmTitle").textContent = t.resetDialogTitle;
  document.getElementById("resetConfirmText").textContent = t.resetDialogText;
  document.getElementById("resetConfirmCancel").textContent = t.resetDialogCancel;
  document.getElementById("resetConfirmConfirm").textContent = t.resetDialogConfirm;
  document.getElementById("securityInfoTitle").textContent = t.securityInfoTitle;
  document.getElementById("privacyLegalTitle").textContent = t.privacyLegalTitle;
  const privacyText = document.getElementById("securityTextLine1");
  privacyText.textContent = t.securityTextLine1;
  let rightsText = document.getElementById("securityTextLine2");
  if (!rightsText) {
    rightsText = document.createElement("p");
    rightsText.id = "securityTextLine2";
    privacyText.insertAdjacentElement("afterend", rightsText);
  }
  rightsText.textContent = t.securityTextLine2 || "";
  document.getElementById("openSourceComponentsTitle").textContent =
    t.openSourceComponentsTitle;
  document.getElementById("jsZipLicenseText").textContent = t.jsZipLicenseText;
  document.getElementById("openPgpLicenseText").textContent = t.openPgpLicenseText;
  document.getElementById("jsZipProjectLink").textContent = t.projectPageLabel;
  document.getElementById("jsZipSourceLink").textContent = t.sourceCodeLabel;
  document.getElementById("jsZipLicenseLink").textContent = t.licenseLabel;
  document.getElementById("openPgpSourceLink").textContent = t.sourceCodeLabel;
  document.getElementById("openPgpLicenseLink").textContent = t.licenseLabel;
  document.getElementById("copyrightText").textContent = `© ${COPYRIGHT_YEAR}`;

  document.getElementById("togglePassword").title = t.toggleVisibilityTitle;
  document
    .getElementById("togglePassword")
    .setAttribute("aria-label", t.toggleVisibilityTitle);
  document.getElementById("togglePasswordConfirm").title = t.toggleVisibilityTitle;
  document
    .getElementById("togglePasswordConfirm")
    .setAttribute("aria-label", t.toggleVisibilityTitle);
  document.getElementById("copyFingerprint").title = t.copyFingerprintTitle;
  document
    .getElementById("copyFingerprint")
    .setAttribute("aria-label", t.copyFingerprintTitle);
  document.getElementById("copyLongKeyId").title = t.copyLongKeyIdTitle;
  document.getElementById("copyLongKeyId").setAttribute("aria-label", t.copyLongKeyIdTitle);

  const fingerprintValue =
    document.getElementById("fingerprint")?.dataset.keyValue || "";
  const longKeyIdValue =
    document.getElementById("longKeyId")?.dataset.keyValue || "";

  setKeyInfo("fingerprint", t.fingerprint, fingerprintValue);
  setKeyInfo("longKeyId", t.longKeyId, longKeyIdValue);
  if (passwordMatchMessage && passwordMatchMessage.style.display === "block") {
    passwordMatchMessage.textContent = passwordMatchMessage.className.includes("success")
      ? t.passwordMatch
      : t.passwordMismatch;
  }
  if (passwordLengthMessage && passwordLengthMessage.style.display === "block") {
    passwordLengthMessage.textContent = t.passwordLengthError;
  }
  if (document.getElementById("privateKeyWarning").style.display === "flex") {
    document.getElementById("privateKeyWarning").textContent = t.privateKeyWarning;
  }
  if (document.getElementById("keyGenerationSuccess").style.display === "block") {
    document.getElementById("keyGenerationSuccess").textContent = t.verificationSuccess;
  }
  if (document.getElementById("copiedMessage").style.display === "block") {
    document.getElementById("copiedMessage").textContent = t.copiedMessage;
  }
  if (document.getElementById("copiedMessageLongKeyId").style.display === "block") {
    document.getElementById("copiedMessageLongKeyId").textContent = t.copiedMessageLongKeyId;
  }
  if (document.getElementById("generationLongHint").style.display === "block") {
    document.getElementById("generationLongHint").textContent = t.generationLongHint;
  }
  updateKeyValidityInfo(lang);
  updateUpdateNoticeLanguage(lang);
  setStoredLanguage(lang);
  window.PGPKeyGeneratorRuntime?.render(lang);
}

function populateCustomDropdownOptions(selectElement, optionsElement) {
  if (!selectElement || !optionsElement) return;

  const fragment = document.createDocumentFragment();

  Array.from(selectElement.options).forEach((option) => {
    if (option.value === "") return;

    const listItem = document.createElement("li");
    listItem.dataset.value = option.value;
    listItem.textContent = option.textContent;
    fragment.appendChild(listItem);
  });

  optionsElement.replaceChildren(fragment);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateInputs(showPasswordMessages = false) {
  const email = document.getElementById("email").value.trim();
  const password = passwordField.value;
  const passwordConfirm = passwordConfirmField.value;
  const passwordMatch = password === passwordConfirm && password.length >= 16;
  const passwordsEqual = password === passwordConfirm;
  const keyTypeSelected = document.getElementById("keySize").value !== "";
  const keyExpirationSelected =
    document.getElementById("keyExpiration").value !== "";
  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];

  if (showPasswordMessages) {
    if (password.length > 0 && password.length < 16) {
      passwordLengthMessage.textContent = t.passwordLengthError;
      passwordLengthMessage.style.display = "block";
    } else {
      passwordLengthMessage.style.display = "none";
    }

    if (password.length > 0 && passwordConfirm.length > 0) {
      if (!passwordsEqual) {
        passwordMatchMessage.className = "password-match-message error";
        passwordMatchMessage.textContent = t.passwordMismatch;
        passwordMatchMessage.style.display = "block";
      } else if (password.length < 16) {
        passwordMatchMessage.style.display = "none";
      } else {
        passwordMatchMessage.className = "password-match-message success";
        passwordMatchMessage.textContent = t.passwordMatch;
        passwordMatchMessage.style.display = "block";
        setTimeout(() => {
          if (passwordMatchMessage.className.includes("success")) {
            passwordMatchMessage.style.display = "none";
          }
        }, 2000);
      }
    } else {
      passwordMatchMessage.style.display = "none";
    }
  }

  generateBtn.disabled = isGenerating || !window.PGPKeyGeneratorRuntime?.ready || !(
    validateEmail(email) &&
    passwordMatch &&
    keyTypeSelected &&
    keyExpirationSelected
  );
}

function createKeyGenerationOptions({
  keyType,
  name,
  email,
  password,
  keyExpirationTime,
}) {
  const keyProfile = KEY_PROFILES[keyType];

  if (!keyProfile) return null;

  return {
    ...keyProfile,
    userIDs: [{ name: name || undefined, email }],
    passphrase: password,
    format: "armored",
    keyExpirationTime: Number.isFinite(keyExpirationTime) ? keyExpirationTime : 0,
  };
}

// Keep the browser UI responsive to input state and prevent overlapping operations.
function setResultButtonsDisabled(disabled) {
  copyPublicKeyBtn.disabled = disabled;
  copyPrivateKeyBtn.disabled = disabled;
  exportPublicKeyBtn.disabled = disabled;
  exportPrivateKeyBtn.disabled = disabled;
  exportKeyPairBtn.disabled = disabled;
  resetBtn.disabled = disabled;
}

function setGenerationControlsDisabled(disabled) {
  ["name", "email", "password", "passwordConfirm", "keySize", "keyExpiration",
   "generateBtn", "resetBtn", "copyPublicKey", "copyPrivateKey", "exportPublicKey",
   "exportPrivateKey", "exportKeyPair"].forEach((id) => {
    document.getElementById(id).disabled = disabled;
  });
  ["customKeySizeDropdown", "customExpirationDropdown"].forEach((id) => {
    document.getElementById(id).classList.toggle("is-busy", disabled);
    document.getElementById(id).classList.remove("open");
  });
  if (!disabled) {
    const hasKeys = Boolean(document.getElementById("privateKey").value);
    [copyPublicKeyBtn, copyPrivateKeyBtn, exportPublicKeyBtn, exportPrivateKeyBtn].forEach((button) => {
      button.disabled = !hasKeys;
    });
    exportKeyPairBtn.disabled = !hasKeys || !window.PGPKeyGeneratorRuntime.zipReady;
    resetBtn.disabled = !hasResettableData();
  }
}

async function generateKeyPair() {
  if (isGenerating || !window.PGPKeyGeneratorRuntime?.ready) return;
  validateInputs(false);
  if (generateBtn.disabled) return;
  isGenerating = true;
  const password = passwordField.value;
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const keyType = document.getElementById("keySize").value;
  const keyExpirationValue = document.getElementById("keyExpiration").value;
  const keyExpirationTime = Number.parseInt(keyExpirationValue, 10);
  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];

  if (!keyType) {
    alert(t.keyTypeRequired);
    isGenerating = false;
    return;
  }

  if (!keyExpirationValue) {
    alert(t.keyExpirationRequired);
    isGenerating = false;
    return;
  }

  if (!password || password.length < 16) {
    alert(t.lengthWarning);
    isGenerating = false;
    return;
  }

  const options = createKeyGenerationOptions({
    keyType,
    name,
    email,
    password,
    keyExpirationTime,
  });

  if (!options) {
    alert(t.keyTypeUnsupported);
    isGenerating = false;
    return;
  }

  setGenerationControlsDisabled(true);
  loader.style.display = "block";
  const generationLongHint = document.getElementById("generationLongHint");
  generationLongHint.textContent = t.generationLongHint;
  generationLongHint.style.display = keyType === "8192" ? "block" : "none";
  document.getElementById("keyGenerationSuccess").style.display = "none";
  clearKeyValidityInfo();

  try {
    const { privateKey, publicKey } = await openpgp.generateKey(options);
    const privateKeyObj = await openpgp.readPrivateKey({ armoredKey: privateKey });
    if (privateKeyObj.isDecrypted()) {
      throw new Error(t.keyNotProtectedError);
    }
    const pubKeyObj = await openpgp.readKey({ armoredKey: publicKey });
    if (privateKeyObj.getFingerprint() !== pubKeyObj.getFingerprint()) {
      throw new Error(t.keyMismatchError);
    }
    document.getElementById("publicKey").value = publicKey;
    document.getElementById("privateKey").value = privateKey;
    generatedKeyEmail = email;
    const pubFp = pubKeyObj.getFingerprint().toUpperCase();
    setKeyInfo(
      "fingerprint",
      t.fingerprint,
      pubFp.match(/.{1,4}/g).join(" "),
    );
    setKeyInfo(
      "longKeyId",
      t.longKeyId,
      "0x" + pubKeyObj.getKeyID().toHex().toUpperCase(),
    );

    generatedKeyCreationTime = pubKeyObj.getCreationTime();
    generatedKeyExpirationTime = await pubKeyObj.getExpirationTime();
    updateKeyValidityInfo(lang);

    const keyGenerationSuccess = document.getElementById("keyGenerationSuccess");
    keyGenerationSuccess.textContent = t.verificationSuccess;
    keyGenerationSuccess.style.display = "block";
    document.getElementById("privateKeyWarning").textContent = t.privateKeyWarning;
    document.getElementById("privateKeyWarning").style.display = "flex";
    copyPublicKeyBtn.disabled = false;
    copyPrivateKeyBtn.disabled = false;
    exportPublicKeyBtn.disabled = false;
    exportPrivateKeyBtn.disabled = false;
    exportKeyPairBtn.disabled = !window.PGPKeyGeneratorRuntime.zipReady;
    resetBtn.disabled = false;

    animateResultPanels();

    setTimeout(() => {
      keyGenerationSuccess.style.display = "none";
    }, 2000);
  } catch (error) {
    console.error("Fehler bei der Schlüsselerzeugung:", error);
    alert(t.generationError + String(error?.message || error));
  } finally {
    document.getElementById("generationLongHint").style.display = "none";
    loader.style.display = "none";
    isGenerating = false;
    setGenerationControlsDisabled(false);
    validateInputs(false);
  }
}

function animateResultPanels() {
  const resultPanels = document.querySelectorAll(".result-panel");

  resultPanels.forEach((panel, index) => {
    panel.classList.remove("result-visible");
    panel.style.setProperty("--result-delay", `${index * 70}ms`);
  });

  void document.body.offsetWidth;

  resultPanels.forEach((panel) => {
    panel.classList.add("result-visible");
  });
}

function setKeyInfo(elementId, label, value = "") {
  const element = document.getElementById(elementId);
  if (!element) return;

  const normalizedValue = String(value || "");
  element.dataset.keyValue = normalizedValue;
  element.replaceChildren();

  const labelElement = document.createElement("strong");
  labelElement.className = "key-info-label";
  labelElement.textContent = String(label || "").trim();
  element.appendChild(labelElement);

  if (normalizedValue) {
    element.appendChild(document.createTextNode(" " + normalizedValue));
  }
}

function formatKeyDate(date, lang) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function updateKeyValidityInfo(lang) {
  const info = document.getElementById("keyValidityInfo");
  const reminder = document.getElementById("keyExpirationReminder");

  if (!info || !generatedKeyCreationTime) {
    if (info) info.style.display = "none";
    return;
  }

  const t = translations[lang];
  document.getElementById("keyCreatedLabel").textContent = t.keyCreatedLabel;
  document.getElementById("keyExpiresLabel").textContent = t.keyExpiresLabel;
  document.getElementById("keyCreatedDate").textContent = formatKeyDate(
    generatedKeyCreationTime,
    lang,
  );

  if (generatedKeyExpirationTime === Infinity) {
    document.getElementById("keyExpiresDate").textContent = t.keyNoExpiration;
    reminder.textContent = "";
    reminder.style.display = "none";
  } else if (
    generatedKeyExpirationTime instanceof Date &&
    !Number.isNaN(generatedKeyExpirationTime.getTime())
  ) {
    document.getElementById("keyExpiresDate").textContent = formatKeyDate(
      generatedKeyExpirationTime,
      lang,
    );
    reminder.textContent = t.keyExpirationReminder;
    reminder.style.display = "block";
  } else {
    document.getElementById("keyExpiresDate").textContent = t.keyExpirationUnknown;
    reminder.textContent = "";
    reminder.style.display = "none";
  }

  info.style.display = "block";
}

function clearKeyValidityInfo() {
  generatedKeyCreationTime = null;
  generatedKeyExpirationTime = null;

  const info = document.getElementById("keyValidityInfo");
  if (!info) return;

  document.getElementById("keyCreatedDate").textContent = "";
  document.getElementById("keyExpiresDate").textContent = "";
  document.getElementById("keyExpirationReminder").textContent = "";
  document.getElementById("keyExpirationReminder").style.display = "none";
  info.style.display = "none";
}

function safeFilename(value) {
  return String(value || "pgp-key").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").slice(0, 120);
}

// Clipboard API availability differs for local files; fall back to a user-triggered copy.
async function writeClipboardText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (_) { /* Try the local-file fallback below. */ }
  }
  const previousFocus = document.activeElement;
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("aria-label", "Copy");
  helper.style.position = "fixed";
  helper.style.left = "-10000px";
  document.body.appendChild(helper);
  helper.select();
  try {
    if (!document.execCommand("copy")) throw new Error("Clipboard unavailable");
  } finally {
    helper.value = "";
    helper.remove();
    previousFocus?.focus();
  }
}

function exportKey(id, defaultFilename) {
  const content = document.getElementById(id).value.trim();
  if (!content) {
    const lang = document.getElementById("languageSelector").value;
    const t = translations[lang];
    alert(t.noKeyToExport);
    return;
  }
  const email = safeFilename(generatedKeyEmail);
  const longKeyId = document
    .getElementById("longKeyId")
    .dataset.keyValue
    .replace(/^0x/i, "");
  let filename;
  if (id === "publicKey") filename = `${email}_0x${longKeyId}_public.asc`;
  else if (id === "privateKey") filename = `${email}_0x${longKeyId}_SECRET.asc`;
  else filename = defaultFilename;

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

  showExportSuccess();
  wipeOpenPGPObjects();
}

async function exportKeyPair() {
  const publicKey = document.getElementById("publicKey").value.trim();
  const privateKey = document.getElementById("privateKey").value.trim();
  const email = safeFilename(generatedKeyEmail);
  const longKeyId = document
    .getElementById("longKeyId")
    .dataset.keyValue
    .replace(/^0x/i, "");
  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];
  if (!publicKey || !privateKey) {
    alert(t.noKeyToExport);
    return;
  }
  try {
    const zip = new JSZip();
    const publicFilename = `${email}_0x${longKeyId}_public.asc`;
    const privateFilename = `${email}_0x${longKeyId}_SECRET.asc`;
    zip.file(publicFilename, publicKey);
    zip.file(privateFilename, privateKey);
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${email}_0x${longKeyId}_pgp-keypair.zip`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    showExportSuccess();
    wipeOpenPGPObjects();
  } catch (error) {
    console.error("Fehler beim ZIP-Export:", error);
    alert(t.zipError);
  }
}

function showExportSuccess() {
  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];
  const message = document.getElementById("keyGenerationSuccess");
  message.textContent = t.exportSuccess;

  message.style.display = "block";

  setTimeout(() => {
    message.style.display = "none";
  }, 2000);
}

function copyKeyToClipboard(id, button) {
  const element = document.getElementById(id);
  const text = element.value.trim();
  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];

  if (!text) {
    alert(t.noKeyToExport);
    return;
  }

  writeClipboardText(text).then(
    () => {
      const originalTitle =
        id === "publicKey" ? t.copyPublicKeyTitle : t.copyPrivateKeyTitle;
      const successTitle =
        id === "publicKey" ? t.publicKeyCopied : t.privateKeyCopied;

      button.classList.add("is-success");
      button.title = successTitle;
      button.setAttribute("aria-label", successTitle);

      setTimeout(() => {
        button.classList.remove("is-success");
        button.title = originalTitle;
        button.setAttribute("aria-label", originalTitle);
      }, 2000);
    },
    () => {
      alert(t.copyFailedKey);
    },
  );
}

function copyToClipboard(id) {
  const element = document.getElementById(id);
  const text = element.dataset.keyValue || "";
  const copyButton = document.getElementById(
    id === "fingerprint" ? "copyFingerprint" : "copyLongKeyId",
  );
  const copiedMsg = document.getElementById(
    id === "fingerprint" ? "copiedMessage" : "copiedMessageLongKeyId",
  );
  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];
  if (!text.trim()) return;
  writeClipboardText(text).then(
    () => {
      copyButton.style.backgroundColor = "#eaf7ef";
      copyButton.style.color = "#1f9d57";
      copyButton.style.borderColor = "rgba(31,157,87,0.24)";
      copiedMsg.textContent =
        id === "fingerprint" ? t.copiedMessage : t.copiedMessageLongKeyId;
      copiedMsg.style.display = "block";
      setTimeout(() => {
        copyButton.style.removeProperty("background-color");
        copyButton.style.removeProperty("color");
        copyButton.style.removeProperty("border-color");
        copiedMsg.style.display = "none";
      }, 2000);
    },
    () => {
      if (text.trim()) {
        alert(t.copyFailedValue + text);
      }
    },
  );
}

const PASSWORD_VISIBLE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.1 12s3.6-7 9.9-7 9.9 7 9.9 7-3.6 7-9.9 7-9.9-7-9.9-7Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg>`;
const PASSWORD_HIDDEN_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"></path><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"></path><path d="M9.4 5.4A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a13.3 13.3 0 0 1-3.3 4.3"></path><path d="M6.2 6.2A13.2 13.2 0 0 0 2 12s3.6 7 10 7a10.8 10.8 0 0 0 5.3-1.4"></path></svg>`;

function togglePasswordVisibility(fieldId, button) {
  const field = document.getElementById(fieldId);
  if (field.type === "password") {
    field.type = "text";
    button.style.backgroundColor = "#eaf7ef";
    button.style.color = "#1f9d57";
    button.style.borderColor = "rgba(31,157,87,0.24)";
    button.innerHTML = PASSWORD_HIDDEN_ICON;
  } else {
    field.type = "password";
    button.style.removeProperty("background-color");
    button.style.removeProperty("color");
    button.style.removeProperty("border-color");
    button.innerHTML = PASSWORD_VISIBLE_ICON;
  }
}

function wipeArrayBuffer(buffer) {
  if (!(buffer instanceof Uint8Array)) return;

  const MAX_CHUNK_SIZE = 65536;

  try {
    for (let offset = 0; offset < buffer.length; offset += MAX_CHUNK_SIZE) {
      const chunk = buffer.subarray(offset, Math.min(offset + MAX_CHUNK_SIZE, buffer.length));

      crypto.getRandomValues(chunk);
    }
  } finally {
    buffer.fill(0);
  }
}

function wipeOpenPGPObjects() {
  if (window.openpgp) {
    if (typeof openpgp.config.clearPrivateParams === "function") {
      openpgp.config.clearPrivateParams();
    }
    if (window.tmpPrivateKey) delete window.tmpPrivateKey;
  }
}

function secureWipe(target) {
  if (!(target instanceof HTMLElement)) return;
  const overwriteAndClear = (get, set) => {
    const original = get();
    const length = original ? original.length : 0;
    if (length <= 0) {
      set("");
      return;
    }
    const buf = new Uint8Array(length);
    const MAX = 65536;
    for (let offset = 0; offset < length; offset += MAX) {
      crypto.getRandomValues(buf.subarray(offset, Math.min(length, offset + MAX)));
    }
    let randomString = "";
    try {
      const decoder = new TextDecoder("iso-8859-1");
      randomString = decoder.decode(buf);
    } catch (e) {
      const CHUNK = 8192;
      const parts = [];
      for (let i = 0; i < buf.length; i += CHUNK) {
        const sub = buf.subarray(i, i + CHUNK);
        let s = "";
        for (let j = 0; j < sub.length; j++) s += String.fromCharCode(sub[j]);
        parts.push(s);
      }
      randomString = parts.join("");
    }
    set(randomString);
    set("");

    buf.fill(0);
    randomString = "";
  };
  if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
    overwriteAndClear(
      () => target.value,
      (v) => {
        target.value = v;
      },
    );
  } else if (target.textContent !== undefined) {
    overwriteAndClear(
      () => target.textContent,
      (v) => {
        target.textContent = v;
      },
    );
  }
}

function hasResettableData() {
  const valueFieldIds = [
    "name",
    "email",
    "password",
    "passwordConfirm",
    "publicKey",
    "privateKey",
  ];

  const hasFieldValue = valueFieldIds.some((id) => {
    const element = document.getElementById(id);
    return element && typeof element.value === "string" && element.value.trim() !== "";
  });

  const hasSelection =
    document.getElementById("keySize").value !== "" ||
    document.getElementById("keyExpiration").value !== "";

  return hasFieldValue || hasSelection;
}

function openResetConfirmation() {
  if (!hasResettableData()) {
    document.getElementById("name").focus();
    return;
  }

  const modal = document.getElementById("resetConfirmModal");
  const cancelButton = document.getElementById("resetConfirmCancel");
  if (!modal || !cancelButton) return;

  resetDialogPreviousFocus = document.activeElement;
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
  cancelButton.focus();
}

function closeResetConfirmation(restoreFocus = true) {
  const modal = document.getElementById("resetConfirmModal");
  if (!modal) return;

  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");

  if (
    restoreFocus &&
    resetDialogPreviousFocus &&
    typeof resetDialogPreviousFocus.focus === "function"
  ) {
    resetDialogPreviousFocus.focus();
  }

  resetDialogPreviousFocus = null;
}

function confirmResetFields() {
  closeResetConfirmation(false);
  resetFields();
}

function resetFields({ focusName = true } = {}) {
  if (isGenerating) return;
  generatedKeyEmail = "";
  secureWipe(passwordField);
  secureWipe(passwordConfirmField);

  if (passwordField.type === "text") {
    togglePasswordVisibility("password", togglePasswordBtn);
  }

  if (passwordConfirmField.type === "text") {
    togglePasswordVisibility("passwordConfirm", togglePasswordConfirmBtn);
  }

  secureWipe(document.getElementById("publicKey"));
  secureWipe(document.getElementById("privateKey"));
  secureWipe(document.getElementById("name"));
  secureWipe(document.getElementById("email"));

  document.getElementById("keySize").value = "";

  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];

  document.getElementById("customKeySizeSelect").textContent = t.keyTypePlaceholder;
  document.getElementById("keyExpiration").value = "";
  document.getElementById("customExpirationSelect").textContent =
    t.keyExpirationPlaceholder;

  setKeyInfo("fingerprint", t.fingerprint);
  setKeyInfo("longKeyId", t.longKeyId);

  generateBtn.disabled = true;
  passwordMatchMessage.style.display = "none";
  passwordLengthMessage.style.display = "none";
  document.getElementById("keyGenerationSuccess").style.display = "none";
  document.getElementById("privateKeyWarning").style.display = "none";
  clearKeyValidityInfo();

  setResultButtonsDisabled(true);

  document.querySelectorAll(".result-panel").forEach((panel) => {
    panel.classList.remove("result-visible");
    panel.style.removeProperty("--result-delay");
  });

  if (focusName) {
    document.getElementById("name").focus();
  }

  wipeOpenPGPObjects();
}

function getStoredUpdateVersion() {
  try {
    return localStorage.getItem(UPDATE_NOTICE_STORAGE_KEY);
  } catch (e) {
    try {
      return sessionStorage.getItem(UPDATE_NOTICE_STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }
}

function setStoredUpdateVersion(version) {
  try {
    localStorage.setItem(UPDATE_NOTICE_STORAGE_KEY, version);
    return;
  } catch (e) {
    try {
      sessionStorage.setItem(UPDATE_NOTICE_STORAGE_KEY, version);
    } catch (err) {
      // Storage may be unavailable in restrictive local browser settings.
    }
  }
}

function updateUpdateNoticeLanguage(lang) {
  const modal = document.getElementById("updateModal");
  if (!modal) return;

  const t = updateNotice[lang] || updateNotice.de;
  document.getElementById("updateModalBadge").textContent = t.badge;
  const title = document.getElementById("updateModalTitle");
  const previousVersionText = `Version ${UPDATE_NOTICE_FROM_VERSION}`;
  const currentVersionText = `Version ${APP_VERSION}`;

  title.replaceChildren();

  const previousVersion = document.createElement("span");
  previousVersion.textContent = previousVersionText;

  const arrow = document.createElement("span");
  arrow.className = "update-version-arrow";
  arrow.textContent = "→";

  const currentVersion = document.createElement("span");
  currentVersion.textContent = currentVersionText;

  title.append(previousVersion, arrow, currentVersion);
  title.setAttribute("aria-label", `${previousVersionText} → ${currentVersionText}`);
  document.getElementById("updateModalButton").textContent = t.button;

  const list = document.getElementById("updateModalList");
  list.innerHTML = "";
  t.items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  document.getElementById("updateModalThanks").textContent = t.thanks;
}

let updateNoticePreviousFocus = null;

function showUpdateNoticeIfNeeded() {
  if (!appConfig.showUpdateNotice) return;
  if (getStoredUpdateVersion() === UPDATE_NOTICE_ID) return;

  const lang = document.getElementById("languageSelector")?.value || "de";
  updateUpdateNoticeLanguage(lang);

  const modal = document.getElementById("updateModal");
  const button = document.getElementById("updateModalButton");
  if (!modal || !button) return;

  updateNoticePreviousFocus = document.activeElement;
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
  button.focus();
}

function closeUpdateNotice() {
  setStoredUpdateVersion(UPDATE_NOTICE_ID);
  const modal = document.getElementById("updateModal");
  if (!modal) return;

  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");

  if (
    updateNoticePreviousFocus &&
    typeof updateNoticePreviousFocus.focus === "function"
  ) {
    updateNoticePreviousFocus.focus();
  }

  updateNoticePreviousFocus = null;
}

function handleUpdateNoticeKeydown(event) {
  const modal = document.getElementById("updateModal");
  if (!modal || modal.style.display !== "flex") return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeUpdateNotice();
    return;
  }

  if (event.key !== "Tab") return;

  const button = document.getElementById("updateModalButton");
  if (!button) return;

  if (event.shiftKey && document.activeElement === button) {
    event.preventDefault();
    button.focus();
  } else if (!event.shiftKey && document.activeElement !== button) {
    event.preventDefault();
    button.focus();
  }
}

document.addEventListener("DOMContentLoaded", function () {


  const customDropdown = document.getElementById("customLanguageSelector");
  const customDropdownSelect = document.getElementById("customDropdownSelect");
  const customDropdownOptions = document.getElementById("customDropdownOptions");
  const languageSelector = document.getElementById("languageSelector");
  const languageOptions = Array.from(
    customDropdownOptions.querySelectorAll(".language-menu-option"),
  );

  function setLanguageMenuOpen(isOpen, focusFirstOption = false) {
    customDropdown.classList.toggle("open", isOpen);
    customDropdownSelect.setAttribute("aria-expanded", String(isOpen));

    if (isOpen && focusFirstOption) {
      const activeOption =
        languageOptions.find((option) => option.classList.contains("is-active")) ||
        languageOptions[0];
      activeOption?.focus();
    }
  }

  function focusLanguageOption(currentIndex, direction) {
    const nextIndex =
      (currentIndex + direction + languageOptions.length) % languageOptions.length;
    languageOptions[nextIndex]?.focus();
  }

  customDropdownSelect.addEventListener("click", function (event) {
    event.stopPropagation();
    setLanguageMenuOpen(!customDropdown.classList.contains("open"));
  });

  customDropdownSelect.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setLanguageMenuOpen(true, true);
    }
  });

  customDropdownOptions.addEventListener("click", function (event) {
    const selectedOption = event.target.closest(".language-menu-option");
    if (!selectedOption) return;

    const selectedValue = selectedOption.dataset.value;
    languageSelector.value = selectedValue;
    changeLanguage(selectedValue);
    setLanguageMenuOpen(false);
    customDropdownSelect.focus();
  });

  customDropdownOptions.addEventListener("keydown", function (event) {
    const currentOption = event.target.closest(".language-menu-option");
    if (!currentOption) return;

    const currentIndex = languageOptions.indexOf(currentOption);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusLanguageOption(currentIndex, 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusLanguageOption(currentIndex, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      languageOptions[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      languageOptions.at(-1)?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setLanguageMenuOpen(false);
      customDropdownSelect.focus();
    }
  });


  languageSelector.addEventListener("change", function () {
    changeLanguage(this.value);
  });

  updateLanguageMenuSelection(languageSelector.value);

  const customKeySizeDropdown = document.getElementById("customKeySizeDropdown");
  const customKeySizeSelect = document.getElementById("customKeySizeSelect");
  const customKeySizeOptions = document.getElementById("customKeySizeOptions");
  const keySizeSelect = document.getElementById("keySize");

  populateCustomDropdownOptions(keySizeSelect, customKeySizeOptions);

  if (customKeySizeSelect && customKeySizeOptions && keySizeSelect) {
    customKeySizeSelect.addEventListener("click", function (e) {
      e.stopPropagation();
      customKeySizeDropdown.classList.toggle("open");
    });

    customKeySizeOptions.addEventListener("click", function (e) {
      if (e.target.tagName === "LI") {
        const selectedValue = e.target.getAttribute("data-value");
        const selectedText = e.target.textContent;
        customKeySizeSelect.textContent = selectedText;
        keySizeSelect.value = selectedValue;
        customKeySizeDropdown.classList.remove("open");
        validateInputs(false);
      }
    });

    keySizeSelect.addEventListener("change", function () {
      const selectedOption = this.options[this.selectedIndex];
      customKeySizeSelect.textContent = selectedOption
        ? selectedOption.textContent
        : translations[document.getElementById("languageSelector").value]
          .keyTypePlaceholder;
      validateInputs(false);
    });

  }

  const customExpirationDropdown = document.getElementById(
    "customExpirationDropdown",
  );
  const customExpirationSelect = document.getElementById("customExpirationSelect");
  const customExpirationOptions = document.getElementById(
    "customExpirationOptions",
  );
  const keyExpirationSelect = document.getElementById("keyExpiration");

  populateCustomDropdownOptions(keyExpirationSelect, customExpirationOptions);

  if (
    customExpirationDropdown &&
    customExpirationSelect &&
    customExpirationOptions &&
    keyExpirationSelect
  ) {
    customExpirationSelect.addEventListener("click", function (e) {
      e.stopPropagation();
      customExpirationDropdown.classList.toggle("open");
    });

    customExpirationOptions.addEventListener("click", function (e) {
      if (e.target.tagName === "LI") {
        const selectedValue = e.target.getAttribute("data-value");
        const selectedText = e.target.textContent;
        customExpirationSelect.textContent = selectedText;
        keyExpirationSelect.value = selectedValue;
        customExpirationDropdown.classList.remove("open");
        validateInputs(false);
      }
    });

    keyExpirationSelect.addEventListener("change", function () {
      const selectedOption = this.options[this.selectedIndex];
      customExpirationSelect.textContent =
        selectedOption && selectedOption.value !== ""
          ? selectedOption.textContent
          : translations[document.getElementById("languageSelector").value]
            .keyExpirationPlaceholder;
      validateInputs(false);
    });

  }

  document.addEventListener("click", function () {
    setLanguageMenuOpen(false);
    document.getElementById("customKeySizeDropdown")?.classList.remove("open");
    document.getElementById("customExpirationDropdown")?.classList.remove("open");
  });

  passwordField = document.getElementById("password");
  passwordConfirmField = document.getElementById("passwordConfirm");
  generateBtn = document.getElementById("generateBtn");
  togglePasswordBtn = document.getElementById("togglePassword");
  togglePasswordConfirmBtn = document.getElementById("togglePasswordConfirm");
  copyFingerprintBtn = document.getElementById("copyFingerprint");
  copyLongKeyIdBtn = document.getElementById("copyLongKeyId");
  copyPublicKeyBtn = document.getElementById("copyPublicKey");
  copyPrivateKeyBtn = document.getElementById("copyPrivateKey");
  exportPublicKeyBtn = document.getElementById("exportPublicKey");
  exportPrivateKeyBtn = document.getElementById("exportPrivateKey");
  exportKeyPairBtn = document.getElementById("exportKeyPair");
  resetBtn = document.getElementById("resetBtn");
  loader = document.getElementById("loader");
  passwordMatchMessage = document.getElementById("passwordMatchMessage");
  passwordLengthMessage = document.getElementById("passwordLengthMessage");

  passwordField.addEventListener("input", () => validateInputs(true));
  passwordConfirmField.addEventListener("input", () => validateInputs(true));
  document
    .getElementById("email")
    .addEventListener("input", () => validateInputs(false));
  generateBtn.addEventListener("click", generateKeyPair);
  togglePasswordBtn.addEventListener("click", () =>
    togglePasswordVisibility("password", togglePasswordBtn),
  );
  togglePasswordConfirmBtn.addEventListener("click", () =>
    togglePasswordVisibility("passwordConfirm", togglePasswordConfirmBtn),
  );
  copyFingerprintBtn.addEventListener("click", () => copyToClipboard("fingerprint"));
  copyLongKeyIdBtn.addEventListener("click", () => copyToClipboard("longKeyId"));
  copyPublicKeyBtn.addEventListener("click", () =>
    copyKeyToClipboard("publicKey", copyPublicKeyBtn),
  );
  copyPrivateKeyBtn.addEventListener("click", () =>
    copyKeyToClipboard("privateKey", copyPrivateKeyBtn),
  );
  exportPublicKeyBtn.addEventListener("click", () =>
    exportKey("publicKey", "public-key.asc"),
  );
  exportPrivateKeyBtn.addEventListener("click", () =>
    exportKey("privateKey", "private-key.asc"),
  );
  exportKeyPairBtn.addEventListener("click", exportKeyPair);
  resetBtn.addEventListener("click", openResetConfirmation);

  const resetConfirmModal = document.getElementById("resetConfirmModal");
  const resetConfirmCancel = document.getElementById("resetConfirmCancel");
  const resetConfirmConfirm = document.getElementById("resetConfirmConfirm");

  resetConfirmCancel.addEventListener("click", () => closeResetConfirmation(true));
  resetConfirmConfirm.addEventListener("click", confirmResetFields);

  resetConfirmModal.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeResetConfirmation(true);
      return;
    }

    if (event.key !== "Tab") return;

    const focusableButtons = [resetConfirmCancel, resetConfirmConfirm];
    const firstButton = focusableButtons[0];
    const lastButton = focusableButtons[focusableButtons.length - 1];

    if (event.shiftKey && document.activeElement === firstButton) {
      event.preventDefault();
      lastButton.focus();
    } else if (!event.shiftKey && document.activeElement === lastButton) {
      event.preventDefault();
      firstButton.focus();
    }
  });

  window.addEventListener("beforeunload", function (e) {
    if (document.getElementById("privateKey").value !== "") {
      const lang = document.getElementById("languageSelector").value;
      const t = translations[lang];
      e.preventDefault();
      e.returnValue = t.beforeUnloadWarning;
      return t.beforeUnloadWarning;
    }
  });
  
  window.addEventListener("pagehide", function () {
    resetFields({ focusName: false });
  });
  
  window.addEventListener("pageshow", function (event) {
	if (event.persisted) {
	  resetFields();
    }
  });

  const updateModalButton = document.getElementById("updateModalButton");
  if (updateModalButton) updateModalButton.addEventListener("click", closeUpdateNotice);
  document.addEventListener("keydown", handleUpdateNoticeKeydown);

  validateInputs(false);

  const initialLanguage = detectInitialLanguage();
  languageSelector.value = initialLanguage;

  changeLanguage(initialLanguage);
  showUpdateNoticeIfNeeded();
  setResultButtonsDisabled(true);
});

window.addEventListener("load", function () {
  secureWipe(document.getElementById("name"));
  secureWipe(document.getElementById("email"));
  secureWipe(document.getElementById("password"));
  secureWipe(document.getElementById("passwordConfirm"));
  secureWipe(document.getElementById("publicKey"));
  secureWipe(document.getElementById("privateKey"));

  const lang = document.getElementById("languageSelector").value;
  const t = translations[lang];

  document.getElementById("keySize").value = "";
  document.getElementById("customKeySizeSelect").textContent =
    t.keyTypePlaceholder;

  document.getElementById("keyExpiration").value = "";
  document.getElementById("customExpirationSelect").textContent =
    t.keyExpirationPlaceholder;

  setKeyInfo("fingerprint", t.fingerprint);
  setKeyInfo("longKeyId", t.longKeyId);

  clearKeyValidityInfo();
  if (document.getElementById("updateModal")?.style.display !== "flex") {
    document.getElementById("name").focus();
  }

  setResultButtonsDisabled(true);
});
