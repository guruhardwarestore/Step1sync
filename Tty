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
