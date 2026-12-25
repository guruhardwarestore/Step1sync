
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
