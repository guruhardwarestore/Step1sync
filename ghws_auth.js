// =========================================================================
// PART F: DIRECT CUSTOMER LOGIN + BLOCK LIST + OWNER PIN + SILENT DEVICE ID
// =========================================================================
// Uses canonical normalizePhone10() defined in ghws_firebase.js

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
  const authFields = document.getElementById("ownerFirebaseAuthFields");
  if (authFields) authFields.classList.add("hidden");
  const pwEl = document.getElementById("ownerAuthPasswordInput");
  if (pwEl) pwEl.value = "";
};

const APP_OWNER_EMAIL = "guruhardwarestore@gmail.com";
const SECURITY_ADMIN_EMAIL = "rekeysaluja@gmail.com";
const SECURITY_ADMIN_UID = "AahNFPV7ueOyKUV4a8mdfwaPmnz2";
const AUTHORIZED_OWNER_EMAILS = [APP_OWNER_EMAIL, SECURITY_ADMIN_EMAIL];

function isAuthorizedOwnerEmail(email) {
  const clean = String(email || "").trim().toLowerCase();
  return AUTHORIZED_OWNER_EMAILS.includes(clean);
}

function isAuthorizedOwnerFirebaseUser(user) {
  if (!user) return false;
  if (user.uid === SECURITY_ADMIN_UID) return true;
  return Boolean(user.emailVerified && isAuthorizedOwnerEmail(user.email));
}

function getOwnerFirebaseRole(user) {
  if (!user) return "";
  const email = String(user.email || "").trim().toLowerCase();
  if (user.uid === SECURITY_ADMIN_UID || (user.emailVerified && email === SECURITY_ADMIN_EMAIL)) {
    return "security_admin";
  }
  if (user.emailVerified && email === APP_OWNER_EMAIL) {
    return "app_owner";
  }
  return "";
}

async function ensureOwnerFirebaseAuth(email, password) {
  if (typeof firebase === "undefined" || !firebase.auth) {
    return { ok: false, reason: "Firebase Auth SDK not loaded." };
  }
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!isAuthorizedOwnerEmail(cleanEmail)) {
    return {
      ok: false,
      reason: `Unauthorized email. Use ${APP_OWNER_EMAIL} (App Owner) or ${SECURITY_ADMIN_EMAIL} (Security Admin).`,
    };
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
  if (
    auth.currentUser &&
    String(auth.currentUser.email || "").trim().toLowerCase() === cleanEmail
  ) {
    try {
      if (typeof auth.currentUser.reload === "function") await auth.currentUser.reload();
      if (isAuthorizedOwnerFirebaseUser(auth.currentUser)) {
        if (typeof auth.currentUser.getIdToken === "function") await auth.currentUser.getIdToken(true);
        return { ok: true, user: auth.currentUser };
      }
    } catch (e) {}
  }
  try {
    await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    const cred = await auth.signInWithEmailAndPassword(cleanEmail, password);
    try {
      if (typeof cred.user.reload === "function") await cred.user.reload();
    } catch (e) {}
    if (!isAuthorizedOwnerFirebaseUser(cred.user)) {
      let sentNote = "";
      try {
        if (typeof cred.user.sendEmailVerification === "function") {
          await cred.user.sendEmailVerification();
          sentNote = " A verification email has been sent — check Inbox & Spam, click the link, then tap Unlock again.";
        }
      } catch (mailErr) {
        sentNote = " Check Inbox & Spam for the Firebase verification email (or use Security Admin email to unlock now).";
      }
      return {
        ok: false,
        reason: `Please verify ${cleanEmail} before unlocking Owner mode.${sentNote}`,
      };
    }
    try {
      if (typeof cred.user.getIdToken === "function") await cred.user.getIdToken(true);
    } catch (e) {}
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
  const authFields = document.getElementById("ownerFirebaseAuthFields");
  const emailEl = document.getElementById("ownerAuthEmailInput");
  const pwEl = document.getElementById("ownerAuthPasswordInput");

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

  try {
    const auth = typeof firebase !== "undefined" && firebase.auth ? firebase.auth() : null;
    let activeUser = auth && isAuthorizedOwnerFirebaseUser(auth.currentUser) ? auth.currentUser : null;
    if (!activeUser) {
      if (authFields) authFields.classList.remove("hidden");
      if (emailEl && !emailEl.value.trim()) {
        emailEl.value = APP_OWNER_EMAIL;
      }
      const email = String(emailEl ? emailEl.value : "").trim().toLowerCase();
      const password = String(pwEl ? pwEl.value : "");
      if (!email || !password) {
        if (pinErr) {
          pinErr.textContent = `PIN verified. Sign in with ${APP_OWNER_EMAIL} (or ${SECURITY_ADMIN_EMAIL} for Security Admin) to unlock Owner mode.`;
          pinErr.classList.remove("hidden");
        }
        if (pwEl) pwEl.focus();
        return false;
      }
      if (pinErr) {
        pinErr.textContent = "PIN OK. Verifying Firebase Auth...";
        pinErr.classList.remove("hidden");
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
        if (pwEl) pwEl.value = "";
        return false;
      }
      activeUser = res.user;
      if (pwEl) pwEl.value = "";
    }

    if (authFields) authFields.classList.add("hidden");
    if (pinErr) pinErr.classList.add("hidden");

    const ownerPhone =
      (cfg && cfg.ownerMobile) ||
      (typeof OWNER_MOBILE_NUMBER !== "undefined" ? OWNER_MOBILE_NUMBER : "") ||
      "";
    const ownerRole = getOwnerFirebaseRole(activeUser);

    enterAppSession({
      role: "owner",
      authRole: ownerRole,
      authEmail: (activeUser && activeUser.email) || "",
      phone: ownerPhone,
      name:
        ownerRole === "security_admin"
          ? "Guru Hardware Store (Security Admin)"
          : "Guru Hardware Store (Owner)",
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

  const bottomWaAnchor = document.getElementById("navBtnCustomerWhatsApp");
  if (bottomWaAnchor) bottomWaAnchor.href = getStoreGeneralWhatsAppUrl();

  if (session.role === "owner") {
    window.switchAppViewMode("owner");
    if (!isRestore) {
      showToast("Welcome back, Owner! Exact stock quantity & Column L Display card active.", "🔓");
    }
  } else {
    window.switchAppViewMode("customer");
    document.getElementById("customerMobileDisplay").textContent = `+91 ${session.phone}`;
    document.getElementById("cartCustomerPhone").value = session.phone;
    if (session.name && session.name !== "Customer") {
      document.getElementById("cartCustomerName").value = session.name;
    }
    document.getElementById("custEstHeaderPhone").textContent = session.phone;
    const custCartNameEl = document.getElementById("custCartMandatoryName");
    if (custCartNameEl && session.name && session.name !== "Customer") {
      custCartNameEl.value = session.name;
    }
    if (!isRestore) {
      showToast(`Welcome to Guru Hardware Store (+91 ${session.phone})`, "🛒");
    }
  }

  updateSettingsCustomerBadge();
  updateEnquiryBadges();
  updateCustomerEstimateBadges();
  renderCatalogueGrid();
  if (typeof window.applyPendingProductDeepLink === "function") {
    window.applyPendingProductDeepLink(false);
  }
  if (typeof window.syncHeaderPadding === "function") window.syncHeaderPadding();
  startThirtySecondAutoSync();
}

window.logoutSession = function () {
  window.closeTenRupeeLiveCameraModal();
  if (autoSyncTimerId) {
    clearInterval(autoSyncTimerId);
    autoSyncTimerId = null;
  }
  currentSession = null;
  try {
    localStorage.removeItem(KEYS.SESSION);
  } catch (e) {}
  if (typeof firebase !== "undefined" && firebase.auth) {
    try {
      const p = firebase.auth().signOut();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (e) {}
  }
  cart = [];
  expandedCardIds.clear();
  window.closeSettingsModal();
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  window.backToMobileInput();
  document.getElementById("loginMobileError").classList.add("hidden");
  showToast("Logged out successfully.", "👋");
};

window.switchAppViewMode = function (mode) {
  const isOwner = mode === "owner" && currentSession && currentSession.role === "owner";
  document.body.classList.toggle("owner-mode", isOwner);
  document.body.classList.toggle("customer-mode", !isOwner);

  const badge = document.getElementById("activeRoleBadge");
  if (badge) badge.textContent = isOwner ? "OWNER" : "CUSTOMER";

  const previewBanner = document.getElementById("ownerCustomerPreviewBanner");
  const backBtnHeader = document.getElementById("btnOwnerBackHeader");
  if (currentSession && currentSession.role === "owner" && !isOwner) {
    if (previewBanner) previewBanner.classList.remove("hidden");
    if (backBtnHeader) backBtnHeader.classList.remove("hidden");
  } else {
    if (previewBanner) previewBanner.classList.add("hidden");
    if (backBtnHeader) backBtnHeader.classList.add("hidden");
  }

  const btnO = document.getElementById("btnGridOwner");
  const btnC = document.getElementById("btnGridCustomer");
  if (btnO && btnC) {
    btnO.className = isOwner
      ? "relative w-8 h-7 rounded-lg bg-[#F59E0B] text-[#1A100C] font-black text-xs flex items-center justify-center transition cursor-pointer"
      : "relative w-8 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-amber-100 font-black text-xs flex items-center justify-center transition cursor-pointer";
    btnC.className = !isOwner
      ? "w-8 h-7 rounded-lg bg-[#F59E0B] text-[#1A100C] font-black text-xs flex items-center justify-center transition cursor-pointer"
      : "w-8 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-amber-100 font-black text-xs flex items-center justify-center transition cursor-pointer";
  }

  const bottomCartTabText = document.getElementById("bottomCartTabText");
  const cartSectionTitle = document.getElementById("cartSectionTitle");
  const cartSectionSubtitle = document.getElementById("cartSectionSubtitle");
  if (bottomCartTabText) bottomCartTabText.textContent = isOwner ? "BILL" : "CART";
  if (cartSectionTitle) {
    cartSectionTitle.textContent = isOwner ? "🧾 Owner Bill & Rate Builder" : "🛒 Your Selected Items";
  }
  if (cartSectionSubtitle) {
    cartSectionSubtitle.textContent = isOwner
      ? "Select rate tiers (1: RTL H, 2: RTL L, 3: WS), record UTR / ₹10 Note OTP / Handover, or share Bill PDF on WhatsApp."
      : "Review your selected items and quantities, then tap Ask Quotation.";
  }

  updateEnquiryBadges();
  updateCustomerEstimateBadges();
  window.switchBottomNav("catalogue");
  renderCatalogueGrid();
  window.renderCartView();
  if (typeof window.syncHeaderPadding === "function") window.syncHeaderPadding();
};

window.switchBottomNav = function (tab) {
  activeBottomNav = tab;
  const isOwnerMode = document.body.classList.contains("owner-mode");

  const searchRow = document.getElementById("headerSearchRow");
  const filterDrawer = document.getElementById("filterDrawerPanel");
  if (searchRow) searchRow.classList.toggle("hidden", tab !== "catalogue");
  if (filterDrawer && tab !== "catalogue") filterDrawer.classList.add("hidden");

  const viewCat = document.getElementById("viewCatalogueSection");
  const viewCustEst = document.getElementById("viewCustomerEstimatesSection");
  const viewEnq = document.getElementById("viewEnquiriesSection");
  const viewCart = document.getElementById("viewCartSection");
  if (viewCat) viewCat.classList.toggle("hidden", tab !== "catalogue");
  if (viewCustEst) {
    viewCustEst.classList.toggle("hidden", !(tab === "estimates" && !isOwnerMode));
  }
  if (viewEnq) viewEnq.classList.toggle("hidden", !(tab === "enquiries" && isOwnerMode));
  if (viewCart) viewCart.classList.toggle("hidden", tab !== "cart");

  const setBtnStyle = (id, active) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("fk-nav-active", Boolean(active));
  };

  setBtnStyle("navBtnCatalogue", tab === "catalogue");
  setBtnStyle("navBtnCustomerEstimates", tab === "estimates");
  setBtnStyle("navBtnEnquiries", tab === "enquiries");
  setBtnStyle("navBtnCart", tab === "cart");

  if (tab === "catalogue") renderCatalogueGrid();
  if (tab === "estimates") renderCustomerEstimatesPage();
  if (tab === "enquiries") renderEnquiriesPage();
  if (tab === "enquiries" || tab === "estimates") {
    if (
      typeof GhwsFirebaseSync !== "undefined" &&
      typeof GhwsFirebaseSync.refreshEnquiriesFromServer === "function"
    ) {
      GhwsFirebaseSync.refreshEnquiriesFromServer();
    }
  }

  if (tab === "cart") window.renderCartView();
  if (typeof window.syncHeaderPadding === "function") window.syncHeaderPadding();
};
