// =========================================================================
// PART F: DIRECT CUSTOMER LOGIN + BLOCK LIST + OWNER PIN + SILENT DEVICE ID
// =========================================================================
function normalizePhone10(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  return digits;
}

function getOrCreateDeviceId() {
  let id = "";
  try {
    id = localStorage.getItem(KEYS.DEVICE_ID) || "";
  } catch (e) {}
  if (!id) {
    id =
      "DEV-" +
      Math.random().toString(36).slice(2, 6).toUpperCase() +
      Date.now().toString(36).slice(-2).toUpperCase();
    try {
      localStorage.setItem(KEYS.DEVICE_ID, id);
    } catch (e) {}
  }
  return id;
}

function getLinkedPhonesForDevice(deviceId, excludePhone = "") {
  if (!deviceId) return [];
  const phones = new Set();
  getCustomersList().forEach((c) => {
    if (c && c.deviceId === deviceId && c.phone && c.phone !== excludePhone) {
      phones.add(c.phone);
    }
  });
  return Array.from(phones);
}

function getCustomerDeviceAlertMeta(phone, deviceId = "") {
  const custs = getCustomersList();
  const rec = custs.find((c) => c.phone === phone);
  const devId = deviceId || (rec && rec.deviceId) || "";
  const linkedPhones = getLinkedPhonesForDevice(devId, phone);
  const blocked = getBlockedList();
  const hasBlockedLinked = linkedPhones.some((p) => blocked.includes(p));
  return { devId, linkedPhones, hasBlockedLinked };
}

window.handleDirectMobileLogin = function (ev) {
  if (ev && typeof ev.preventDefault === "function") ev.preventDefault();

  const mobEl = document.getElementById("loginMobileInput");
  const nameEl = document.getElementById("loginCustomerNameInput");
  const errBox = document.getElementById("loginMobileError");
  const errTxt = document.getElementById("loginMobileErrorText");

  const mobile = normalizePhone10(mobEl ? mobEl.value : "");
  const custName = nameEl ? nameEl.value.trim() : "";

  if (errBox) errBox.classList.add("hidden");

  if (!/^\d{10}$/.test(mobile)) {
    if (errTxt) errTxt.textContent = "Please enter a valid 10-digit mobile number.";
    if (errBox) errBox.classList.remove("hidden");
    if (mobEl) mobEl.focus();
    return false;
  }

  if (mobile !== OWNER_MOBILE_NUMBER && custName.length < 2) {
    if (errTxt) {
      errTxt.textContent =
        "Please enter your Name or Shop Name (required for quotation & billing).";
    }
    if (errBox) errBox.classList.remove("hidden");
    if (nameEl) nameEl.focus();
    return false;
  }

  if (mobile === OWNER_MOBILE_NUMBER) {
    document.getElementById("loginStepMobile").classList.add("hidden");
    document.getElementById("loginStepOwnerPin").classList.remove("hidden");
    document.getElementById("loginPinError").classList.add("hidden");
    const pinInput = document.getElementById("ownerPasswordInput");
    if (pinInput) {
      pinInput.value = "";
      setTimeout(() => pinInput.focus(), 60);
    }
    return false;
  }

  const blocked = getBlockedList();
  if (blocked.includes(mobile)) {
    if (errTxt) errTxt.textContent = "Access denied";
    if (errBox) errBox.classList.remove("hidden");
    return false;
  }

  const deviceId = getOrCreateDeviceId();
  const customers = getCustomersList();
  const verified = getVerifiedList();
  const nowStr = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  const idx = customers.findIndex((c) => c.phone === mobile);
  const isAlreadyVerified = verified.includes(mobile);
  let custRecord;
  if (idx >= 0) {
    if (custName) customers[idx].name = custName;
    customers[idx].lastLogin = nowStr;
    customers[idx].loginCount = (customers[idx].loginCount || 1) + 1;
    customers[idx].verified = isAlreadyVerified;
    customers[idx].deviceId = customers[idx].deviceId || deviceId;
    custRecord = customers[idx];
  } else {
    custRecord = {
      phone: mobile,
      name: custName || "Customer",
      firstLogin: nowStr,
      lastLogin: nowStr,
      loginCount: 1,
      verified: isAlreadyVerified,
      deviceId: deviceId,
    };
    customers.unshift(custRecord);
  }
  writeJson(KEYS.CUSTOMERS, customers);
  if (
    typeof GhwsFirebaseSync !== "undefined" &&
    typeof GhwsFirebaseSync.pushCustomerRecord === "function"
  ) {
    GhwsFirebaseSync.pushCustomerRecord(custRecord, false, isAlreadyVerified);
  }
  updateSettingsCustomerBadge();

  enterAppSession({
    role: "customer",
    phone: mobile,
    name: custName || (idx >= 0 ? customers[idx].name : "Customer"),
    deviceId: custRecord.deviceId,
  });
  return false;
};

window.backToMobileInput = function () {
  document.getElementById("loginStepOwnerPin").classList.add("hidden");
  document.getElementById("loginStepMobile").classList.remove("hidden");
  document.getElementById("loginPinError").classList.add("hidden");
};

const OWNER_AUTH_EMAIL = "rekeysaluja@gmail.com";

async function ensureOwnerFirebaseAuth(email, password) {
  if (typeof firebase === "undefined" || !firebase.auth) {
    return { ok: false, reason: "Firebase Auth SDK not loaded." };
  }
  if (!firebase.apps || !firebase.apps.length) {
    const cfg =
      (typeof FIREBASE_CONFIG !== "undefined" && FIREBASE_CONFIG) ||
      (typeof firebaseConfig !== "undefined" && firebaseConfig) ||
      window.GHWS_FIREBASE_CONFIG ||
      null;
    if (cfg && typeof firebase.initializeApp === "function") {
      firebase.initializeApp(cfg);
    } else {
      return { ok: false, reason: "Firebase app not initialized yet." };
    }
  }
  const auth = firebase.auth();
  if (auth.currentUser && auth.currentUser.email === email) {
    return { ok: true, user: auth.currentUser };
  }
  try {
    await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    const cred = await auth.signInWithEmailAndPassword(email, password);
    return { ok: true, user: cred.user };
  } catch (err) {
    return {
      ok: false,
      reason: (err && err.message) || "Firebase sign-in failed.",
    };
  }
}

window.verifyOwnerPassword = async function (ev) {
  if (ev && typeof ev.preventDefault === "function") ev.preventDefault();

  const cfg = typeof getAppConfig === "function" ? getAppConfig() : {};
  const pinInput = document.getElementById("ownerPasswordInput");
  const enteredPin = String(pinInput ? pinInput.value : "").trim();
  const pinErr = document.getElementById("loginPinError");

  const expectedPin = String(
    (cfg && cfg.ownerPin) || (typeof DEFAULT_OWNER_PIN !== "undefined" ? DEFAULT_OWNER_PIN : "")
  );

  if (enteredPin !== expectedPin) {
    if (pinErr) {
      pinErr.textContent = "Incorrect PIN! Please try again.";
      pinErr.classList.remove("hidden");
    }
    if (pinInput) {
      pinInput.value = "";
      pinInput.focus();
    }
    return false;
  }

  if (pinErr) {
    pinErr.textContent = "PIN OK. Checking Firebase Auth...";
    pinErr.classList.remove("hidden");
  }

  try {
    const auth = typeof firebase !== "undefined" && firebase.auth ? firebase.auth() : null;
    if (!auth || !auth.currentUser || auth.currentUser.email !== OWNER_AUTH_EMAIL) {
      const email = (window.prompt("Owner Email:", OWNER_AUTH_EMAIL) || "").trim();
      const password = email ? window.prompt("Owner Password:") || "" : "";
      if (!email || !password) {
        if (pinErr) {
          pinErr.textContent = "Sign-in cancelled. Enter email & password to unlock Owner mode.";
          pinErr.classList.remove("hidden");
        }
        return false;
      }
      const res = await Promise.race([
        ensureOwnerFirebaseAuth(email, password),
        new Promise((resolve) =>
          setTimeout(() => resolve({ ok: false, reason: "Auth timed out." }), 10000)
        ),
      ]);
      if (!res || !res.ok) {
        if (pinErr) {
          pinErr.textContent = `Cloud Auth required: ${(res && res.reason) || "Sign-in failed."}`;
          pinErr.classList.remove("hidden");
        }
        return false;
      }
    }

    if (pinErr) pinErr.classList.add("hidden");

    const ownerPhone =
      (cfg && cfg.ownerMobile) ||
      (typeof OWNER_MOBILE_NUMBER !== "undefined" ? OWNER_MOBILE_NUMBER : "") ||
      "";

    enterAppSession({
      role: "owner",
      phone: ownerPhone,
      name: "Guru Hardware Store (Owner)",
    });
  } catch (err) {
    if (pinErr) {
      pinErr.textContent = "Owner unlock error: " + ((err && err.message) || String(err));
      pinErr.classList.remove("hidden");
    }
  }
  return false;
};

function enterAppSession(session, isRestore = false) {
  currentSession = session;
  writeJson(KEYS.SESSION, session);
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");

  const bottomWaAnchor = document.getElementById("navBtnCustomerWhatsapp");
  if (bottomWaAnchor) bottomWaAnchor.href = getStoreGeneralWhatsAppUrl();

  if (session.role === "owner") {
    window.
