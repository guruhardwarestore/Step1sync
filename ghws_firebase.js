
    // =====================================================================
    // PART D: CONSTANTS, SAMPLE PREVIEW ITEMS & STORAGE KEYS
    // =====================================================================
    const DEFAULT_SHEET_ID = "1MgrTcLdo8Il3tAIsvcy5zAcAYRDxaXh7";
    const PERMANENT_DRIVE_XLSX_URL = "https://docs.google.com/spreadsheets/d/1MgrTcLdo8Il3tAIsvcy5zAcAYRDxaXh7";
    const PERMANENT_DRIVE_XLSX_ID = "1MgrTcLdo8Il3tAIsvcy5zAcAYRDxaXh7";
    const LOCKED_RATE_TAB = "ENTRY PAGE";
    const MAX_CATALOGUE_ROWS = 4000;
    const OWNER_MOBILE_NUMBER = "9430193770";
    const OWNER_WHATSAPP_WA = "919430193770";
    const DEFAULT_OWNER_PIN = "7582";

    const KEYS = {
      CUSTOMERS: "ghws_v18_customers",
      BLOCKED: "ghws_v18_blocked",
      VERIFIED: "ghws_v18_verified_customers",
      ENQUIRIES: "ghws_enquiries_v18",
      BILLS: "ghws_v18_bills",
      PRODUCTS_CACHE: "ghws_v18_products_cache",
      CONFIG: "ghws_v18_config",
      PHOTO_STATS: "ghws_v18_photo_stats",
      SESSION: "ghws_v18_active_session",
      DEVICE_ID: "ghws_device_id"
    };

    const DELIVERY_METHODS = {
      PICKUP: "Shop Pickup (Self / Agent)",
      LOCAL: "Local Delivery (Tempo / E-Rickshaw)",
      TRANSPORT: "Transport / Parcel Booking (Outstation)"
    };

    const KNOWN_BRANDS = [
      "INGCO", "MAKITA", "TAPARIA", "TATA", "BOSCH", "PIDILITE", "FEVICOL", "ARALDITE",
      "HARRISON", "METRO", "FALCON", "NORTON", "JOHNSON", "JHONSON", "YURI", "KTECH",
      "PLANETPOWER", "PLANET POWER", "SPANCO", "JSP", "ATOOT", "BERGER", "ASIAN",
      "SUPREME", "BIRLA", "FREEMANS", "FLEXO", "TOTAL", "JADEVER", "AGNI", "THELKA",
      "TEHELKA", "SHAKTI", "TUFROPE", "SILPOLIN", "KOHINOOR", "VENUS", "DE NEERS",
      "LINK", "JHAVERI", "JAVERI", "LOVELY", "MOHAN", "BMV", "HECTO", "DAXEN"
    ];

    function makeProductSvgDataUrl(bgHex, accentHex, badgeText, titleText) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
        <rect width="220" height="220" rx="18" fill="${bgHex}"/>
        <rect x="14" y="14" width="192" height="192" rx="14" fill="#FFFFFF" stroke="${accentHex}" stroke-width="4"/>
        <rect x="30" y="28" width="160" height="36" rx="8" fill="#1A100C"/>
        <text x="110" y="52" font-family="sans-serif" font-size="18" font-weight="900" fill="${accentHex}" text-anchor="middle">${badgeText}</text>
        <g transform="translate(55, 78)">
          <rect x="8" y="8" width="12" height="72" rx="4" fill="#374151"/>
          <polygon points="8,8 20,8 14,0" fill="${accentHex}"/>
          <rect x="32" y="8" width="12" height="72" rx="4" fill="#374151"/>
          <polygon points="32,8 44,8 38,0" fill="${accentHex}"/>
          <rect x="56" y="8" width="12" height="72" rx="4" fill="#374151"/>
          <polygon points="56,8 68,8 62,0" fill="${accentHex}"/>
          <rect x="80" y="8" width="12" height="72" rx="4" fill="#374151"/>
          <polygon points="80,8 92,8 86,0" fill="${accentHex}"/>
        </g>
        <text x="110" y="186" font-family="sans-serif" font-size="12" font-weight="800" fill="#1C1410" text-anchor="middle">${titleText}</text>
      </svg>`;
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }

    const SAMPLE_PREVIEW_PRODUCTS = [
      {
        id: "95",
        b: "INGCO",
        c: "bits",
        n: "#95 screwdriver bit ingco ++ SDB21PH233 (10 pcs/ pack)",
        desc: "65mm PH2 Magnetic Industrial Screwdriver Bit Set (10 Pcs/Pack)",
        p: makeProductSvgDataUrl("#FFFBEB", "#F59E0B", "INGCO", "SDB21PH233 • 10 PCS"),
        v: "",
        u: "Pc",
        s: 24,
        stockRaw: "24",
        stockState: "in_stock",
        r: 40,
        rh: 40,
        rl: 38,
        ws: 27.5,
        mrp: 55,
        displayCard: "COST ₹ 25 | MRP ₹ 55\n────────────────────\nRETAIL 40-38 ~ 37.5% ~ +₹ 15\nWS     27.5 ~ 10.0% ~ +₹ 2.5\n────────────────────\nPurchase : Less 55%\nWS       : Less 50%\nRetail   : Less 27%-31%",
        dc: { cost: 25, margin: "10%" }
      },
      {
        id: "96",
        b: "INGCO",
        c: "bits",
        n: "#96 screwdriver bit ingco ++ SDBIM21PH233 (10 pcs/ pack)",
        desc: "65mm S2 Heavy-Duty Impact Screwdriver Bit Pack",
        p: makeProductSvgDataUrl("#FEF3C7", "#D97706", "INGCO", "SDBIM21PH233 • IMPACT"),
        v: "",
        u: "Pc",
        s: 3,
        stockRaw: "3",
        stockState: "low_stock",
        r: 40,
        rh: 40,
        rl: 38,
        ws: 27.5,
        mrp: 55,
        displayCard: "COST ₹ 25 | MRP ₹ 55\n────────────────────\nRETAIL 40-38 ~ 37.5% ~ +₹ 15\nWS     27.5 ~ 10.0% ~ +₹ 2.5\n────────────────────\nPurchase : Less 55%\nWS       : Less 50%\nRetail   : Less 27%-31%",
        dc: { cost: 25, margin: "10%" }
      },
      {
        id: "97",
        b: "INGCO",
        c: "bits",
        n: "#97 screwdriver bit INGCO + - (10 pcs/pack) SDBIM21PH233 SDBIM21HL133",
        desc: "65mm Double-Ended PH2/SL6 Impact Bit Set (10 Pcs/Pack)",
        p: makeProductSvgDataUrl("#FAF6F0", "#241711", "INGCO", "PH2 + SL6 • 65MM"),
        v: "",
        u: "Pc",
        s: null,
        stockRaw: "",
        stockState: "on_the_way",
        r: 40,
        rh: 40,
        rl: 38,
        ws: 27.5,
        mrp: 55,
        displayCard: "COST ₹ 25 | MRP ₹ 55\n────────────────────\nRETAIL 40-38 ~ 37.5% ~ +₹ 15\nWS     27.5 ~ 10.0% ~ +₹ 2.5\n────────────────────\nPurchase : Less 55%\nWS       : Less 50%\nRetail   : Less 27%-31%",
        dc: { cost: 25, margin: "10%" }
      },
      {
        id: "1351",
        b: "INGCO",
        c: "sockets",
        n: "ingco DEEP socket set 7pcs 1/2 sq drive IMPACT BLACK COLOR HKISSD12072L",
        desc: "1/2\" Square Drive Cr-Mo Deep Impact Socket Set (7 Pcs)",
        p: makeProductSvgDataUrl("#F5F5F4", "#241711", "INGCO", "HKISSD12072L • 7 PCS"),
        v: "",
        u: "Pc",
        s: 0,
        stockRaw: "0",
        stockState: "zero",
        r: 1100,
        rh: 1100,
        rl: 1050,
        ws: 956,
        mrp: 1250,
        displayCard: "COST ₹ 860 | MRP ₹ 1250\n────────────────────\nRETAIL 1100-1050 ~ 18.1% ~ +₹ 190\nWS     956  ~ 10.0% ~ +₹ 96\n────────────────────\nPurchase : Less 31%\nWS       : Less 24%\nRetail   : Less 12%-16%",
        dc: { cost: 860, margin: "10%" }
      }
    ];

    let PRODUCTS = [];
    let isShowingSamplePreview = false;
    let filteredProducts = [];
    let visibleLimit = 60;
    let cart = [];
    let activeBillMeta = { linkedEnquiryId: "" };
    let photoCache = {};
    let photoStats = { extractedMedia: 0, mappedKeys: 0 };
    let currentSession = null;
    let activeBottomNav = "catalogue";
    let enquiryStageFilter = "ALL";
    let activeCustomerFolder = "unverified";
    let showOwnerDisplayCard = true;
    let pendingModalPayload = null;
    let autoSyncTimerId = null;
    let photoGalleryMode = "large";
    let activeLightboxIdx = -1;
    let lightboxScale = 1;

    const expandedCardIds = new Set();

    let tenRupeeCameraStream = null;
    let activeCameraTargetEstId = "";
    let activeCameraPurpose = "note";


    // =====================================================================
    // PART E: STORAGE HELPERS & CONFIGURATION
    // =====================================================================
    function readJson(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    }

    function writeJson(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
        return true;
      } catch (e) {
        console.warn("[GHWS] localStorage write failed for", key, e && e.name, e && e.message);
        return false;
      }
    }

    function extractDriveFileId(input) {
      if (!input) return "";
      const trimmed = String(input).trim();
      const m1 = trimmed.match(/\/file\/d\/([a-zA-Z0-9-_]+)/);
      if (m1 && m1[1]) return m1[1];
      const m2 = trimmed.match(/[?&]id=([a-zA-Z0-9-_]+)/);
      if (m2 && m2[1]) return m2[1];
      const m3 = trimmed.match(/\/d\/([a-zA-Z0-9-_]+)/);
      if (m3 && m3[1]) return m3[1];
      if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
      return "";
    }

    function extractSheetInfo(input) {
      if (!input) return { id: "", isDriveFile: false };
      const trimmed = input.trim();
      const pubMatch = trimmed.match(/\/spreadsheets\/d\/e\/([a-zA-Z0-9-_]+)/);
      if (pubMatch && pubMatch[1]) return { id: pubMatch[1], isDriveFile: false };
      const sheetMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (sheetMatch && sheetMatch[1]) return { id: sheetMatch[1], isDriveFile: false };
      const driveFileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9-_]+)/);
      if (driveFileMatch && driveFileMatch[1]) return { id: driveFileMatch[1], isDriveFile: true };
      const openIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9-_]+)/);
      if (openIdMatch && openIdMatch[1]) return { id: openIdMatch[1], isDriveFile: trimmed.includes("drive.google.com") };
      if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return { id: trimmed, isDriveFile: false };
      return { id: "", isDriveFile: false };
    }

    const QUOTE_VALIDITY_MS = 48 * 60 * 60 * 1000;

    function getAppConfig() {
      const prev = readJson(KEYS.CONFIG, null) || readJson("ghws_v17_config", null) || readJson("ghws_v16_config", null) || readJson("ghws_v15_config", null) || readJson("ghws_v13_config", {});
      const lockedDriveUrl = (prev && prev.driveXlsxUrl && String(prev.driveXlsxUrl).trim())
        ? String(prev.driveXlsxUrl).trim()
        : PERMANENT_DRIVE_XLSX_URL;
      const lockedDriveId = (prev && prev.driveXlsxFileId && String(prev.driveXlsxFileId).trim())
        ? String(prev.driveXlsxFileId).trim()
        : (extractDriveFileId(lockedDriveUrl) || PERMANENT_DRIVE_XLSX_ID);

      return Object.assign({
        sheetId: (prev && prev.sheetId) || DEFAULT_SHEET_ID,
        sheetTab: LOCKED_RATE_TAB,
        isDriveFileLink: Boolean(prev && prev.isDriveFileLink),
        driveXlsxUrl: lockedDriveUrl,
        driveXlsxFileId: lockedDriveId,
        driveLinkLocked: (prev && prev.driveLinkLocked !== undefined) ? Boolean(prev.driveLinkLocked) : true,
        upiId: (prev && prev.upiId !== undefined) ? String(prev.upiId).trim() : "",
        ownerPin: (prev && prev.ownerPin) || DEFAULT_OWNER_PIN
      }, prev || {}, {
        sheetTab: LOCKED_RATE_TAB,
        driveXlsxUrl: lockedDriveUrl,
        driveXlsxFileId: lockedDriveId
      });
    }

    function isEstimateExpired(enq) {
      if (!enq) return false;
      if (enq.stage === "EXPIRED") return true;
      if (enq.stage !== "ESTIMATE_SEND") return false;
      const sentTs = Number(enq.estimateSentTs || 0);
      if (!sentTs) return false;
      return (Date.now() - sentTs) > QUOTE_VALIDITY_MS;
    }

    function getEstimateRemainingLabel(enq) {
      if (!enq || enq.stage !== "ESTIMATE_SEND") return "";
      const sentTs = Number(enq.estimateSentTs || 0);
      if (!sentTs) return "Valid for 48 hrs";
      const rem = QUOTE_VALIDITY_MS - (Date.now() - sentTs);
      if (rem <= 0) return "EXPIRED";
      const hrs = Math.floor(rem / (1000 * 60 * 60));
      const mins = Math.floor((rem % (1000 * 60 * 60)) / (1000 * 60));
      return `${hrs}h ${mins}m left (48h validity)`;
    }

    async function verifyEstimateQrScreenshotOCR(dataUrl, expectedUpiId) {
      const cleanExpected = String(expectedUpiId || "").trim().toLowerCase().replace(/\s+/g, "");
      if (!cleanExpected) {
        return { ok: false, reason: "Store Online App Estimate UPI ID is not configured yet. Please contact store." };
      }
      if (typeof Tesseract === "undefined" || !Tesseract.recognize) {
        return { ok: false, reason: "OCR verification module unavailable. Please check internet connection and retry." };
      }
      try {
        const res = await Tesseract.recognize(dataUrl, "eng");
        const raw = (res && res.data && res.data.text) ? res.data.text : "";
        const compact = raw.toLowerCase().replace(/\s+/g, "");
        if (compact.length < 20) {
          return { ok: false, reason: "Screenshot is blurry or unreadable. Please upload a full, clear payment screenshot." };
        }
        const prefix = cleanExpected.split("@")[0] || "";
        if (!compact.includes(cleanExpected) && !(prefix.length >= 6 && compact.includes(prefix))) {
          return { ok: false, reason: `Official Estimate UPI ID (${expectedUpiId}) was NOT detected in this screenshot. Only payments made to the Online Estimate QR/UPI ID are allowed.` };
        }
        return { ok: true, reason: `Verified on Official Online Estimate QR (${expectedUpiId}).` };
      } catch (err) {
        return { ok: false, reason: "Could not read screenshot clearly. Please upload a sharp, uncropped payment screenshot." };
      }
    }

    function saveAppConfig(partial, fromCloud = false) {
      const current = getAppConfig();
      const nextUrl = partial.driveXlsxUrl !== undefined
        ? (String(partial.driveXlsxUrl).trim() || PERMANENT_DRIVE_XLSX_URL)
        : current.driveXlsxUrl;
      const nextId = partial.driveXlsxFileId !== undefined
        ? (String(partial.driveXlsxFileId).trim() || extractDriveFileId(nextUrl) || PERMANENT_DRIVE_XLSX_ID)
        : (extractDriveFileId(nextUrl) || current.driveXlsxFileId);

      const next = Object.assign({}, current, partial, {
        sheetTab: LOCKED_RATE_TAB,
        driveXlsxUrl: nextUrl,
        driveXlsxFileId: nextId
      });
      if (fromCloud) {
        next.ownerPin = current.ownerPin || DEFAULT_OWNER_PIN;
      }
      writeJson(KEYS.CONFIG, next);
      if (!fromCloud && typeof GhwsFirebaseSync !== "undefined") {
        GhwsFirebaseSync.pushConfig(next);
      }
      return next;
    }

// ======================================================================
// PART E1: FIREBASE CLOUD FIRESTORE LIVE SYNC MODULE
// =====================================================================
const firebaseConfig = {
  apiKey: "AIzaSyDh9OlsuTKadBet1Y0yjAUly913N3UrQvg",
  authDomain: "ghws-app.firebaseapp.com",
  databaseURL: "https://ghws-app-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ghws-app",
  storageBucket: "ghws-app.firebasestorage.app",
  messagingSenderId: "905208329473",
  appId: "1:905208329473:web:d5caacaf5b93c02a16d700"
};
window.GHWS_FIREBASE_CONFIG = firebaseConfig;
window.firebaseConfig = firebaseConfig;

const GhwsFirebaseSync = (function () {
  let db = null;
  let isConnected = false;
  let statusLabel = "☁️ Connecting...";
  let unsubscribers = [];
  const pendingResendQueue = [];
  let lastWritePermissionError = false;
  let lastWriteError = "";
  const SECURITY_ADMIN_UID = "AahNFPV7ueOyKUV4a8mdfwaPmnz2";
  const AUTHORIZED_OWNER_EMAILS = ["guruhardwarestore@gmail.com", "rekeysaluja@gmail.com"];

  function isAuthorizedOwnerUser(user) {
    if (!user) return false;
    if (user.uid === SECURITY_ADMIN_UID) return true;
    const email = String(user.email || "").trim().toLowerCase();
    return Boolean(user.emailVerified && AUTHORIZED_OWNER_EMAILS.includes(email));
  }

  function updateReadStatusUi(isFromServer) {
    if (lastWritePermissionError) return;
    if (document.body.classList.contains("owner-mode") && typeof firebase !== "undefined" && firebase.auth) {
      const user = firebase.auth().currentUser;
      if (!isAuthorizedOwnerUser(user)) {
        const email = String((user && user.email) || "").trim().toLowerCase();
        if (user && AUTHORIZED_OWNER_EMAILS.includes(email) && !user.emailVerified) {
          updateStatusUi("☁️ Verify Email", false);
        } else {
          updateStatusUi("☁️ Auth Required", false);
        }
        return;
      }
    }
    updateStatusUi(isFromServer ? "☁️ Cloud Live" : "☁️ Syncing...", isFromServer);
  }

  function updateStatusUi(label, connected) {
    statusLabel = label;
    isConnected = connected;
    const pill = document.getElementById("firebaseCloudStatusPill");
    if (pill) {
      pill.textContent = label;
      pill.className = connected
        ? "text-[9px] font-black px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 shrink-0"
        : "text-[9px] font-black px-1.5 py-0.5 rounded bg-amber-950/90 border border-amber-500/50 text-amber-300 shrink-0";
    }
  }

  function queuePendingEnquiry(enqObj) {
    if (!enqObj || !enqObj.id) return;
    const existingIdx = pendingResendQueue.findIndex(item => item && item.id === enqObj.id);
    if (existingIdx >= 0) {
      pendingResendQueue[existingIdx] = enqObj;
    } else {
      pendingResendQueue.push(enqObj);
    }
  }

  function flushPendingEnquiryQueue() {
    while (pendingResendQueue.length > 0) {
      const nextEnq = pendingResendQueue.shift();
      pushEnquiry(nextEnq);
    }
  }

  function mergeEnquiriesLists(localList, cloudList) {
    const mergedMap = new Map();
    (Array.isArray(localList) ? localList : []).forEach(item => {
      if (item && item.id) mergedMap.set(item.id, item);
    });

    (Array.isArray(cloudList) ? cloudList : []).forEach(cloudVal => {
      if (!cloudVal || !cloudVal.id) return;
      const key = cloudVal.id;
      const localVal = mergedMap.get(key);
      if (!localVal) {
        mergedMap.set(key, cloudVal);
      } else {
        const localUpdated = Number(localVal._updatedTs || localVal._ts || 0);
        const cloudUpdated = Number(cloudVal._updatedTs || cloudVal._ts || 0);
        const base = cloudUpdated >= localUpdated
          ? Object.assign({}, localVal, cloudVal)
          : Object.assign({}, cloudVal, localVal);

        // Preserve finalized BILLED stage; otherwise respect the newer timestamp
        // so intentional resets (e.g. requestFreshQuoteForExpired -> PENDING) are never reverted.
        if (localVal.stage === "BILLED" || cloudVal.stage === "BILLED") {
          base.stage = "BILLED";
        } else if (cloudUpdated >= localUpdated && cloudVal.stage) {
          base.stage = cloudVal.stage;
        } else if (localVal.stage) {
          base.stage = localVal.stage;
        }

        base.utrRef = base.utrRef || localVal.utrRef || cloudVal.utrRef || "";
        base.paymentProofPhoto = base.paymentProofPhoto || localVal.paymentProofPhoto || cloudVal.paymentProofPhoto || "";
        base.tenRupeeNoteNo = base.tenRupeeNoteNo || localVal.tenRupeeNoteNo || cloudVal.tenRupeeNoteNo || "";
        base.tenRupeeNotePhoto = base.tenRupeeNotePhoto || localVal.tenRupeeNotePhoto || cloudVal.tenRupeeNotePhoto || "";
        base.ownerCollectedNotePhoto = base.ownerCollectedNotePhoto || localVal.ownerCollectedNotePhoto || cloudVal.ownerCollectedNotePhoto || "";
        base.receiverName = base.receiverName || localVal.receiverName || cloudVal.receiverName || "";
        base.receiverPhone = base.receiverPhone || localVal.receiverPhone || cloudVal.receiverPhone || "";
        base.dispatchTransportName = base.dispatchTransportName || localVal.dispatchTransportName || cloudVal.dispatchTransportName || "";
        base.dispatchLrNo = base.dispatchLrNo || localVal.dispatchLrNo || cloudVal.dispatchLrNo || "";
        base.dispatchReceiptPhoto = base.dispatchReceiptPhoto || localVal.dispatchReceiptPhoto || cloudVal.dispatchReceiptPhoto || "";
        base.bankAccountVerified = Boolean(localVal.bankAccountVerified || cloudVal.bankAccountVerified);
        base.tenRupeeNoteVerified = Boolean(localVal.tenRupeeNoteVerified || cloudVal.tenRupeeNoteVerified);
        base.deliveryDone = Boolean(localVal.deliveryDone || cloudVal.deliveryDone);
        base.loadedToBill = Boolean(localVal.loadedToBill || cloudVal.loadedToBill);
        base.customerSeenAt = base.customerSeenAt || cloudVal.customerSeenAt || localVal.customerSeenAt || "";

        if ((!base.items || base.items.length === 0) && Array.isArray(localVal.items) && localVal.items.length > 0) {
          base.items = localVal.items;
        }
        mergedMap.set(key, base);
      }
    });

    return Array.from(mergedMap.values()).sort((a, b) => (b._ts || 0) - (a._ts || 0));
  }

  let activeListenerUid = null;
  let listenerStarted = false;
  let refreshInFlight = false;
  let lastServerRefreshTs = 0;

  function init() {
    try {
      if (typeof firebase === "undefined" || !firebase.initializeApp) {
        updateStatusUi("☁️ Local Mode", false);
        return false;
      }
      if (!firebase.apps || firebase.apps.length === 0) {
        firebase.initializeApp(firebaseConfig);
      }
      db = firebase.firestore();

      if (firebase.auth) {
        firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
        firebase.auth().onAuthStateChanged((user) => {
          const nextUid = user ? user.uid : "";
          if (isAuthorizedOwnerUser(user)) {
            lastWritePermissionError = false;
            updateStatusUi("☁️ Syncing...", false);
            if (!listenerStarted || activeListenerUid !== nextUid) {
              activeListenerUid = nextUid;
              startLiveListeners();
            }
            flushPendingEnquiryQueue();
          } else if (user && AUTHORIZED_OWNER_EMAILS.includes(String(user.email || "").trim().toLowerCase())) {
            updateStatusUi("☁️ Verify Email", false);
            if (typeof user.reload === "function") {
              user.reload().then(() => {
                if (isAuthorizedOwnerUser(user) && typeof user.getIdToken === "function") {
                  return user.getIdToken(true).then(() => {
                    lastWritePermissionError = false;
                    updateStatusUi("☁️ Syncing...", false);
                    flushPendingEnquiryQueue();
                  });
                }
              }).catch(() => {});
            }
          } else if (document.body.classList.contains("owner-mode")) {
            updateStatusUi("☁️ Auth Required", false);
          }
        });
      }

      updateStatusUi("☁️ Connecting...", false);
      startLiveListeners();
      return true;
    } catch (err) {
      console.error("[GHWS] init failed:", err);
      updateStatusUi("☁️ Local Mode", false);
      return false;
    }
  }

  function startLiveListeners() {
    if (!db) return;
    listenerStarted = true;
    unsubscribers.forEach(u => { try { u(); } catch (e) {} });
    unsubscribers = [];

    const unsubEnq = db.collection("ghws_enquiries").onSnapshot(
      (snap) => {
        const isFromServer = !snap.metadata || !snap.metadata.fromCache;
        updateReadStatusUi(isFromServer);

        const cloudList = [];
        snap.forEach(doc => {
          const data = doc.data();
          if (data && data.id) cloudList.push(data);
        });

        const localList = getEnquiriesList();
        const merged = mergeEnquiriesLists(localList, cloudList);

        if (merged.length > 0 || (snap.docChanges && snap.docChanges().length > 0)) {
          persistEnquiriesCache(merged);
          updateEnquiryBadges();
          updateCustomerEstimateBadges();
          if (activeBottomNav === "enquiries") renderEnquiriesPage();
          if (activeBottomNav === "estimates") {
            if (!(typeof window.isUserEditingCustomerPaymentForm === "function" && window.isUserEditingCustomerPaymentForm())) {
              renderCustomerEstimatesPage(true);
            }
            if (currentSession && currentSession.role === "customer") {
              const deliveredNow = cloudList.find(
                e => isSamePhone10(e.customerPhone, currentSession.phone) && e.deliveryDone && e.deliveryDoneMessage
              );
              if (deliveredNow) {
                showToast(`✅ Delivery Done for ${deliveredNow.id}!`, "🚚");
              }
            }
          }
        }
      },
      (err) => {
        console.error("[GHWS] Enquiries listener error:", err && err.code, err && err.message);
        updateStatusUi("☁️ " + ((err && err.code) || "Local Mode"), false);
      }
    );
    unsubscribers.push(unsubEnq);

    const unsubCust = db.collection("ghws_customers").onSnapshot(
      (snap) => {
        const custList = [];
        const blockedList = [];
        const verifiedList = [];
        snap.forEach(doc => {
          const d = doc.data();
          if (!d || !d.phone) return;
          if (d.blocked) blockedList.push(d.phone);
          if (d.verified && !d.blocked) verifiedList.push(d.phone);
          if (d.name && d.name !== "Blocked Number") {
            custList.push({
              phone: d.phone,
              name: d.name,
              firstLogin: d.firstLogin || "",
              lastLogin: d.lastLogin || "",
              loginCount: d.loginCount || 1,
              verified: Boolean(d.verified && !d.blocked),
              deviceId: d.deviceId || ""
            });
          }
        });
        if (snap.size > 0) {
          writeJson(KEYS.CUSTOMERS, custList);
          writeJson(KEYS.BLOCKED, blockedList);
          writeJson(KEYS.VERIFIED, verifiedList);
          updateSettingsCustomerBadge();
          const settingsModal = document.getElementById("ownerSettingsModal");
          if (settingsModal && !settingsModal.classList.contains("hidden")) {
            window.renderSettingsCustomersList();
          }
          if (activeBottomNav === "enquiries") renderEnquiriesPage();
          const isCustomerBlocked = blockedList.some(p => isSamePhone10(p, currentSession && currentSession.phone));
          if (currentSession && currentSession.role === "customer" && isCustomerBlocked) {
            showToast("Access denied", "🚫");
            window.logoutSession();
          }
        }
      },
      () => {}
    );
    unsubscribers.push(unsubCust);

    const unsubBills = db.collection("ghws_bills").onSnapshot(
      (snap) => {
        const localBills = getSavedBillsList();
        const billMap = new Map();
        localBills.forEach(b => { if (b && b.id) billMap.set(b.id, b); });
        const cloudIds = new Set();
        snap.forEach(doc => {
          const d = doc.data();
          if (d && d.id) {
            cloudIds.add(d.id);
            const prev = billMap.get(d.id) || {};
            billMap.set(d.id, Object.assign({}, prev, d));
          }
        });
        localBills.forEach(b => {
          if (b && b.id && !cloudIds.has(b.id)) pushBill(b);
        });
        if (billMap.size > 0) {
          const bills = Array.from(billMap.values()).sort((a, b) => (b._ts || 0) - (a._ts || 0));
          writeJson(KEYS.BILLS, bills);
          if (activeBottomNav === "cart" && document.body.classList.contains("owner-mode")) {
            renderSavedBillsHistory();
          }
        }
      },
      () => {}
    );
    unsubscribers.push(unsubBills);

    const unsubCfg = db.collection("ghws_meta").doc("config").onSnapshot(
      (doc) => {
        if (doc.exists) {
          const remote = doc.data() || {};
          saveAppConfig(remote, true);
        }
      },
      () => {}
    );
    unsubscribers.push(unsubCfg);
  }

  function pushEnquirySafe(enqObj) {
    if (!enqObj || !enqObj.id) return Promise.resolve(false);
    if (typeof firebase !== "undefined" && firebase.auth) {
      const user = firebase.auth().currentUser;
      if (document.body.classList.contains("owner-mode") && !isAuthorizedOwnerUser(user)) {
        const reason = !user
          ? "No Firebase Owner login active on this device. Tap 'Re-login Owner' below and sign in with PIN + Email/Password."
          : `Signed in as ${user.email || user.uid} (emailVerified=${Boolean(user.emailVerified)}). Verify this email or sign in with rekeysaluja@gmail.com.`;
        lastWriteError = reason;
        queuePendingEnquiry(enqObj);
        updateStatusUi(!user ? "☁️ Auth Required" : "☁️ Verify Email", false);
        if (typeof showToast === "function") {
          showToast(reason, "⏳");
        }
        return Promise.resolve(false);
      }
    }
    return pushEnquiry(enqObj);
  }

  function pushEnquiry(enqObj, isRetry = false) {
    if (!db || !enqObj || !enqObj.id) {
      lastWriteError = "Database not ready or Enquiry ID missing.";
      console.error("[GHWS] pushEnquiry skipped: db or id missing", { hasDb: !!db, enqObj });
      return Promise.resolve(false);
    }
    const normalizedCustomerPhone = enqObj.customerPhone
      ? (normalizePhone10(enqObj.customerPhone) || String(enqObj.customerPhone).trim())
      : "";
    const leanItems = Array.isArray(enqObj.items)
      ? enqObj.items.map(it => {
          if (!it || typeof it !== "object") return it;
          const photo = typeof it.photo === "string" && it.photo.startsWith("data:") ? "" : (it.photo || "");
          return Object.assign({}, it, { photo });
        })
      : enqObj.items;
    const payload = Object.assign({}, enqObj, {
      customerPhone: normalizedCustomerPhone,
      items: leanItems,
      _ts: enqObj._ts || Date.now(),
      _updatedTs: enqObj._updatedTs || Date.now()
    });

    return db.collection("ghws_enquiries").doc(enqObj.id).set(payload, { merge: true })
      .then(() => {
        console.log("[GHWS] Enquiry saved to Firestore:", enqObj.id);
        lastWritePermissionError = false;
        lastWriteError = "";
        updateStatusUi("☁️ Cloud Live", true);
        return true;
      })
      .catch(async (err) => {
        const code = (err && err.code) || "";
        console.error("[GHWS] pushEnquiry failed:", enqObj.id, code, err && err.message);

        // If a stale ID token caused permission-denied (e.g. just after email verification),
        // refresh the token once and retry immediately.
        if (!isRetry && code === "permission-denied" && typeof firebase !== "undefined" && firebase.auth) {
          const user = firebase.auth().currentUser;
          if (user) {
            try {
              if (typeof user.reload === "function") await user.reload();
              if (typeof user.getIdToken === "function") await user.getIdToken(true);
              return await pushEnquiry(enqObj, true);
            } catch (refreshErr) {
              console.warn("[GHWS] Token refresh retry failed:", refreshErr);
            }
          }
        }

        if (code === "permission-denied") {
          lastWritePermissionError = true;
          const curUser = (typeof firebase !== "undefined" && firebase.auth) ? firebase.auth().currentUser : null;
          const detail = curUser
            ? `${curUser.email || curUser.uid} (verified=${Boolean(curUser.emailVerified)})`
            : "no Firebase login";
          lastWriteError = `Firestore permission-denied for ${detail}. Tap 'Re-login Owner' below and verify email if needed.`;
          updateStatusUi("☁️ Permission Denied", false);
          if (typeof showToast === "function") {
            showToast(`Cloud save denied (${detail}).`, "⚠️");
          }
          return false;
        }

        lastWriteError = `Cloud save error: ${code || (err && err.message) || "unknown error"}`;
        updateStatusUi("☁️ Write Failed: " + (code || "error"), false);
        if (typeof showToast === "function") {
          showToast(lastWriteError, "⚠️");
        }

        const fallbackPayload = Object.assign({}, payload);
        ["paymentProofPhoto", "tenRupeeNotePhoto", "ownerCollectedNotePhoto", "dispatchReceiptPhoto"].forEach(field => {
          if (typeof fallbackPayload[field] === "string" && fallbackPayload[field].length > 250000) {
            fallbackPayload[field] = fallbackPayload[field].slice(0, 120) + "...[LOCAL_HD]";
          }
        });

        return db.collection("ghws_enquiries").doc(enqObj.id).set(fallbackPayload, { merge: true })
          .then(() => {
            lastWritePermissionError = false;
            updateStatusUi("☁️ Cloud Live", true);
            return true;
          })
          .catch((err2) => {
            console.error("[GHWS] pushEnquiry fallback failed:", enqObj.id, err2 && err2.code, err2 && err2.message);
            return false;
          });
      });
  }

  function pushAllEnquiries(list) {
    if (!db || !Array.isArray(list)) return;
    list.forEach((enq, i) => {
      if (enq && enq.id) {
        const payload = Object.assign({}, enq, { _ts: enq._ts || (Date.now() - i) });
        db.collection("ghws_enquiries").doc(enq.id).set(payload, { merge: true }).catch(() => {});
      }
    });
  }

  function pushCustomerRecord(custObj, isBlocked = false, isVerified = false) {
    if (!db || !custObj || !custObj.phone) return;
    db.collection("ghws_customers").doc(custObj.phone).set({
      phone: custObj.phone,
      name: custObj.name || "Customer",
      firstLogin: custObj.firstLogin || "",
      lastLogin: custObj.lastLogin || "",
      loginCount: custObj.loginCount || 1,
      blocked: Boolean(isBlocked),
      verified: Boolean(isVerified && !isBlocked),
      deviceId: custObj.deviceId || ""
    }, { merge: true }).catch(() => {});
  }

  function pushCustomerStatus(phone, { blocked, verified }) {
    if (!db || !phone) return;
    const patch = { phone: phone };
    if (blocked !== undefined) patch.blocked = Boolean(blocked);
    if (verified !== undefined) patch.verified = Boolean(verified);
    db.collection("ghws_customers").doc(phone).set(patch, { merge: true }).catch(() => {});
  }

  function pushBill(billObj) {
    if (!db || !billObj || !billObj.id) return;
    const payload = Object.assign({}, billObj, { _ts: billObj._ts || Date.now() });
    db.collection("ghws_bills").doc(billObj.id).set(payload, { merge: true }).catch(() => {});
  }

  function pushConfig(cfgObj) {
    if (!db || !cfgObj) return;
    const safeCfg = Object.assign({}, cfgObj);
    delete safeCfg.ownerPin;
    db.collection("ghws_meta").doc("config").set(safeCfg, { merge: true }).catch(() => {});
  }

  function syncAllLocalToCloud() {
    if (!db) return false;
    pushAllEnquiries(getEnquiriesList());
    const blocked = getBlockedList();
    const verified = getVerifiedList();
    getCustomersList().forEach(c => pushCustomerRecord(c, blocked.includes(c.phone), verified.includes(c.phone)));
    blocked.forEach(p => pushCustomerStatus(p, { blocked: true, verified: false }));
    getSavedBillsList().forEach(b => pushBill(b));
    pushConfig(getAppConfig());
    return true;
  }

  function refreshEnquiriesFromServer(force = false) {
    if (!db) return;
    const now = Date.now();
    if (refreshInFlight) return;
    if (!force && now - lastServerRefreshTs < 10000) return;
    refreshInFlight = true;
    lastServerRefreshTs = now;
    db.collection("ghws_enquiries").get({ source: "server" }).then((snap) => {
      const cloudList = [];
      snap.forEach((doc) => {
        const d = doc.data();
        if (d && d.id) cloudList.push(d);
      });
      if (cloudList.length > 0) {
        const merged = mergeEnquiriesLists(getEnquiriesList(), cloudList);
        persistEnquiriesCache(merged);
        updateEnquiryBadges();
        updateCustomerEstimateBadges();
        if (activeBottomNav === "enquiries") renderEnquiriesPage();
        if (activeBottomNav === "estimates") {
          if (!(typeof window.isUserEditingCustomerPaymentForm === "function" && window.isUserEditingCustomerPaymentForm())) {
            renderCustomerEstimatesPage(true);
          }
        }
      }
      updateReadStatusUi(true);
    }).catch((err) => {
      console.warn("[GHWS] refreshEnquiriesFromServer failed:", err && err.code, err && err.message);
    }).finally(() => {
      refreshInFlight = false;
    });
  }

  return {
    init,
    pushEnquiry,
    pushEnquirySafe,
    pushAllEnquiries,
    pushCustomerRecord,
    pushCustomerStatus,
    pushBill,
    pushConfig,
    syncAllLocalToCloud,
    refreshEnquiriesFromServer,
    getLastError: () => lastWriteError,
    getStatus: () => ({ isConnected, statusLabel })
  };
})();

window.manualPushLocalToFirebase = function () {
      const ok = GhwsFirebaseSync.syncAllLocalToCloud();
      if (ok) {
        showToast("All Enquiries, Customers, Bills & Config synced to Firebase Cloud!", "☁️");
      } else {
        showToast("Cloud offline — saved safely in local storage.", "⚠️");
      }
    };

    function getCustomersList() {
      return readJson(KEYS.CUSTOMERS, null) || readJson("ghws_v17_customers", null) || readJson("ghws_v16_customers", null) || readJson("ghws_v15_customers", null) || readJson("ghws_v13_customers", []);
    }
    function getBlockedList() {
      return readJson(KEYS.BLOCKED, null) || readJson("ghws_v17_blocked", null) || readJson("ghws_v16_blocked", null) || readJson("ghws_v15_blocked", null) || readJson("ghws_v13_blocked", []);
    }
    function getVerifiedList() {
      return readJson(KEYS.VERIFIED, []);
    }
    function normalizePhone10(val) {
      const digits = String(val || "").replace(/\D/g, "");
      return digits.length > 10 ? digits.slice(-10) : digits;
    }
    function generateUniqueGhwsId(prefix) {
      const ts = Date.now().toString(36).toUpperCase();
      const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
      return `${prefix}-${ts}-${rand}`;
    }
    function isCustomerVerifiedPhone(phone) {
      const clean = normalizePhone10(phone);
      if (!clean) return false;
      const verified = getVerifiedList().map(p => normalizePhone10(p));
      const blocked = getBlockedList().map(p => normalizePhone10(p));
      return verified.includes(clean) && !blocked.includes(clean);
    }

    let inMemoryEnquiries = null;

    function makeLeanEnquiriesForStorage(list) {
      if (!Array.isArray(list)) return [];
      return list.map(enq => {
        if (!enq || typeof enq !== "object") return enq;
        const copy = Object.assign({}, enq);
        ["paymentProofPhoto", "tenRupeeNotePhoto", "ownerCollectedNotePhoto", "dispatchReceiptPhoto"].forEach(field => {
          if (typeof copy[field] === "string" && copy[field].startsWith("data:")) {
            copy[field] = "";
          }
        });
        if (Array.isArray(copy.items)) {
          copy.items = copy.items.map(it => {
            if (!it || typeof it !== "object") return it;
            if (typeof it.photo === "string" && it.photo.startsWith("data:")) {
              return Object.assign({}, it, { photo: "" });
            }
            return it;
          });
        }
        return copy;
      });
    }

    function persistEnquiriesCache(list) {
      const safeList = Array.isArray(list) ? list : [];
      inMemoryEnquiries = safeList;
      // Remove duplicate legacy keys first to reclaim up to several MB of localStorage quota.
      try {
        [
          "ghws_v17_enquiries",
          "ghws_v16_enquiries",
          "ghws_v15_enquiries",
          "ghws_v13_enquiries",
          "ghws_v17_products_cache",
          "ghws_v16_products_cache",
          "ghws_v15_products_cache",
          "ghws_v13_products_cache"
        ].forEach(k => localStorage.removeItem(k));
      } catch (e) {}
      const lean = makeLeanEnquiriesForStorage(safeList);
      writeJson(KEYS.ENQUIRIES, lean);
    }

    function invalidateEnquiriesMemoryCache() {
      inMemoryEnquiries = null;
    }

    function getEnquiriesList() {
      if (Array.isArray(inMemoryEnquiries)) return inMemoryEnquiries;
      const primary = readJson(KEYS.ENQUIRIES, null);
      if (Array.isArray(primary)) {
        inMemoryEnquiries = primary;
        return inMemoryEnquiries;
      }
      const legacy = readJson("ghws_v17_enquiries", null) || readJson("ghws_v16_enquiries", null) || readJson("ghws_v15_enquiries", null) || readJson("ghws_v13_enquiries", []);
      const resolved = Array.isArray(legacy) ? legacy : [];
      if (resolved.length > 0) {
        persistEnquiriesCache(resolved);
      } else {
        inMemoryEnquiries = resolved;
      }
      return inMemoryEnquiries;
    }
    function isSamePhone10(a, b) {
      const pa = normalizePhone10(a);
      const pb = normalizePhone10(b);
      return Boolean(pa && pb && pa === pb);
    }
    function saveEnquiriesList(list, changedEnqId = "") {
      const nowEpoch = Date.now();
      if (changedEnqId) {
        const idx = list.findIndex(e => e.id === changedEnqId);
        if (idx >= 0) list[idx]._updatedTs = nowEpoch;
      }
      persistEnquiriesCache(list);
      let writePromise = Promise.resolve(true);
      if (changedEnqId) {
        const target = list.find(e => e.id === changedEnqId);
        if (target) writePromise = GhwsFirebaseSync.pushEnquirySafe(target);
      } else {
        GhwsFirebaseSync.pushAllEnquiries(list);
      }
      updateEnquiryBadges();
      updateCustomerEstimateBadges();
      return writePromise;
    }
    function getSavedBillsList() {
      return readJson(KEYS.BILLS, null) || readJson("ghws_v17_bills", null) || readJson("ghws_v16_bills", null) || readJson("ghws_v15_bills", null) || readJson("ghws_v13_bills", []);
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function escapeAttr(str) {
      return escapeHtml(str).replace(/'/g, "&#39;");
    }

    let toastTimeoutId = null;
    function showToast(msg, emoji = "ℹ️") {
      const el = document.getElementById("globalToast");
      if (!el) return;
      document.getElementById("toastEmoji").textContent = emoji;
      document.getElementById("toastText").textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(toastTimeoutId);
      toastTimeoutId = setTimeout(() => el.classList.add("hidden"), 3400);
    }

    function normalizeItemNo(val) {
      let s = String(val || "")
        .replace(/[\u00A0\u2000-\u200D\uFEFF\s]+/g, "")
        .replace(/^#+/, "")
        .toUpperCase();
      if (/^\d+\.0+$/.test(s)) {
        s = s.replace(/\.0+$/, "");
      }
      return s;
    }

    function normalizeTenRupeeNote(val) {
      return String(val || "")
        .replace(/[\u00A0\u2000-\u200D\uFEFF\s\-_]+/g, "")
        .toUpperCase();
    }

    function formatTenRupeeNoteDisplay(val) {
      const clean = normalizeTenRupeeNote(val);
      if (!clean) return "";
      const m = clean.match(/^([0-9]{2}[A-Z])([0-9]{6})$/);
      if (m) return `${m[1]} ${m[2]}`;
      return clean;
    }

    function itemNoPhotoKey(itemNo) {
      const norm = normalizeItemNo(itemNo);
      return norm ? `itemno:${norm}` : "";
    }

    function sanitizeCleanDescription(desc, name) {
      const d = String(desc || "").trim();
      if (!d) return "";
      const lower = d.toLowerCase().replace(/\s+/g, " ");
      if (
        lower.startsWith("=") ||
        lower.includes("image(") ||
        lower.includes("encodeurl(") ||
        lower.includes("api.qrserver.com") ||
        lower.startsWith("http://") ||
        lower.startsWith("https://") ||
        /^(fill\s+d[ei]scription|add\s+description|enter\s+description|description\s+here|n\/?a|-+|none|null|tbd)$/.test(lower)
      ) {
        return "";
      }
      if (name && lower === String(name).trim().toLowerCase().replace(/\s+/g, " ")) return "";
      return d;
    }

    function cleanDisplayBrand(brand) {
      const b = String(brand || "").replace(/\s+/g, " ").trim();
      if (!b) return "";
      const upper = b.toUpperCase();
      if (["FILL BRAND", "BRAND", "OTHER", "OTHERS", "N/A", "NA", "-", "--", "NONE", "NULL", "TBD"].includes(upper)) {
        return "";
      }
      return b;
    }

    function cleanDisplayTitle(title) {
      let s = String(title || "").replace(/\s+/g, " ").trim();
      if (!s) return "";
      // Turn dimension asterisks like 8*50 or 20MM * 70 into crisp multiplication sign
      s = s.replace(/(\d\s*(?:mm|cm|m|inch|in|kg|g|ft)?)\s*\*\s*(\d)/gi, "$1×$2");
      s = s.replace(/(\d)\s*\*\s*(\d)/g, "$1×$2");
      // Remove stray trailing or standalone markdown asterisks from sheet typos
      s = s.replace(/\s*\*+\s*$/g, "").replace(/\s+\*+\s+/g, " ").replace(/\*+/g, "");
      return s.replace(/\s+/g, " ").trim();
    }

    function sanitizeWaText(val) {
      return cleanDisplayTitle(val)
        .replace(/[_~`]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }




    // =====================================================================
    // PART E2: 4-STATE SMART STOCK PARSER (IN STOCK / LOW STOCK / OUT OF STOCK / ON THE WAY)
    // =====================================================================
    const LOW_STOCK_THRESHOLD = 5;

    function parseStockStatusValue(rawCell) {
      if (rawCell === undefined || rawCell === null) {
        return { state: "on_the_way", qty: null, raw: "" };
      }
      const cleaned = String(rawCell)
        .replace(/[\u00A0\u2000-\u200D\uFEFF]+/g, " ")
        .trim();

      if (
        cleaned === "" ||
        cleaned === "-" ||
        cleaned === "—" ||
        cleaned === "–" ||
        /^(na|n\/a|null|nil|blank|on\s*the\s*way|in\s*transit|transit|coming\s*soon)$/i.test(cleaned)
      ) {
        return { state: "on_the_way", qty: null, raw: cleaned };
      }

      const numMatch = cleaned.match(/-?\d+(?:\.\d+)?/);
      if (numMatch) {
        const num = parseFloat(numMatch[0]);
        if (!isNaN(num)) {
          if (num <= 0) {
            return { state: "zero", qty: 0, raw: cleaned };
          }
          if (num <= LOW_STOCK_THRESHOLD) {
            return { state: "low_stock", qty: num, raw: cleaned };
          }
          return { state: "in_stock", qty: num, raw: cleaned };
        }
      }

      if (/out\s*of\s*stock|no\s*stock/i.test(cleaned)) {
        return { state: "zero", qty: 0, raw: cleaned };
      }
      if (/low\s*stock/i.test(cleaned)) {
        return { state: "low_stock", qty: 3, raw: cleaned };
      }
      if (/in\s*stock|available/i.test(cleaned)) {
        return { state: "in_stock", qty: 10, raw: cleaned };
      }

      return { state: "on_the_way", qty: null, raw: "" };
    }

    function getProductStockState(p) {
      if (p && p.stockRaw !== undefined && String(p.stockRaw).trim() !== "") {
        return parseStockStatusValue(p.stockRaw);
      }
      if (p && (p.s === null || p.s === undefined || p.s === "")) {
        return { state: "on_the_way", qty: null, raw: "" };
      }
      const n = Number(p.s);
      if (isNaN(n)) return { state: "on_the_way", qty: null, raw: "" };
      if (n <= 0) return { state: "zero", qty: 0, raw: "0" };
      if (n <= LOW_STOCK_THRESHOLD) return { state: "low_stock", qty: n, raw: String(n) };
      return { state: "in_stock", qty: n, raw: String(n) };
    }

    function getStoreGeneralWhatsAppUrl() {
      const custName = (currentSession && currentSession.name && currentSession.name !== "Customer")
        ? currentSession.name
        : "Customer";
      const custPhone = currentSession && currentSession.phone ? ` (+91 ${normalizePhone10(currentSession.phone) || currentSession.phone})` : "";
      const msg = [
        "Hello Guru Hardware Store,",
        "",
        "I have a query about hardware items & availability.",
        "",
        "──────────────",
        `From : ${custName}${custPhone}`
      ].join("\n");
      return `https://wa.me/${OWNER_WHATSAPP_WA}?text=${encodeURIComponent(msg)}`;
    }

    window.prepareStoreWhatsAppLink = function (anchorEl) {
      if (anchorEl) {
        anchorEl.href = getStoreGeneralWhatsAppUrl();
      }
      return true;
    };
