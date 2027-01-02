
    // =====================================================================
    // PART I: CATALOGUE FILTERING & RENDERING (4-STATE SMART STOCK + OPTION A VIDEO BADGE)
    // =====================================================================
    function getCartItemQuantityForProduct(p) {
      if (!p) return 0;
      const found = cart.find(item => item.id === p.id && item.name === p.n);
      return found ? (Number(found.qty) || 0) : 0;
    }

    function normalizeFilterToken(val) {
      return String(val || "").replace(/\s+/g, " ").trim().toUpperCase();
    }

    window.syncHeaderPadding = function () {
      const header = document.getElementById("fixedTopHeader");
      const main = document.getElementById("middleScrollWorkspace");
      if (!header || !main) return;
      const h = Math.ceil(header.getBoundingClientRect().height);
      if (h > 0) {
        main.style.paddingTop = `${h + 12}px`;
      }
    };

    function populateFilterDropdowns() {
      const catMap = new Map();
      const brandMap = new Map();
      PRODUCTS.forEach(p => {
        if (p.c) {
          const norm = normalizeFilterToken(p.c);
          if (norm && !catMap.has(norm)) catMap.set(norm, String(p.c).replace(/\s+/g, " ").trim());
        }
        if (p.b) {
          const norm = normalizeFilterToken(p.b);
          if (norm && !brandMap.has(norm)) brandMap.set(norm, String(p.b).replace(/\s+/g, " ").trim());
        }
      });

      const catSel = document.getElementById("selectCategoryFilter");
      const prevCat = catSel.value;
      catSel.innerHTML = `<option value="ALL">All Head / Cat (${catMap.size})</option>`;
      Array.from(catMap.entries()).sort((a, b) => a[0].localeCompare(b[0])).forEach(([norm, label]) => {
        const opt = document.createElement("option");
        opt.value = norm;
        opt.textContent = label;
        catSel.appendChild(opt);
      });
      if (catMap.has(prevCat)) catSel.value = prevCat;

      const brandSel = document.getElementById("selectBrandFilter");
      const prevBrand = brandSel.value;
      brandSel.innerHTML = `<option value="ALL">All Brands (${brandMap.size})</option>`;
      Array.from(brandMap.entries()).sort((a, b) => a[0].localeCompare(b[0])).forEach(([norm, label]) => {
        const opt = document.createElement("option");
        opt.value = norm;
        opt.textContent = label;
        brandSel.appendChild(opt);
      });
      if (brandMap.has(prevBrand)) brandSel.value = prevBrand;
    }

    window.toggleFilterDrawer = function () {
      document.getElementById("filterDrawerPanel").classList.toggle("hidden");
      window.syncHeaderPadding();
    };

    window.resetAllFilters = function () {
      document.getElementById("catalogueSearchInput").value = "";
      document.getElementById("selectCategoryFilter").value = "ALL";
      document.getElementById("selectBrandFilter").value = "ALL";
      const stockSel = document.getElementById("selectStockFilter");
      if (stockSel) stockSel.value = "ALL";
      document.getElementById("selectPhotoFilter").value = "ALL";
      visibleLimit = 60;
      window.onCatalogueFilterChange();
      showToast("Filters reset.", "🔄");
    };

    window.toggleCardDensity = function () {
      if (photoGalleryMode === "large") {
        photoGalleryMode = "grid";
      } else if (photoGalleryMode === "grid") {
        photoGalleryMode = "compact";
      } else {
        photoGalleryMode = "large";
      }
      document.body.classList.toggle("photo-grid-mode", photoGalleryMode === "grid");
      document.body.classList.toggle("compact-cards", photoGalleryMode === "compact");
      const label = photoGalleryMode === "grid"
        ? "Photo Grid"
        : photoGalleryMode === "compact"
          ? "Compact Photo"
          : "Large Photo";
      document.getElementById("cardViewModeTag").textContent = label;
    };

    window.toggleOwnerMarginVisibility = function () {
      showOwnerDisplayCard = !showOwnerDisplayCard;
      document.getElementById("btnToggleOwnerProfit").textContent = showOwnerDisplayCard ? "🙈 Hide Display Card" : "👁️ Show Display Card";
      renderCatalogueGrid();
    };

    window.onCatalogueFilterChange = function () {
      const q = document.getElementById("catalogueSearchInput").value.trim().toLowerCase();
      document.getElementById("btnClearSearchText").classList.toggle("hidden", !q);

      const cat = document.getElementById("selectCategoryFilter").value;
      const brand = document.getElementById("selectBrandFilter").value;
      const stock = document.getElementById("selectStockFilter")?.value || "ALL";
      const photo = document.getElementById("selectPhotoFilter").value;

      const hasFilter = cat !== "ALL" || brand !== "ALL" || stock !== "ALL" || photo !== "ALL";
      document.getElementById("filterActiveIndicator").classList.toggle("hidden", !hasFilter);

      visibleLimit = 60;
      renderCatalogueGrid();
    };

    window.loadMoreProducts = function () {
      visibleLimit += 60;
      renderCatalogueGrid();
    };

    function applyLightboxTransform() {
      const img = document.getElementById("qrFullPreviewImg");
      if (img) {
        img.style.transform = `scale(${lightboxScale})`;
      }
    }

    window.zoomLightboxPhoto = function (delta) {
      lightboxScale = Math.min(3.5, Math.max(1, Number((lightboxScale + delta).toFixed(2))));
      applyLightboxTransform();
    };

    window.toggleLightboxDoubleTapZoom = function () {
      lightboxScale = lightboxScale > 1 ? 1 : 2.1;
      applyLightboxTransform();
    };

    const GHWS_DIV_DARK = "━━━━━━━━━━━━━━";
    const GHWS_DIV_LIGHT = "──────────────";
    const GHWS_STORE_LINKS = {
      app: "https://guruhardwarestore.github.io/Step1sync/",
      channel: "https://whatsapp.com/channel/0029VaIBqCs6BIEovCoMIY2w",
      youtube: "https://youtube.com/@guruhardwarestore",
      facebook: "https://www.facebook.com/share/1F9ycdonmQ/",
      instagram: "https://www.instagram.com/guru_hardware_store",
      catalogue: "https://wa.me/c/919430193770",
      maps: "https://maps.app.goo.gl/EyGaHwM16yP9JYBq9",
      helpline: "+91 9430193770"
    };

    function buildStoreFollowLinksLines(subtitle = "") {
      const lines = ["*FOLLOW & VISIT US*"];
      if (subtitle) lines.push(subtitle);
      lines.push(
        "",
        `📢 Channel: ${GHWS_STORE_LINKS.channel}`,
        "",
        `▶️ YouTube: ${GHWS_STORE_LINKS.youtube}`,
        "",
        `📘 Facebook: ${GHWS_STORE_LINKS.facebook}`,
        "",
        `📸 Instagram: ${GHWS_STORE_LINKS.instagram}`,
        "",
        `🛍️ Catalogue: ${GHWS_STORE_LINKS.catalogue}`,
        "",
        `📍 Location: ${GHWS_STORE_LINKS.maps}`
      );
      return lines;
    }

    function buildStoreCompactLinksLines() {
      return [
        `📢 Channel: ${GHWS_STORE_LINKS.channel}`,
        "",
        `📍 Location: ${GHWS_STORE_LINKS.maps}`
      ];
    }

    function dataUrlToShareFile(dataUrl, filename) {
      const parts = String(dataUrl || "").split(",");
      if (parts.length < 2) return null;
      const mimeMatch = parts[0].match(/data:([^;]+);/);
      const mime = (mimeMatch && mimeMatch[1]) || "image/jpeg";
      const bin = atob(parts[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new File([bytes], filename, { type: mime });
    }

    const GHWS_PENDING_ITEM_KEY = "ghws_pending_deep_link_item_v1";
    let pendingDeepLinkItemId = "";
    let deepLinkNotFoundNotified = false;

    function buildProductDeepLinkUrl(itemId) {
      const raw = String(itemId || "").trim();
      if (!raw) return GHWS_STORE_LINKS.app;
      return `${GHWS_STORE_LINKS.app}?item=${encodeURIComponent(raw)}`;
    }

    function capturePendingDeepLinkFromUrl() {
      try {
        const params = new URLSearchParams(window.location.search || "");
        const fromUrl = String(params.get("item") || "").trim();
        if (fromUrl) {
          pendingDeepLinkItemId = fromUrl;
          deepLinkNotFoundNotified = false;
          try { sessionStorage.setItem(GHWS_PENDING_ITEM_KEY, fromUrl); } catch (e) {}
          return fromUrl;
        }
        if (!pendingDeepLinkItemId) {
          try {
            const stored = String(sessionStorage.getItem(GHWS_PENDING_ITEM_KEY) || "").trim();
            if (stored) pendingDeepLinkItemId = stored;
          } catch (e) {}
        }
      } catch (e) {}
      return pendingDeepLinkItemId;
    }

    function clearPendingDeepLinkState() {
      pendingDeepLinkItemId = "";
      deepLinkNotFoundNotified = false;
      try { sessionStorage.removeItem(GHWS_PENDING_ITEM_KEY); } catch (e) {}
      try {
        if (window.location && window.location.search && window.history && window.history.replaceState) {
          const url = new URL(window.location.href);
          if (url.searchParams.has("item")) {
            url.searchParams.delete("item");
            const nextQuery = url.searchParams.toString();
            const cleanUrl = `${url.pathname}${nextQuery ? "?" + nextQuery : ""}${url.hash || ""}`;
            window.history.replaceState({}, document.title || "", cleanUrl);
          }
        }
      } catch (e) {}
    }

    window.applyPendingProductDeepLink = function (fromSync = false) {
      const targetRaw = String(pendingDeepLinkItemId || capturePendingDeepLinkFromUrl() || "").trim();
      if (!targetRaw) return false;
      if (typeof currentSession === "undefined" || !currentSession) return false;
      if (!Array.isArray(PRODUCTS) || PRODUCTS.length === 0) return false;

      const targetNorm = typeof normalizeItemNo === "function"
        ? normalizeItemNo(targetRaw)
        : targetRaw.replace(/^#+/, "").replace(/\s+/g, "").toUpperCase();
      const targetUpper = targetRaw.toUpperCase();

      const matchedProduct = PRODUCTS.find(p => {
        if (!p) return false;
        const pidRaw = String(p.id || "").trim();
        const pidNorm = typeof normalizeItemNo === "function"
          ? normalizeItemNo(pidRaw)
          : pidRaw.replace(/^#+/, "").replace(/\s+/g, "").toUpperCase();
        return (targetNorm && pidNorm === targetNorm) || pidRaw.toUpperCase() === targetUpper;
      });

      if (!matchedProduct) {
        if ((typeof isShowingSamplePreview === "undefined" || !isShowingSamplePreview) && fromSync && !deepLinkNotFoundNotified) {
          deepLinkNotFoundNotified = true;
          clearPendingDeepLinkState();
          showToast(`Item #${targetRaw} not found in catalogue yet.`, "🔍");
        }
        return false;
      }

      clearPendingDeepLinkState();

      if (typeof window.switchBottomNav === "function") {
        window.switchBottomNav("catalogue");
      }

      const catSel = document.getElementById("selectCategoryFilter");
      const brandSel = document.getElementById("selectBrandFilter");
      const stockSel = document.getElementById("selectStockFilter");
      const photoSel = document.getElementById("selectPhotoFilter");
      const searchEl = document.getElementById("catalogueSearchInput");
      const clearBtn = document.getElementById("btnClearSearchText");
      const filterDot = document.getElementById("filterActiveIndicator");

      if (catSel) catSel.value = "ALL";
      if (brandSel) brandSel.value = "ALL";
      if (stockSel) stockSel.value = "ALL";
      if (photoSel) photoSel.value = "ALL";
      if (searchEl) searchEl.value = String(matchedProduct.id || targetRaw);
      if (clearBtn) clearBtn.classList.remove("hidden");
      if (filterDot) filterDot.classList.add("hidden");

      visibleLimit = Math.max(visibleLimit, 60);
      renderCatalogueGrid();

      let targetIdx = filteredProducts.findIndex(p => p === matchedProduct);
      if (targetIdx < 0) {
        targetIdx = filteredProducts.findIndex(p => {
          const pidRaw = String(p?.id || "").trim();
          const pidNorm = typeof normalizeItemNo === "function"
            ? normalizeItemNo(pidRaw)
            : pidRaw.replace(/^#+/, "").replace(/\s+/g, "").toUpperCase();
          return targetNorm && pidNorm === targetNorm;
        });
      }
      if (targetIdx < 0) return false;

      if (targetIdx >= visibleLimit) {
        visibleLimit = targetIdx + 12;
        renderCatalogueGrid();
      }

      if (document.body.classList.contains("owner-mode") && typeof window.openOwnerProductDetail === "function") {
        window.openOwnerProductDetail(targetIdx);
      } else if (typeof window.openCustomerProductPreview === "function") {
        window.openCustomerProductPreview(targetIdx);
      }

      showToast(`Opened Item #${matchedProduct.id}: ${matchedProduct.n || "Product"}`, "🎯");
      return true;
    };

    capturePendingDeepLinkFromUrl();

    function wrapCanvasTextLines(ctx, text, maxWidth, maxLines = 2) {
      const clean = String(text || "").replace(/\s+/g, " ").trim();
      if (!clean) return [];
      const words = clean.split(" ");
      const lines = [];
      let current = "";

      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const testLine = current ? `${current} ${word}` : word;
        if (ctx.measureText(testLine).width <= maxWidth) {
          current = testLine;
          continue;
        }
        if (current) {
          lines.push(current);
          if (lines.length === maxLines) {
            let truncated = lines[maxLines - 1];
            while (truncated.length > 1 && ctx.measureText(`${truncated}…`).width > maxWidth) {
              truncated = truncated.slice(0, -1).trim();
            }
            lines[maxLines - 1] = `${truncated}…`;
            return lines;
          }
          current = word;
        } else {
          current = word;
        }
      }
      if (current) lines.push(current);
      if (lines.length > maxLines) {
        const kept = lines.slice(0, maxLines);
        let last = kept[maxLines - 1];
        while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
          last = last.slice(0, -1).trim();
        }
        kept[maxLines - 1] = `${last}…`;
        return kept;
      }
      return lines;
    }

    async function createLabeledShareImageFile(photoSrc, p) {
      if (!photoSrc || typeof document === "undefined" || typeof Image === "undefined") return null;
      const safeId = String(p?.id || "item").replace(/[^a-zA-Z0-9_-]/g, "_");
      const filename = `GHWS_${safeId}.jpg`;

      return new Promise((resolve) => {
        try {
          const img = new Image();
          if (!String(photoSrc).startsWith("data:")) {
            img.crossOrigin = "anonymous";
          }
          img.onload = () => {
            try {
              const natW = img.naturalWidth || 720;
              const natH = img.naturalHeight || 720;
              // Exact 1:1 square canvas so WhatsApp chat bubble thumbnail never crops the bottom caption strip
              const targetW = 900;
              const targetH = 900;

              const padX = 40;
              const padY = 22;
              const maxTextW = targetW - padX * 2;
              const accentH = 6;
              const metaSize = 26;
              const nameSize = 30;
              const brandSize = 20;

              const cleanTitle = (typeof cleanDisplayTitle === "function" ? cleanDisplayTitle(p?.n) : String(p?.n || "").trim()) || "Hardware Item";
              const cleanBrand = typeof cleanDisplayBrand === "function" ? cleanDisplayBrand(p?.b) : String(p?.b || "").trim();

              const measureCanvas = document.createElement("canvas");
              const mCtx = measureCanvas.getContext("2d");
              if (!mCtx) {
                resolve(null);
                return;
              }
              mCtx.font = `800 ${nameSize}px Inter, Arial, sans-serif`;
              const nameLines = wrapCanvasTextLines(mCtx, cleanTitle, maxTextW, 2);

              const metaLineH = Math.round(metaSize * 1.28);
              const nameLineH = Math.round(nameSize * 1.24);
              const brandLineH = Math.round(brandSize * 1.28);
              const gapTop = 6;
              const gapBot = 10;
              const stripH = accentH + padY + metaLineH + gapTop + nameLines.length * nameLineH + gapBot + brandLineH + padY;
              const photoH = targetH - stripH;

              const photoPad = 24;
              const drawScale = Math.min((targetW - photoPad * 2) / natW, (photoH - photoPad * 2) / natH);
              const drawW = Math.round(natW * drawScale);
              const drawH = Math.round(natH * drawScale);
              const drawX = Math.round((targetW - drawW) / 2);
              const drawY = Math.round((photoH - drawH) / 2);

              const canvas = document.createElement("canvas");
              canvas.width = targetW;
              canvas.height = targetH;
              const ctx = canvas.getContext("2d");
              if (!ctx) {
                resolve(null);
                return;
              }

              // Photo panel (clean white backdrop, original photo untouched)
              ctx.fillStyle = "#FFFFFF";
              ctx.fillRect(0, 0, targetW, photoH);
              ctx.drawImage(img, drawX, drawY, drawW, drawH);

              // Amber divider accent + dark espresso info bar inside square safe zone
              ctx.fillStyle = "#F59E0B";
              ctx.fillRect(0, photoH, targetW, accentH);
              ctx.fillStyle = "#241711";
              ctx.fillRect(0, photoH + accentH, targetW, stripH - accentH);

              let cursorY = photoH + accentH + padY;
              ctx.textBaseline = "top";
              ctx.textAlign = "left";

              const idText = p?.id ? `ITEM #${String(p.id).trim()}` : "";
              const metaText = [idText, cleanBrand.toUpperCase()].filter(Boolean).join("  •  ") || "GURU HARDWARE STORE";
              ctx.fillStyle = "#FBBF24";
              ctx.font = `900 ${metaSize}px Inter, Arial, sans-serif`;
              ctx.fillText(metaText, padX, cursorY, maxTextW);
              cursorY += metaLineH + gapTop;

              ctx.fillStyle = "#FFFFFF";
              ctx.font = `800 ${nameSize}px Inter, Arial, sans-serif`;
              nameLines.forEach(line => {
                ctx.fillText(line, padX, cursorY, maxTextW);
                cursorY += nameLineH;
              });
              cursorY += gapBot;

              ctx.fillStyle = "#FDE68A";
              ctx.font = `700 ${brandSize}px Inter, Arial, sans-serif`;
              ctx.fillText(`Guru Hardware Store  •  ${GHWS_STORE_LINKS.helpline}`, padX, cursorY, maxTextW);

              if (typeof canvas.toBlob === "function") {
                canvas.toBlob((blob) => {
                  if (!blob) {
                    resolve(null);
                    return;
                  }
                  resolve(new File([blob], filename, { type: "image/jpeg" }));
                }, "image/jpeg", 0.9);
              } else {
                const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
                resolve(dataUrlToShareFile(dataUrl, filename));
              }
            } catch (err) {
              console.warn("[GHWS] Labeled share canvas fallback:", err);
              resolve(null);
            }
          };
          img.onerror = () => resolve(null);
          img.src = photoSrc;
        } catch (err) {
          resolve(null);
        }
      });
    }

    window.shareActiveProductPhotoWa = async function () {
      const p = filteredProducts[activeLightboxIdx];
      if (!p) return;
      const rawItemId = String(p.id || "").trim();
      const itemUrl = buildProductDeepLinkUrl(rawItemId);
      const waTitle = (typeof sanitizeWaText === "function" ? sanitizeWaText(p.n) : String(p.n || "").replace(/[*_~`]+/g, "").trim()) || "Hardware Item";
      const cleanBrand = typeof cleanDisplayBrand === "function" ? cleanDisplayBrand(p.b) : String(p.b || "").trim();
      const waBrand = cleanBrand ? (typeof sanitizeWaText === "function" ? sanitizeWaText(cleanBrand) : cleanBrand.replace(/[*_~`]+/g, "").trim()) : "";
      const lines = [
        `*${waTitle}${waBrand ? " (" + waBrand + ")" : ""}*`,
        ...(rawItemId ? [`Item #${rawItemId}`] : []),
        GHWS_DIV_DARK,
        itemUrl,
        "Open link to view this exact item & ask quote."
      ];
      if (p.v) lines.push("", `▶️ Demo Video: ${p.v}`);
      lines.push(
        GHWS_DIV_LIGHT,
        "",
        ...buildStoreFollowLinksLines(),
        GHWS_DIV_DARK,
        `Helpline : ${GHWS_STORE_LINKS.helpline}`
      );
      const caption = lines.join("\n");

      // Best-effort clipboard copy immediately inside tap gesture so user can paste full caption if WhatsApp strips text
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(caption).catch(() => {});
      }

      try {
        if (navigator.share && navigator.canShare && p.p) {
          let file = await createLabeledShareImageFile(p.p, p);
          if (!file) {
            if (String(p.p).startsWith("data:")) {
              file = dataUrlToShareFile(p.p, `GHWS_${rawItemId.replace(/[^a-zA-Z0-9_-]/g, "_") || "item"}.jpg`);
            } else {
              const resp = await fetch(p.p);
              if (resp.ok) {
                const blob = await resp.blob();
                const ext = blob.type === "image/png" ? "png" : "jpg";
                file = new File([blob], `GHWS_${rawItemId.replace(/[^a-zA-Z0-9_-]/g, "_") || "item"}.${ext}`, { type: blob.type || "image/jpeg" });
              }
            }
          }
          if (file && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: `${waTitle} — Guru Hardware Store`,
              text: caption
            });
            showToast(`Photo labeled${rawItemId ? " with #" + rawItemId : ""}! Caption & links copied to paste if needed.`, "📲");
            return;
          }
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
        console.warn("[GHWS] Native photo share fallback:", err);
      }

      launchDirectWhatsAppUrl(`https://wa.me/?text=${encodeURIComponent(caption)}`);
      showToast("Opened WhatsApp with product details & links!", "📲");
    };

    window.closePhotoLightbox = function () {
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      const shareBtn = document.getElementById("btnLightboxShareWa");
      if (shareBtn) shareBtn.classList.add("hidden");
      document.getElementById("qrFullPreviewModal").classList.add("hidden");
    };

    window.stepPhotoLightbox = function (dir) {
      if (activeLightboxIdx < 0 || filteredProducts.length === 0) return;
      const total = filteredProducts.length;
      for (let step = 1; step <= total; step++) {
        const nextIdx = (activeLightboxIdx + dir * step + total) % total;
        if (filteredProducts[nextIdx] && filteredProducts[nextIdx].p) {
          window.openProductPhotoZoom(nextIdx);
          return;
        }
      }
    };

    window.openProductPhotoZoom = function (filteredIdx) {
      const p = filteredProducts[filteredIdx];
      if (!p || !p.p) return;
      activeLightboxIdx = filteredIdx;
      lightboxScale = 1;
      applyLightboxTransform();
      const cleanBrand = typeof cleanDisplayBrand === "function" ? cleanDisplayBrand(p.b) : String(p.b || "").trim();
      const cleanTitle = (typeof cleanDisplayTitle === "function" ? cleanDisplayTitle(p.n) : String(p.n || "").trim()) || "Hardware Item";
      document.getElementById("lightboxHeaderTitle").textContent = `#${p.id} • ${cleanTitle}`;
      document.getElementById("qrFullPreviewImg").src = p.p;
      const metaPrefix = [cleanBrand, p.c].filter(Boolean).join(" • ");
      document.getElementById("lightboxFooterCaption").textContent = `${metaPrefix ? metaPrefix + " " : ""}(Item #${p.id}) • Tap green Share button below to send with #ID & link`;
      document.getElementById("btnLightboxPrev").classList.remove("hidden");
      document.getElementById("btnLightboxNext").classList.remove("hidden");
      const shareBtn = document.getElementById("btnLightboxShareWa");
      if (shareBtn) shareBtn.classList.remove("hidden");
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    function renderCatalogueGrid() {
      const q = document.getElementById("catalogueSearchInput").value.trim().toLowerCase();
      const cat = document.getElementById("selectCategoryFilter").value;
      const brand = document.getElementById("selectBrandFilter").value;
      const stockFilter = document.getElementById("selectStockFilter")?.value || "ALL";
      const photo = document.getElementById("selectPhotoFilter").value;
      const isOwnerMode = document.body.classList.contains("owner-mode");

      filteredProducts = PRODUCTS.filter(p => {
        if (cat !== "ALL" && normalizeFilterToken(p.c) !== cat) return false;
        if (brand !== "ALL" && normalizeFilterToken(p.b) !== brand) return false;
        if (stockFilter !== "ALL") {
          const st = getProductStockState(p).state;
          if (stockFilter === "IN_STOCK" && st !== "in_stock") return false;
          if (stockFilter === "LOW_STOCK" && st !== "low_stock") return false;
          if (stockFilter === "OUT_OF_STOCK" && st !== "zero") return false;
          if (stockFilter === "ON_THE_WAY" && st !== "on_the_way") return false;
        }
        if (photo === "HAS_PHOTO" && !p.p) return false;
        if (photo === "NO_PHOTO" && p.p) return false;
        if (photo === "HAS_VIDEO" && !p.v) return false;
        if (q) {
          const hay = `${p.id} ${p.n} ${p.b} ${p.c} ${p.desc || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const slice = filteredProducts.slice(0, visibleLimit);
      document.getElementById("visibleCountLabel").textContent = slice.length.toLocaleString();
      document.getElementById("totalCountLabel").textContent = filteredProducts.length.toLocaleString();
      document.getElementById("loadMoreWrapper").classList.toggle("hidden", visibleLimit >= filteredProducts.length);

      const grid = document.getElementById("productsGridContainer");
      if (slice.length === 0) {
        const emptyHint = isOwnerMode
          ? "Try clearing your search or syncing ENTRY PAGE from Settings."
          : "Try clearing your search or resetting filters.";
        grid.innerHTML = `
          <div class="col-span-full bg-white rounded-2xl border border-[#E7DDD0] p-8 text-center space-y-2">
            <p class="text-sm font-black text-[#241711]">No matching products found</p>
            <p class="text-xs text-stone-500">${emptyHint}</p>
          </div>`;
        return;
      }

      grid.innerHTML = slice.map((p, idx) => {
        const cleanDesc = sanitizeCleanDescription(p.desc, p.n);
        const stockInfo = getProductStockState(p);
        const unitLabel = escapeHtml((p.u || "pcs").toLowerCase());
        const inCartQty = getCartItemQuantityForProduct(p);

        let stockStatusHtml = "";
        if (isOwnerMode) {
          if (stockInfo.state === "in_stock") {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-300 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-lg">📦 Stock: ${Number(stockInfo.qty).toLocaleString("en-IN")} ${unitLabel}</span>`;
          } else if (stockInfo.state === "low_stock") {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-amber-50 border border-amber-400 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-lg">📦 Stock: ${Number(stockInfo.qty).toLocaleString("en-IN")} ${unitLabel}</span>`;
          } else if (stockInfo.state === "zero") {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-red-50 border border-red-300 text-red-700 text-[10px] font-black px-2 py-0.5 rounded-lg">📦 Stock: 0</span>`;
          } else {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-sky-50 border border-sky-300 text-sky-800 text-[10px] font-black px-2 py-0.5 rounded-lg">📦 Stock: — (Blank)</span>`;
          }
        } else {
          if (stockInfo.state === "in_stock") {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-300 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full">✓ In Stock</span>`;
          } else if (stockInfo.state === "low_stock") {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-amber-50 border border-amber-400 text-amber-800 text-[10px] font-black px-2.5 py-0.5 rounded-full">⚡ Low Stock</span>`;
          } else if (stockInfo.state === "zero") {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-red-50 border border-red-300 text-red-700 text-[10px] font-black px-2.5 py-0.5 rounded-full">✕ Out of Stock</span>`;
          } else {
            stockStatusHtml = `<span class="inline-flex items-center gap-1 bg-sky-50 border border-sky-300 text-sky-700 text-[10px] font-black px-2.5 py-0.5 rounded-full">🚚 On the Way</span>`;
          }
        }

        const actionControlHtml = inCartQty > 0
          ? `
            <div class="inline-flex items-center gap-1 bg-[#241711] text-white rounded-xl p-1 border border-[#F59E0B] shadow-sm shrink-0">
              <button
                type="button"
                onclick="window.adjustProductInCart(${idx}, -1)"
                aria-label="Decrease quantity"
                class="w-6 h-6 rounded-lg bg-white/15 hover:bg-white/25 text-[#FBBF24] font-black text-xs flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <span class="px-1.5 text-[11px] font-black text-[#FBBF24] whitespace-nowrap">✓ Added (${inCartQty})</span>
              <button
                type="button"
                onclick="window.adjustProductInCart(${idx}, 1)"
                aria-label="Increase quantity"
                class="w-6 h-6 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#1A100C] font-black text-xs flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
          `
          : `
            <button
              type="button"
              onclick="window.addProductToCart(${idx})"
              class="shrink-0 bg-[#F59E0B] hover:bg-[#FBBF24] active:scale-95 text-[#1A100C] font-black text-xs px-3.5 py-1.5 rounded-xl transition cursor-pointer"
            >
              + Add
            </button>
          `;

        const displayBrand = typeof cleanDisplayBrand === "function" ? cleanDisplayBrand(p.b) : String(p.b || "").trim();
        const displayTitle = (typeof cleanDisplayTitle === "function" ? cleanDisplayTitle(p.n) : String(p.n || "").trim()) || "Hardware Item";
        const placeholderTag = displayBrand || (isOwnerMode && p.b ? String(p.b).trim() : (p.c ? `CAT ${p.c}` : "GHWS"));

        const thumbHtml = p.p
          ? `<img src="${escapeAttr(p.p)}" alt="${escapeAttr(displayTitle)}" loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
               class="prod-thumb object-contain p-1.5 shrink-0" />
             <div style="display:none" class="prod-thumb bg-[#FAF6F0] flex-col items-center justify-center text-center p-1.5 shrink-0">
               <span class="text-2xl">🧰</span>
               <span class="text-[9px] font-black uppercase text-stone-500 truncate w-full mt-1">${escapeHtml(placeholderTag)}</span>
             </div>`
          : `<div class="prod-thumb bg-[#FAF6F0] flex flex-col items-center justify-center text-center p-1.5 shrink-0">
               <span class="text-2xl">🧰</span>
               <span class="text-[9px] font-black uppercase text-stone-500 truncate w-full mt-1">${escapeHtml(placeholderTag)}</span>
             </div>`;

        const ownerRateSection = isOwnerMode
          ? `
            ${showOwnerDisplayCard && p.displayCard ? `
              <div class="owner-display-card bg-[#FAF6F0] border border-[#E7DDD0] rounded-xl p-2.5 text-[10px] font-mono text-stone-800 whitespace-pre-line leading-relaxed">
                ${escapeHtml(p.displayCard)}
              </div>` : ""}
            <div class="owner-rate-box rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-center">
              <div>
                <span class="block text-[9px] font-extrabold uppercase text-stone-500">1: RTL H</span>
                <span class="text-xs font-black text-[#1C1410]">₹${Number(p.rh || 0).toLocaleString("en-IN")}</span>
              </div>
              <div>
                <span class="block text-[9px] font-extrabold uppercase text-stone-500">2: RTL L</span>
                <span class="text-xs font-black text-[#B45309]">₹${Number(p.rl || 0).toLocaleString("en-IN")}</span>
              </div>
              <div>
                <span class="block text-[9px] font-extrabold uppercase text-stone-500">3: WS</span>
                <span class="text-xs font-black text-emerald-700">₹${Number(p.ws || 0).toLocaleString("en-IN")}</span>
              </div>
              <div>
                <span class="block text-[9px] font-extrabold uppercase text-stone-500">MRP</span>
                <span class="text-xs font-bold text-stone-700">${p.mrp > 0 ? "₹" + Number(p.mrp).toLocaleString("en-IN") : "—"}</span>
              </div>
              <button
                type="button"
                onclick="window.openOwnerProductDetail(${idx})"
                class="owner-detail-trigger bg-[#241711] text-[#FBBF24] text-[10px] font-black px-2.5 py-1.5 rounded-lg cursor-pointer"
              >
                Detail
              </button>
            </div>`
          : "";

        return `
          <article class="prod-card bg-white rounded-2xl border-2 ${inCartQty > 0 ? "border-[#F59E0B] bg-[#FFFDF8]" : "border-[#E7DDD0]"} p-3 space-y-2.5 transition">
            <div class="prod-card-top flex items-start gap-3">
              <div onclick="${p.p ? `window.openProductPhotoZoom(${idx})` : (isOwnerMode ? `window.openOwnerProductDetail(${idx})` : `window.openCustomerProductPreview(${idx})`)}" class="cursor-pointer shrink-0">
                ${thumbHtml}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-1.5 mb-0.5">
                  <span class="bg-[#FEF3C7] text-[#241711] text-[9px] font-black uppercase px-2 py-0.5 rounded-md truncate">
                    ${escapeHtml(displayBrand || (p.c ? `Cat ${p.c}` : "Guru Hardware"))}
                  </span>
                  <span class="text-[10px] font-mono font-bold text-stone-500 shrink-0">#${escapeHtml(p.id)}</span>
                </div>
                <h3
                  onclick="${isOwnerMode ? `window.openOwnerProductDetail(${idx})` : `window.openCustomerProductPreview(${idx})`}"
                  class="text-xs sm:text-sm font-black text-[#1C1410] leading-snug cursor-pointer hover:text-[#B45309]"
                >
                  ${escapeHtml(displayTitle)}
                </h3>
                ${cleanDesc ? `<p class="text-[11px] text-stone-500 mt-0.5 line-clamp-2">${escapeHtml(cleanDesc)}</p>` : ""}
                <div class="mt-2.5 flex items-center justify-between gap-2 flex-wrap">
                  <div class="flex items-center gap-1.5 flex-wrap min-w-0">
                    ${stockStatusHtml}
                    ${p.v ? `<a href="${escapeAttr(p.v)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="inline-flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-xs transition no-underline"><span>▶</span><span>Watch Video</span></a>` : ""}
                  </div>
                  ${actionControlHtml}
                </div>
              </div>
            </div>
            ${ownerRateSection}
          </article>
        `;
      }).join("");
    }

    window.openCustomerProductPreview = function (filteredIdx) {
      const p = filteredProducts[filteredIdx];
      if (!p) return;
      const cleanDesc = sanitizeCleanDescription(p.desc, p.n);
      const displayBrand = typeof cleanDisplayBrand === "function" ? cleanDisplayBrand(p.b) : String(p.b || "").trim();
      const displayTitle = (typeof cleanDisplayTitle === "function" ? cleanDisplayTitle(p.n) : String(p.n || "").trim()) || "Hardware Item";
      const modalBadge = [displayBrand, p.c ? `Cat ${p.c}` : ""].filter(Boolean).join(" • ") || "Guru Hardware";
      const stockInfo = getProductStockState(p);
      const inCartQty = getCartItemQuantityForProduct(p);

      let stockLineHtml = "";
      if (stockInfo.state === "in_stock") {
        stockLineHtml = `<p class="text-xs font-black text-emerald-700 pt-1">✓ In Stock — Add to Cart to request official quotation.</p>`;
      } else if (stockInfo.state === "low_stock") {
        stockLineHtml = `<p class="text-xs font-black text-amber-800 pt-1">⚡ Low Stock — Limited units available. Add to Cart now to reserve.</p>`;
      } else if (stockInfo.state === "zero") {
        stockLineHtml = `<p class="text-xs font-black text-red-700 pt-1">✕ Out of Stock — Add to Cart to request restock quotation.</p>`;
      } else {
        stockLineHtml = `<p class="text-xs font-black text-sky-700 pt-1">🚚 On the Way — Incoming stock. Add to Cart to pre-book your quote.</p>`;
      }

      document.getElementById("custModalHeadTag").textContent = `${displayBrand ? displayBrand + " • " : ""}#${p.id}`;
      document.getElementById("customerProductModalBody").innerHTML = `
        ${p.p ? `<img src="${escapeAttr(p.p)}" alt="${escapeAttr(displayTitle)}" onclick="window.closeCustomerProductModal(); window.openProductPhotoZoom(${filteredIdx});" class="w-full max-h-56 object-contain bg-white rounded-2xl p-2 border border-[#E7DDD0] cursor-pointer" />` : ""}
        <div class="bg-white rounded-2xl p-3.5 border border-[#E7DDD0] space-y-1.5">
          <span class="inline-block bg-[#FEF3C7] text-[#241711] text-[10px] font-black uppercase px-2 py-0.5 rounded">${escapeHtml(modalBadge)}</span>
          <h3 class="text-sm sm:text-base font-black text-[#1C1410]">${escapeHtml(displayTitle)}</h3>
          ${cleanDesc ? `<p class="text-xs text-stone-600">${escapeHtml(cleanDesc)}</p>` : ""}
          ${p.v ? `<div class="pt-1"><a href="${escapeAttr(p.v)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-black px-3 py-1.5 rounded-xl shadow-xs no-underline"><span>▶</span><span>Watch Product Demo Video</span></a></div>` : ""}
          ${stockLineHtml}
        </div>
        <button
          type="button"
          onclick="window.addProductToCart(${filteredIdx}); window.closeCustomerProductModal();"
          class="w-full py-3 rounded-2xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#1A100C] font-black text-sm shadow cursor-pointer"
        >
          ${inCartQty > 0 ? `+ Add Another (Currently ${inCartQty} in Cart)` : "+ Add to Cart"}
        </button>
      `;
      document.getElementById("customerProductModal").classList.remove("hidden");
    };

    window.closeCustomerProductModal = function () {
      document.getElementById("customerProductModal").classList.add("hidden");
    };

    window.openOwnerProductDetail = function (filteredIdx) {
      if (!document.body.classList.contains("owner-mode")) return;
      const p = filteredProducts[filteredIdx];
      if (!p) return;
      const stockInfo = getProductStockState(p);
      const unitStr = (p.u || "pcs").toLowerCase();
      const stockDisplay = (stockInfo.state === "in_stock" || stockInfo.state === "low_stock")
        ? `${Number(stockInfo.qty).toLocaleString("en-IN")} ${unitStr}`
        : stockInfo.state === "zero"
          ? "0 (Out of Stock)"
          : "Blank (On the Way)";

      document.getElementById("productDetailBody").innerHTML = `
        <div class="space-y-3">
          ${p.p ? `<img src="${escapeAttr(p.p)}" alt="${escapeAttr(p.n)}" onclick="window.closeProductDetailModal(); window.openProductPhotoZoom(${filteredIdx});" class="w-full max-h-48 object-contain bg-white rounded-xl p-2 cursor-pointer" />` : ""}
          <div>
            <span class="text-[10px] font-black uppercase text-[#FBBF24]">${escapeHtml(p.b)} • Item #${escapeHtml(p.id)} • Stock: ${escapeHtml(stockDisplay)}</span>
            <h4 class="text-sm font-black text-white mt-0.5">${escapeHtml(p.n)}</h4>
            ${p.v ? `<div class="mt-2"><a href="${escapeAttr(p.v)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-black px-3 py-1.5 rounded-xl no-underline"><span>▶</span><span>Watch YouTube Video</span></a></div>` : ""}
          </div>
          <div class="grid grid-cols-2 gap-2 bg-[#2E1D15] p-3 rounded-xl border border-[#F59E0B]/40">
            <div><span class="text-amber-200/70 block text-[10px]">1: RTL High</span><strong class="text-sm text-[#FBBF24]">₹${Number(p.rh || 0).toLocaleString("en-IN")}</strong></div>
            <div><span class="text-amber-200/70 block text-[10px]">2: RTL Low</span><strong class="text-sm text-white">₹${Number(p.rl || 0).toLocaleString("en-IN")}</strong></div>
            <div><span class="text-amber-200/70 block text-[10px]">3: Wholesale (Col L)</span><strong class="text-sm text-emerald-400">₹${Number(p.ws || 0).toLocaleString("en-IN")}</strong></div>
            <div><span class="text-amber-200/70 block text-[10px]">MRP / Cost</span><strong class="text-sm text-amber-100">₹${Number(p.mrp || 0).toLocaleString("en-IN")} / ₹${Number(p.dc?.cost || 0).toLocaleString("en-IN")}</strong></div>
          </div>
          <div>
            <span class="block text-[10px] font-black uppercase text-[#FBBF24] mb-1">Column L — Display Card (Verbatim)</span>
            <pre class="whitespace-pre-wrap font-mono text-[11px] bg-black/50 p-3 rounded-xl border border-[#F59E0B]/40 text-amber-50 leading-relaxed">${escapeHtml(p.displayCard || "No Display card text in Column L for this item.")}</pre>
          </div>
        </div>
      `;
      document.getElementById("productDetailModal").classList.remove("hidden");
    };

    window.closeProductDetailModal = function () {
      document.getElementById("productDetailModal").classList.add("hidden");
    };

    // =====================================================================
    // PART J: CART, PAYMENT PROOF, ₹10 NOTE OTP & PDF SHARE
    // =====================================================================
    const MAX_PROOF_DATA_URL_LEN = 320000;
    const CUST_PAYMENT_DRAFTS_STORAGE_KEY = "ghws_cust_payment_drafts_v1";
    const CUST_EXPANDED_EST_KEY = "ghws_cust_expanded_est_v1";
    const customerPaymentDrafts = {};
    let customerPaymentTextDraftsLoaded = false;
    let customerDraftDbHydrated = false;
    let lastCustomerEstimatesRenderSig = "";

    const CustomerDraftDB = {
      dbName: "GuruHardwareDraftsDB_v1",
      storeName: "payment_drafts",

      open() {
        return new Promise((resolve, reject) => {
          if (typeof window === "undefined" || !window.indexedDB) {
            return reject(new Error("IndexedDB unavailable"));
          }
          const req = window.indexedDB.open(this.dbName, 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(this.storeName)) {
              db.createObjectStore(this.storeName);
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      },

      async save(estId, draftObj) {
        if (!estId || !draftObj || typeof draftObj !== "object") return;
        try {
          const db = await this.open();
          await new Promise((resolve) => {
            const tx = db.transaction(this.storeName, "readwrite");
            tx.objectStore(this.storeName).put(Object.assign({}, draftObj), estId);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
          });
        } catch (e) {}
      },

      async remove(estId) {
        if (!estId) return;
        try {
          const db = await this.open();
          await new Promise((resolve) => {
            const tx = db.transaction(this.storeName, "readwrite");
            tx.objectStore(this.storeName).delete(estId);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
          });
        } catch (e) {}
      },

      async getAll() {
        try {
          const db = await this.open();
          return await new Promise((resolve) => {
            const tx = db.transaction(this.storeName, "readonly");
            const store = tx.objectStore(this.storeName);
            const out = {};
            const req = store.openCursor();
            req.onsuccess = (e) => {
              const cursor = e.target.result;
              if (cursor) {
                out[cursor.key] = cursor.value;
                cursor.continue();
              } else {
                resolve(out);
              }
            };
            req.onerror = () => resolve({});
          });
        } catch (e) {
          return {};
        }
      }
    };

    function readDraftTextObject() {
      const fromLocal = readJson(CUST_PAYMENT_DRAFTS_STORAGE_KEY, null);
      if (fromLocal && typeof fromLocal === "object" && Object.keys(fromLocal).length > 0) {
        return fromLocal;
      }
      try {
        if (typeof sessionStorage !== "undefined") {
          const raw = sessionStorage.getItem(CUST_PAYMENT_DRAFTS_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") return parsed;
          }
        }
      } catch (e) {}
      return {};
    }

    function loadCustomerPaymentTextDraftsOnce() {
      if (customerPaymentTextDraftsLoaded) return;
      customerPaymentTextDraftsLoaded = true;
      try {
        const stored = readDraftTextObject();
        if (stored && typeof stored === "object") {
          Object.keys(stored).forEach((estId) => {
            if (stored[estId] && typeof stored[estId] === "object") {
              customerPaymentDrafts[estId] = Object.assign({}, stored[estId], customerPaymentDrafts[estId] || {});
            }
          });
        }
        const savedExpanded = localStorage.getItem(CUST_EXPANDED_EST_KEY)
          || (typeof sessionStorage !== "undefined" ? sessionStorage.getItem(CUST_EXPANDED_EST_KEY) : "");
        if (savedExpanded && typeof expandedCardIds !== "undefined") {
          expandedCardIds.add(savedExpanded);
        }
      } catch (e) {}
    }

    function persistCustomerPaymentTextDrafts() {
      try {
        const textOnly = {};
        Object.keys(customerPaymentDrafts).forEach((estId) => {
          const d = customerPaymentDrafts[estId];
          if (!d || typeof d !== "object") return;
          const entry = {};
          ["deliveryMethod", "receiverName", "receiverPhone", "deliveryAddress", "utrRef", "tenRupeeNoteNo"].forEach((k) => {
            if (d[k] !== undefined) entry[k] = d[k];
          });
          if (Object.keys(entry).length > 0) textOnly[estId] = entry;
        });
        writeJson(CUST_PAYMENT_DRAFTS_STORAGE_KEY, textOnly);
        try {
          if (typeof sessionStorage !== "undefined") {
            sessionStorage.setItem(CUST_PAYMENT_DRAFTS_STORAGE_KEY, JSON.stringify(textOnly));
          }
        } catch (e) {}
      } catch (e) {}
    }

    function getCustomerPaymentDraft(estId) {
      loadCustomerPaymentTextDraftsOnce();
      if (!estId) return {};
      return customerPaymentDrafts[estId] || {};
    }

    function updateCustomerPaymentDraft(estId, patch) {
      loadCustomerPaymentTextDraftsOnce();
      if (!estId || !patch || typeof patch !== "object") return;
      const merged = Object.assign({}, customerPaymentDrafts[estId] || {}, patch, { _draftUpdatedTs: Date.now() });
      customerPaymentDrafts[estId] = merged;
      persistCustomerPaymentTextDrafts();
      CustomerDraftDB.save(estId, merged);
    }

    function clearCustomerPaymentDraft(estId) {
      loadCustomerPaymentTextDraftsOnce();
      if (!estId) return;
      delete customerPaymentDrafts[estId];
      if (typeof estimatePaymentSsOcrState !== "undefined") {
        delete estimatePaymentSsOcrState[estId];
      }
      persistCustomerPaymentTextDrafts();
      CustomerDraftDB.remove(estId);
      try {
        const cardKey = `cust_${estId}`;
        if (localStorage.getItem(CUST_EXPANDED_EST_KEY) === cardKey) {
          localStorage.removeItem(CUST_EXPANDED_EST_KEY);
        }
        if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(CUST_EXPANDED_EST_KEY) === cardKey) {
          sessionStorage.removeItem(CUST_EXPANDED_EST_KEY);
        }
      } catch (e) {}
    }

    async function hydrateCustomerPaymentDraftsFromDb() {
      if (customerDraftDbHydrated) return;
      customerDraftDbHydrated = true;
      loadCustomerPaymentTextDraftsOnce();
      const dbDrafts = await CustomerDraftDB.getAll();
      let restoredAny = false;
      Object.keys(dbDrafts || {}).forEach((estId) => {
        const saved = dbDrafts[estId];
        if (!saved || typeof saved !== "object") return;
        const current = customerPaymentDrafts[estId] || {};
        // Keep newer in-memory values if the user already started editing before hydration finished.
        customerPaymentDrafts[estId] = Object.assign({}, saved, current);
        if (!current.paymentProofPhoto && saved.paymentProofPhoto && saved.ocrVerified && typeof estimatePaymentSsOcrState !== "undefined") {
          estimatePaymentSsOcrState[estId] = true;
        }
        if (saved.utrRef || saved.paymentProofPhoto || saved.tenRupeeNoteNo || saved.tenRupeeNotePhoto) {
          restoredAny = true;
          if (typeof expandedCardIds !== "undefined") expandedCardIds.add(`cust_${estId}`);
        }
      });
      if (restoredAny) {
        persistCustomerPaymentTextDrafts();
        if (typeof activeBottomNav !== "undefined" && activeBottomNav === "estimates" && !window.isUserEditingCustomerPaymentForm()) {
          renderCustomerEstimatesPage(false);
        }
      }
    }

    function hasActiveCustomerPaymentDraft() {
      loadCustomerPaymentTextDraftsOnce();
      const keys = Object.keys(customerPaymentDrafts);
      for (const estId of keys) {
        const d = customerPaymentDrafts[estId];
        if (!d || typeof d !== "object") continue;
        if (typeof expandedCardIds !== "undefined" && !expandedCardIds.has(`cust_${estId}`)) continue;
        if (
          (typeof d.utrRef === "string" && d.utrRef.trim().length > 0) ||
          (typeof d.paymentProofPhoto === "string" && d.paymentProofPhoto.length > 0) ||
          (typeof d.tenRupeeNoteNo === "string" && d.tenRupeeNoteNo.trim().length > 0) ||
          (typeof d.tenRupeeNotePhoto === "string" && d.tenRupeeNotePhoto.length > 0)
        ) {
          return true;
        }
      }
      return false;
    }

    function computeCustomerEstimatesRenderSig(list) {
      return (Array.isArray(list) ? list : []).map((e) => [
        e.id || "",
        e.stage || "",
        e._updatedTs || e._ts || 0,
        e.grandTotal || 0,
        e.bankAccountVerified ? 1 : 0,
        e.deliveryDone ? 1 : 0,
        e.tenRupeeNoteLocked ? 1 : 0,
        e.noteRefillAllowed ? 1 : 0,
        e.utrRef || "",
        typeof e.paymentProofPhoto === "string" ? e.paymentProofPhoto.length : 0,
        e.tenRupeeNoteNo || "",
        typeof e.tenRupeeNotePhoto === "string" ? e.tenRupeeNotePhoto.length : 0,
        e.dispatchLrNo || "",
        (typeof expandedCardIds !== "undefined" && expandedCardIds.has(`cust_${e.id}`)) ? 1 : 0
      ].join(":")).join("|");
    }

    function captureCustomerPaymentFormDraft(estId) {
      if (!estId) return;
      const methodEl = document.getElementById(`custDelivMethod_${estId}`);
      const recvNameEl = document.getElementById(`custRecvName_${estId}`);
      const recvPhoneEl = document.getElementById(`custRecvPhone_${estId}`);
      const addrEl = document.getElementById(`custAddr_${estId}`);
      const utrEl = document.getElementById(`custUtr_${estId}`);
      const paySsEl = document.getElementById(`custPaySsData_${estId}`);
      const paySsStatusEl = document.getElementById(`custPaySsStatus_${estId}`);
      const noteNoEl = document.getElementById(`custNoteNo_${estId}`);
      const notePhotoEl = document.getElementById(`custNotePhotoData_${estId}`);
      const noteStatusEl = document.getElementById(`custNotePhotoStatus_${estId}`);

      if (!methodEl && !utrEl && !paySsEl && !noteNoEl && !notePhotoEl) return;

      const patch = {};
      if (methodEl) patch.deliveryMethod = methodEl.value;
      if (recvNameEl) patch.receiverName = recvNameEl.value;
      if (recvPhoneEl) patch.receiverPhone = recvPhoneEl.value;
      if (addrEl) patch.deliveryAddress = addrEl.value;
      if (utrEl) patch.utrRef = utrEl.value;
      if (paySsEl && paySsEl.value) patch.paymentProofPhoto = paySsEl.value;
      if (paySsStatusEl && paySsEl && paySsEl.value) {
        patch.paySsStatusText = paySsStatusEl.textContent.trim();
        patch.paySsStatusClass = paySsStatusEl.className;
      }
      if (noteNoEl) patch.tenRupeeNoteNo = noteNoEl.value;
      if (notePhotoEl && notePhotoEl.value) patch.tenRupeeNotePhoto = notePhotoEl.value;
      if (noteStatusEl && notePhotoEl && notePhotoEl.value) {
        patch.noteStatusText = noteStatusEl.textContent.trim();
        patch.noteStatusClass = noteStatusEl.className;
      }
      updateCustomerPaymentDraft(estId, patch);
    }

    function captureAllVisibleCustomerPaymentDrafts() {
      const wrap = document.getElementById("customerEstimatesListContainer");
      if (!wrap) return;
      const seen = new Set();
      wrap.querySelectorAll('[id^="custUtr_"], [id^="custDelivMethod_"], [id^="custPaySsData_"], [id^="custNoteNo_"], [id^="custNotePhotoData_"]').forEach((el) => {
        const m = String(el.id || "").match(/^(?:custUtr|custDelivMethod|custPaySsData|custNoteNo|custNotePhotoData)_(.+)$/);
        if (m && m[1] && !seen.has(m[1])) {
          seen.add(m[1]);
          captureCustomerPaymentFormDraft(m[1]);
        }
      });
    }

    window.onCustomerPaymentDraftChange = function (estId) {
      captureCustomerPaymentFormDraft(estId);
    };

    window.isUserEditingCustomerPaymentForm = function () {
      const wrap = document.getElementById("customerEstimatesListContainer");
      const active = document.activeElement;
      if (!wrap || !active || !wrap.contains(active)) return false;
      const tag = String(active.tagName || "").toUpperCase();
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    };

    function compressNoteImageFile(file) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            const passes = [
              { maxDim: 720, quality: 0.76 },
              { maxDim: 640, quality: 0.62 },
              { maxDim: 540, quality: 0.50 },
              { maxDim: 480, quality: 0.42 }
            ];
            let bestUrl = "";
            for (const pass of passes) {
              const scale = Math.min(1, pass.maxDim / Math.max(img.width, img.height));
              canvas.width = Math.max(1, Math.round(img.width * scale));
              canvas.height = Math.max(1, Math.round(img.height * scale));
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              bestUrl = canvas.toDataURL("image/jpeg", pass.quality);
              if (bestUrl.length <= MAX_PROOF_DATA_URL_LEN) break;
            }
            resolve(bestUrl);
          };
          img.onerror = () => {
            const raw = String(reader.result || "");
            resolve(raw.length <= MAX_PROOF_DATA_URL_LEN ? raw : "");
          };
          img.src = String(reader.result || "");
        };
        reader.onerror = () => resolve("");
        reader.readAsDataURL(file);
      });
    }

    function applyCapturedNotePhotoToEstimate(estId, dataUrl, sourceLabel) {
      if (!estId || !dataUrl) return;
      const statusText = `✓ ₹10 Note Photo selected via ${sourceLabel}`;
      const statusClass = "text-[11px] font-black text-emerald-700 text-center";
      updateCustomerPaymentDraft(estId, {
        tenRupeeNotePhoto: dataUrl,
        noteStatusText: statusText,
        noteStatusClass: statusClass
      });

      const inputEl = document.getElementById(`custNotePhotoData_${estId}`);
      const previewEl = document.getElementById(`custNotePhotoPreview_${estId}`);
      const statusEl = document.getElementById(`custNotePhotoStatus_${estId}`);
      if (inputEl) inputEl.value = dataUrl;
      if (previewEl) {
        previewEl.src = dataUrl;
        previewEl.classList.remove("hidden");
      }
      if (statusEl) {
        statusEl.textContent = statusText;
        statusEl.className = statusClass;
      }
      showToast(`₹10 Note photo added via ${sourceLabel}!`, sourceLabel === "Camera" ? "📷" : "🖼️");
    }

    const estimatePaymentSsOcrState = {};

    async function applyCapturedPaymentSsToEstimate(estId, dataUrl) {
      if (!estId || !dataUrl) return;
      const scanningText = "⏳ Scanning payment screenshot via OCR to verify Official Estimate QR...";
      const scanningClass = "text-[11px] font-black text-sky-800 text-center";

      estimatePaymentSsOcrState[estId] = false;
      updateCustomerPaymentDraft(estId, {
        paymentProofPhoto: dataUrl,
        paySsStatusText: scanningText,
        paySsStatusClass: scanningClass,
        ocrVerified: false
      });

      const inputEl = document.getElementById(`custPaySsData_${estId}`);
      const previewEl = document.getElementById(`custPaySsPreview_${estId}`);
      const statusEl = document.getElementById(`custPaySsStatus_${estId}`);
      if (inputEl) inputEl.value = dataUrl;
      if (previewEl) {
        previewEl.src = dataUrl;
        previewEl.classList.remove("hidden");
      }
      if (statusEl) {
        statusEl.textContent = scanningText;
        statusEl.className = scanningClass;
      }

      const est = getEnquiriesList().find(e => e.id === estId);
      const cfg = getAppConfig();
      const expectedUpi = (est && est.upiId) || cfg.upiId || "";

      const check = await verifyEstimateQrScreenshotOCR(dataUrl, expectedUpi);
      // Ignore stale OCR result if user replaced or cleared the screenshot meanwhile.
      if (getCustomerPaymentDraft(estId).paymentProofPhoto !== dataUrl) return;

      const finalText = check.ok ? `✅ ${check.reason}` : `❌ ${check.reason}`;
      const finalClass = check.ok
        ? "text-[11px] font-black text-emerald-700 text-center"
        : "text-[11px] font-black text-red-700 text-center";
      estimatePaymentSsOcrState[estId] = Boolean(check.ok);
      updateCustomerPaymentDraft(estId, {
        paySsStatusText: finalText,
        paySsStatusClass: finalClass,
        ocrVerified: Boolean(check.ok)
      });

      // Re-query DOM in case a background sync re-rendered while OCR ran.
      const liveStatusEl = document.getElementById(`custPaySsStatus_${estId}`);
      if (liveStatusEl) {
        liveStatusEl.textContent = finalText;
        liveStatusEl.className = finalClass;
      }
      if (check.ok) {
        showToast("Official Estimate QR verified in screenshot!", "✅");
      } else {
        showToast(check.reason, "🚫");
      }
    }

    window.openTenRupeeLiveCamera = function (estId) {
      activeCameraTargetEstId = estId;
      activeCameraPurpose = "note";
      const titleEl = document.getElementById("liveCameraModalTitle");
      if (titleEl) titleEl.textContent = "📷 Capture ₹10 Note Serial Number Clearly";
      const fallbackCamInput = document.getElementById(`custNoteCamFallback_${estId}`);

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
          .then((stream) => {
            tenRupeeCameraStream = stream;
            const video = document.getElementById("tenRupeeLiveVideo");
            if (video) video.srcObject = stream;
            document.getElementById("tenRupeeLiveCameraModal").classList.remove("hidden");
          })
          .catch(() => {
            if (fallbackCamInput) {
              fallbackCamInput.value = "";
              fallbackCamInput.click();
            } else {
              showToast("Camera permission blocked. Please allow Camera or use Gallery.", "⚠️");
            }
          });
      } else if (fallbackCamInput) {
        fallbackCamInput.value = "";
        fallbackCamInput.click();
      } else {
        showToast("Live camera unavailable. Please select photo from Gallery.", "⚠️");
      }
    };

    window.openPaymentProofLiveCamera = function (estId) {
      activeCameraTargetEstId = estId;
      activeCameraPurpose = "payment_ss";
      const titleEl = document.getElementById("liveCameraModalTitle");
      if (titleEl) titleEl.textContent = "📷 Capture Payment Proof / Receipt Photo";
      const fallbackCamInput = document.getElementById(`custPaySsCamFallback_${estId}`);

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
          .then((stream) => {
            tenRupeeCameraStream = stream;
            const video = document.getElementById("tenRupeeLiveVideo");
            if (video) video.srcObject = stream;
            document.getElementById("tenRupeeLiveCameraModal").classList.remove("hidden");
          })
          .catch(() => {
            if (fallbackCamInput) {
              fallbackCamInput.value = "";
              fallbackCamInput.click();
            } else {
              showToast("Camera permission blocked. Please upload Payment SS from Gallery.", "⚠️");
            }
          });
      } else if (fallbackCamInput) {
        fallbackCamInput.value = "";
        fallbackCamInput.click();
      } else {
        showToast("Live camera unavailable. Please select Payment SS from Gallery.", "⚠️");
      }
    };

    window.closeTenRupeeLiveCameraModal = function () {
      if (tenRupeeCameraStream) {
        tenRupeeCameraStream.getTracks().forEach(t => t.stop());
        tenRupeeCameraStream = null;
      }
      const video = document.getElementById("tenRupeeLiveVideo");
      if (video) video.srcObject = null;
      document.getElementById("tenRupeeLiveCameraModal").classList.add("hidden");
    };

    window.snapTenRupeeLiveCameraPhoto = function () {
      const video = document.getElementById("tenRupeeLiveVideo");
      const canvas = document.getElementById("tenRupeeLiveCanvas");
      if (!video || !canvas || !video.videoWidth || !video.videoHeight) return;

      const maxDim = 720;
      const scale = Math.min(1, maxDim / Math.max(video.videoWidth, video.videoHeight));
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
      const targetId = activeCameraTargetEstId;
      const purpose = activeCameraPurpose;
      window.closeTenRupeeLiveCameraModal();
      if (purpose === "payment_ss") {
        applyCapturedPaymentSsToEstimate(targetId, dataUrl);
      } else if (purpose === "owner_note" || purpose === "dispatch_receipt") {
        applyOwnerModalCapturedPhoto(purpose, dataUrl, "Camera");
      } else {
        applyCapturedNotePhotoToEstimate(targetId, dataUrl, "Camera");
      }
    };

    window.triggerTenRupeeGalleryPicker = function (estId) {
      const galInput = document.getElementById(`custNoteGalleryInput_${estId}`);
      if (galInput) {
        galInput.value = "";
        galInput.click();
      }
    };

    window.triggerPaymentSsGalleryPicker = function (estId) {
      const galInput = document.getElementById(`custPaySsGalleryInput_${estId}`);
      if (galInput) {
        galInput.value = "";
        galInput.click();
      }
    };

    window.handleEstimateNoteFileSelected = async function (ev, estId, sourceLabel = "Gallery") {
      try {
        const file = ev.target && ev.target.files ? ev.target.files[0] : null;
        if (!file) return;
        const dataUrl = await compressNoteImageFile(file);
        if (!dataUrl) {
          showToast("Could not load ₹10 Note photo (too large or unreadable). Please try a clearer JPEG/PNG.", "⚠️");
          return;
        }
        applyCapturedNotePhotoToEstimate(estId, dataUrl, sourceLabel);
      } catch (err) {
        console.error("[GHWS] Note photo select failed:", err);
        showToast("Could not process ₹10 Note photo. Please try again.", "⚠️");
      }
    };

    window.handleEstimatePaymentSsSelected = async function (ev, estId) {
      try {
        const file = ev.target && ev.target.files ? ev.target.files[0] : null;
        if (!file) return;
        const dataUrl = await compressNoteImageFile(file);
        if (!dataUrl) {
          showToast("Could not load Payment SS (too large or unreadable). Please try a clearer screenshot.", "⚠️");
          return;
        }
        await applyCapturedPaymentSsToEstimate(estId, dataUrl);
      } catch (err) {
        console.error("[GHWS] Payment SS select failed:", err);
        showToast("Could not process Payment Screenshot. Please try again.", "⚠️");
      }
    };

    window.addProductToCart = function (filteredIdx) {
      const p = filteredProducts[filteredIdx];
      if (!p) return;

      const existing = cart.find(item => item.id === p.id && item.name === p.n);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          id: p.id,
          brand: p.b,
          name: p.n,
          unit: p.u || "Pc",
          photo: p.p || "",
          qty: 1,
          rh: Number(p.rh || p.r || 0),
          rl: Number(p.rl || p.rh || p.r || 0),
          ws: Number(p.ws || p.rl || p.rh || 0),
          mrp: Number(p.mrp || 0),
          tier: "rh",
          customRate: Number(p.rh || p.r || 0)
        });
      }
      updateCartCountBadge();
      renderCatalogueGrid();
      const newQty = getCartItemQuantityForProduct(p);
      showToast(`Added "${p.n}" (Qty: ${newQty}) to ${document.body.classList.contains("owner-mode") ? "Bill" : "Cart"}`, "🛒");
    };

    window.adjustProductInCart = function (filteredIdx, delta) {
      const p = filteredProducts[filteredIdx];
      if (!p) return;
      const cartIdx = cart.findIndex(item => item.id === p.id && item.name === p.n);
      if (cartIdx < 0) {
        if (delta > 0) window.addProductToCart(filteredIdx);
        return;
      }
      cart[cartIdx].qty = Math.max(0, (Number(cart[cartIdx].qty) || 0) + delta);
      if (cart[cartIdx].qty === 0) {
        cart.splice(cartIdx, 1);
      }
      updateCartCountBadge();
      renderCatalogueGrid();
    };

    function updateCartCountBadge() {
      const totalUnits = cart.reduce((acc, it) => acc + (Number(it.qty) || 0), 0);
      document.getElementById("bottomCartCountBadge").textContent = totalUnits;
      document.getElementById("cartDistinctItemsCount").textContent = cart.length;
      document.getElementById("cartTotalUnitsCount").textContent = totalUnits;
      const custDistinct = document.getElementById("custCartDistinctCount");
      const custUnits = document.getElementById("custCartTotalUnits");
      if (custDistinct) custDistinct.textContent = cart.length;
      if (custUnits) custUnits.textContent = totalUnits;
    }

    window.clearCurrentCart = function () {
      cart = [];
      activeBillMeta = { linkedEnquiryId: "" };
      const badge = document.getElementById("ownerBillLinkedEnqBadge");
      if (badge) badge.classList.add("hidden");
      const optNote = document.getElementById("custCartOptionalNote");
      if (optNote) optNote.value = "";
      updateCartCountBadge();
      renderCatalogueGrid();
      window.renderCartView();
    };
    window.toggleOwnerBillControls = function (forceCollapsed = null) {
  const body = document.getElementById("ownerBillControlsBody");
  const lbl = document.getElementById("ownerBillControlsToggleLabel");
  if (!body) return;
  const nextHidden = typeof forceCollapsed === "boolean" ? forceCollapsed : !body.classList.contains("hidden");
  body.classList.toggle("hidden", nextHidden);
  if (lbl) lbl.textContent = nextHidden ? "▸ Expand" : "▾ Collapse";
};

function resetOwnerBillAndCartForm(collapseControls = true) {
  cart = [];
  activeBillMeta = { linkedEnquiryId: "" };

  const idsToClear = [
    "cartCustomerName",
    "cartCustomerPhone",
    "cartCustomerNote",
    "custCartMandatoryName",
    "custCartOptionalNote",
    "ownerBillUtr",
    "ownerBillNoteNo",
    "ownerBillHandoverAt",
    "ownerBillReceiver"
  ];
  idsToClear.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  ["ownerBillTransportCharge", "ownerBillDiscount", "ownerBillPaid"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "0";
  });

  const delivSel = document.getElementById("ownerBillDeliveryMethod");
  if (delivSel && typeof DELIVERY_METHODS !== "undefined") {
    delivSel.value = DELIVERY_METHODS.PICKUP;
  }

  document.getElementById("ownerBillLinkedEnqBadge")?.classList.add("hidden");
  document.getElementById("ownerBillUtrWarning")?.classList.add("hidden");

  if (collapseControls) window.toggleOwnerBillControls(true);
  updateCartCountBadge();
  renderCatalogueGrid();
  window.renderCartView();
}


    window.changeCartItemQty = function (idx, delta) {
      if (!cart[idx]) return;
      cart[idx].qty = Math.max(0, (Number(cart[idx].qty) || 0) + delta);
      if (cart[idx].qty === 0) cart.splice(idx, 1);
      updateCartCountBadge();
      renderCatalogueGrid();
      window.renderCartView();
    };

    window.removeCartItem = function (idx) {
      if (!cart[idx]) return;
      cart.splice(idx, 1);
      updateCartCountBadge();
      renderCatalogueGrid();
      window.renderCartView();
    };

    window.setCartItemTier = function (idx, tier) {
      const item = cart[idx];
      if (!item) return;
      item.tier = tier;
      if (tier === "rh") item.customRate = item.rh;
      else if (tier === "rl") item.customRate = item.rl;
      else if (tier === "ws") item.customRate = item.ws;
      window.renderCartView();
    };

    window.applyCartBulkTier = function (tier) {
      cart.forEach((_, idx) => window.setCartItemTier(idx, tier));
    };

    window.updateCartItemCustomRate = function (idx, val) {
      if (!cart[idx]) return;
      cart[idx].tier = "custom";
      cart[idx].customRate = Math.max(0, parseFloat(val) || 0);
      window.renderCartView();
    };

    window.renderCartView = function () {
      const isOwnerMode = document.body.classList.contains("owner-mode");
      const listEl = document.getElementById("cartItemsListContainer");
      updateCartCountBadge();

      if (cart.length === 0) {
        listEl.innerHTML = `<div class="py-8 text-center text-xs text-stone-400 font-bold">Your selection list is empty. Tap "+ Add" on items in Catalogue.</div>`;
      } else {
        listEl.innerHTML = cart.map((it, idx) => {
          const lineAmt = (Number(it.customRate) || 0) * (Number(it.qty) || 0);
          const photoBox = it.photo
            ? `<img src="${escapeAttr(it.photo)}" alt="${escapeAttr(it.name)}" class="w-12 h-12 rounded-xl object-contain bg-white border border-[#D6C7B5] p-1 shrink-0" />`
            : `<div class="w-12 h-12 rounded-xl bg-white border border-[#D6C7B5] flex items-center justify-center text-lg shrink-0">🧰</div>`;

          return `
            <div class="bg-[#FAF6F0] border border-[#E7DDD0] rounded-2xl p-3 space-y-2">
              <div class="flex items-center justify-between gap-2.5">
                ${photoBox}
                <div class="min-w-0 flex-1">
                  <span class="text-[9px] font-black uppercase text-[#B45309]">${escapeHtml(it.brand)} • #${escapeHtml(it.id)}</span>
                  <p class="text-xs font-black text-[#1C1410] leading-snug">${escapeHtml(it.name)}</p>
                  <span class="text-[10px] font-bold text-stone-500">Unit: ${escapeHtml(it.unit || "Pc")}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <button type="button" onclick="window.changeCartItemQty(${idx}, -1)" class="w-7 h-7 rounded-lg bg-white border border-[#D6C7B5] font-black text-xs cursor-pointer">-</button>
                  <span class="w-6 text-center text-xs font-black">${it.qty}</span>
                  <button type="button" onclick="window.changeCartItemQty(${idx}, 1)" class="w-7 h-7 rounded-lg bg-[#241711] text-[#FBBF24] font-black text-xs cursor-pointer">+</button>
                  <button type="button" onclick="window.removeCartItem(${idx})" title="Remove item" class="ml-1 w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-black text-xs cursor-pointer">✕</button>
                </div>
              </div>

              ${isOwnerMode ? `
                <div class="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#E7DDD0] text-[11px]">
                  <div class="flex items-center gap-1">
                    <button type="button" onclick="window.setCartItemTier(${idx}, 'rh')" class="px-2 py-0.5 rounded font-black cursor-pointer ${it.tier === "rh" ? "bg-[#F59E0B] text-[#1A100C]" : "bg-white border border-stone-300"}">1: ₹${it.rh}</button>
                    <button type="button" onclick="window.setCartItemTier(${idx}, 'rl')" class="px-2 py-0.5 rounded font-black cursor-pointer ${it.tier === "rl" ? "bg-[#241711] text-[#FBBF24]" : "bg-white border border-stone-300"}">2: ₹${it.rl}</button>
                    <button type="button" onclick="window.setCartItemTier(${idx}, 'ws')" class="px-2 py-0.5 rounded font-black cursor-pointer ${it.tier === "ws" ? "bg-emerald-700 text-white" : "bg-white border border-stone-300"}">3: ₹${it.ws}</button>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <span>₹</span>
                    <input type="number" min="0" value="${it.customRate}" onchange="window.updateCartItemCustomRate(${idx}, this.value)" class="w-20 px-2 py-0.5 rounded border border-[#D6C7B5] bg-white font-black text-right" />
                    <strong class="text-[#241711]">= ₹${lineAmt.toLocaleString("en-IN")}</strong>
                  </div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("");
      }

      if (isOwnerMode) {
        const subtotal = cart.reduce((sum, it) => sum + (Number(it.customRate) || 0) * (Number(it.qty) || 0), 0);
        const transportCharge = Math.max(0, parseFloat(document.getElementById("ownerBillTransportCharge")?.value) || 0);
        const discount = Math.max(0, parseFloat(document.getElementById("ownerBillDiscount").value) || 0);
        const netTotal = Math.max(0, subtotal + transportCharge - discount);
        const paid = Math.max(0, parseFloat(document.getElementById("ownerBillPaid").value) || 0);
        const due = Math.max(0, netTotal - paid);

        document.getElementById("ownerBillSubtotal").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
        document.getElementById("ownerBillNet").textContent = `₹${netTotal.toLocaleString("en-IN")}`;
        document.getElementById("ownerBillDue").textContent = `₹${due.toLocaleString("en-IN")}`;
        renderSavedBillsHistory();
      }
    };

    window.sendCustomerQuotationToOwner = async function () {
      if (cart.length === 0) {
        showToast("Please select at least 1 item first.", "⚠️");
        return;
      }
      const cartNameInput = document.getElementById("custCartMandatoryName");
      const rawCustName = (cartNameInput ? cartNameInput.value.trim() : "")
        || ((currentSession?.name && currentSession.name !== "Customer") ? currentSession.name.trim() : "")
        || document.getElementById("cartCustomerName").value.trim();

      if (!rawCustName || rawCustName.toLowerCase() === "customer" || rawCustName.length < 2) {
        showToast("Customer / Shop Name is mandatory before asking for a quotation!", "⚠️");
        if (cartNameInput) cartNameInput.focus();
        return;
      }
      if (currentSession) {
        currentSession.name = rawCustName;
        writeJson(KEYS.SESSION, currentSession);
      }
      const cName = rawCustName;
      const cPhone = normalizePhone10(currentSession?.phone || document.getElementById("cartCustomerPhone").value) || "9999999999";
      const cNote = (document.getElementById("custCartOptionalNote")?.value || "").trim();

      const enqId = generateUniqueGhwsId("ENQ");
      const nowStr = formatEstimateDateTime(new Date());

      const newEnquiry = {
        id: enqId,
        _ts: Date.now(),
        createdAt: nowStr,
        customerName: cName,
        customerPhone: cPhone,
        note: cNote,
        stage: "PENDING",
        items: cart.map(it => ({
          id: it.id,
          brand: it.brand,
          name: it.name,
          unit: it.unit || "Pc",
          photo: (typeof it.photo === "string" && !it.photo.startsWith("data:")) ? it.photo : "",
          qty: Number(it.qty) || 1,
          rh: Number(it.rh || 0),
          rl: Number(it.rl || 0),
          ws: Number(it.ws || 0),
          mrp: Number(it.mrp || 0),
          tier: "rh",
          selectedRate: Number(it.rh || 0)
        })),
        transportCharge: 0,
        grandTotal: 0,
        paidAmount: 0,
        bankAccountVerified: false,
        bankVerifiedAt: "",
        deliveryMethod: DELIVERY_METHODS.PICKUP,
        deliveryAddress: "",
        utrRef: "",
        paymentProofPhoto: "",
        tenRupeeNoteNo: "",
        tenRupeeNotePhoto: "",
        tenRupeeNoteLocked: false,
        tenRupeeNoteVerified: false,
        noteRefillCount: 0,
        noteAuditLog: [],
        handoverAt: "",
        handoverReceiver: "",
        deliveryDone: false,
        deliveryDoneAt: "",
        deliveryDoneMessage: ""
      };

      const list = getEnquiriesList();
      list.unshift(newEnquiry);
      const savePromise = saveEnquiriesList(list, enqId);

      const totalItems = cart.length;
      const totalQty = cart.reduce((sum, it) => sum + (Number(it.qty) || 1), 0);

      const headerLines = [
        "*NEW QUOTE REQUEST*",
        GHWS_DIV_DARK,
        `ID   : ${enqId}`,
        `From : ${cName} (+91 ${cPhone})`,
        `Date : ${nowStr}`
      ];
      if (cNote) headerLines.push(`Note : ${cNote}`);
      headerLines.push(
        GHWS_DIV_LIGHT,
        "",
        "*ITEMS REQUESTED*",
        ""
      );

      const itemLines = [];
      cart.forEach((it, idx) => {
        const qtyVal = Number(it.qty) || 1;
        const unitStr = it.unit ? ` ${it.unit}` : "";
        const safeName = typeof sanitizeWaText === "function" ? sanitizeWaText(it.name) : String(it.name || "");
        const safeBrand = typeof cleanDisplayBrand === "function" ? cleanDisplayBrand(it.brand) : String(it.brand || "");
        itemLines.push(`${idx + 1}. ${safeName}${safeBrand ? " (" + safeBrand + ")" : ""} [#${it.id}]`);
        itemLines.push(`   Qty: ${qtyVal}${unitStr}`);
        itemLines.push("");
      });

      const footerLines = [
        GHWS_DIV_LIGHT,
        `Total Items : ${totalItems} | Total Qty : ${totalQty}`,
        "",
        GHWS_DIV_DARK,
        "Please share quote in the app.",
        GHWS_DIV_DARK
      ];

      const fullQuotationMsg = [...headerLines, ...itemLines, ...footerLines].join("\n");
      const waUrl = `https://wa.me/${OWNER_WHATSAPP_WA}?text=${encodeURIComponent(fullQuotationMsg)}`;

      const sentBanner = document.getElementById("custLastQuotationSentBanner");
      const sentMeta = document.getElementById("custLastQuotationSentMeta");
      const sentWaLink = document.getElementById("custLastQuotationWaLink");
      if (sentMeta) {
        sentMeta.textContent = `${enqId} (${cart.length} item${cart.length > 1 ? "s" : ""}) sent to Owner Enquiries at ${nowStr}.`;
      }
      if (sentWaLink) {
        sentWaLink.href = waUrl;
      }
      if (sentBanner) {
        sentBanner.classList.remove("hidden");
      }

      cart = [];
      if (document.getElementById("custCartOptionalNote")) document.getElementById("custCartOptionalNote").value = "";
      updateCartCountBadge();
      renderCatalogueGrid();
      window.renderCartView();
      window.switchBottomNav("estimates");

      const savedOk = await Promise.race([
        Promise.resolve(savePromise),
        new Promise((resolve) => setTimeout(() => resolve("timeout"), 2500))
      ]);
      launchDirectWhatsAppUrl(waUrl);
      showToast(
        savedOk === true
          ? `Quotation ${enqId} saved to Cloud & opening WhatsApp!`
          : `Quotation ${enqId} syncing — opening WhatsApp!`,
        savedOk === true ? "✅" : "⏳"
      );
    };

    function findDuplicateUtrRecord(utrRaw, excludeId = "") {
      const cleanUtr = String(utrRaw || "").trim().toUpperCase();
      if (!cleanUtr) return null;

      const bills = getSavedBillsList();
      for (const b of bills) {
        if (excludeId && b.id === excludeId) continue;
        if (String(b.utr || "").trim().toUpperCase() === cleanUtr) {
          return { refType: "Bill", refId: b.id, date: b.date, party: b.party };
        }
      }

      const enqs = getEnquiriesList();
      for (const e of enqs) {
        if (excludeId && e.id === excludeId) continue;
        if (activeBillMeta.linkedEnquiryId && e.id === activeBillMeta.linkedEnquiryId) continue;
        if (String(e.utrRef || "").trim().toUpperCase() === cleanUtr) {
          return { refType: "Estimate", refId: e.id, date: e.createdAt, party: e.customerName };
        }
      }
      return null;
    }

    function findDuplicateNoteRecord(noteRaw, excludeId = "") {
      const cleanNote = normalizeTenRupeeNote(noteRaw);
      if (!cleanNote) return null;

      const bills = getSavedBillsList();
      for (const b of bills) {
        if (excludeId && b.id === excludeId) continue;
        if (normalizeTenRupeeNote(b.noteNo) === cleanNote) {
          return { refType: "Bill", refId: b.id, date: b.date, party: b.party };
        }
      }

      const enqs = getEnquiriesList();
      for (const e of enqs) {
        if (excludeId && e.id === excludeId) continue;
        if (activeBillMeta.linkedEnquiryId && e.id === activeBillMeta.linkedEnquiryId) continue;
        if (normalizeTenRupeeNote(e.tenRupeeNoteNo) === cleanNote) {
          return { refType: "Estimate", refId: e.id, date: e.createdAt, party: e.customerName };
        }
        if (Array.isArray(e.noteAuditLog)) {
          const histMatch = e.noteAuditLog.find(h => normalizeTenRupeeNote(h.previousNoteNo) === cleanNote);
          if (histMatch) {
            return { refType: "Cleared Note Log", refId: e.id, date: histMatch.clearedAt, party: e.customerName };
          }
        }
      }
      return null;
    }

    window.validateBillLocks = function () {
      const utrInput = document.getElementById("ownerBillUtr");
      const noteInput = document.getElementById("ownerBillNoteNo");
      const warnBox = document.getElementById("ownerBillUtrWarning");
      if (!warnBox) return false;

      const warnings = [];
      const dupUtr = utrInput ? findDuplicateUtrRecord(utrInput.value) : null;
      if (dupUtr) {
        warnings.push(`⚠️ DUPLICATE UTR: "${escapeHtml(utrInput.value.trim())}" already used on ${escapeHtml(dupUtr.refType)} <strong>${escapeHtml(dupUtr.refId)}</strong> (${escapeHtml(dupUtr.party)}, ${escapeHtml(dupUtr.date)}).`);
      }

      const dupNote = noteInput ? findDuplicateNoteRecord(noteInput.value) : null;
      if (dupNote) {
        warnings.push(`⚠️ DUPLICATE ₹10 NOTE: Serial "${escapeHtml(formatTenRupeeNoteDisplay(noteInput.value))}" already used/logged on ${escapeHtml(dupNote.refType)} <strong>${escapeHtml(dupNote.refId)}</strong> (${escapeHtml(dupNote.party)}, ${escapeHtml(dupNote.date)}).`);
      }

      if (warnings.length > 0) {
        warnBox.innerHTML = warnings.join("<br/>");
        warnBox.classList.remove("hidden");
        return true;
      }
      warnBox.classList.add("hidden");
      return false;
    };

    window.saveBillAndCloseEnquiry = function (enqId) {
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === enqId);
      if (idx < 0) return false;
      const enq = list[idx];

      if (!enq.bankAccountVerified || !enq.tenRupeeNoteVerified) {
        showToast("Verify both Step 1 (Bank A/C) and Step 2 (Handover/Dispatch) first!", "🔒");
        window.openOwnerConfirmPaidModal(enqId);
        return false;
      }

      const bills = getSavedBillsList();
      const existingBill = bills.find(b => b && b.linkedEnquiryId === enq.id);
      let savedBill = existingBill || null;

      if (!existingBill) {
        const items = (enq.items || []).map(it => {
          const rate = Number(it.selectedRate ?? it.rh ?? 0);
          const qty = Number(it.qty) || 1;
          return { name: it.name, qty, unit: it.unit || "Pc", rate, amount: rate * qty };
        });
        const subtotal = items.reduce((s, it) => s + it.amount, 0);
        const transportCharge = Number(enq.transportCharge || 0);
        const netTotal = Math.max(0, subtotal + transportCharge);
        const paid = Number(enq.paidAmount || netTotal);
        const handoverAt = enq.handoverAt || enq.deliveryDoneAt || formatEstimateDateTime(new Date());

        savedBill = {
          id: generateUniqueGhwsId("BILL"),
          _ts: Date.now(),
          date: new Date().toLocaleDateString("en-IN"),
          party: enq.customerName || "Customer",
          phone: normalizePhone10(enq.customerPhone),
          utr: enq.utrRef || "",
          noteNo: enq.tenRupeeNoteNo || "",
          deliveryMethod: enq.deliveryMethod || DELIVERY_METHODS.PICKUP,
          handoverAt,
          receiver: enq.handoverReceiver || enq.receiverName || enq.deliveryAddress || "",
          linkedEnquiryId: enq.id,
          items,
          subtotal,
          transportCharge,
          discount: 0,
          total: netTotal,
          paid
        };
        bills.unshift(savedBill);
        writeJson(KEYS.BILLS, bills);
        if (typeof GhwsFirebaseSync !== "undefined" && typeof GhwsFirebaseSync.pushBill === "function") {
          GhwsFirebaseSync.pushBill(savedBill);
        }
      }

      list[idx].stage = "BILLED";
      list[idx].loadedToBill = true;
      list[idx].bankAccountVerified = true;
      list[idx].tenRupeeNoteVerified = true;
      list[idx].deliveryDone = true;
      list[idx].deliveryDoneAt = list[idx].deliveryDoneAt || list[idx].handoverAt || formatEstimateDateTime(new Date());
      saveEnquiriesList(list, enqId);

      if (activeBillMeta && activeBillMeta.linkedEnquiryId === enqId) {
        resetOwnerBillAndCartForm(true);
      }

      updateEnquiryBadges();
      renderEnquiriesPage();
      window.switchBottomNav("cart");
      if (typeof renderSavedBillsHistory === "function") renderSavedBillsHistory();
      showToast(
        existingBill
          ? `Order ${enq.id} closed (linked to ${existingBill.id})!`
          : `Saved ${savedBill.id} & moved ${enq.id} to Billed & Closed!`,
        "✅"
      );
      return true;
    };

    window.loadConfirmedEnquiryToBill = function (enqId) {
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === enqId);
      if (idx < 0) return;
      const enq = list[idx];

      if (!enq.bankAccountVerified || !enq.tenRupeeNoteVerified) {
        showToast("Strict Gate: Verify both Bank A/C payment and Handover/Dispatch first!", "🔒");
        window.openOwnerConfirmPaidModal(enqId);
        return;
      }

      cart = (enq.items || []).map(it => {
        const rate = Number(it.selectedRate ?? it.rh ?? 0);
        return {
          id: it.id || String(Date.now()),
          brand: it.brand || "GENERAL",
          name: it.name,
          unit: it.unit || "Pc",
          photo: it.photo || "",
          qty: Number(it.qty) || 1,
          rh: Number(it.rh ?? rate),
          rl: Number(it.rl ?? rate),
          ws: Number(it.ws ?? rate),
          mrp: Number(it.mrp || 0),
          tier: it.tier || "custom",
          customRate: rate
        };
      });

      activeBillMeta = { linkedEnquiryId: enq.id };
      document.getElementById("cartCustomerName").value = enq.customerName || "";
      document.getElementById("cartCustomerPhone").value = enq.customerPhone || "";
      document.getElementById("cartCustomerNote").value = `From ${enq.id}`;
      document.getElementById("ownerBillTransportCharge").value = Number(enq.transportCharge || 0);
      if (enq.paidAmount) {
        document.getElementById("ownerBillPaid").value = enq.paidAmount;
      }
      if (enq.utrRef) {
        document.getElementById("ownerBillUtr").value = enq.utrRef;
      }
      if (enq.tenRupeeNoteNo && document.getElementById("ownerBillNoteNo")) {
        document.getElementById("ownerBillNoteNo").value = enq.tenRupeeNoteNo;
      }
      if (enq.deliveryMethod && document.getElementById("ownerBillDeliveryMethod")) {
        document.getElementById("ownerBillDeliveryMethod").value = enq.deliveryMethod;
      }
      document.getElementById("ownerBillHandoverAt").value = enq.handoverAt || formatEstimateDateTime(new Date());
      if (enq.handoverReceiver || enq.deliveryAddress) {
        document.getElementById("ownerBillReceiver").value = enq.handoverReceiver || enq.deliveryAddress || "";
      }

      const badge = document.getElementById("ownerBillLinkedEnqBadge");
      if (badge) {
        badge.textContent = `Linked: ${enq.id}`;
        badge.classList.remove("hidden");
      }

      list[idx].loadedToBill = true;
      saveEnquiriesList(list, enqId);
      updateCartCountBadge();
      window.switchBottomNav("cart");
      window.renderCartView();
      window.validateBillLocks();
      showToast(`Verified order ${enq.id} loaded into Bill! Tap 'Save & Clear' to finalize.`, "🧾");
    };

    window.ownerResetTenRupeeNoteForRefill = function (enqId) {
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === enqId);
      if (idx < 0) return;
      const enq = list[idx];

      if (enq.tenRupeeNoteVerified) {
        showToast("Cannot reset ₹10 Note after physical handover is already completed!", "🚫");
        return;
      }

      const nowStr = formatEstimateDateTime(new Date());
      if (!Array.isArray(list[idx].noteAuditLog)) list[idx].noteAuditLog = [];
      if (enq.tenRupeeNoteNo || enq.tenRupeeNotePhoto) {
        list[idx].noteAuditLog.push({
          previousNoteNo: enq.tenRupeeNoteNo || "(Photo Only)",
          clearedAt: nowStr,
          reason: "Cleared by Owner before handover — Re-Fill allowed"
        });
      }

      list[idx].noteRefillCount = (Number(enq.noteRefillCount) || 0) + 1;
      list[idx].tenRupeeNoteNo = "";
      list[idx].tenRupeeNotePhoto = "";
      list[idx].tenRupeeNoteLocked = false;
      list[idx].noteRefillAllowed = true;
      saveEnquiriesList(list, enqId);
      renderEnquiriesPage();
      showToast(`Previous ₹10 Note logged in audit history & unlocked for customer refill (#${list[idx].noteRefillCount}).`, "🔄");
    };

    function buildFormattedPaymentReceivedPendingDeliveryMessage(enq, paidAmt, nowStr) {
      const phone10 = normalizePhone10(enq.customerPhone);
      const phoneDisplay = phone10 ? `(+91 ${phone10})` : "(+91 XXXXXXXXXX)";
      const noteDisplay = String(enq.tenRupeeNoteNo || "").trim();
      const utrDisplay = String(enq.utrRef || "").trim();
      const paidFormatted = Number(paidAmt || enq.paidAmount || enq.grandTotal || 0).toLocaleString("en-IN");

      const lines = [
        "*GURU HARDWARE STORE*",
        "*PAYMENT RECEIVED* ✅",
        GHWS_DIV_DARK,
        `Order : ${enq.id}`,
        `Paid  : *₹ ${paidFormatted}* (Verified in A/C)`,
        `Name  : ${enq.customerName || "Customer"} ${phoneDisplay}`
      ];
      if (utrDisplay) lines.push(`UTR   : ${utrDisplay}`);
      lines.push(
        `Date  : ${nowStr}`,
        "",
        "Track Order:",
        GHWS_STORE_LINKS.app,
        GHWS_DIV_LIGHT,
        ""
      );

      if (noteDisplay) {
        lines.push(
          "*DELIVERY OTP*",
          "",
          "Hand over this exact ₹ 10 note at",
          "pickup / local delivery:",
          "",
          `👉 *${noteDisplay}*`
        );
      } else {
        lines.push(
          "*DISPATCH STATUS*",
          "",
          "Your order is being packed for dispatch."
        );
      }

      lines.push(
        "",
        "Freight borne by customer.",
        GHWS_DIV_DARK,
        `Helpline : ${GHWS_STORE_LINKS.helpline}`,
        GHWS_DIV_DARK
      );
      return lines.join("\n");
    }

    function dispatchCustomerPaymentVerifiedNotification(enq, paidAmt, nowStr) {
      const msgText = buildFormattedPaymentReceivedPendingDeliveryMessage(enq, paidAmt, nowStr);
      const digits = normalizePhone10(enq.customerPhone);
      const waUrl = digits.length === 10
        ? `https://wa.me/91${digits}?text=${encodeURIComponent(msgText)}`
        : `https://wa.me/?text=${encodeURIComponent(msgText)}`;
      launchDirectWhatsAppUrl(waUrl);
    }

    function buildFormattedDeliveryDoneMessage(enq, nowStr, receiver, noteDisplay) {
      const method = enq.deliveryMethod || DELIVERY_METHODS.PICKUP;
      const isTransport = method === DELIVERY_METHODS.TRANSPORT || Boolean(enq.dispatchLrNo && !enq.tenRupeeNoteNo);
      const cleanNote = String(noteDisplay || enq.tenRupeeNoteNo || "Verified").trim();

      const lines = [
        "*GURU HARDWARE STORE*",
        isTransport ? "*DISPATCHED* 🚛" : "*DELIVERED* ✅",
        GHWS_DIV_DARK,
        `Order : ${enq.id}`,
        `Name  : ${enq.customerName || "Customer"}`,
        GHWS_DIV_LIGHT,
        ""
      ];

      if (isTransport) {
        const transportName = String(enq.dispatchTransportName || receiver || "Transport").trim();
        const lrNo = String(enq.dispatchLrNo || cleanNote || "").trim();
        lines.push(
          `Transport  : ${transportName}`,
          `LR / Bilty : *${lrNo}*`,
          `Date       : ${nowStr}`,
          "Freight    : To Pay (borne by customer)",
          "Receipt photo is available in the app."
        );
      } else {
        lines.push(
          `Mode      : ${method}`,
          `Handed To : ${receiver}`,
          `Date      : ${nowStr}`,
          `Note OTP  : ${cleanNote} (Verified)`
        );
      }

      lines.push(
        "",
        "Thank you for shopping with us!",
        "",
        "View Order in App:",
        GHWS_STORE_LINKS.app,
        GHWS_DIV_DARK,
        ...buildStoreFollowLinksLines(),
        GHWS_DIV_DARK,
        `Helpline : ${GHWS_STORE_LINKS.helpline}`
      );
      return lines.join("\n");
    }

    function dispatchCustomerDeliveryDoneNotification(enq, nowStr, receiver, noteDisplay) {
      const msgText = buildFormattedDeliveryDoneMessage(enq, nowStr, receiver, noteDisplay);
      const digits = normalizePhone10(enq.customerPhone);
      const waUrl = digits.length === 10
        ? `https://wa.me/91${digits}?text=${encodeURIComponent(msgText)}`
        : `https://wa.me/?text=${encodeURIComponent(msgText)}`;
      launchDirectWhatsAppUrl(waUrl);
    }

    window.sendCurrentBillPdfViaWhatsApp = async function () {
      if (cart.length === 0) {
        showToast("Add items to Bill first.", "⚠️");
        return;
      }
      const partyName = document.getElementById("cartCustomerName").value.trim() || "Walk-in Customer";
      const partyPhone = normalizePhone10(document.getElementById("cartCustomerPhone").value);
      const dateStr = new Date().toLocaleDateString("en-IN");

      const items = cart.map(it => {
        const rate = Number(it.customRate) || 0;
        const qty = Number(it.qty) || 1;
        return { name: it.name, qty, unit: it.unit || "Pc", rate, amount: rate * qty };
      });
      const subtotal = items.reduce((s, it) => s + it.amount, 0);
      const transportCharge = Math.max(0, parseFloat(document.getElementById("ownerBillTransportCharge")?.value) || 0);
      const discount = Math.max(0, parseFloat(document.getElementById("ownerBillDiscount").value) || 0);
      const netTotal = Math.max(0, subtotal + transportCharge - discount);
      const paid = Math.max(0, parseFloat(document.getElementById("ownerBillPaid").value) || 0);
      const due = Math.max(0, netTotal - paid);
      const utr = (document.getElementById("ownerBillUtr")?.value || "").trim();
      const noteNo = formatTenRupeeNoteDisplay(document.getElementById("ownerBillNoteNo")?.value || "");
      const deliveryMethod = document.getElementById("ownerBillDeliveryMethod")?.value || DELIVERY_METHODS.PICKUP;
      const handoverAt = (document.getElementById("ownerBillHandoverAt")?.value || "").trim() || new Date().toLocaleString("en-IN");
      const receiver = (document.getElementById("ownerBillReceiver")?.value || "").trim();

      const pdfBytes = WhatsAppPdfShare.createInvoicePdfBytes({
        docTitle: "TAX / RETAIL BILL",
        partyName,
        partyPhone,
        dateStr,
        items,
        subtotal,
        transportCharge,
        discount,
        netTotal,
        paid,
        due,
        utr,
        noteNo,
        deliveryMethod,
        receiver,
        handoverAt
      });

      const textLines = [
        "*GURU HARDWARE STORE*",
        "*BILL*",
        GHWS_DIV_DARK,
        `Date  : ${dateStr}`,
        `Party : ${partyName}${partyPhone ? " (+91 " + partyPhone + ")" : ""}`,
        `Mode  : ${deliveryMethod}`,
        utr ? `UTR   : ${utr}` : "",
        noteNo ? `Note  : ${noteNo}` : "",
        receiver ? `Handover : ${receiver} (${handoverAt})` : `Time  : ${handoverAt}`,
        GHWS_DIV_LIGHT,
        "",
        ...items.flatMap((it, i) => [
          `${i + 1}. ${typeof sanitizeWaText === "function" ? sanitizeWaText(it.name) : it.name}`,
          `   ${it.qty} × ₹ ${it.rate.toLocaleString("en-IN")} = ₹ ${it.amount.toLocaleString("en-IN")}`,
          ""
        ]),
        transportCharge > 0 ? `Transport : ₹ ${transportCharge.toLocaleString("en-IN")}` : "",
        discount > 0 ? `Discount  : -₹ ${discount.toLocaleString("en-IN")}` : "",
        GHWS_DIV_DARK,
        `*NET TOTAL : ₹ ${netTotal.toLocaleString("en-IN")}*`,
        `Paid : ₹ ${paid.toLocaleString("en-IN")} | Due : ₹ ${due.toLocaleString("en-IN")}`,
        GHWS_DIV_LIGHT,
        "Freight borne by customer.",
        "",
        ...buildStoreCompactLinksLines(),
        GHWS_DIV_DARK,
        `Helpline : ${GHWS_STORE_LINKS.helpline}`
      ].filter((line, idx, arr) => {
        if (line === "") return arr[idx - 1] !== "";
        return Boolean(line);
      });

      const result = await WhatsAppPdfShare.sharePdfOrTextOnWhatsApp({
        filename: `GHWS_Bill_${partyName.replace(/\s+/g, "_")}_${Date.now()}.pdf`,
        pdfBytes,
        title: `GHWS Bill - ${partyName}`,
        textMessage: textLines.join("\n"),
        targetPhone: partyPhone
      });

      if (result === "file_shared") showToast("Bill PDF shared!", "📲");
      else if (result === "whatsapp_text") showToast("Opened Bill on WhatsApp!", "📲");
    };

    window.saveOwnerBillRecord = function () {
      if (cart.length === 0) {
        showToast("Add items to Bill first.", "⚠️");
        return;
      }
      const partyName = document.getElementById("cartCustomerName").value.trim() || "Walk-in Customer";
      const partyPhone = normalizePhone10(document.getElementById("cartCustomerPhone").value);
      const dateStr = new Date().toLocaleDateString("en-IN");
      const utr = (document.getElementById("ownerBillUtr")?.value || "").trim();
      const noteNo = formatTenRupeeNoteDisplay(document.getElementById("ownerBillNoteNo")?.value || "");
      const deliveryMethod = document.getElementById("ownerBillDeliveryMethod")?.value || DELIVERY_METHODS.PICKUP;
      const handoverAt = (document.getElementById("ownerBillHandoverAt")?.value || "").trim() || formatEstimateDateTime(new Date());
      const receiver = (document.getElementById("ownerBillReceiver")?.value || "").trim();

      if ((utr || noteNo) && window.validateBillLocks()) {
        showToast("Blocked: Duplicate UTR or ₹10 Note detected! Resolve warning before saving.", "🚫");
        return;
      }

      const items = cart.map(it => {
        const rate = Number(it.customRate) || 0;
        const qty = Number(it.qty) || 1;
        return { name: it.name, qty, unit: it.unit || "Pc", rate, amount: rate * qty };
      });
      const subtotal = items.reduce((s, it) => s + it.amount, 0);
      const transportCharge = Math.max(0, parseFloat(document.getElementById("ownerBillTransportCharge")?.value) || 0);
      const discount = Math.max(0, parseFloat(document.getElementById("ownerBillDiscount").value) || 0);
      const netTotal = Math.max(0, subtotal + transportCharge - discount);
      const paid = Math.max(0, parseFloat(document.getElementById("ownerBillPaid").value) || 0);

      const newBill = {
        id: generateUniqueGhwsId("BILL"),
        _ts: Date.now(),
        date: dateStr,
        party: partyName,
        phone: partyPhone,
        utr: utr,
        noteNo: noteNo,
        deliveryMethod: deliveryMethod,
        handoverAt: handoverAt,
        receiver: receiver,
        linkedEnquiryId: activeBillMeta.linkedEnquiryId || "",
        items,
        subtotal,
        transportCharge,
        discount,
        total: netTotal,
        paid
      };
      const bills = getSavedBillsList();
      bills.unshift(newBill);
      writeJson(KEYS.BILLS, bills);
      GhwsFirebaseSync.pushBill(newBill);

      if (activeBillMeta.linkedEnquiryId) {
        const enqs = getEnquiriesList();
        const eIdx = enqs.findIndex(e => e.id === activeBillMeta.linkedEnquiryId);
        if (eIdx >= 0) {
          enqs[eIdx].stage = "BILLED";
          enqs[eIdx].loadedToBill = true;
          enqs[eIdx].bankAccountVerified = true;
          enqs[eIdx].bankVerifiedAt = enqs[eIdx].bankVerifiedAt || handoverAt;
          if (utr) enqs[eIdx].utrRef = utr;
          if (noteNo) {
            enqs[eIdx].tenRupeeNoteNo = noteNo;
            enqs[eIdx].tenRupeeNoteLocked = true;
            enqs[eIdx].tenRupeeNoteVerified = true;
            enqs[eIdx].deliveryDone = true;
            enqs[eIdx].deliveryDoneAt = handoverAt;
            enqs[eIdx].deliveryDoneMessage = `✅ Delivery Completed! Order ${enqs[eIdx].id} was handed over to ${receiver || "Verified Bearer"} after verifying ₹10 Note OTP (${noteNo}) on ${handoverAt}.`;
          }
          enqs[eIdx].deliveryMethod = deliveryMethod;
          enqs[eIdx].handoverAt = handoverAt;
          if (receiver) enqs[eIdx].handoverReceiver = receiver;
          saveEnquiriesList(enqs, activeBillMeta.linkedEnquiryId);
        }
      }

        renderSavedBillsHistory();
  resetOwnerBillAndCartForm(true);
      showToast("Bill saved & synced to Cloud!", "💾");
    };

    function renderSavedBillsHistory() {
      const wrap = document.getElementById("savedBillsHistoryContainer");
      const bills = getSavedBillsList();
      if (bills.length === 0) {
        wrap.innerHTML = `<p class="text-stone-400 py-3 text-center">No saved bills yet.</p>`;
        return;
      }
      wrap.innerHTML = bills.slice(0, 20).map((b, idx) => {
        const due = Math.max(0, (Number(b.total) || 0) - (Number(b.paid) || 0));
        return `
          <div class="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#E7DDD0] flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="font-black text-[#241711] truncate">${escapeHtml(b.id)} • ${escapeHtml(b.party)}</p>
              <p class="text-[10px] text-stone-500">${escapeHtml(b.date)} • Total: ₹${Number(b.total).toLocaleString("en-IN")} • Due: <strong class="text-red-700">₹${due.toLocaleString("en-IN")}</strong></p>
              ${(b.utr || b.noteNo || b.receiver || b.deliveryMethod) ? `<p class="text-[10px] text-stone-600 truncate">${b.deliveryMethod ? escapeHtml(b.deliveryMethod) + " • " : ""}${b.utr ? "UTR: " + escapeHtml(b.utr) + " • " : ""}${b.noteNo ? "₹10 Note: " + escapeHtml(b.noteNo) + " • " : ""}${b.receiver ? "To: " + escapeHtml(b.receiver) : ""}</p>` : ""}
            </div>
            <button type="button" onclick="window.shareSavedBillOnWhatsApp(${idx})" class="shrink-0 bg-emerald-700 text-white text-[10px] font-black px-2.5 py-1.5 rounded-lg cursor-pointer">
              📲 WA PDF
            </button>
          </div>
        `;
      }).join("");
    }

    window.shareSavedBillOnWhatsApp = async function (billIdx) {
      const b = getSavedBillsList()[billIdx];
      if (!b) return;
      const due = Math.max(0, (Number(b.total) || 0) - (Number(b.paid) || 0));
      const pdfBytes = WhatsAppPdfShare.createInvoicePdfBytes({
        docTitle: b.id,
        partyName: b.party,
        partyPhone: b.phone || "",
        dateStr: b.date,
        items: b.items || [],
        subtotal: b.subtotal || b.total,
        transportCharge: b.transportCharge || 0,
        discount: b.discount || 0,
        netTotal: b.total,
        paid: b.paid || 0,
        due,
        utr: b.utr || "",
        noteNo: b.noteNo || "",
        deliveryMethod: b.deliveryMethod || "",
        receiver: b.receiver || "",
        handoverAt: b.handoverAt || ""
      });
      const textMessage = [
        "*GURU HARDWARE STORE*",
        `*${b.id}*`,
        GHWS_DIV_DARK,
        `Date     : ${b.date}`,
        `Party    : ${b.party}`,
        b.deliveryMethod ? `Mode     : ${b.deliveryMethod}` : "",
        b.utr ? `UTR      : ${b.utr}` : "",
        b.noteNo ? `Note OTP : ${b.noteNo}` : "",
        b.receiver ? `Handover : ${b.receiver}${b.handoverAt ? " (" + b.handoverAt + ")" : ""}` : "",
        GHWS_DIV_LIGHT,
        `*TOTAL : ₹ ${Number(b.total || 0).toLocaleString("en-IN")}*`,
        `Paid : ₹ ${Number(b.paid || 0).toLocaleString("en-IN")} | Due : ₹ ${Number(due || 0).toLocaleString("en-IN")}`,
        "Freight borne by customer.",
        "",
        ...buildStoreCompactLinksLines(),
        GHWS_DIV_DARK,
        `Helpline : ${GHWS_STORE_LINKS.helpline}`
      ].filter((line, idx, arr) => {
        if (line === "") return arr[idx - 1] !== "";
        return Boolean(line);
      }).join("\n");
      await WhatsAppPdfShare.sharePdfOrTextOnWhatsApp({
        filename: `${b.id}.pdf`,
        pdfBytes,
        title: `${b.id} - ${b.party}`,
        textMessage,
        targetPhone: b.phone || ""
      });
    };

    window.sendMonthlyReportPdfViaWhatsApp = async function () {
      const bills = getSavedBillsList();
      if (bills.length === 0) {
        showToast("No saved bills to generate monthly report.", "⚠️");
        return;
      }
      const pdfBytes = WhatsAppPdfShare.createMonthlyLedgerPdfBytes(bills);
      const grandTotal = bills.reduce((s, b) => s + (Number(b.total) || 0), 0);
      const grandPaid = bills.reduce((s, b) => s + (Number(b.paid) || 0), 0);
      const textMessage = [
        "*GURU HARDWARE STORE*",
        "*MONTHLY LEDGER*",
        GHWS_DIV_DARK,
        `Date  : ${new Date().toLocaleDateString("en-IN")}`,
        `Bills : ${bills.length}`,
        GHWS_DIV_LIGHT,
        `Total Sales : *₹ ${grandTotal.toLocaleString("en-IN")}*`,
        `Total Paid  : ₹ ${grandPaid.toLocaleString("en-IN")}`,
        `Total Due   : ₹ ${Math.max(0, grandTotal - grandPaid).toLocaleString("en-IN")}`,
        GHWS_DIV_DARK
      ].join("\n");
      await WhatsAppPdfShare.sharePdfOrTextOnWhatsApp({
        filename: `GHWS_Monthly_Ledger_${Date.now()}.pdf`,
        pdfBytes,
        title: "GHWS Monthly Bill Ledger",
        textMessage,
        targetPhone: OWNER_MOBILE_NUMBER
      });
    };

    // =====================================================================
    // PART K: OWNER ENQUIRIES, ESTIMATE + QR & CUSTOMER ESTIMATES
    // =====================================================================
    function isOwnerActionRequiredTask(enq) {
      if (!enq) return false;
      if (enq.stage === "PENDING") return true;
      if (enq.stage === "CONFIRMED_PAID") return true;
      return false;
    }

    function isRespondedOrCompletedTask(enq) {
      return !isOwnerActionRequiredTask(enq);
    }

    window.toggleOrderCardExpand = function (cardKey) {
      if (!cardKey) return;
      if (expandedCardIds.has(cardKey)) {
        expandedCardIds.delete(cardKey);
        if (String(cardKey).startsWith("cust_")) {
          try {
            if (localStorage.getItem(CUST_EXPANDED_EST_KEY) === cardKey) localStorage.removeItem(CUST_EXPANDED_EST_KEY);
            if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(CUST_EXPANDED_EST_KEY) === cardKey) {
              sessionStorage.removeItem(CUST_EXPANDED_EST_KEY);
            }
          } catch (e) {}
        }
      } else {
        expandedCardIds.add(cardKey);
        if (String(cardKey).startsWith("cust_")) {
          try { localStorage.setItem(CUST_EXPANDED_EST_KEY, cardKey); } catch (e) {}
          try { if (typeof sessionStorage !== "undefined") sessionStorage.setItem(CUST_EXPANDED_EST_KEY, cardKey); } catch (e) {}
        }
      }
      if (activeBottomNav === "enquiries") renderEnquiriesPage();
      if (activeBottomNav === "estimates") renderCustomerEstimatesPage(false);
    };

    function getNormalizedEnquiriesForView() {
      return getEnquiriesList().map(e => isEstimateExpired(e) ? Object.assign({}, e, { stage: "EXPIRED" }) : e);
    }

    function updateEnquiryBadges() {
      const list = getNormalizedEnquiriesForView();
      const actionNeededCount = list.filter(isOwnerActionRequiredTask).length;
      const sentCount = list.filter(e => e.stage === "ESTIMATE_SEND").length;
      const paidPendingDeliveryCount = list.filter(e => e.stage === "CONFIRMED_PAID" && e.bankAccountVerified && !e.deliveryDone).length;
      const billedCount = list.filter(e => e.stage === "BILLED").length;
      const expiredCount = list.filter(e => e.stage === "EXPIRED").length;

      document.getElementById("enqCountAll").textContent = list.length;
      document.getElementById("enqCountPending").textContent = actionNeededCount;
      document.getElementById("enqCountSent").textContent = sentCount;
      document.getElementById("enqCountPaid").textContent = paidPendingDeliveryCount;
      const billedEl = document.getElementById("enqCountBilled");
      if (billedEl) billedEl.textContent = billedCount;
      const expEl = document.getElementById("enqCountExpired");
      if (expEl) expEl.textContent = expiredCount;
      document.getElementById("enqHeaderPendingPill").textContent = `${actionNeededCount} Action Needed`;

      const dot = document.getElementById("ownerPendingDot");
      const navBadge = document.getElementById("bottomEnqBadge");
      if (dot) {
        dot.textContent = actionNeededCount;
        dot.classList.toggle("hidden", actionNeededCount === 0);
      }
      if (navBadge) {
        navBadge.textContent = actionNeededCount;
        navBadge.classList.toggle("hidden", actionNeededCount === 0);
      }
    }

    let customerEstimateStageFilter = "ALL";

    function isCustomerActionNeeded(e) {
      return Boolean(e && (e.stage === "ESTIMATE_SEND" || e.noteRefillAllowed));
    }

    function updateCustomerEstimateBadges() {
      if (!currentSession || currentSession.role !== "customer") return;
      const myPhone = currentSession.phone;
      const allMine = getNormalizedEnquiriesForView().filter(e => isSamePhone10(e.customerPhone, myPhone));
      const actionNeededCount = allMine.filter(isCustomerActionNeeded).length;
      const pendingCount = allMine.filter(e => e.stage === "PENDING").length;
      const paidCount = allMine.filter(e => e.stage === "CONFIRMED_PAID").length;
      const billedCount = allMine.filter(e => e.stage === "BILLED").length;
      const expiredCount = allMine.filter(e => e.stage === "EXPIRED").length;

      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setText("custEstCountAll", allMine.length);
      setText("custEstCountAction", actionNeededCount);
      setText("custEstCountPending", pendingCount);
      setText("custEstCountPaid", paidCount);
      setText("custEstCountBilled", billedCount);
      setText("custEstCountExpired", expiredCount);
      setText("custEstHeaderPendingPill", `${actionNeededCount} Action Needed`);

      const navBadge = document.getElementById("bottomCustEstBadge");
      const alertBanner = document.getElementById("customerEstimateAlertBanner");
      if (navBadge) {
        navBadge.textContent = actionNeededCount;
        navBadge.classList.toggle("hidden", actionNeededCount === 0);
      }
      if (alertBanner) {
        alertBanner.classList.toggle("hidden", actionNeededCount === 0);
      }
    }

    window.setCustomerEstimateStageFilter = function (stage) {
      customerEstimateStageFilter = stage;
      const map = {
        ALL: "custEstTabAll",
        ACTION: "custEstTabAction",
        PENDING: "custEstTabPending",
        CONFIRMED_PAID: "custEstTabPaid",
        BILLED: "custEstTabBilled",
        EXPIRED: "custEstTabExpired"
      };
      Object.keys(map).forEach((st) => {
        const btn = document.getElementById(map[st]);
        if (btn) {
          btn.className = st === stage
            ? "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#241711] text-[#FBBF24] shrink-0 cursor-pointer"
            : "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#FAF6F0] text-[#241711] border border-[#E7DDD0] shrink-0 cursor-pointer";
        }
      });
      renderCustomerEstimatesPage(false);
    };

    window.onCustomerEstimateSearchChange = function () {
      const inp = document.getElementById("custEstimatesSearchInput");
      const clr = document.getElementById("btnClearCustEstSearch");
      if (clr && inp) clr.classList.toggle("hidden", !inp.value.trim());
      renderCustomerEstimatesPage(false);
    };

    window.setEnquiryStageFilter = function (stage) {
      enquiryStageFilter = stage;
      ["ALL", "PENDING", "ESTIMATE_SEND", "CONFIRMED_PAID", "BILLED", "EXPIRED"].forEach(st => {
        const btnId = st === "ALL"
          ? "enqTabAll"
          : st === "PENDING"
            ? "enqTabPending"
            : st === "ESTIMATE_SEND"
              ? "enqTabSent"
              : st === "CONFIRMED_PAID"
                ? "enqTabPaid"
                : st === "BILLED"
                  ? "enqTabBilled"
                  : "enqTabExpired";
        const btn = document.getElementById(btnId);
        if (btn) {
          btn.className = st === stage
            ? "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#241711] text-[#FBBF24] shrink-0 cursor-pointer"
            : "px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#FAF6F0] text-[#241711] border border-[#E7DDD0] shrink-0 cursor-pointer";
        }
      });
      renderEnquiriesPage();
    };

    window.setEnquiryItemRateTier = function (enqId, itemIdx, tier) {
      const list = getEnquiriesList();
      const enq = list.find(e => e.id === enqId);
      if (!enq || !enq.items[itemIdx]) return;
      if (enq.bankAccountVerified) {
        showToast("Quote rates are locked after Bank A/C payment verification.", "🔒");
        return;
      }
      const it = enq.items[itemIdx];
      it.tier = tier;
      if (tier === "rh") it.selectedRate = it.rh;
      else if (tier === "rl") it.selectedRate = it.rl;
      else if (tier === "ws") it.selectedRate = it.ws;
      saveEnquiriesList(list, enqId);
      renderEnquiriesPage();
    };

    window.setEnquiryItemCustomRate = function (enqId, itemIdx, val) {
      const list = getEnquiriesList();
      const enq = list.find(e => e.id === enqId);
      if (!enq || !enq.items[itemIdx]) return;
      if (enq.bankAccountVerified) {
        showToast("Quote rates are locked after Bank A/C payment verification.", "🔒");
        return;
      }
      enq.items[itemIdx].tier = "custom";
      enq.items[itemIdx].selectedRate = Math.max(0, parseFloat(val) || 0);
      saveEnquiriesList(list, enqId);
      renderEnquiriesPage();
    };

    window.setEnquiryTransportCharge = function (enqId, val) {
      const list = getEnquiriesList();
      const enq = list.find(e => e.id === enqId);
      if (!enq) return;
      if (enq.bankAccountVerified) {
        showToast("Transport charge is locked after Bank A/C payment verification.", "🔒");
        return;
      }
      enq.transportCharge = Math.max(0, parseFloat(val) || 0);
      saveEnquiriesList(list, enqId);
      renderEnquiriesPage();
    };

    window.viewEnquiryTenRupeeNotePhoto = function (enqId) {
      const enq = getEnquiriesList().find(e => e.id === enqId);
      if (!enq || !enq.tenRupeeNotePhoto) return;
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      document.getElementById("btnLightboxPrev").classList.add("hidden");
      document.getElementById("btnLightboxNext").classList.add("hidden");
      document.getElementById("btnLightboxShareWa")?.classList.add("hidden");
      document.getElementById("lightboxHeaderTitle").textContent = `₹10 Note OTP: ${enq.tenRupeeNoteNo || "Captured"} (${enq.id})`;
      document.getElementById("qrFullPreviewImg").src = enq.tenRupeeNotePhoto;
      document.getElementById("lightboxFooterCaption").textContent = `Customer: ${enq.customerName} • Match this exact ₹10 note serial number before counter/site handover.`;
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    window.viewEnquiryPaymentSsPhoto = function (enqId) {
      const enq = getEnquiriesList().find(e => e.id === enqId);
      if (!enq || !enq.paymentProofPhoto) return;
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      document.getElementById("btnLightboxPrev").classList.add("hidden");
      document.getElementById("btnLightboxNext").classList.add("hidden");
      document.getElementById("btnLightboxShareWa")?.classList.add("hidden");
      document.getElementById("lightboxHeaderTitle").textContent = `Payment Proof SS (${enq.id})`;
      document.getElementById("qrFullPreviewImg").src = enq.paymentProofPhoto;
      document.getElementById("lightboxFooterCaption").textContent = `Customer: ${enq.customerName} ${enq.utrRef ? "• UTR: " + enq.utrRef : ""}`;
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    function buildOwnerEnquiryCardHtml(enq) {
      const cardKey = `owner_${enq.id}`;
      const isExpanded = expandedCardIds.has(cardKey);
      const itemsSum = enq.items.reduce((s, it) => s + (Number(it.selectedRate) || 0) * (Number(it.qty) || 1), 0);
      const transCharge = Number(enq.transportCharge || 0);
      const total = itemsSum + transCharge;
      const isPaymentSubmitted = enq.stage === "CONFIRMED_PAID" || enq.stage === "BILLED";
      const isBankVerified = Boolean(enq.bankAccountVerified || enq.deliveryDone || enq.stage === "BILLED");
      const isBothVerified = Boolean(isBankVerified && enq.tenRupeeNoteVerified);
      const isVerifiedBuyer = isCustomerVerifiedPhone(enq.customerPhone);
      const devAlert = getCustomerDeviceAlertMeta(enq.customerPhone);
      const refillCount = Number(enq.noteRefillCount) || 0;
      const dupNote = enq.tenRupeeNoteNo ? findDuplicateNoteRecord(enq.tenRupeeNoteNo, enq.id) : null;
      const dupUtr = enq.utrRef ? findDuplicateUtrRecord(enq.utrRef, enq.id) : null;

      const isExpiredCard = isEstimateExpired(enq);
      const effectiveStage = isExpiredCard ? "EXPIRED" : enq.stage;
      const canVerifyBankAc = effectiveStage === "CONFIRMED_PAID" || effectiveStage === "BILLED";

      const stageBadge =
        effectiveStage === "EXPIRED"
          ? `<span class="bg-stone-200 text-stone-800 border border-stone-400 text-[10px] font-black px-2 py-0.5 rounded-full">⌛ EXPIRED (48H)</span>`
          : effectiveStage === "BILLED"
            ? `<span class="bg-indigo-100 text-indigo-900 border border-indigo-300 text-[10px] font-black px-2 py-0.5 rounded-full">🧾 BILLED</span>`
            : enq.deliveryDone
              ? `<span class="bg-emerald-800 text-white text-[10px] font-black px-2 py-0.5 rounded-full">✅ DELIVERY DONE</span>`
              : isPaymentSubmitted && isBankVerified
                ? `<span class="bg-emerald-100 text-emerald-900 border border-emerald-400 text-[10px] font-black px-2 py-0.5 rounded-full">📦 PAID • DELIVERY PENDING</span>`
                : isPaymentSubmitted && !isBankVerified
                  ? `<span class="bg-sky-100 text-sky-900 border border-sky-400 text-[10px] font-black px-2 py-0.5 rounded-full">💳 VERIFY A/C PAYMENT</span>`
                  : effectiveStage === "ESTIMATE_SEND"
                    ? `<span class="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full">🔔 QUOTED / SENT</span>`
                    : `<span class="bg-red-100 text-red-800 text-[10px] font-black px-2 py-0.5 rounded-full">⏳ PENDING QUOTE</span>`;

      const cardBorderCls = isExpanded
        ? "neo-expanded"
        : isOwnerActionRequiredTask(enq)
          ? "neo-action-card"
          : "";

      const itemsHtml = enq.items.map((it, idx) => `
        <div class="bg-[#FAF6F0] border border-[#E7DDD0] rounded-xl p-2.5 space-y-1.5">
          <div class="flex justify-between gap-2 text-xs">
            <span class="font-bold text-[#1C1410]">${idx + 1}. ${escapeHtml(it.name)} (×${it.qty})</span>
            <strong class="text-[#241711] shrink-0">₹${((Number(it.selectedRate) || 0) * (Number(it.qty) || 1)).toLocaleString("en-IN")}</strong>
          </div>
          ${isBankVerified ? `
            <div class="flex items-center justify-between text-[10px] text-stone-500 pt-1 border-t border-[#E7DDD0]">
              <span>🔒 Rate Locked (${escapeHtml(String(it.tier || "custom").toUpperCase())}): ₹${Number(it.selectedRate || 0).toLocaleString("en-IN")} × ${it.qty}</span>
              <span class="font-bold text-emerald-800">Verified Quote</span>
            </div>
          ` : `
            <div class="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
              <div class="flex items-center gap-1">
                <button type="button" onclick="window.setEnquiryItemRateTier('${escapeAttr(enq.id)}', ${idx}, 'rh')" class="px-2 py-0.5 rounded font-black cursor-pointer ${it.tier === "rh" ? "bg-[#F59E0B] text-[#1A100C]" : "bg-white border border-stone-300"}">1: ₹${it.rh}</button>
                <button type="button" onclick="window.setEnquiryItemRateTier('${escapeAttr(enq.id)}', ${idx}, 'rl')" class="px-2 py-0.5 rounded font-black cursor-pointer ${it.tier === "rl" ? "bg-[#241711] text-[#FBBF24]" : "bg-white border border-stone-300"}">2: ₹${it.rl}</button>
                <button type="button" onclick="window.setEnquiryItemRateTier('${escapeAttr(enq.id)}', ${idx}, 'ws')" class="px-2 py-0.5 rounded font-black cursor-pointer ${it.tier === "ws" ? "bg-emerald-700 text-white" : "bg-white border border-stone-300"}">3: ₹${it.ws}</button>
              </div>
              <div class="flex items-center gap-1">
                <span>₹</span>
                <input type="number" min="0" value="${it.selectedRate}" onchange="window.setEnquiryItemCustomRate('${escapeAttr(enq.id)}', ${idx}, this.value)" class="w-16 px-1.5 py-0.5 rounded border border-stone-300 bg-white font-black text-right" />
              </div>
            </div>
          `}
        </div>
      `).join("");

      const auditHtml = Array.isArray(enq.noteAuditLog) && enq.noteAuditLog.length > 0
        ? `<div class="mt-2 pt-2 border-t border-amber-300/70 space-y-1">
             <span class="block text-[10px] font-black uppercase text-amber-900">📜 ₹10 Note Audit History (Immutable):</span>
             ${enq.noteAuditLog.map((log, i) => `
               <p class="text-[10px] font-mono text-stone-700">
                 #${i + 1}: Previous Note <strong>${escapeHtml(log.previousNoteNo)}</strong> — ${escapeHtml(log.reason)} (${escapeHtml(log.clearedAt)})
               </p>
             `).join("")}
           </div>`
        : "";

      const primaryActionRowHtml = isBankVerified
        ? (isBothVerified && enq.stage !== "BILLED"
          ? `
            <div class="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onclick="window.saveBillAndCloseEnquiry('${escapeAttr(enq.id)}')"
                class="py-2.5 px-3 rounded-xl bg-[#241711] hover:bg-[#2E1D15] text-[#FBBF24] border-2 border-[#F59E0B] font-black text-xs cursor-pointer"
              >
                🧾 Save Bill &amp; Close Order
              </button>
              <button
                type="button"
                onclick="window.openOwnerConfirmPaidModal('${escapeAttr(enq.id)}')"
                class="py-2 px-3 rounded-xl bg-white hover:bg-stone-50 border border-[#D6C7B5] text-[#241711] font-extrabold text-[11px] cursor-pointer"
              >
                🔍 View Verification Details
              </button>
            </div>
          `
          : `
            <div class="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onclick="window.openOwnerConfirmPaidModal('${escapeAttr(enq.id)}')"
                class="py-2.5 px-3 rounded-xl ${isBothVerified ? "bg-indigo-700 hover:bg-indigo-800 text-white" : "bg-sky-700 hover:bg-sky-800 text-white"} font-black text-xs cursor-pointer"
              >
                ${isBothVerified
                  ? "🧾 Billed & Closed — View Details"
                  : "💵 Step 2: Verify Handover / Dispatch & Close"}
              </button>
            </div>
          `)
        : `
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onclick="window.openEnquiryEstimateModal('${escapeAttr(enq.id)}')"
              class="py-2.5 px-3 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#1A100C] font-black text-xs cursor-pointer"
            >
              💬 Send Estimate + QR
            </button>
            <button
              type="button"
              ${!canVerifyBankAc ? 'disabled title="Disabled until customer submits payment proof"' : ''}
              onclick="window.openOwnerConfirmPaidModal('${escapeAttr(enq.id)}')"
              class="py-2.5 px-3 rounded-xl ${canVerifyBankAc ? "bg-sky-700 hover:bg-sky-800 text-white cursor-pointer" : "bg-stone-300 text-stone-500 cursor-not-allowed"} font-black text-xs"
            >
              🏦 Verify Bank A/C &amp; Confirm
            </button>
          </div>
        `;

      return `
        <div class="neo-enquiry-card ${cardBorderCls} overflow-hidden transition">
          <div
            onclick="window.toggleOrderCardExpand('${escapeAttr(cardKey)}')"
            class="p-3.5 flex items-center justify-between gap-2 cursor-pointer transition select-none ${isExpanded ? "neo-expanded-header" : "hover:bg-[#FAF6F0]/80"}"
          >
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-black text-xs text-[#241711]">${escapeHtml(enq.id)}</span>
                ${stageBadge}
                ${isVerifiedBuyer ? `<span class="bg-emerald-100 text-emerald-900 border border-emerald-400 text-[9px] font-black px-1.5 py-0.5 rounded-full">✓ Verified Buyer</span>` : ""}
                ${devAlert.linkedPhones.length > 0 ? `<span class="${devAlert.hasBlockedLinked ? "bg-red-100 text-red-900 border-red-400" : "bg-amber-100 text-amber-950 border-amber-400"} border text-[9px] font-black px-2 py-0.5 rounded-full">⚠️ Linked Device: ${devAlert.linkedPhones.length + 1} nos</span>` : ""}
                ${isExpanded ? `<span class="bg-[#241711] text-[#FBBF24] text-[9px] font-black px-2 py-0.5 rounded-full">▲ EXPANDED</span>` : ""}
                ${enq.tenRupeeNoteNo ? `<span class="bg-white/90 border border-[#F59E0B] text-[#241711] text-[10px] font-mono font-black px-2 py-0.5 rounded-full">💵 ${escapeHtml(enq.tenRupeeNoteNo)}</span>` : ""}
              </div>
              <p class="text-xs font-extrabold text-[#1C1410] mt-1 truncate">${escapeHtml(enq.customerName)} • +91 ${escapeHtml(enq.customerPhone)}</p>
              ${devAlert.linkedPhones.length > 0 ? `<p class="text-[10px] font-extrabold ${devAlert.hasBlockedLinked ? "text-red-700" : "text-amber-900"} truncate">⚠️ Same phone also used with: +91 ${escapeHtml(devAlert.linkedPhones.join(", +91 "))} — Quote same rate</p>` : ""}
              <p class="text-[10px] text-stone-600 truncate">${escapeHtml(enq.createdAt)} • ${enq.items.length} item${enq.items.length > 1 ? "s" : ""} ${enq.utrRef ? "• UTR: " + escapeHtml(enq.utrRef) : ""}${enq.paymentProofPhoto ? " • 📸 SS Attached" : ""}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <div class="text-right">
                <span class="block text-[9px] text-stone-500 font-bold">Total</span>
                <span class="text-sm font-black text-[#B45309]">₹${total.toLocaleString("en-IN")}</span>
              </div>
              <button
                type="button"
                onclick="event.stopPropagation(); window.toggleOrderCardExpand('${escapeAttr(cardKey)}')"
                title="${isExpanded ? "Collapse (C)" : "Expand (E)"}"
                class="px-2.5 py-1.5 rounded-xl ${isExpanded ? "bg-[#F59E0B] text-[#1A100C] border border-[#241711]" : "bg-[#241711] text-[#FBBF24]"} text-[10px] font-black flex items-center gap-1 shadow-xs cursor-pointer"
              >
                <span>${isExpanded ? "▾ C" : "▸ E"}</span>
              </button>
            </div>
          </div>

          ${isExpanded ? `
            <div class="neo-expanded-body px-3.5 pb-3.5 pt-3 space-y-3">
              ${enq.note ? `<p class="text-[11px] bg-[#FAF6F0] border border-[#E7DDD0] rounded-xl px-3 py-1.5 text-stone-700"><strong>Customer Note:</strong> ${escapeHtml(enq.note)}</p>` : ""}

              <div class="space-y-2">${itemsHtml}</div>

              <div class="flex items-center justify-between gap-2 bg-[#FAF6F0] border border-[#E7DDD0] rounded-xl px-3 py-2 text-[11px]">
                <span class="font-bold text-[#241711]">🚚 Transport / Tempo Charge (if GHWS books — borne by customer):</span>
                <div class="flex items-center gap-1 shrink-0">
                  <span class="font-bold">₹</span>
                  <input type="number" min="0" value="${transCharge}" ${isBankVerified ? "disabled" : ""} onchange="window.setEnquiryTransportCharge('${escapeAttr(enq.id)}', this.value)" class="w-20 px-2 py-1 rounded border border-[#D6C7B5] ${isBankVerified ? "bg-stone-100 text-stone-500" : "bg-white"} font-black text-right" />
                </div>
              </div>

              ${(dupNote || dupUtr) ? `
                <div class="bg-red-50 border border-red-400 text-red-900 text-[11px] font-extrabold p-2.5 rounded-xl space-y-0.5">
                  ${dupNote ? `<p>🚨 DUPLICATE ₹10 NOTE ALERT: "${escapeHtml(enq.tenRupeeNoteNo)}" already appears on ${escapeHtml(dupNote.refType)} ${escapeHtml(dupNote.refId)} (${escapeHtml(dupNote.party)}).</p>` : ""}
                  ${dupUtr ? `<p>🚨 DUPLICATE UTR ALERT: "${escapeHtml(enq.utrRef)}" already appears on ${escapeHtml(dupUtr.refType)} ${escapeHtml(dupUtr.refId)} (${escapeHtml(dupUtr.party)}).</p>` : ""}
                </div>` : ""}

              ${(enq.tenRupeeNoteNo || enq.tenRupeeNotePhoto || enq.noteRefillAllowed || (enq.noteAuditLog && enq.noteAuditLog.length > 0)) ? `
                <div class="p-2.5 rounded-xl bg-[#FFFBEB] border border-[#F59E0B] text-[11px] text-[#241711] space-y-2">
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <div>
                      <p class="font-black">💵 ₹10 Note Physical OTP: <span class="font-mono">${escapeHtml(enq.tenRupeeNoteNo || (enq.noteRefillAllowed ? "Awaiting Customer Re-Fill..." : "Photo Attached"))}</span> ${refillCount > 0 ? `<span class="ml-1 text-[10px] font-black text-amber-800">(Refills: ${refillCount})</span>` : ""}</p>
                      <p class="text-[10px] text-stone-600">
                        ${enq.tenRupeeNoteVerified
                          ? "✅ Physical ₹10 Note Collected & Delivery Done Verified"
                          : enq.noteRefillAllowed
                            ? "🔄 Unlocked by Owner — Waiting for customer to submit new ₹10 Note & Photo"
                            : isBankVerified
                              ? "📦 Payment Verified in Bank A/C — Delivery Pending (Verify ₹10 Note inside modal at handover)"
                              : "🔒 Submitted by Customer — Verify Bank A/C first, then collect this ₹10 note at delivery"}
                      </p>
                    </div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      ${enq.tenRupeeNotePhoto ? `<button type="button" onclick="window.viewEnquiryTenRupeeNotePhoto('${escapeAttr(enq.id)}')" class="bg-white border border-[#D6C7B5] text-[#241711] text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">🖼️ View Note</button>` : ""}
                      ${!enq.tenRupeeNoteVerified && (enq.tenRupeeNoteNo || enq.tenRupeeNotePhoto) ? `
                        <button type="button" onclick="window.ownerResetTenRupeeNoteForRefill('${escapeAttr(enq.id)}')" class="bg-amber-200 hover:bg-amber-300 border border-amber-500 text-[#1A100C] text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">
                          🔄 Clear &amp; Allow Re-Fill
                        </button>` : ""}
                    </div>
                  </div>
                  ${auditHtml}
                </div>` : ""}

              ${(enq.deliveryMethod || enq.deliveryAddress || enq.utrRef || enq.paymentProofPhoto || enq.handoverAt || enq.handoverReceiver || isBankVerified) ? `
                <div class="p-2.5 rounded-xl ${isBankVerified ? "bg-emerald-50 border border-emerald-300 text-emerald-950" : "bg-sky-50 border border-sky-300 text-sky-950"} text-[11px] space-y-1">
                  ${isBankVerified
                    ? `<p class="font-black text-emerald-800">🏦 Bank A/C Verified ${enq.bankVerifiedAt ? "• " + escapeHtml(enq.bankVerifiedAt) : ""} (${enq.deliveryDone ? "Delivery Done ✅" : "Delivery Pending 📦"})</p>`
                    : isPaymentSubmitted
                      ? `<p class="font-black text-sky-900">⏳ Customer Payment Submitted — Tap "Verify Bank A/C & Confirm" Below</p>`
                      : ""}
                  ${enq.deliveryMethod ? `<p><strong>🚚 Delivery Method:</strong> ${escapeHtml(enq.deliveryMethod)} <span class="text-[10px]">(Freight borne by customer)</span></p>` : ""}
                  ${(enq.receiverName || enq.receiverPhone) ? `<p><strong>👤 Receiver:</strong> ${escapeHtml(enq.receiverName || "")} ${enq.receiverPhone ? "(+91 " + escapeHtml(enq.receiverPhone) + ")" : ""}</p>` : ""}
                  ${enq.deliveryAddress ? `<p><strong>📍 Address / Destination:</strong> ${escapeHtml(enq.deliveryAddress)}</p>` : ""}
                  ${enq.dispatchLrNo ? `<p><strong>🧾 Transport / LR No.:</strong> ${escapeHtml(enq.dispatchTransportName || "")} • <span class="font-mono font-black">${escapeHtml(enq.dispatchLrNo)}</span></p>` : ""}
                  ${enq.utrRef ? `<p><strong>🔐 Payment UTR / Ref:</strong> <span class="font-mono font-bold">${escapeHtml(enq.utrRef)}</span></p>` : ""}
                  <div class="pt-1 flex flex-wrap items-center gap-1.5">
                    ${enq.paymentProofPhoto ? `
                      <button type="button" onclick="window.viewEnquiryPaymentSsPhoto('${escapeAttr(enq.id)}')" class="bg-white border border-stone-400 text-[#241711] text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">
                        🖼️ View Payment SS
                      </button>` : ""}
                    ${enq.ownerCollectedNotePhoto ? `
                      <button type="button" onclick="window.viewOwnerCollectedNotePhoto('${escapeAttr(enq.id)}')" class="bg-emerald-800 text-white text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">
                        💵 View Collected ₹10 Note
                      </button>` : ""}
                    ${enq.dispatchReceiptPhoto ? `
                      <button type="button" onclick="window.viewOwnerDispatchReceiptPhoto('${escapeAttr(enq.id)}')" class="bg-indigo-800 text-white text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">
                        🧾 View Dispatch Receipt
                      </button>` : ""}
                  </div>
                  ${enq.deliveryDone && (enq.handoverReceiver || enq.handoverAt) ? `<p><strong>🤝 Physical Handover:</strong> ${escapeHtml(enq.handoverReceiver || "Counter / Site")} ${enq.handoverAt ? "• " + escapeHtml(enq.handoverAt) : ""}</p>` : ""}
                </div>` : ""}

              ${primaryActionRowHtml}
              <div class="pt-2 border-t border-amber-200/80 flex items-center justify-between text-[10px] font-bold text-stone-500">
                <span>End of ${escapeHtml(enq.id)}</span>
                <button type="button" onclick="window.toggleOrderCardExpand('${escapeAttr(cardKey)}')" class="text-[#B45309] font-black hover:underline cursor-pointer">
                  ▲ Collapse Card
                </button>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }

    window.onEnquirySearchChange = function () {
      const inp = document.getElementById("enquiriesSearchInput");
      const clr = document.getElementById("btnClearEnquirySearch");
      if (clr && inp) clr.classList.toggle("hidden", !inp.value.trim());
      renderEnquiriesPage();
    };

    function matchesEnquirySearchQuery(enq, q) {
      if (!q) return true;
      const itemsText = Array.isArray(enq.items)
        ? enq.items.map(it => `${it.id || ""} ${it.name || ""} ${it.brand || ""}`).join(" ")
        : "";
      const hay = [
        enq.id,
        enq.customerName,
        enq.customerPhone,
        enq.utrRef,
        enq.tenRupeeNoteNo,
        enq.note,
        enq.deliveryMethod,
        enq.deliveryAddress,
        enq.grandTotal,
        itemsText
      ].join(" ").toLowerCase();
      return hay.includes(q);
    }

    function renderEnquiriesPage() {
      const wrap = document.getElementById("enquiriesCardsContainer");
      const q = (document.getElementById("enquiriesSearchInput")?.value || "").trim().toLowerCase();
      const all = getNormalizedEnquiriesForView()
        .filter(e => matchesEnquirySearchQuery(e, q))
        .slice()
        .sort((a, b) => (b._ts || 0) - (a._ts || 0));

      if (enquiryStageFilter === "ALL") {
        const pendingGroup = all.filter(isOwnerActionRequiredTask);
        const respondedGroup = all.filter(isRespondedOrCompletedTask);

        if (all.length === 0) {
          wrap.innerHTML = `<div class="bg-white rounded-2xl border border-[#E7DDD0] p-8 text-center text-xs font-bold text-stone-400">No enquiries or estimates yet.</div>`;
          return;
        }

        const sections = [];
        if (pendingGroup.length > 0) {
          sections.push(`
            <div class="flex items-center justify-between px-1 pt-0.5">
              <span class="text-[11px] font-black uppercase tracking-wider text-red-700">🔔 PENDING &amp; ACTION NEEDED (${pendingGroup.length}) — NEWEST FIRST</span>
            </div>
          `);
          sections.push(pendingGroup.map(buildOwnerEnquiryCardHtml).join(""));
        }

        if (respondedGroup.length > 0) {
          sections.push(`
            <div class="flex items-center justify-between px-1 pt-3 border-t border-[#E7DDD0]">
              <span class="text-[11px] font-black uppercase tracking-wider text-stone-500">✅ RESPONDED &amp; COMPLETED (${respondedGroup.length}) — NEWEST FIRST</span>
            </div>
          `);
          sections.push(respondedGroup.map(buildOwnerEnquiryCardHtml).join(""));
        }

        wrap.innerHTML = sections.join("");
        return;
      }

      const list = enquiryStageFilter === "PENDING"
        ? all.filter(isOwnerActionRequiredTask)
        : enquiryStageFilter === "CONFIRMED_PAID"
          ? all.filter(e => e.stage === "CONFIRMED_PAID" && e.bankAccountVerified && !e.deliveryDone)
          : enquiryStageFilter === "BILLED"
            ? all.filter(e => e.stage === "BILLED")
            : enquiryStageFilter === "EXPIRED"
              ? all.filter(e => e.stage === "EXPIRED")
              : all.filter(e => e.stage === enquiryStageFilter);

      if (list.length === 0) {
        wrap.innerHTML = `<div class="bg-white rounded-2xl border border-[#E7DDD0] p-8 text-center text-xs font-bold text-stone-400">No enquiries in this tab.</div>`;
        return;
      }

      wrap.innerHTML = list.map(buildOwnerEnquiryCardHtml).join("");
    }

    window.openEnquiryEstimateModal = function (enqId) {
      const enq = getEnquiriesList().find(e => e.id === enqId);
      if (!enq) return;
      if (enq.bankAccountVerified) {
        showToast("Quote cannot be revised after payment is verified in Bank A/C.", "🔒");
        return;
      }
      const items = (enq.items || []).map(it => ({
        name: it.name,
        qty: Number(it.qty) || 1,
        unit: it.unit || "Pc",
        rate: Number(it.selectedRate ?? it.rh ?? 0)
      }));
      const itemsSum = items.reduce((s, it) => s + it.qty * it.rate, 0);
      const transCharge = Number(enq.transportCharge || 0);
      openEstimateModalWithData({
        enqId: enq.id,
        customerName: enq.customerName || "Customer",
        customerPhone: enq.customerPhone || "",
        items,
        transportCharge: transCharge,
        grandTotal: itemsSum + transCharge
      });
    };

    window.openBillQrShareModal = function () {
      if (cart.length === 0) {
        showToast("Add items to Bill first.", "⚠️");
        return;
      }
      const customerName = document.getElementById("cartCustomerName").value.trim() || "Customer";
      const customerPhone = normalizePhone10(document.getElementById("cartCustomerPhone").value);
      if (!/^\d{10}$/.test(customerPhone)) {
        showToast("Enter valid 10-digit Customer Mobile Number so customer can view in App.", "⚠️");
        return;
      }
      const items = cart.map(it => ({
        name: it.name,
        qty: Number(it.qty) || 1,
        unit: it.unit || "Pc",
        rate: Number(it.customRate) || 0
      }));
      const subtotal = items.reduce((s, it) => s + it.qty * it.rate, 0);
      const transportCharge = Math.max(0, parseFloat(document.getElementById("ownerBillTransportCharge")?.value) || 0);
      const discount = Math.max(0, parseFloat(document.getElementById("ownerBillDiscount").value) || 0);
      const grandTotal = Math.max(0, subtotal + transportCharge - discount);
      const enqId = activeBillMeta.linkedEnquiryId || ("EST-" + String(Date.now()).slice(-6));

      openEstimateModalWithData({
        enqId,
        customerName,
        customerPhone,
        items,
        transportCharge,
        grandTotal
      });
    };

    function formatEstimateDateTime(dateObj = new Date()) {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const day = String(dateObj.getDate()).padStart(2, "0");
      const mon = months[dateObj.getMonth()] || "Jan";
      const year = dateObj.getFullYear();
      let hours = dateObj.getHours();
      const mins = String(dateObj.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      if (hours === 0) hours = 12;
      const hourStr = String(hours).padStart(2, "0");
      return `${day}-${mon}-${year}, ${hourStr}:${mins} ${ampm}`;
    }

    function openEstimateModalWithData({ enqId, customerName, customerPhone, items, transportCharge = 0, grandTotal }) {
      const cfg = getAppConfig();
      if (!cfg.upiId) {
        showToast("Set your Online Estimate UPI ID in Owner Settings first!", "⚠️");
        window.openSettingsModal("config");
        return;
      }
      const upiUri = `upi://pay?pa=${encodeURIComponent(cfg.upiId)}&pn=${encodeURIComponent("Guru Hardware Store")}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent(enqId)}`;
      const phone10 = normalizePhone10(customerPhone);
      const phoneDisplay = phone10 ? `(+91 ${phone10})` : "(+91 XXXXXXXXXX)";
      const dateTimeStr = formatEstimateDateTime(new Date());

      const safeItems = Array.isArray(items) ? items : [];
      const totalItems = safeItems.length;
      const totalQty = safeItems.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);

      const itemBlocks = safeItems.flatMap((it, idx) => {
        const qtyVal = Number(it.qty) || 0;
        const rateVal = Number(it.rate) || 0;
        const lineAmt = qtyVal * rateVal;
        const safeName = typeof sanitizeWaText === "function" ? sanitizeWaText(it.name) : String(it.name || "");
        return [
          `${idx + 1}. ${safeName}`,
          `   ${qtyVal} × ₹ ${rateVal.toLocaleString("en-IN")} = ₹ ${lineAmt.toLocaleString("en-IN")}`,
          ""
        ];
      });

      const waLines = [
        "*GURU HARDWARE STORE*",
        "*OFFICIAL ESTIMATE*",
        GHWS_DIV_DARK,
        `Ref   : ${enqId}`,
        `Valid : 48 Hours`,
        `Total : *₹ ${Number(grandTotal || 0).toLocaleString("en-IN")}*`,
        `To    : ${customerName} ${phoneDisplay}`,
        "",
        "Open App → *ESTIMATES* tab:",
        GHWS_STORE_LINKS.app,
        GHWS_DIV_LIGHT,
        "",
        "*ITEM DETAILS*",
        "",
        ...itemBlocks,
        Number(transportCharge || 0) > 0 ? `Transport : ₹ ${Number(transportCharge).toLocaleString("en-IN")}` : "",
        `Total Items : ${totalItems} | Total Qty : ${totalQty}`,
        "Freight   : Borne by customer",
        "",
        GHWS_DIV_LIGHT,
        "*HOW TO PAY & CONFIRM*",
        "",
        "1. Pay ONLY via the estimate QR.",
        "   Upload UTR + payment screenshot.",
        "",
        "2. Add a ₹ 10 note serial no. & photo",
        "   as your delivery OTP.",
        "",
        GHWS_DIV_DARK,
        ...buildStoreFollowLinksLines("(Daily rates, new stock & demos)"),
        GHWS_DIV_DARK,
        `Helpline : ${GHWS_STORE_LINKS.helpline}`
      ].filter((line, idx, arr) => {
        if (line === "") return arr[idx - 1] !== "";
        return Boolean(line);
      });

      pendingModalPayload = {
        enqId,
        customerName,
        customerPhone: phone10 || customerPhone,
        items: safeItems,
        transportCharge,
        grandTotal,
        upiId: cfg.upiId,
        upiUri,
        waText: waLines.join("\n")
      };

      document.getElementById("qrDisplayAmount").textContent = `₹${Number(grandTotal || 0).toLocaleString("en-IN")}`;
      document.getElementById("qrEstimateMessageBox").textContent = pendingModalPayload.waText;
      const errBoxOpen = document.getElementById("qrModalCloudErrorBox");
      if (errBoxOpen) errBoxOpen.classList.add("hidden");
      const canvas = document.getElementById("ownerModalQrCanvas");
      PureQrGenerator.renderToCanvas(canvas, upiUri, 240);
      document.getElementById("estimateQrModal").classList.remove("hidden");
    }

    window.closeEstimateQrModal = function () {
      const errBoxClose = document.getElementById("qrModalCloudErrorBox");
      if (errBoxClose) errBoxClose.classList.add("hidden");
      document.getElementById("estimateQrModal").classList.add("hidden");
    };

    window.copyQrEstimateMessage = function () {
      if (!pendingModalPayload) return;
      const ta = document.createElement("textarea");
      ta.value = pendingModalPayload.waText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Estimate message copied!", "📋");
    };

    window.confirmAndLaunchEstimateWhatsApp = async function () {
      if (!pendingModalPayload) return;
      const p = pendingModalPayload;
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === p.enqId);
      const prevSnapshot = idx >= 0 ? Object.assign({}, list[idx]) : null;
      const nowStr = formatEstimateDateTime(new Date());

      const sentEpoch = Date.now();
      if (idx >= 0) {
        list[idx].stage = "ESTIMATE_SEND";
        list[idx].transportCharge = p.transportCharge || 0;
        list[idx].grandTotal = p.grandTotal;
        list[idx].upiId = p.upiId;
        list[idx].upiUri = p.upiUri;
        list[idx].estimateSentAt = nowStr;
        list[idx].estimateSentTs = sentEpoch;
      } else if (/^\d{10}$/.test(p.customerPhone)) {
        list.unshift({
          id: p.enqId,
          _ts: sentEpoch,
          createdAt: nowStr,
          estimateSentAt: nowStr,
          estimateSentTs: sentEpoch,
          customerName: p.customerName,
          customerPhone: p.customerPhone,
          stage: "ESTIMATE_SEND",
          items: p.items.map(it => ({
            name: it.name,
            qty: it.qty,
            unit: it.unit,
            selectedRate: it.rate
          })),
          transportCharge: p.transportCharge || 0,
          grandTotal: p.grandTotal,
          upiId: p.upiId,
          upiUri: p.upiUri,
          bankAccountVerified: false,
          bankVerifiedAt: "",
          deliveryMethod: DELIVERY_METHODS.PICKUP,
          deliveryAddress: "",
          utrRef: "",
          paymentProofPhoto: "",
          tenRupeeNoteNo: "",
          tenRupeeNotePhoto: "",
          tenRupeeNoteLocked: false,
          tenRupeeNoteVerified: false,
          noteRefillCount: 0,
          noteAuditLog: [],
          deliveryDone: false,
          deliveryDoneAt: "",
          deliveryDoneMessage: ""
        });
      }
      const savePromise = saveEnquiriesList(list, p.enqId);
      renderEnquiriesPage();

      // Give Firestore a brief window to persist ESTIMATE_SEND before Android switches to WhatsApp.
      const savedOk = await Promise.race([
        Promise.resolve(savePromise),
        new Promise((resolve) => setTimeout(() => resolve("timeout"), 3000))
      ]);

      if (savedOk === false) {
        if (prevSnapshot && idx >= 0) {
          list[idx] = prevSnapshot;
        } else if (idx < 0) {
          const addedIdx = list.findIndex(e => e.id === p.enqId);
          if (addedIdx >= 0) list.splice(addedIdx, 1);
        }
        if (typeof persistEnquiriesCache === "function") persistEnquiriesCache(list);
        updateEnquiryBadges();
        renderEnquiriesPage();
        const reason = (typeof GhwsFirebaseSync !== "undefined" && typeof GhwsFirebaseSync.getLastError === "function" && GhwsFirebaseSync.getLastError())
          || "Cloud save failed. Please verify Owner login & retry.";
        const errBox = document.getElementById("qrModalCloudErrorBox");
        const errText = document.getElementById("qrModalCloudErrorText");
        if (errText) errText.textContent = "🚫 " + reason;
        if (errBox) {
          errBox.classList.remove("hidden");
          errBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        showToast(reason, "🚫");
        return;
      }

      window.closeEstimateQrModal();
      pendingModalPayload = null;
      resetOwnerBillAndCartForm(true);

      const waUrl = /^\d{10}$/.test(p.customerPhone)
        ? `https://wa.me/91${p.customerPhone}?text=${encodeURIComponent(p.waText)}`
        : `https://wa.me/?text=${encodeURIComponent(p.waText)}`;
      launchDirectWhatsAppUrl(waUrl);
      if (savedOk === true) {
        showToast("Estimate saved to Cloud & opened in WhatsApp!", "✅");
      } else {
        showToast("WhatsApp opened — estimate syncing to Cloud in background.", "⏳");
      }
    };

    window.onCustomerDeliveryMethodChange = function (estId) {
      const sel = document.getElementById(`custDelivMethod_${estId}`);
      const termBox = document.getElementById(`custFreightTermBox_${estId}`);
      const noteSection = document.getElementById(`custTenRupeeNoteBox_${estId}`);
      const addrLabel = document.getElementById(`custAddrLabel_${estId}`);
      const addrInput = document.getElementById(`custAddr_${estId}`);
      if (!sel) return;

      const val = sel.value;
      if (val === DELIVERY_METHODS.PICKUP) {
        if (termBox) termBox.innerHTML = `<strong>🏪 Shop Pickup (Self / Agent):</strong> Customer arranges pickup from store counter (₹0 freight by GHWS). <strong>₹10 Note Physical OTP is mandatory</strong> at pickup.`;
        if (noteSection) noteSection.classList.remove("hidden");
        if (addrLabel) addrLabel.textContent = "Pickup Vehicle / Timing Note (Optional)";
        if (addrInput) addrInput.placeholder = "e.g. Bike / Bolero pickup by 5 PM...";
      } else if (val === DELIVERY_METHODS.LOCAL) {
        if (termBox) termBox.innerHTML = `<strong>🛺 Local Delivery (Tempo / E-Rickshaw):</strong> Transporting / tempo freight is <strong>borne by the customer</strong> (paid directly to driver or via agreed transport charge). <strong>₹10 Note Physical OTP is mandatory</strong> — site receiver must hand over the exact ₹10 note to receive goods.`;
        if (noteSection) noteSection.classList.remove("hidden");
        if (addrLabel) addrLabel.textContent = "Full Local Delivery Address & Landmark *";
        if (addrInput) addrInput.placeholder = "Enter full street/site address & landmark...";
      } else {
        if (termBox) termBox.innerHTML = `<strong>🚛 Transport / Parcel Booking (Outstation):</strong> Freight is <strong>"To Pay" / borne by the customer</strong> at destination transport office. Store will attach LR/Bilty receipt photo upon dispatch.`;
        if (noteSection) noteSection.classList.add("hidden");
        if (addrLabel) addrLabel.textContent = "Destination City, Full Address & Preferred Transport/Courier *";
        if (addrInput) addrInput.placeholder = "Enter destination city, address & preferred transport agency...";
      }
      updateCustomerPaymentDraft(estId, { deliveryMethod: val });
    };

    window.copyCustomerUpiId = function (upiId) {
      const ta = document.createElement("textarea");
      ta.value = upiId;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`UPI ID (${upiId}) copied!`, "📋");
    };

    window.requestFreshQuoteForExpired = function (estId) {
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === estId);
      if (idx < 0) return;
      list[idx].stage = "PENDING";
      list[idx]._ts = Date.now();
      list[idx].estimateSentTs = 0;
      list[idx].estimateSentAt = "";
      saveEnquiriesList(list, estId);
      renderCustomerEstimatesPage();
      showToast(`Fresh rate request sent for ${estId}!`, "🔄");
    };

    function renderCustomerEstimatesPage(fromBackground = false) {
      loadCustomerPaymentTextDraftsOnce();
      const wrap = document.getElementById("customerEstimatesListContainer");
      const myPhone = currentSession?.phone || "";
      const q = (document.getElementById("custEstimatesSearchInput")?.value || "").trim().toLowerCase();
      const allMineUnfiltered = getNormalizedEnquiriesForView()
        .filter(e => isSamePhone10(e.customerPhone, myPhone))
        .slice()
        .sort((a, b) => (b._ts || 0) - (a._ts || 0));
      const allMine = allMineUnfiltered.filter(e => matchesEnquirySearchQuery(e, q));
      const nextSig = `${customerEstimateStageFilter}|${q}|` + computeCustomerEstimatesRenderSig(allMineUnfiltered);
      if (fromBackground) {
        if (window.isUserEditingCustomerPaymentForm() || hasActiveCustomerPaymentDraft()) {
          return;
        }
        if (nextSig === lastCustomerEstimatesRenderSig && wrap && wrap.children && wrap.children.length > 0) {
          return;
        }
      }
      captureAllVisibleCustomerPaymentDrafts();
      lastCustomerEstimatesRenderSig = nextSig;

      const filteredMine = customerEstimateStageFilter === "ALL"
        ? allMine
        : customerEstimateStageFilter === "ACTION"
          ? allMine.filter(isCustomerActionNeeded)
          : allMine.filter(e => e.stage === customerEstimateStageFilter);

      const pendingMine = filteredMine.filter(e => e.stage === "PENDING");
      const activeQuotedMine = filteredMine.filter(e => e.stage !== "PENDING" && isCustomerActionNeeded(e));
      const historyMine = filteredMine.filter(e => e.stage !== "PENDING" && !isCustomerActionNeeded(e));
      const quotedMine = activeQuotedMine.concat(historyMine);

      if (allMineUnfiltered.length === 0) {
        wrap.innerHTML = `<div class="bg-white rounded-2xl border border-[#E7DDD0] p-8 text-center text-xs font-bold text-stone-400">No quotation requests or estimates yet. Add items to Cart and tap "Ask Quotation".</div>`;
        return;
      }

      if (filteredMine.length === 0) {
        wrap.innerHTML = `<div class="bg-white rounded-2xl border border-[#E7DDD0] p-8 text-center text-xs font-bold text-stone-400">No estimates match this filter${q ? " or search" : ""}.</div>`;
        return;
      }

      const buildPendingCardHtml = (req) => {
        const cardKey = `cust_${req.id}`;
        const isExpanded = expandedCardIds.has(cardKey);
        const cardBorderCls = isExpanded ? "neo-expanded" : "";
        return `
          <div class="neo-enquiry-card ${cardBorderCls} overflow-hidden transition">
            <div
              onclick="window.toggleOrderCardExpand('${escapeAttr(cardKey)}')"
              class="p-3.5 flex items-center justify-between gap-2 cursor-pointer transition select-none ${isExpanded ? "neo-expanded-header" : "hover:bg-[#FAF6F0]/80"}"
            >
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-black text-xs text-[#241711]">${escapeHtml(req.id)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-900">⏳ AWAITING QUOTE</span>
                  ${isExpanded ? `<span class="bg-[#241711] text-[#FBBF24] text-[9px] font-black px-2 py-0.5 rounded-full">▲ EXPANDED</span>` : ""}
                </div>
                <p class="text-[10px] text-stone-600 mt-1 truncate">${escapeHtml(req.createdAt)} • ${(req.items || []).length} item${(req.items || []).length > 1 ? "s" : ""}</p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <div class="text-right">
                  <span class="block text-[9px] text-stone-500 font-bold">Total</span>
                  <span class="text-xs font-black text-stone-400">Pending</span>
                </div>
                <button
                  type="button"
                  onclick="event.stopPropagation(); window.toggleOrderCardExpand('${escapeAttr(cardKey)}')"
                  title="${isExpanded ? "Collapse (C)" : "Expand (E)"}"
                  class="px-2.5 py-1.5 rounded-xl ${isExpanded ? "bg-[#F59E0B] text-[#1A100C] border border-[#241711]" : "bg-[#241711] text-[#FBBF24]"} text-[10px] font-black flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span>${isExpanded ? "▾ C" : "▸ E"}</span>
                </button>
              </div>
            </div>
            ${isExpanded ? `
              <div class="neo-expanded-body px-3.5 pb-3.5 pt-3 text-xs text-stone-700 space-y-2">
                ${req.note ? `<p class="text-[11px] bg-[#FAF6F0] border border-[#E7DDD0] rounded-xl px-3 py-1.5"><strong>Your Note:</strong> ${escapeHtml(req.note)}</p>` : ""}
                <div class="space-y-1">
                  ${(req.items || []).map((it, i) => `<div class="py-1 border-b border-stone-100">${i + 1}. ${escapeHtml(it.name)} — <strong>Qty: ${it.qty}</strong></div>`).join("")}
                </div>
                <div class="pt-2 border-t border-amber-200/80 flex items-center justify-between text-[10px] font-bold text-stone-500">
                  <span>End of ${escapeHtml(req.id)}</span>
                  <button type="button" onclick="window.toggleOrderCardExpand('${escapeAttr(cardKey)}')" class="text-[#B45309] font-black hover:underline cursor-pointer">
                    ▲ Collapse Card
                  </button>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      };
      const pendingHtml = pendingMine.map(buildPendingCardHtml).join("");

      const buildQuotedCardHtml = (est) => {
        const cardKey = `cust_${est.id}`;
        const isExpanded = expandedCardIds.has(cardKey);
        const isConfirmed = est.stage === "CONFIRMED_PAID" || est.stage === "BILLED";
        const isBankVerified = Boolean(est.bankAccountVerified || est.deliveryDone || est.stage === "BILLED");
        const cfg = getAppConfig();
        const upiId = est.upiId || cfg.upiId;
        const upiUri = est.upiUri || `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent("Guru Hardware Store")}&am=${Number(est.grandTotal || 0).toFixed(2)}&cu=INR`;
        const draft = (!isConfirmed || est.noteRefillAllowed) ? getCustomerPaymentDraft(est.id) : {};
        const selectedMethod = draft.deliveryMethod || est.deliveryMethod || DELIVERY_METHODS.PICKUP;
        const draftRecvName = draft.receiverName !== undefined ? draft.receiverName : (est.receiverName || est.customerName || "");
        const draftRecvPhone = draft.receiverPhone !== undefined ? draft.receiverPhone : (est.receiverPhone || est.customerPhone || "");
        const draftAddr = draft.deliveryAddress !== undefined ? draft.deliveryAddress : (est.deliveryAddress || "");
        const draftUtr = draft.utrRef !== undefined ? draft.utrRef : (est.utrRef || "");
        const draftPaySsPhoto = draft.paymentProofPhoto || est.paymentProofPhoto || "";
        const draftPaySsStatusText = draft.paySsStatusText || (draftPaySsPhoto ? "✓ Payment Screenshot / Photo Attached" : "Upload full UPI payment screenshot (OCR verified)");
        const draftPaySsStatusClass = draft.paySsStatusClass || `text-[11px] font-bold ${draftPaySsPhoto ? "text-emerald-700" : "text-stone-500"} text-center`;
        const draftNoteNo = draft.tenRupeeNoteNo !== undefined ? draft.tenRupeeNoteNo : (est.tenRupeeNoteNo || "");
        const draftNotePhoto = draft.tenRupeeNotePhoto || est.tenRupeeNotePhoto || "";
        const draftNoteStatusText = draft.noteStatusText || (draftNotePhoto ? "✓ ₹10 Note Photo Attached" : "Select Camera to snap live or Gallery to pick existing photo");
        const draftNoteStatusClass = draft.noteStatusClass || `text-[11px] font-bold ${draftNotePhoto ? "text-emerald-700" : "text-stone-500"} text-center`;
        const requiresTenRupeeNote = selectedMethod === DELIVERY_METHODS.PICKUP || selectedMethod === DELIVERY_METHODS.LOCAL;
        const isNoteLocked = Boolean(est.tenRupeeNoteLocked && est.tenRupeeNoteNo && !est.noteRefillAllowed);

        const noteBlockHtml = isNoteLocked
          ? `
            <div class="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-3 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-black text-emerald-900">🔒 ₹10 Note Physical OTP — Locked</span>
                <span class="font-mono font-black text-xs bg-emerald-800 text-white px-2.5 py-0.5 rounded-lg">${escapeHtml(est.tenRupeeNoteNo)}</span>
              </div>
              ${est.tenRupeeNotePhoto ? `<img src="${escapeAttr(est.tenRupeeNotePhoto)}" alt="Locked ₹10 Note" class="h-24 mx-auto object-contain rounded-xl border border-emerald-300 bg-white p-1" />` : ""}
              ${est.deliveryDone ? `
                <div class="bg-emerald-800 text-white rounded-xl p-2.5 space-y-1">
                  <p class="text-xs font-black text-[#FBBF24]">✅ DELIVERY DONE &amp; HANDED OVER</p>
                  <p class="text-[11px] leading-snug">${escapeHtml(est.deliveryDoneMessage || `Order ${est.id} delivered on ${est.deliveryDoneAt || est.handoverAt || ""}`)}</p>
                </div>
              ` : isBankVerified ? `
                <div class="bg-sky-900 text-white rounded-xl p-2.5 space-y-1">
                  <p class="text-xs font-black text-[#FBBF24]">💰 PAYMENT RECEIVED • DELIVERY PENDING</p>
                  <p class="text-[11px] leading-snug">Your payment is verified in our bank account. Get your delivery by handing over the ₹10 currency note bearing serial number <strong>${escapeHtml(est.tenRupeeNoteNo)}</strong>.</p>
                </div>
              ` : `
                <p class="text-[11px] font-bold text-emerald-900 leading-snug">
                  🔒 Payment Proof &amp; ₹10 Note Submitted — Store is verifying your payment in bank A/C. Keep this exact ₹10 note ready to hand over at pickup/site delivery.
                </p>
              `}
            </div>
          `
          : `
            <div id="custTenRupeeNoteBox_${escapeAttr(est.id)}" class="${requiresTenRupeeNote ? "" : "hidden"} bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-2xl p-3 space-y-2">
              ${est.noteRefillAllowed ? `
                <div class="bg-amber-200 border border-amber-500 text-[#1A100C] text-[11px] font-extrabold p-2 rounded-xl">
                  🔄 Owner cleared previous note — please enter new ₹10 Note Serial No. &amp; Photo below.
                </div>` : ""}
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-black text-[#241711]">💵 ₹10 Note Physical OTP (Mandatory) *</span>
                <span class="text-[10px] font-bold text-stone-600">No skip • Locks on submit</span>
              </div>
              <p class="text-[11px] text-stone-700 leading-snug">
                Take any ₹10 currency note, enter its unique serial number, and capture or select its clear photo. The receiver at counter or local site <strong>must hand over this exact ₹10 note</strong> to take delivery.
              </p>
              <input
                id="custNoteNo_${escapeAttr(est.id)}"
                type="text"
                maxlength="16"
                value="${escapeAttr(draftNoteNo)}"
                oninput="window.onCustomerPaymentDraftChange('${escapeAttr(est.id)}')"
                placeholder="Enter ₹10 Note Serial No. (e.g. 45K 123456)"
                class="w-full px-3 py-2.5 rounded-xl border-2 border-[#D6C7B5] bg-white font-mono text-xs sm:text-sm font-black uppercase outline-none focus:border-[#F59E0B]"
              />

              <input id="custNoteCamFallback_${escapeAttr(est.id)}" type="file" accept="image/*" capture="environment" class="hidden" onchange="window.handleEstimateNoteFileSelected(event, '${escapeAttr(est.id)}', 'Camera')" />
              <input id="custNoteGalleryInput_${escapeAttr(est.id)}" type="file" accept="image/*" class="hidden" onchange="window.handleEstimateNoteFileSelected(event, '${escapeAttr(est.id)}', 'Gallery')" />

              <div class="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onclick="window.openTenRupeeLiveCamera('${escapeAttr(est.id)}')"
                  class="py-2.5 px-3 rounded-xl bg-[#241711] hover:bg-[#2E1D15] text-[#FBBF24] font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <span>📷</span>
                  <span>Camera</span>
                </button>
                <button
                  type="button"
                  onclick="window.triggerTenRupeeGalleryPicker('${escapeAttr(est.id)}')"
                  class="py-2.5 px-3 rounded-xl bg-white hover:bg-amber-50 border-2 border-[#241711] text-[#241711] font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <span>🖼️</span>
                  <span>Gallery</span>
                </button>
              </div>

              <p id="custNotePhotoStatus_${escapeAttr(est.id)}" class="${escapeAttr(draftNoteStatusClass)}">
                ${escapeHtml(draftNoteStatusText)}
              </p>
              <img id="custNotePhotoPreview_${escapeAttr(est.id)}" src="${escapeAttr(draftNotePhoto)}" alt="₹10 Note Preview" class="${draftNotePhoto ? "" : "hidden"} h-24 mx-auto object-contain rounded-xl border border-[#D6C7B5] bg-white p-1" />
              <input type="hidden" id="custNotePhotoData_${escapeAttr(est.id)}" value="${escapeAttr(draftNotePhoto)}" />
            </div>
          `;

        const custStatusPill = est.deliveryDone
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-800 text-white">✅ DELIVERY DONE</span>`
          : isConfirmed && isBankVerified
            ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-sky-100 text-sky-900">💰 PAID • DELIVERY PENDING</span>`
            : isConfirmed
              ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">⏳ VERIFYING PAYMENT</span>`
              : est.stage === "EXPIRED"
                ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-800">⌛ EXPIRED</span>`
                : est.noteRefillAllowed
                  ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-200 text-[#1A100C]">🔄 RE-FILL ₹10 NOTE</span>`
                  : `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-900">🔔 QUOTED / PAY NOW</span>`;
        const isActionCard = isCustomerActionNeeded(est);
        const cardBorderCls = isExpanded
          ? "neo-expanded"
          : isActionCard
            ? "neo-action-card"
            : "";

        return `
          <div class="neo-enquiry-card ${cardBorderCls} overflow-hidden transition">
            <div
              onclick="window.toggleOrderCardExpand('${escapeAttr(cardKey)}')"
              class="p-3.5 flex items-center justify-between gap-2 cursor-pointer transition select-none ${isExpanded ? "neo-expanded-header" : "hover:bg-[#FAF6F0]/80"}"
            >
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-black text-xs text-[#241711]">${escapeHtml(est.id)}</span>
                  ${custStatusPill}
                  ${isExpanded ? `<span class="bg-[#241711] text-[#FBBF24] text-[9px] font-black px-2 py-0.5 rounded-full">▲ EXPANDED</span>` : ""}
                  ${est.tenRupeeNoteNo ? `<span class="bg-white/90 border border-[#F59E0B] text-[#241711] text-[10px] font-mono font-black px-2 py-0.5 rounded-full">💵 ${escapeHtml(est.tenRupeeNoteNo)}</span>` : ""}
                </div>
                <p class="text-[10px] text-stone-600 mt-1 truncate">${escapeHtml(est.estimateSentAt || est.createdAt)} • ${(est.items || []).length} item${(est.items || []).length > 1 ? "s" : ""}${est.utrRef ? " • UTR: " + escapeHtml(est.utrRef) : ""}${est.paymentProofPhoto ? " • 📸 SS Attached" : ""}</p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <div class="text-right">
                  <span class="block text-[9px] text-stone-500 font-bold">Total</span>
                  <span class="text-sm font-black text-[#B45309]">₹${Number(est.grandTotal || 0).toLocaleString("en-IN")}</span>
                </div>
                <button
                  type="button"
                  onclick="event.stopPropagation(); window.toggleOrderCardExpand('${escapeAttr(cardKey)}')"
                  title="${isExpanded ? "Collapse (C)" : "Expand (E)"}"
                  class="px-2.5 py-1.5 rounded-xl ${isExpanded ? "bg-[#F59E0B] text-[#1A100C] border border-[#241711]" : "bg-[#241711] text-[#FBBF24]"} text-[10px] font-black flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <span>${isExpanded ? "▾ C" : "▸ E"}</span>
                </button>
              </div>
            </div>

            ${isExpanded ? `
              <div class="neo-expanded-body px-3.5 pb-3.5 pt-3 space-y-3">
                <div class="space-y-1 text-xs">
                  ${(est.items || []).map((it, i) => `
                    <div class="flex justify-between gap-2 py-1 border-b border-stone-100">
                      <span class="text-stone-700">${i + 1}. ${escapeHtml(it.name)} (×${it.qty} @ ₹${Number(it.selectedRate || 0)})</span>
                      <strong class="text-[#1C1410] shrink-0">₹${((Number(it.selectedRate) || 0) * (Number(it.qty) || 1)).toLocaleString("en-IN")}</strong>
                    </div>
                  `).join("")}
                  ${Number(est.transportCharge || 0) > 0 ? `
                    <div class="flex justify-between gap-2 py-1 text-amber-900 font-bold">
                      <span>Transport / Tempo Charge</span>
                      <span>+₹${Number(est.transportCharge).toLocaleString("en-IN")}</span>
                    </div>` : ""}
                </div>

                <div class="bg-[#241711] text-white rounded-xl p-3 flex items-center justify-between">
                  <span class="text-xs font-bold text-amber-100">Quoted Grand Total</span>
                  <span class="text-lg font-black text-[#FBBF24]">₹${Number(est.grandTotal || 0).toLocaleString("en-IN")}</span>
                </div>

                <p class="text-[11px] font-bold text-amber-900 bg-[#FFFBEB] border border-amber-300 rounded-xl p-2.5">
                  📌 <strong>Freight Rule:</strong> Transporting / freight expenses are borne by the customer.
                </p>

                <div class="bg-[#FAF6F0] rounded-2xl border border-[#E7DDD0] p-3.5 text-center space-y-2">
                  <div class="flex items-center justify-between gap-2 text-[10px] font-black">
                    <span class="text-[#241711]">Scan &amp; Pay via Any UPI App</span>
                    <span class="px-2 py-0.5 rounded-full ${isEstimateExpired(est) ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-900"}">
                      ${isEstimateExpired(est) ? "⌛ QUOTE EXPIRED (48 HRS)" : "⏱ " + escapeHtml(getEstimateRemainingLabel(est))}
                    </span>
                  </div>
                  <div class="bg-red-50 border-2 border-red-500 text-red-950 rounded-xl p-2 text-[11px] font-black leading-snug text-left">
                    ⚠️ ONLY THIS ESTIMATE QR / UPI ID IS ALLOWED FOR ONLINE ORDERS. Payments made via any other UPI ID, cash, or mode are NOT accepted at all.
                  </div>
                  <div class="w-44 h-44 mx-auto bg-white p-2 rounded-xl border border-stone-200 flex items-center justify-center">
                    <canvas id="custQrCanvas_${escapeAttr(est.id)}" data-upi="${escapeAttr(upiUri)}" class="w-full h-full"></canvas>
                  </div>
                  <div class="flex items-center justify-center gap-2 flex-wrap">
                    <span class="text-[11px] font-mono font-bold text-stone-700">UPI ID: ${escapeHtml(upiId)}</span>
                    <button type="button" onclick="window.copyCustomerUpiId('${escapeAttr(upiId)}')" class="text-[10px] font-black bg-white border border-[#D6C7B5] px-2 py-0.5 rounded-lg cursor-pointer">
                      📋 Copy UPI
                    </button>
                  </div>
                  <div class="flex items-center justify-center gap-2">
                    <button type="button" onclick="window.saveCustomerQrImage('${escapeAttr(est.id)}', '${escapeAttr(upiUri)}', '${Number(est.grandTotal || 0).toFixed(2)}', '${escapeAttr(upiId)}')" class="px-3 py-1.5 rounded-xl bg-[#241711] text-[#FBBF24] text-[11px] font-black cursor-pointer">
                      📥 Save QR
                    </button>
                    <button type="button" onclick="window.zoomCustomerQrImage('${escapeAttr(upiUri)}', '₹${Number(est.grandTotal || 0).toLocaleString("en-IN")}', '${escapeAttr(upiId)}')" class="px-3 py-1.5 rounded-xl bg-white border border-[#D6C7B5] text-[#241711] text-[11px] font-extrabold cursor-pointer">
                      🔍 Zoom QR
                    </button>
                  </div>
                </div>

                ${(isEstimateExpired(est) && !isConfirmed) ? `
                  <div class="bg-red-50 border-2 border-red-400 rounded-2xl p-3.5 text-center space-y-2.5">
                    <p class="text-xs font-black text-red-900">⌛ This 48-hour quotation has expired</p>
                    <p class="text-[11px] text-red-800">Rates and payment submission are locked after 48 hours. Request a fresh updated quote from the store.</p>
                    <button
                      type="button"
                      onclick="window.requestFreshQuoteForExpired('${escapeAttr(est.id)}')"
                      class="w-full py-3 rounded-xl bg-[#241711] hover:bg-[#2E1D15] text-[#FBBF24] font-black text-xs shadow cursor-pointer"
                    >
                      🔄 Request Updated Quote
                    </button>
                  </div>
                ` : (!isConfirmed || est.noteRefillAllowed) ? `
                  <div class="space-y-2.5 pt-2 border-t border-[#EFE7DC] text-xs">
                    <div>
                      <label class="block font-black text-[#241711] mb-1">1. Select Delivery Method *</label>
                      <select
                        id="custDelivMethod_${escapeAttr(est.id)}"
                        onchange="window.onCustomerDeliveryMethodChange('${escapeAttr(est.id)}')"
                        class="w-full px-3 py-2.5 rounded-xl border-2 border-[#D6C7B5] bg-white font-extrabold text-[#241711] outline-none focus:border-[#F59E0B]"
                      >
                        <option value="${DELIVERY_METHODS.PICKUP}" ${selectedMethod === DELIVERY_METHODS.PICKUP ? "selected" : ""}>🏪 ${DELIVERY_METHODS.PICKUP}</option>
                        <option value="${DELIVERY_METHODS.LOCAL}" ${selectedMethod === DELIVERY_METHODS.LOCAL ? "selected" : ""}>🛺 ${DELIVERY_METHODS.LOCAL}</option>
                        <option value="${DELIVERY_METHODS.TRANSPORT}" ${selectedMethod === DELIVERY_METHODS.TRANSPORT ? "selected" : ""}>🚛 ${DELIVERY_METHODS.TRANSPORT}</option>
                      </select>
                    </div>

                    <div id="custFreightTermBox_${escapeAttr(est.id)}" class="bg-[#FAF6F0] border border-[#D6C7B5] rounded-xl p-2.5 text-[11px] text-stone-700 leading-snug">
                      ${selectedMethod === DELIVERY_METHODS.PICKUP
                        ? `<strong>🏪 Shop Pickup (Self / Agent):</strong> Customer arranges pickup from store counter (₹0 freight by GHWS). <strong>₹10 Note Physical OTP is mandatory</strong> at pickup.`
                        : selectedMethod === DELIVERY_METHODS.LOCAL
                          ? `<strong>🛺 Local Delivery (Tempo / E-Rickshaw):</strong> Transporting / tempo freight is <strong>borne by the customer</strong> (paid directly to driver or via agreed transport charge). <strong>₹10 Note Physical OTP is mandatory</strong> — site receiver must hand over the exact ₹10 note to receive goods.`
                          : `<strong>🚛 Transport / Parcel Booking (Outstation):</strong> Freight is <strong>"To Pay" / borne by the customer</strong> at destination transport office. Store will attach LR/Bilty receipt photo upon dispatch.`}
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label class="block font-extrabold text-[#241711] mb-1">Receiver / Bearer Name *</label>
                        <input
                          id="custRecvName_${escapeAttr(est.id)}"
                          type="text"
                          value="${escapeAttr(draftRecvName)}"
                          oninput="window.onCustomerPaymentDraftChange('${escapeAttr(est.id)}')"
                          placeholder="Person receiving goods"
                          class="w-full px-3 py-2 rounded-xl border border-[#D6C7B5] bg-white font-bold outline-none focus:border-[#F59E0B]"
                        />
                      </div>
                      <div>
                        <label class="block font-extrabold text-[#241711] mb-1">Receiver Mobile No. *</label>
                        <input
                          id="custRecvPhone_${escapeAttr(est.id)}"
                          type="tel"
                          maxlength="10"
                          value="${escapeAttr(draftRecvPhone)}"
                          oninput="window.onCustomerPaymentDraftChange('${escapeAttr(est.id)}')"
                          placeholder="10-digit mobile"
                          class="w-full px-3 py-2 rounded-xl border border-[#D6C7B5] bg-white font-bold outline-none focus:border-[#F59E0B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label id="custAddrLabel_${escapeAttr(est.id)}" class="block font-extrabold text-[#241711] mb-1">
                        ${selectedMethod === DELIVERY_METHODS.PICKUP
                          ? "Pickup Vehicle / Timing Note (Optional)"
                          : selectedMethod === DELIVERY_METHODS.LOCAL
                            ? "Full Local Delivery Address & Landmark *"
                            : "Destination City, Full Address & Preferred Transport/Courier *"}
                      </label>
                      <textarea
                        id="custAddr_${escapeAttr(est.id)}"
                        rows="2"
                        oninput="window.onCustomerPaymentDraftChange('${escapeAttr(est.id)}')"
                        placeholder="${selectedMethod === DELIVERY_METHODS.PICKUP ? "e.g. Bike / Bolero pickup by 5 PM..." : "Enter full address, landmark or transport details..."}"
                        class="w-full px-3 py-2 rounded-xl border border-[#D6C7B5] font-medium outline-none focus:border-[#F59E0B]"
                      >${escapeHtml(draftAddr)}</textarea>
                    </div>

                    <div class="bg-[#FAF6F0] border-2 border-[#241711] rounded-2xl p-3 space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <label class="font-black text-[#241711]">2. Payment Proof (12-Digit UTR + Estimate QR SS) *</label>
                        <span class="text-[10px] font-black text-red-700 uppercase">Mandatory</span>
                      </div>
                      <p class="text-[11px] text-stone-600 leading-snug">
                        Deposit only in the UPI / QR given above. Enter your <strong>12-digit UPI UTR</strong> AND upload your <strong>Payment Screenshot</strong>.
                      </p>
                      <input
                        id="custUtr_${escapeAttr(est.id)}"
                        type="text"
                        maxlength="12"
                        inputmode="numeric"
                        value="${escapeAttr(draftUtr)}"
                        oninput="window.onCustomerPaymentDraftChange('${escapeAttr(est.id)}')"
                        placeholder="Enter 12-digit UPI UTR (e.g. 601234567890)"
                        class="w-full px-3 py-2.5 rounded-xl border-2 border-[#D6C7B5] bg-white font-mono text-xs font-bold outline-none focus:border-[#F59E0B]"
                      />

                      <input id="custPaySsCamFallback_${escapeAttr(est.id)}" type="file" accept="image/*" capture="environment" class="hidden" onchange="window.handleEstimatePaymentSsSelected(event, '${escapeAttr(est.id)}')" />
                      <input id="custPaySsGalleryInput_${escapeAttr(est.id)}" type="file" accept="image/*" class="hidden" onchange="window.handleEstimatePaymentSsSelected(event, '${escapeAttr(est.id)}')" />

                      <div class="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onclick="window.triggerPaymentSsGalleryPicker('${escapeAttr(est.id)}')"
                          class="py-2 px-3 rounded-xl bg-white hover:bg-amber-50 border-2 border-[#241711] text-[#241711] font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <span>🖼️</span>
                          <span>Upload Payment SS</span>
                        </button>
                        <button
                          type="button"
                          onclick="window.openPaymentProofLiveCamera('${escapeAttr(est.id)}')"
                          class="py-2 px-3 rounded-xl bg-[#241711] hover:bg-[#2E1D15] text-[#FBBF24] font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <span>📷</span>
                          <span>Receipt Camera</span>
                        </button>
                      </div>

                      <p id="custPaySsStatus_${escapeAttr(est.id)}" class="${escapeAttr(draftPaySsStatusClass)}">
                        ${escapeHtml(draftPaySsStatusText)}
                      </p>
                      <img id="custPaySsPreview_${escapeAttr(est.id)}" src="${escapeAttr(draftPaySsPhoto)}" alt="Payment Screenshot Preview" class="${draftPaySsPhoto ? "" : "hidden"} h-24 mx-auto object-contain rounded-xl border border-[#D6C7B5] bg-white p-1" />
                      <input type="hidden" id="custPaySsData_${escapeAttr(est.id)}" value="${escapeAttr(draftPaySsPhoto)}" />
                    </div>

                    ${noteBlockHtml}

                    <button type="button" onclick="window.submitCustomerPaymentAndDelivery('${escapeAttr(est.id)}')" class="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs sm:text-sm shadow cursor-pointer">
                      ✅ Confirm Order &amp; Lock Delivery Token
                    </button>
                  </div>
                ` : `
                  <div class="space-y-2.5 pt-1">
                    ${est.deliveryDone && !isNoteLocked ? `
                      <div class="p-3 rounded-xl bg-emerald-800 text-white space-y-1">
                        <p class="text-xs font-black text-[#FBBF24]">✅ DELIVERY DONE &amp; HANDED OVER</p>
                        <p class="text-[11px] leading-snug">${escapeHtml(est.deliveryDoneMessage || `Order ${est.id} delivered on ${est.deliveryDoneAt || est.handoverAt || ""}`)}</p>
                      </div>
                    ` : ""}
                    ${noteBlockHtml}
                    <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1.5">
                      <p class="font-black text-emerald-800">${est.deliveryDone ? (selectedMethod === DELIVERY_METHODS.TRANSPORT ? "✅ Dispatched via Transport / Courier" : "✅ Delivery Completed — Guru Hardware Store") : isBankVerified ? "💰 Payment Verified in Bank A/C • Delivery Pending" : "⏳ Payment Proof Submitted — Awaiting Store Bank Verification"}</p>
                      <p><strong>🚚 Delivery Method:</strong> ${escapeHtml(selectedMethod)}</p>
                      ${(est.receiverName || est.receiverPhone) ? `<p><strong>👤 Receiver:</strong> ${escapeHtml(est.receiverName || "")} ${est.receiverPhone ? "(+91 " + escapeHtml(est.receiverPhone) + ")" : ""}</p>` : ""}
                      ${est.deliveryAddress ? `<p><strong>📍 Address / Details:</strong> ${escapeHtml(est.deliveryAddress)}</p>` : ""}
                      ${est.dispatchLrNo ? `<p><strong>🧾 Transport / LR No.:</strong> ${escapeHtml(est.dispatchTransportName || "")} • <span class="font-mono font-black">${escapeHtml(est.dispatchLrNo)}</span></p>` : ""}
                      ${est.utrRef ? `<p><strong>💳 Payment UTR / Ref:</strong> <span class="font-mono font-bold">${escapeHtml(est.utrRef)}</span></p>` : ""}
                      <div class="pt-1 flex flex-wrap items-center gap-2">
                        ${est.paymentProofPhoto ? `
                          <button type="button" onclick="window.viewEnquiryPaymentSsPhoto('${escapeAttr(est.id)}')" class="bg-white border border-emerald-400 text-emerald-900 text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">
                            🖼️ View Payment SS
                          </button>` : ""}
                        ${est.dispatchReceiptPhoto ? `
                          <button type="button" onclick="window.viewOwnerDispatchReceiptPhoto('${escapeAttr(est.id)}')" class="bg-indigo-900 text-white text-[10px] font-black px-2.5 py-1 rounded-lg cursor-pointer">
                            🧾 View Bilty / Dispatch Receipt
                          </button>` : ""}
                      </div>
                    </div>
                  </div>
                `}
                <div class="pt-2 border-t border-amber-200/80 flex items-center justify-between text-[10px] font-bold text-stone-500">
                  <span>End of ${escapeHtml(est.id)}</span>
                  <button type="button" onclick="window.toggleOrderCardExpand('${escapeAttr(cardKey)}')" class="text-[#B45309] font-black hover:underline cursor-pointer">
                    ▲ Collapse Card
                  </button>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      };

      const sections = [];
      if (activeQuotedMine.length > 0) {
        sections.push(`
          <div class="flex items-center justify-between px-1 pt-0.5">
            <span class="text-[11px] font-black uppercase tracking-wider text-red-700">🔔 ACTION NEEDED / PAY NOW (${activeQuotedMine.length}) — NEWEST FIRST</span>
          </div>
        `);
        sections.push(activeQuotedMine.map(buildQuotedCardHtml).join(""));
      }
      if (pendingMine.length > 0) {
        sections.push(`
          <div class="flex items-center justify-between px-1 ${sections.length > 0 ? "pt-3 border-t border-[#E7DDD0]" : "pt-0.5"}">
            <span class="text-[11px] font-black uppercase tracking-wider text-amber-900">⏳ AWAITING STORE QUOTE (${pendingMine.length}) — NEWEST FIRST</span>
          </div>
        `);
        sections.push(pendingHtml);
      }
      if (historyMine.length > 0) {
        sections.push(`
          <div class="flex items-center justify-between px-1 ${sections.length > 0 ? "pt-3 border-t border-[#E7DDD0]" : "pt-0.5"}">
            <span class="text-[11px] font-black uppercase tracking-wider text-stone-500">✅ VERIFYING, COMPLETED &amp; EXPIRED (${historyMine.length}) — NEWEST FIRST</span>
          </div>
        `);
        sections.push(historyMine.map(buildQuotedCardHtml).join(""));
      }

      wrap.innerHTML = sections.join("");

      quotedMine.forEach(est => {
        if (!expandedCardIds.has(`cust_${est.id}`)) return;
        const canvas = document.getElementById(`custQrCanvas_${est.id}`);
        if (canvas && canvas.dataset.upi) {
          PureQrGenerator.renderToCanvas(canvas, canvas.dataset.upi, 220);
        }
      });
    }

    window.saveCustomerQrImage = function (estId, upiUri, amountNum, upiId) {
      const dataUrl = PureQrGenerator.createBrandedQrPngDataUrl(upiUri, `₹${amountNum}`, upiId);
      try {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `GHWS_Payment_QR_${estId}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (e) {}
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      document.getElementById("btnLightboxPrev").classList.add("hidden");
      document.getElementById("btnLightboxNext").classList.add("hidden");
      document.getElementById("btnLightboxShareWa")?.classList.add("hidden");
      document.getElementById("lightboxHeaderTitle").textContent = "Guru Hardware Store — UPI QR";
      document.getElementById("qrFullPreviewImg").src = dataUrl;
      document.getElementById("lightboxFooterCaption").textContent = "Long-press the QR image above to save to Gallery, or scan directly in GPay / PhonePe / Paytm.";
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    window.zoomCustomerQrImage = function (upiUri, amountText, upiId) {
      const dataUrl = PureQrGenerator.createBrandedQrPngDataUrl(upiUri, amountText, upiId);
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      document.getElementById("btnLightboxPrev").classList.add("hidden");
      document.getElementById("btnLightboxNext").classList.add("hidden");
      document.getElementById("btnLightboxShareWa")?.classList.add("hidden");
      document.getElementById("lightboxHeaderTitle").textContent = "Guru Hardware Store — UPI QR";
      document.getElementById("qrFullPreviewImg").src = dataUrl;
      document.getElementById("lightboxFooterCaption").textContent = "Long-press the QR image above to save to Gallery, or scan directly in GPay / PhonePe / Paytm.";
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    window.submitCustomerPaymentAndDelivery = async function (estId) {
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === estId);
      if (idx < 0) return;
      const est = list[idx];

      if (isEstimateExpired(est) && est.stage !== "CONFIRMED_PAID" && est.stage !== "BILLED") {
        showToast("This quote has expired after 48 hours. Tap 'Request Updated Quote' first.", "⌛");
        renderCustomerEstimatesPage();
        return;
      }

      const draft = getCustomerPaymentDraft(estId);
      const method = document.getElementById(`custDelivMethod_${estId}`)?.value || draft.deliveryMethod || DELIVERY_METHODS.PICKUP;
      const recvName = (document.getElementById(`custRecvName_${estId}`)?.value ?? draft.receiverName ?? "").trim();
      const recvPhone = normalizePhone10(document.getElementById(`custRecvPhone_${estId}`)?.value ?? draft.receiverPhone ?? "");
      const addr = (document.getElementById(`custAddr_${estId}`)?.value ?? draft.deliveryAddress ?? "").trim();
      const utrRaw = (document.getElementById(`custUtr_${estId}`)?.value ?? draft.utrRef ?? "").trim();
      const utrClean = utrRaw.replace(/[^a-zA-Z0-9]/g, "");
      const paySsData = document.getElementById(`custPaySsData_${estId}`)?.value || draft.paymentProofPhoto || est.paymentProofPhoto || "";
      const requiresNote = method === DELIVERY_METHODS.PICKUP || method === DELIVERY_METHODS.LOCAL;
      const alreadyLocked = Boolean(est.tenRupeeNoteLocked && est.tenRupeeNoteNo && !est.noteRefillAllowed);

      if (recvName.length < 2) {
        showToast("Please enter Receiver / Bearer Name.", "⚠️");
        return;
      }
      if (!/^\d{10}$/.test(recvPhone)) {
        showToast("Please enter valid 10-digit Receiver Mobile Number.", "⚠️");
        return;
      }
      if ((method === DELIVERY_METHODS.LOCAL || method === DELIVERY_METHODS.TRANSPORT) && !addr) {
        showToast("Please enter delivery address / destination transport details.", "⚠️");
        return;
      }

      if (!/^\d{12}$/.test(utrClean)) {
        showToast("Please enter a valid 12-digit UPI UTR number.", "⚠️");
        return;
      }

      const dupUtr = findDuplicateUtrRecord(utrClean, estId);
      if (dupUtr) {
        showToast("This 12-digit UPI UTR number has already been used on another order! Please enter your new payment UTR.", "🚫");
        return;
      }

      if (!paySsData) {
        showToast("Payment screenshot is mandatory! Please upload a clear screenshot of your Estimate QR payment.", "📸");
        return;
      }

      if (!estimatePaymentSsOcrState[estId] && !(draft.ocrVerified && draft.paymentProofPhoto === paySsData)) {
        const cfg = getAppConfig();
        const expectedUpi = est.upiId || cfg.upiId || "";
        showToast("Verifying payment screenshot QR via OCR...", "⏳");
        const ocrRes = await verifyEstimateQrScreenshotOCR(paySsData, expectedUpi);
        if (!ocrRes.ok) {
          showToast(ocrRes.reason, "🚫");
          return;
        }
        estimatePaymentSsOcrState[estId] = true;
      }

      let finalNoteNo = est.tenRupeeNoteNo || "";
      let finalNotePhoto = est.tenRupeeNotePhoto || "";

      if (requiresNote && !alreadyLocked) {
        const rawNote = document.getElementById(`custNoteNo_${estId}`)?.value ?? draft.tenRupeeNoteNo ?? "";
        const normNote = normalizeTenRupeeNote(rawNote);
        const photoData = document.getElementById(`custNotePhotoData_${estId}`)?.value || draft.tenRupeeNotePhoto || "";

        if (normNote.length < 6) {
          showToast("Please enter valid ₹10 Note Serial No. (e.g. 45K 123456).", "⚠️");
          return;
        }
        if (!photoData) {
          showToast("Please capture or select ₹10 Note Photo (Camera or Gallery) before confirming.", "📷");
          return;
        }

        const dupCheck = findDuplicateNoteRecord(normNote, estId);
        if (dupCheck) {
          showToast("This ₹10 Note Serial No. has already been used on another order! Please use a fresh ₹10 note.", "🚫");
          return;
        }

        finalNoteNo = formatTenRupeeNoteDisplay(normNote);
        finalNotePhoto = photoData;
      }

      const prevSnapshot = Object.assign({}, list[idx]);
      list[idx].stage = "CONFIRMED_PAID";
      list[idx].bankAccountVerified = Boolean(est.bankAccountVerified);
      list[idx].deliveryMethod = method;
      list[idx].receiverName = recvName;
      list[idx].receiverPhone = recvPhone;
      list[idx].deliveryAddress = addr;
      list[idx].utrRef = utrRaw;
      list[idx].paymentProofPhoto = paySsData;
      if (requiresNote) {
        list[idx].tenRupeeNoteNo = finalNoteNo;
        list[idx].tenRupeeNotePhoto = finalNotePhoto;
        list[idx].tenRupeeNoteLocked = true;
        list[idx].noteRefillAllowed = false;
      }
      list[idx].paidAmount = list[idx].grandTotal;

      showToast("Submitting payment proof to Cloud...", "⏳");
      const savePromise = saveEnquiriesList(list, estId);
      const savedOk = await Promise.race([
        savePromise,
        new Promise((resolve) => setTimeout(() => resolve("timeout"), 12000))
      ]);

      if (savedOk === false) {
        list[idx] = prevSnapshot;
        persistEnquiriesCache(list);
        updateEnquiryBadges();
        updateCustomerEstimateBadges();
        renderCustomerEstimatesPage();
        const reason = (typeof GhwsFirebaseSync !== "undefined" && typeof GhwsFirebaseSync.getLastError === "function" && GhwsFirebaseSync.getLastError())
          || "Could not save payment proof to Cloud. Your form details are kept safe — please retry.";
        showToast(reason, "🚫");
        return;
      }

      clearCustomerPaymentDraft(estId);
      renderCustomerEstimatesPage();
      if (savedOk === true) {
        showToast("Payment proof & delivery details submitted! Store will verify Bank A/C shortly.", "✅");
      } else {
        showToast("Saved locally — syncing payment proof to Cloud in background.", "⏳");
      }
    };

    function applyOwnerModalCapturedPhoto(purpose, dataUrl, sourceLabel) {
      if (!dataUrl) return;
      if (purpose === "owner_note") {
        const hid = document.getElementById("ownerCollectedNotePhotoData");
        const wrap = document.getElementById("ownerCollectedNotePhotoWrap");
        const img = document.getElementById("ownerCollectedNotePhotoImg");
        const st = document.getElementById("ownerCollectedNoteStatus");
        if (hid) hid.value = dataUrl;
        if (img) img.src = dataUrl;
        if (wrap) wrap.classList.remove("hidden");
        if (st) {
          st.textContent = `✓ Owner Collected ₹10 Note Photo attached (${sourceLabel})`;
          st.className = "text-[10px] font-black text-emerald-700 text-center";
        }
        showToast("Owner collected ₹10 note photo attached!", "📸");
      } else if (purpose === "dispatch_receipt") {
        const hid = document.getElementById("ownerDispatchReceiptPhotoData");
        const wrap = document.getElementById("ownerDispatchReceiptPreviewWrap");
        const img = document.getElementById("ownerDispatchReceiptPreviewImg");
        const st = document.getElementById("ownerDispatchReceiptStatus");
        if (hid) hid.value = dataUrl;
        if (img) img.src = dataUrl;
        if (wrap) wrap.classList.remove("hidden");
        if (st) {
          st.textContent = `✓ Dispatch / Bilty Receipt Photo attached (${sourceLabel})`;
          st.className = "text-[10px] font-black text-emerald-700 text-center";
        }
        showToast("Dispatch / Bilty receipt photo attached!", "🧾");
      }
      window.syncThreeGateModalUiState();
    }

    window.openOwnerModalLiveCamera = function (purpose) {
      activeCameraTargetEstId = document.getElementById("ownerConfirmEnqId")?.value || "";
      activeCameraPurpose = purpose;
      const titleEl = document.getElementById("liveCameraModalTitle");
      if (titleEl) {
        titleEl.textContent = purpose === "dispatch_receipt"
          ? "📷 Capture Transport / Courier Dispatch Receipt"
          : "📷 Capture Collected ₹10 Note Clearly";
      }
      const fallbackId = purpose === "dispatch_receipt" ? "ownerDispatchReceiptCamFallback" : "ownerCollectedNoteCamFallback";
      const fallbackCamInput = document.getElementById(fallbackId);

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
          .then((stream) => {
            tenRupeeCameraStream = stream;
            const video = document.getElementById("tenRupeeLiveVideo");
            if (video) video.srcObject = stream;
            document.getElementById("tenRupeeLiveCameraModal").classList.remove("hidden");
          })
          .catch(() => {
            if (fallbackCamInput) {
              fallbackCamInput.value = "";
              fallbackCamInput.click();
            } else {
              showToast("Camera permission blocked. Please use Gallery.", "⚠️");
            }
          });
      } else if (fallbackCamInput) {
        fallbackCamInput.value = "";
        fallbackCamInput.click();
      } else {
        showToast("Live camera unavailable. Please use Gallery.", "⚠️");
      }
    };

    window.handleOwnerModalPhotoFileSelected = async function (ev, purpose, sourceLabel = "Gallery") {
      const file = ev.target.files?.[0];
      if (!file) return;
      const dataUrl = await compressNoteImageFile(file);
      applyOwnerModalCapturedPhoto(purpose, dataUrl, sourceLabel);
    };

    window.viewOwnerCollectedNotePhoto = function (enqId) {
      const enq = getEnquiriesList().find(e => e.id === enqId);
      const src = (enq && enq.ownerCollectedNotePhoto) || document.getElementById("ownerCollectedNotePhotoData")?.value || "";
      if (!src) return;
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      document.getElementById("btnLightboxPrev").classList.add("hidden");
      document.getElementById("btnLightboxNext").classList.add("hidden");
      document.getElementById("btnLightboxShareWa")?.classList.add("hidden");
      document.getElementById("lightboxHeaderTitle").textContent = `Owner Collected ₹10 Note (${enqId})`;
      document.getElementById("qrFullPreviewImg").src = src;
      document.getElementById("lightboxFooterCaption").textContent = `Physical ₹10 note collected at handover for ${enqId}.`;
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    window.viewOwnerDispatchReceiptPhoto = function (enqId) {
      const enq = getEnquiriesList().find(e => e.id === enqId);
      const src = (enq && enq.dispatchReceiptPhoto) || document.getElementById("ownerDispatchReceiptPhotoData")?.value || "";
      if (!src) return;
      activeLightboxIdx = -1;
      lightboxScale = 1;
      applyLightboxTransform();
      document.getElementById("btnLightboxPrev").classList.add("hidden");
      document.getElementById("btnLightboxNext").classList.add("hidden");
      document.getElementById("btnLightboxShareWa")?.classList.add("hidden");
      document.getElementById("lightboxHeaderTitle").textContent = `Dispatch / Bilty Receipt (${enqId})`;
      document.getElementById("qrFullPreviewImg").src = src;
      document.getElementById("lightboxFooterCaption").textContent = `Transport / Courier dispatch receipt for ${enqId}.`;
      document.getElementById("qrFullPreviewModal").classList.remove("hidden");
    };

    window.syncThreeGateModalUiState = function () {
      const bankChk = document.getElementById("ownerConfirmBankChecked");
      const btnPayWa = document.getElementById("btnModalSendPaymentReceivedWa");
      const lblBank = document.getElementById("ownerConfirmBankCheckLabel");

      const methodVal = document.getElementById("ownerConfirmDeliveryMethodVal")?.value || DELIVERY_METHODS.PICKUP;
      const isTransportMethod = methodVal === DELIVERY_METHODS.TRANSPORT;

      const step2NoteBox = document.getElementById("ownerConfirmStep2NoteBox");
      const step2TransBox = document.getElementById("ownerConfirmStep2TransportBox");

      if (step2NoteBox) step2NoteBox.classList.toggle("hidden", isTransportMethod);
      if (step2TransBox) step2TransBox.classList.toggle("hidden", !isTransportMethod);

      const amt = Number(document.getElementById("ownerConfirmPaidAmt")?.value || 0);
      if (lblBank) {
        lblBank.textContent = amt > 0
          ? `I have checked the Bank / UPI Account and verified receipt of ₹${amt.toLocaleString("en-IN")}.`
          : "I have checked the Bank / UPI Account and verified receipt of this payment.";
      }

      const isStep1Ok = Boolean(bankChk && bankChk.checked);

      if (btnPayWa) {
        if (isStep1Ok) {
          btnPayWa.disabled = false;
          btnPayWa.className = "w-full py-2.5 px-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs";
          btnPayWa.innerHTML = "<span>📲 Send Payment Received Alert (WA)</span>";
        } else {
          btnPayWa.disabled = true;
          btnPayWa.className = "w-full py-2.5 px-3 rounded-xl bg-stone-300 text-stone-500 font-black text-xs flex items-center justify-center gap-1.5 transition cursor-not-allowed";
          btnPayWa.innerHTML = "<span>🔒 Tick Bank A/C Box to Send Payment Alert</span>";
        }
      }

      let isStep2Ok = false;

      if (!isTransportMethod) {
        const noteInp = document.getElementById("ownerConfirmNoteInput");
        const noteChk = document.getElementById("ownerConfirmNoteVerifiedCheck");
        const btnDelivWa = document.getElementById("btnModalSendDeliveryDoneWa");
        const btnCam = document.getElementById("btnOwnerNoteCamera");
        const btnGal = document.getElementById("btnOwnerNoteGallery");
        const ownerNotePhoto = document.getElementById("ownerCollectedNotePhotoData")?.value || "";

        if (step2NoteBox) step2NoteBox.classList.toggle("opacity-60", !isStep1Ok);
        if (btnCam) btnCam.disabled = !isStep1Ok;
        if (btnGal) btnGal.disabled = !isStep1Ok;
        if (noteChk) {
          if (isStep1Ok) {
            noteChk.disabled = false;
          } else {
            noteChk.checked = false;
            noteChk.disabled = true;
          }
        }

        const noteSerial = formatTenRupeeNoteDisplay(noteInp ? noteInp.value : "");
        const hasNoteSerial = noteSerial.length >= 4;
        const hasOwnerNotePhoto = Boolean(ownerNotePhoto);
        isStep2Ok = Boolean(isStep1Ok && noteChk && noteChk.checked && hasNoteSerial && hasOwnerNotePhoto);

        if (btnDelivWa) {
          if (isStep2Ok) {
            btnDelivWa.disabled = false;
            btnDelivWa.className = "w-full py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs";
            btnDelivWa.innerHTML = "<span>📲 Send Delivery Done Alert (WA)</span>";
          } else {
            btnDelivWa.disabled = true;
            btnDelivWa.className = "w-full py-2.5 px-3 rounded-xl bg-stone-300 text-stone-500 font-black text-xs flex items-center justify-center gap-1.5 transition cursor-not-allowed";
            btnDelivWa.innerHTML = !isStep1Ok
              ? "<span>🔒 Complete Step 1 (Bank A/C) First</span>"
              : !hasOwnerNotePhoto
                ? "<span>🔒 Attach Collected ₹10 Note Photo First</span>"
                : !hasNoteSerial
                  ? "<span>🔒 Registered ₹10 Note Serial Missing</span>"
                  : "<span>🔒 Tick ₹10 Note Collected Box to Send Alert</span>";
          }
        }
      } else {
        const tNameEl = document.getElementById("ownerDispatchTransportName");
        const lrEl = document.getElementById("ownerDispatchLrNo");
        const dtEl = document.getElementById("ownerDispatchDateTime");
        const frEl = document.getElementById("ownerDispatchFreightPaid");
        const btnDispCam = document.getElementById("btnOwnerDispatchCamera");
        const btnDispGal = document.getElementById("btnOwnerDispatchGallery");
        const btnDispWa = document.getElementById("btnModalSendDispatchedWa");
        const receiptPhoto = document.getElementById("ownerDispatchReceiptPhotoData")?.value || "";

        if (step2TransBox) step2TransBox.classList.toggle("opacity-60", !isStep1Ok);
        if (tNameEl) tNameEl.disabled = !isStep1Ok;
        if (lrEl) lrEl.disabled = !isStep1Ok;
        if (dtEl) dtEl.disabled = !isStep1Ok;
        if (frEl) frEl.disabled = !isStep1Ok;
        if (btnDispCam) btnDispCam.disabled = !isStep1Ok;
        if (btnDispGal) btnDispGal.disabled = !isStep1Ok;

        const hasTransportName = (tNameEl?.value.trim().length || 0) >= 2;
        const hasLrNo = (lrEl?.value.trim().length || 0) >= 2;
        const hasReceiptPhoto = Boolean(receiptPhoto);
        isStep2Ok = Boolean(isStep1Ok && hasTransportName && hasLrNo && hasReceiptPhoto);

        if (btnDispWa) {
          if (isStep2Ok) {
            btnDispWa.disabled = false;
            btnDispWa.className = "w-full py-2.5 px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs";
            btnDispWa.innerHTML = "<span>📲 Send Dispatched + LR Alert (WA)</span>";
          } else {
            btnDispWa.disabled = true;
            btnDispWa.className = "w-full py-2.5 px-3 rounded-xl bg-stone-300 text-stone-500 font-black text-xs flex items-center justify-center gap-1.5 transition cursor-not-allowed";
            btnDispWa.innerHTML = !isStep1Ok
              ? "<span>🔒 Complete Step 1 (Bank A/C) First</span>"
              : !hasTransportName
                ? "<span>🔒 Enter Transport / Courier Name</span>"
                : !hasLrNo
                  ? "<span>🔒 Enter LR / Docket Number</span>"
                  : "<span>🔒 Attach Dispatch Receipt Photo First</span>";
          }
        }
      }

      const btnFinalLoad = document.getElementById("btnSaveOwnerBankVerified");
      if (btnFinalLoad) {
        const activeEnqId = document.getElementById("ownerConfirmEnqId")?.value || "";
        const activeEnq = activeEnqId ? getEnquiriesList().find(e => e.id === activeEnqId) : null;
        if (activeEnq && activeEnq.stage === "BILLED") {
          btnFinalLoad.disabled = false;
          btnFinalLoad.className = "w-full py-3 rounded-2xl bg-indigo-700 hover:bg-indigo-800 text-white border-2 border-indigo-900 font-black text-xs sm:text-sm shadow-lg transition cursor-pointer flex flex-col items-center justify-center leading-tight";
          btnFinalLoad.innerHTML = `<span>🧾 Already Billed &amp; Closed — View in BILL Tab</span><span class="text-[10px] font-semibold text-indigo-100 mt-0.5">Bill already saved • Tap to open Saved Bills History</span>`;
        } else if (isStep1Ok && isStep2Ok) {
          btnFinalLoad.disabled = false;
          btnFinalLoad.className = "w-full py-3 rounded-2xl bg-[#241711] hover:bg-[#2E1D15] text-[#FBBF24] border-2 border-[#F59E0B] font-black text-xs sm:text-sm shadow-lg transition cursor-pointer flex flex-col items-center justify-center leading-tight";
          btnFinalLoad.innerHTML = `<span>✅ Save Bill &amp; Close Order 🧾</span><span class="text-[10px] font-semibold text-amber-200 mt-0.5">Auto-saves BILL &amp; moves to Billed &amp; Closed</span>`;
        } else {
          btnFinalLoad.disabled = true;
          btnFinalLoad.className = "w-full py-3 rounded-2xl bg-stone-300 text-stone-500 font-black text-xs sm:text-sm shadow transition cursor-not-allowed flex flex-col items-center justify-center leading-tight";
          btnFinalLoad.innerHTML = `<span>🔒 Complete Step 1 &amp; Step 2 Above First</span><span class="text-[10px] font-semibold opacity-90 mt-0.5">Verify Payment &amp; Handover/Dispatch to auto-save Bill &amp; close order</span>`;
        }
      }
    };

    function persistModalProgressWithoutClosing(enqId, markDeliveryDone = false) {
      const list = getEnquiriesList();
      const idx = list.findIndex(e => e.id === enqId);
      if (idx < 0) return null;

      const enq = list[idx];
      const methodVal = enq.deliveryMethod || DELIVERY_METHODS.PICKUP;
      const isTransportMethod = methodVal === DELIVERY_METHODS.TRANSPORT;
      const paidAmt = Number(enq.paidAmount || enq.grandTotal || 0);
      const bankChecked = Boolean(document.getElementById("ownerConfirmBankChecked")?.checked);
      const nowStr = formatEstimateDateTime(new Date());

      if (list[idx].stage !== "BILLED") {
        list[idx].stage = "CONFIRMED_PAID";
      }
      list[idx].paidAmount = paidAmt;
      list[idx].bankAccountVerified = bankChecked;
      if (bankChecked) {
        list[idx].bankVerifiedAt = list[idx].bankVerifiedAt || nowStr;
      }

      const custReceiver = [enq.receiverName, enq.receiverPhone ? `(+91 ${enq.receiverPhone})` : ""].filter(Boolean).join(" ").trim();

      if (!isTransportMethod) {
        const noteVal = formatTenRupeeNoteDisplay(enq.tenRupeeNoteNo || document.getElementById("ownerConfirmNoteInput")?.value || "");
        const ownerNotePhoto = document.getElementById("ownerCollectedNotePhotoData")?.value || enq.ownerCollectedNotePhoto || "";
        const noteChecked = Boolean(document.getElementById("ownerConfirmNoteVerifiedCheck")?.checked);
        const finalReceiver = custReceiver || enq.handoverReceiver || "Verified Bearer (₹10 Note Collected)";

        if (noteVal) {
          list[idx].tenRupeeNoteNo = noteVal;
          list[idx].tenRupeeNoteLocked = true;
        }
        if (ownerNotePhoto) {
          list[idx].ownerCollectedNotePhoto = ownerNotePhoto;
        }

        if (markDeliveryDone || noteChecked) {
          list[idx].tenRupeeNoteVerified = true;
          list[idx].noteRefillAllowed = false;
          list[idx].deliveryDone = true;
          list[idx].deliveryDoneAt = list[idx].deliveryDoneAt || nowStr;
          list[idx].handoverReceiver = finalReceiver;
          list[idx].handoverAt = list[idx].handoverAt || nowStr;
          list[idx].deliveryDoneMessage = `✅ Delivery Completed! Order ${list[idx].id} was handed over to ${finalReceiver} after verifying ₹10 Note OTP (${noteVal || "Verified"}) on ${nowStr}.`;
        }
        saveEnquiriesList(list, enqId);
        renderEnquiriesPage();
        return { enq: list[idx], paidAmt, nowStr, finalReceiver, noteDisplay: noteVal || "Verified" };
      } else {
        const tName = (document.getElementById("ownerDispatchTransportName")?.value || "").trim();
        const lrNo = (document.getElementById("ownerDispatchLrNo")?.value || "").trim().toUpperCase();
        const dispTime = (document.getElementById("ownerDispatchDateTime")?.value || "").trim() || nowStr;
        const freightPaid = Math.max(0, parseFloat(document.getElementById("ownerDispatchFreightPaid")?.value) || 0);
        const receiptPhoto = document.getElementById("ownerDispatchReceiptPhotoData")?.value || enq.dispatchReceiptPhoto || "";

        if (tName) list[idx].dispatchTransportName = tName;
        if (lrNo) list[idx].dispatchLrNo = lrNo;
        list[idx].dispatchDateTime = dispTime;
        if (receiptPhoto) list[idx].dispatchReceiptPhoto = receiptPhoto;
        if (freightPaid > 0) {
          list[idx].transportCharge = freightPaid;
        }

        const finalReceiver = custReceiver || enq.deliveryAddress || "Outstation Transport Receiver";
        if (markDeliveryDone || (tName && lrNo && receiptPhoto)) {
          list[idx].tenRupeeNoteVerified = true;
          list[idx].deliveryDone = true;
          list[idx].deliveryDoneAt = dispTime;
          list[idx].handoverReceiver = `${tName} (LR: ${lrNo})`;
          list[idx].handoverAt = dispTime;
          list[idx].deliveryDoneMessage = `✅ Dispatched via ${tName}! Order ${list[idx].id} booked under LR/Docket ${lrNo} on ${dispTime}.`;
        }
        saveEnquiriesList(list, enqId);
        renderEnquiriesPage();
        return { enq: list[idx], paidAmt, nowStr: dispTime, finalReceiver, noteDisplay: `LR: ${lrNo} (${tName})` };
      }
    }

    window.handleModalSendPaymentReceivedAlert = function () {
      const bankChecked = Boolean(document.getElementById("ownerConfirmBankChecked")?.checked);
      if (!bankChecked) {
        showToast("Tick Step 1 (Bank / UPI A/C Verified) first!", "🏦");
        return;
      }
      const enqId = document.getElementById("ownerConfirmEnqId").value;
      const saved = persistModalProgressWithoutClosing(enqId, false);
      if (!saved) return;

      dispatchCustomerPaymentVerifiedNotification(saved.enq, saved.paidAmt, saved.nowStr);
      showToast("Payment Received • Delivery Pending alert sent! Complete Step 2 at handover/dispatch.", "💰");
    };

    window.handleModalSendDeliveryDoneAlert = function () {
      const bankChecked = Boolean(document.getElementById("ownerConfirmBankChecked")?.checked);
      const methodVal = document.getElementById("ownerConfirmDeliveryMethodVal")?.value || DELIVERY_METHODS.PICKUP;
      const isTransportMethod = methodVal === DELIVERY_METHODS.TRANSPORT;

      if (!bankChecked) {
        showToast("Complete Step 1 (Bank A/C Verified) first!", "🔒");
        return;
      }

      if (!isTransportMethod) {
        const noteChecked = Boolean(document.getElementById("ownerConfirmNoteVerifiedCheck")?.checked);
        const ownerNotePhoto = document.getElementById("ownerCollectedNotePhotoData")?.value || "";
        if (!noteChecked || !ownerNotePhoto) {
          showToast("Attach collected ₹10 note photo & tick verification checkbox first!", "🔒");
          return;
        }
      } else {
        const tName = (document.getElementById("ownerDispatchTransportName")?.value || "").trim();
        const lrNo = (document.getElementById("ownerDispatchLrNo")?.value || "").trim();
        const receiptPhoto = document.getElementById("ownerDispatchReceiptPhotoData")?.value || "";
        if (!tName || !lrNo || !receiptPhoto) {
          showToast("Enter Transport Name, LR/Docket No. & attach Dispatch Receipt photo first!", "🔒");
          return;
        }
      }

      const enqId = document.getElementById("ownerConfirmEnqId").value;
      const saved = persistModalProgressWithoutClosing(enqId, true);
      if (!saved) return;

      dispatchCustomerDeliveryDoneNotification(saved.enq, saved.nowStr, saved.finalReceiver, saved.noteDisplay);
      showToast(isTransportMethod ? "Dispatched + LR alert sent! Tap 'Save Bill & Close Order' below." : "Delivery Done ✅ alert sent! Tap 'Save Bill & Close Order' below.", "🚚");
    };

    window.handleModalConfirmAndLoadToBill = function () {
      const enqId = document.getElementById("ownerConfirmEnqId").value;
      const existingEnq = enqId ? getEnquiriesList().find(e => e.id === enqId) : null;
      if (existingEnq && existingEnq.stage === "BILLED") {
        window.closeOwnerConfirmPaidModal();
        window.switchBottomNav("cart");
        if (typeof renderSavedBillsHistory === "function") renderSavedBillsHistory();
        return;
      }

      const bankChecked = Boolean(document.getElementById("ownerConfirmBankChecked")?.checked);
      const methodVal = document.getElementById("ownerConfirmDeliveryMethodVal")?.value || DELIVERY_METHODS.PICKUP;
      const isTransportMethod = methodVal === DELIVERY_METHODS.TRANSPORT;

      if (!bankChecked) {
        showToast("Verify Bank A/C payment first!", "🔒");
        return;
      }

      if (!isTransportMethod) {
        const noteChecked = Boolean(document.getElementById("ownerConfirmNoteVerifiedCheck")?.checked);
        const ownerNotePhoto = document.getElementById("ownerCollectedNotePhotoData")?.value || "";
        if (!noteChecked || !ownerNotePhoto) {
          showToast("Attach collected ₹10 note photo & verify handover before saving bill & closing order!", "🔒");
          return;
        }
      } else {
        const tName = (document.getElementById("ownerDispatchTransportName")?.value || "").trim();
        const lrNo = (document.getElementById("ownerDispatchLrNo")?.value || "").trim();
        const receiptPhoto = document.getElementById("ownerDispatchReceiptPhotoData")?.value || "";
        if (!tName || !lrNo || !receiptPhoto) {
          showToast("Complete Transport Name, LR No. & Dispatch Receipt photo before saving bill & closing order!", "🔒");
          return;
        }
      }

      const saved = persistModalProgressWithoutClosing(enqId, true);
      if (!saved) return;

      window.closeOwnerConfirmPaidModal();
      window.saveBillAndCloseEnquiry(enqId);
    };

    window.openOwnerConfirmPaidModal = function (enqId) {
      const enq = getEnquiriesList().find(e => e.id === enqId);
      if (!enq) return;

      const itemsSum = (enq.items || []).reduce((s, it) => s + (Number(it.selectedRate) || 0) * (Number(it.qty) || 1), 0);
      const quoteTotal = Number(enq.grandTotal || (itemsSum + Number(enq.transportCharge || 0)));
      const claimedPaid = Number(enq.paidAmount || quoteTotal);
      const methodVal = enq.deliveryMethod || DELIVERY_METHODS.PICKUP;

      document.getElementById("ownerConfirmEnqId").value = enq.id;
      document.getElementById("ownerConfirmPaidAmt").value = claimedPaid;
      document.getElementById("ownerConfirmDeliveryMethodVal").value = methodVal;

      const roPaidEl = document.getElementById("roFactPaidAmt");
      const roBalEl = document.getElementById("roFactBalanceNote");
      if (roPaidEl) roPaidEl.textContent = `₹${claimedPaid.toLocaleString("en-IN")}`;
      if (roBalEl) {
        const diff = quoteTotal - claimedPaid;
        roBalEl.textContent = Math.abs(diff) < 0.01
          ? `Matches Quote (₹${quoteTotal.toLocaleString("en-IN")})`
          : diff > 0
            ? `⚠️ Short by ₹${diff.toLocaleString("en-IN")} (Quote: ₹${quoteTotal.toLocaleString("en-IN")})`
            : `Overpaid by ₹${Math.abs(diff).toLocaleString("en-IN")}`;
      }

      const roModeEl = document.getElementById("roFactPayMode");
      if (roModeEl) roModeEl.textContent = "Online Estimate UPI QR";

      const roUtrEl = document.getElementById("roFactUtr");
      if (roUtrEl) roUtrEl.textContent = enq.utrRef || "Not entered by customer";

      const roRecvEl = document.getElementById("roFactReceiver");
      if (roRecvEl) {
        const rName = enq.receiverName || enq.customerName || "—";
        const rPhone = enq.receiverPhone || enq.customerPhone || "";
        roRecvEl.textContent = rPhone ? `${rName} (+91 ${rPhone})` : rName;
      }

      const roDelivEl = document.getElementById("roFactDeliveryMethod");
      const roAddrEl = document.getElementById("roFactDeliveryAddress");
      if (roDelivEl) roDelivEl.textContent = methodVal;
      if (roAddrEl) roAddrEl.textContent = enq.deliveryAddress || (methodVal === DELIVERY_METHODS.PICKUP ? "Store Counter Pickup" : "No address provided");

      const bankChk = document.getElementById("ownerConfirmBankChecked");
      if (bankChk) bankChk.checked = Boolean(enq.bankAccountVerified);

      const paySsWrap = document.getElementById("ownerConfirmPaySsWrap");
      const paySsImg = document.getElementById("ownerConfirmPaySsImg");
      if (paySsWrap && paySsImg) {
        if (enq.paymentProofPhoto) {
          paySsImg.src = enq.paymentProofPhoto;
          paySsWrap.classList.remove("hidden");
        } else {
          paySsWrap.classList.add("hidden");
        }
      }

      const noteBadge = document.getElementById("ownerConfirmNoteSavedBadge");
      const noteInp = document.getElementById("ownerConfirmNoteInput");
      const roNoteSerial = document.getElementById("roFactNoteSerial");
      const noteChk = document.getElementById("ownerConfirmNoteVerifiedCheck");
      const notePhotoWrap = document.getElementById("ownerConfirmNotePhotoWrap");
      const notePhotoImg = document.getElementById("ownerConfirmNotePhotoImg");
      const ownerNoteData = document.getElementById("ownerCollectedNotePhotoData");
      const ownerNoteWrap = document.getElementById("ownerCollectedNotePhotoWrap");
      const ownerNoteImg = document.getElementById("ownerCollectedNotePhotoImg");
      const ownerNoteStatus = document.getElementById("ownerCollectedNoteStatus");

      if (noteBadge) noteBadge.textContent = enq.tenRupeeNoteNo ? `Saved: ${enq.tenRupeeNoteNo}` : "No Note Attached";
      if (noteInp) noteInp.value = enq.tenRupeeNoteNo || "";
      if (roNoteSerial) roNoteSerial.textContent = enq.tenRupeeNoteNo || "Not Provided";
      if (noteChk) noteChk.checked = Boolean(enq.tenRupeeNoteVerified);

      if (notePhotoWrap && notePhotoImg) {
        if (enq.tenRupeeNotePhoto) {
          notePhotoImg.src = enq.tenRupeeNotePhoto;
          notePhotoWrap.classList.remove("hidden");
        } else {
          notePhotoWrap.classList.add("hidden");
        }
      }

      if (ownerNoteData) ownerNoteData.value = enq.ownerCollectedNotePhoto || "";
      if (ownerNoteWrap && ownerNoteImg) {
        if (enq.ownerCollectedNotePhoto) {
          ownerNoteImg.src = enq.ownerCollectedNotePhoto;
          ownerNoteWrap.classList.remove("hidden");
          if (ownerNoteStatus) {
            ownerNoteStatus.textContent = "✓ Owner Collected ₹10 Note Photo Attached";
            ownerNoteStatus.className = "text-[10px] font-black text-emerald-700 text-center";
          }
        } else {
          ownerNoteWrap.classList.add("hidden");
          if (ownerNoteStatus) {
            ownerNoteStatus.textContent = "Capture or upload photo of the ₹10 note collected from bearer";
            ownerNoteStatus.className = "text-[10px] font-bold text-stone-500 text-center";
          }
        }
      }

      const tNameEl = document.getElementById("ownerDispatchTransportName");
      const lrEl = document.getElementById("ownerDispatchLrNo");
      const dtEl = document.getElementById("ownerDispatchDateTime");
      const frEl = document.getElementById("ownerDispatchFreightPaid");
      const dispData = document.getElementById("ownerDispatchReceiptPhotoData");
      const dispWrap = document.getElementById("ownerDispatchReceiptPreviewWrap");
      const dispImg = document.getElementById("ownerDispatchReceiptPreviewImg");
      const dispStatus = document.getElementById("ownerDispatchReceiptStatus");

      if (tNameEl) tNameEl.value = enq.dispatchTransportName || "";
      if (lrEl) lrEl.value = enq.dispatchLrNo || "";
      if (dtEl) dtEl.value = enq.dispatchDateTime || formatEstimateDateTime(new Date());
      if (frEl) frEl.value = Number(enq.transportCharge || 0);
      if (dispData) dispData.value = enq.dispatchReceiptPhoto || "";
      if (dispWrap && dispImg) {
        if (enq.dispatchReceiptPhoto) {
          dispImg.src = enq.dispatchReceiptPhoto;
          dispWrap.classList.remove("hidden");
          if (dispStatus) {
            dispStatus.textContent = "✓ Dispatch / Bilty Receipt Photo Attached";
            dispStatus.className = "text-[10px] font-black text-emerald-700 text-center";
          }
        } else {
          dispWrap.classList.add("hidden");
          if (dispStatus) {
            dispStatus.textContent = "Capture or upload Bilty / Courier receipt photo";
            dispStatus.className = "text-[10px] font-bold text-indigo-900 text-center";
          }
        }
      }

      window.syncThreeGateModalUiState();
      document.getElementById("ownerConfirmPaidModal").classList.remove("hidden");
    };

    window.closeOwnerConfirmPaidModal = function () {
      document.getElementById("ownerConfirmPaidModal").classList.add("hidden");
    };

    window.saveOwnerConfirmedAndPaid = window.handleModalConfirmAndLoadToBill;

    // =====================================================================
    // PART L: OWNER SETTINGS (3-FOLDER CUSTOMER VERIFICATION, SHEET/XLSX, UPI & PIN)
    // =====================================================================
    function updateSettingsCustomerBadge() {
      const customers = getCustomersList();
      const blocked = getBlockedList();
      const verified = getVerifiedList();
      const unverifiedCount = customers.filter(c => !blocked.includes(c.phone) && !verified.includes(c.phone)).length;
      const el = document.getElementById("settingsCustomerDot");
      if (el) el.textContent = unverifiedCount;
    }

    function applyDriveLockUiState() {
      const cfg = getAppConfig();
      const input = document.getElementById("driveXlsxUrlInput");
      const btn = document.getElementById("btnToggleDriveLock");
      const locked = Boolean(cfg.driveLinkLocked);
      if (input) {
        input.readOnly = locked;
        input.classList.toggle("bg-stone-100", locked);
        input.classList.toggle("bg-white", !locked);
      }
      if (btn) {
        btn.textContent = locked ? "🔒 Locked" : "🔓 Unlocked";
      }
    }

    window.toggleDriveLinkLock = function () {
      const cfg = getAppConfig();
      saveAppConfig({ driveLinkLocked: !cfg.driveLinkLocked });
      applyDriveLockUiState();
      showToast(!cfg.driveLinkLocked ? "Drive .xlsx link locked permanently." : "Drive .xlsx link unlocked for editing.", "🔒");
    };

    window.restorePermanentDriveLink = function () {
      document.getElementById("driveXlsxUrlInput").value = PERMANENT_DRIVE_XLSX_URL;
      saveAppConfig({
        driveXlsxUrl: PERMANENT_DRIVE_XLSX_URL,
        driveXlsxFileId: PERMANENT_DRIVE_XLSX_ID,
        driveLinkLocked: true
      });
      applyDriveLockUiState();
      showToast("Restored permanent Google Drive .xlsx link!", "🔒");
    };

    window.openSettingsModal = function (defaultTab = "customers") {
      const cfg = getAppConfig();
      document.getElementById("sheetUrlOrIdInput").value = cfg.sheetId ? `https://docs.google.com/spreadsheets/d/${cfg.sheetId}/edit` : "";
      document.getElementById("driveXlsxUrlInput").value = cfg.driveXlsxUrl || PERMANENT_DRIVE_XLSX_URL;
      applyDriveLockUiState();
      document.getElementById("settingsUpiInput").value = cfg.upiId || "";
      document.getElementById("settingsOwnerPinInput").value = "";
      document.getElementById("settingsSheetErrorBox").classList.add("hidden");
      updateCachedPhotoBadge();
      window.switchSettingsTab(defaultTab);
      document.getElementById("ownerSettingsModal").classList.remove("hidden");
    };

    window.closeSettingsModal = function () {
      document.getElementById("ownerSettingsModal").classList.add("hidden");
    };

    window.switchSettingsTab = function (tab) {
      ["customers", "sheet", "config"].forEach(t => {
        const btn = document.getElementById(t === "customers" ? "sTabCustomers" : t === "sheet" ? "sTabSheet" : "sTabConfig");
        const pane = document.getElementById(t === "customers" ? "settingsPaneCustomers" : t === "sheet" ? "settingsPaneSheet" : "settingsPaneConfig");
        const active = t === tab;
        btn.className = active
          ? "pb-2.5 text-xs font-black uppercase tracking-wider border-b-2 border-[#F59E0B] text-[#241711] shrink-0 cursor-pointer"
          : "pb-2.5 text-xs font-extrabold uppercase tracking-wider border-b-2 border-transparent text-stone-500 hover:text-[#241711] shrink-0 cursor-pointer";
        pane.classList.toggle("hidden", !active);
      });
      if (tab === "customers") window.renderSettingsCustomersList();
    };

    window.switchCustomerDirectoryFolder = function (folder) {
      activeCustomerFolder = folder;
      ["unverified", "verified", "blocked"].forEach(f => {
        const btn = document.getElementById(
          f === "unverified" ? "custFolderBtnUnverified" : f === "verified" ? "custFolderBtnVerified" : "custFolderBtnBlocked"
        );
        if (!btn) return;
        const active = f === folder;
        btn.className = active
          ? "py-2 px-1.5 rounded-xl bg-[#241711] text-[#FBBF24] text-[10px] sm:text-[11px] font-black flex items-center justify-center gap-1 transition cursor-pointer shadow-xs"
          : "py-2 px-1.5 rounded-xl bg-white text-[#241711] hover:bg-amber-50 text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center gap-1 transition cursor-pointer";
      });
      const manualWrap = document.getElementById("manualBlockBarWrap");
      if (manualWrap) manualWrap.classList.toggle("hidden", folder !== "blocked");
      window.renderSettingsCustomersList();
    };

    window.renderSettingsCustomersList = function () {
      const wrap = document.getElementById("settingsCustomerRecordsList");
      const q = (document.getElementById("settingsCustomerSearchInput")?.value || "").trim().toLowerCase();
      const customers = getCustomersList();
      const blocked = getBlockedList();
      const verified = getVerifiedList();

      const allPhones = new Map();
      customers.forEach(c => {
        if (c && c.phone) allPhones.set(c.phone, c);
      });
      blocked.forEach(p => {
        if (p && !allPhones.has(p)) {
          allPhones.set(p, { phone: p, name: "Blocked Number", lastLogin: "Manual Block" });
        }
      });

      const unverifiedItems = [];
      const verifiedItems = [];
      const blockedItems = [];

      allPhones.forEach(c => {
        if (blocked.includes(c.phone)) {
          blockedItems.push(c);
        } else if (verified.includes(c.phone)) {
          verifiedItems.push(c);
        } else {
          unverifiedItems.push(c);
        }
      });

      const cUnv = document.getElementById("custFolderCountUnverified");
      const cVer = document.getElementById("custFolderCountVerified");
      const cBlk = document.getElementById("custFolderCountBlocked");
      if (cUnv) cUnv.textContent = unverifiedItems.length;
      if (cVer) cVer.textContent = verifiedItems.length;
      if (cBlk) cBlk.textContent = blockedItems.length;
      updateSettingsCustomerBadge();

      const sourceList = activeCustomerFolder === "verified"
        ? verifiedItems
        : activeCustomerFolder === "blocked"
          ? blockedItems
          : unverifiedItems;

      const items = sourceList.filter(c => {
        if (!q) return true;
        return `${c.phone} ${c.name}`.toLowerCase().includes(q);
      });

      if (items.length === 0) {
        const emptyMsg = activeCustomerFolder === "unverified"
          ? "No customers waiting in 'Yet to Verify'."
          : activeCustomerFolder === "verified"
            ? "No verified customers yet. Tap ☑ on genuine logins."
            : "No blocked numbers.";
        wrap.innerHTML = `<p class="text-xs text-stone-400 py-6 text-center font-semibold">${emptyMsg}</p>`;
        return;
      }

      wrap.innerHTML = items.map(c => {
        const devAlert = getCustomerDeviceAlertMeta(c.phone, c.deviceId);
        const samePhoneHtml = devAlert.linkedPhones.length > 0
          ? `<p class="text-[10px] font-extrabold ${devAlert.hasBlockedLinked ? "text-red-700" : "text-amber-900"} mt-0.5">⚠️ Same Phone (${devAlert.linkedPhones.length + 1} nos): +91 ${escapeHtml(devAlert.linkedPhones.join(", +91 "))}</p>`
          : "";

        if (activeCustomerFolder === "unverified") {
          return `
            <div class="p-2.5 rounded-xl border ${devAlert.linkedPhones.length > 0 ? "border-amber-500 bg-amber-50/90" : "border-amber-300 bg-[#FFFBEB]"} flex items-center justify-between gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-xs font-black text-[#1C1410] break-words leading-snug">${escapeHtml(c.name)}</p>
                <p class="text-[11px] font-mono font-extrabold text-[#241711]">+91 ${escapeHtml(c.phone)}</p>
                ${samePhoneHtml}
                <p class="text-[10px] text-stone-500 mt-0.5">${escapeHtml(c.lastLogin || "—")}</p>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onclick="window.verifyCustomerPhone('${escapeAttr(c.phone)}')"
                  title="Verify Customer"
                  aria-label="Verify Customer"
                  class="w-8 h-8 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center justify-center cursor-pointer shadow-xs"
                >
                  ☑
                </button>
                <button
                  type="button"
                  onclick="window.toggleBlockCustomerPhone('${escapeAttr(c.phone)}')"
                  title="Block Customer"
                  aria-label="Block Customer"
                  class="w-8 h-8 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-black flex items-center justify-center cursor-pointer shadow-xs"
                >
                  🚫
                </button>
              </div>
            </div>
          `;
        }

        if (activeCustomerFolder === "verified") {
          return `
            <div class="p-2.5 rounded-xl border border-emerald-300 bg-emerald-50/70 flex items-center justify-between gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-xs font-black text-[#1C1410] break-words leading-snug">✅ ${escapeHtml(c.name)}</p>
                <p class="text-[11px] font-mono font-extrabold text-emerald-950">+91 ${escapeHtml(c.phone)}</p>
                ${samePhoneHtml}
                <p class="text-[10px] text-emerald-800 mt-0.5">${escapeHtml(c.lastLogin || "—")}</p>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onclick="window.unverifyCustomerPhone('${escapeAttr(c.phone)}')"
                  title="Move back to Yet to Verify"
                  aria-label="Unverify Customer"
                  class="w-8 h-8 rounded-lg bg-white hover:bg-amber-50 border border-[#D6C7B5] text-[#241711] text-xs font-black flex items-center justify-center cursor-pointer"
                >
                  ↩
                </button>
                <button
                  type="button"
                  onclick="window.toggleBlockCustomerPhone('${escapeAttr(c.phone)}')"
                  title="Block Customer"
                  aria-label="Block Customer"
                  class="w-8 h-8 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-black flex items-center justify-center cursor-pointer"
                >
                  🚫
                </button>
              </div>
            </div>
          `;
        }

        return `
          <div class="p-2.5 rounded-xl border border-red-300 bg-red-50 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-xs font-black text-[#1C1410] break-words leading-snug">${escapeHtml(c.name)}</p>
              <p class="text-[11px] font-mono font-extrabold text-red-900">+91 ${escapeHtml(c.phone)}</p>
              ${samePhoneHtml}
              <p class="text-[10px] text-red-700 font-bold mt-0.5">${escapeHtml(c.lastLogin || "—")}</p>
            </div>
            <button
              type="button"
              onclick="window.toggleBlockCustomerPhone('${escapeAttr(c.phone)}')"
              title="Unblock Number"
              class="shrink-0 px-2.5 py-1.5 rounded-lg text-[10px] font-black cursor-pointer bg-emerald-700 hover:bg-emerald-800 text-white"
            >
              Unblock
            </button>
          </div>
        `;
      }).join("");
    };

    window.verifyCustomerPhone = function (phone) {
      const clean = normalizePhone10(phone);
      if (!clean) return;
      const verified = getVerifiedList();
      const blocked = getBlockedList();
      const bIdx = blocked.indexOf(clean);
      if (bIdx >= 0) blocked.splice(bIdx, 1);
      if (!verified.includes(clean)) verified.push(clean);

      const customers = getCustomersList();
      const cIdx = customers.findIndex(c => c.phone === clean);
      if (cIdx >= 0) customers[cIdx].verified = true;

      writeJson(KEYS.BLOCKED, blocked);
      writeJson(KEYS.VERIFIED, verified);
      writeJson(KEYS.CUSTOMERS, customers);
      GhwsFirebaseSync.pushCustomerStatus(clean, { blocked: false, verified: true });
      window.renderSettingsCustomersList();
      if (activeBottomNav === "enquiries") renderEnquiriesPage();
      showToast(`+91 ${clean} moved to Verified folder!`, "✅");
    };

    window.unverifyCustomerPhone = function (phone) {
      const clean = normalizePhone10(phone);
      if (!clean) return;
      const verified = getVerifiedList().filter(p => p !== clean);
      const customers = getCustomersList();
      const cIdx = customers.findIndex(c => c.phone === clean);
      if (cIdx >= 0) customers[cIdx].verified = false;

      writeJson(KEYS.VERIFIED, verified);
      writeJson(KEYS.CUSTOMERS, customers);
      GhwsFirebaseSync.pushCustomerStatus(clean, { verified: false });
      window.renderSettingsCustomersList();
      if (activeBottomNav === "enquiries") renderEnquiriesPage();
      showToast(`+91 ${clean} moved back to Yet to Verify.`, "⏳");
    };

    window.toggleBlockCustomerPhone = function (phone) {
      const clean = normalizePhone10(phone);
      if (!clean) return;
      const blocked = getBlockedList().map(p => normalizePhone10(p)).filter(Boolean);
      const verified = getVerifiedList().map(p => normalizePhone10(p)).filter(Boolean);
      const idx = blocked.indexOf(clean);
      let nowBlocked = false;
      if (idx >= 0) {
        blocked.splice(idx, 1);
        nowBlocked = false;
        showToast(`Unblocked +91 ${clean} (moved to Yet to Verify)`, "✅");
      } else {
        blocked.push(clean);
        nowBlocked = true;
        const vIdx = verified.indexOf(clean);
        if (vIdx >= 0) verified.splice(vIdx, 1);
        showToast(`Blocked +91 ${clean}`, "🚫");
      }
      writeJson(KEYS.BLOCKED, blocked);
      writeJson(KEYS.VERIFIED, verified);
      GhwsFirebaseSync.pushCustomerStatus(clean, { blocked: nowBlocked, verified: false });
      window.renderSettingsCustomersList();
      if (activeBottomNav === "enquiries") renderEnquiriesPage();
    };

    window.addManualBlockNumber = function () {
      const inp = document.getElementById("manualBlockPhoneInput");
      const phone = normalizePhone10(inp.value);
      if (!/^\d{10}$/.test(phone) || phone === OWNER_MOBILE_NUMBER) {
        showToast("Enter a valid 10-digit customer mobile number.", "⚠️");
        return;
      }
      const blocked = getBlockedList();
      const verified = getVerifiedList().filter(p => p !== phone);
      if (!blocked.includes(phone)) {
        blocked.push(phone);
        writeJson(KEYS.BLOCKED, blocked);
      }
      writeJson(KEYS.VERIFIED, verified);
      GhwsFirebaseSync.pushCustomerStatus(phone, { blocked: true, verified: false });
      inp.value = "";
      window.renderSettingsCustomersList();
      showToast(`Blocked +91 ${phone}`, "🚫");
    };

    window.lockAndSaveSheetFromSettings = async function () {
      const sheetInput = document.getElementById("sheetUrlOrIdInput").value.trim();
      const driveInput = document.getElementById("driveXlsxUrlInput").value.trim();
      const errBox = document.getElementById("settingsSheetErrorBox");
      errBox.classList.add("hidden");

      const sheetInfo = sheetInput ? extractSheetInfo(sheetInput) : { id: "", isDriveFile: false };
      if (sheetInput && !sheetInfo.id) {
        errBox.textContent = "Please paste a valid Google Sheets URL or Sheet ID.";
        errBox.classList.remove("hidden");
        return;
      }

      const driveFileId = driveInput ? extractDriveFileId(driveInput) : "";
      if (driveInput && !driveFileId) {
        errBox.textContent = "Please paste a valid Google Drive .xlsx file link or File ID.";
        errBox.classList.remove("hidden");
        return;
      }

      saveAppConfig({
        sheetId: sheetInfo.id,
        isDriveFileLink: sheetInfo.isDriveFile,
        driveXlsxUrl: driveInput,
        driveXlsxFileId: driveFileId
      });

      showToast("Locked ENTRY PAGE & Drive .xlsx settings! Syncing now...", "🔄");
      await window.triggerFullSyncCycle(true);
    };

    window.unlinkLockedSheet = function () {
      if (!window.confirm("Unlink the Google Sheet on Cloud for ALL devices and customers?")) return;
      saveAppConfig({ sheetId: "", isDriveFileLink: false });
      document.getElementById("sheetUrlOrIdInput").value = "";
      showToast("Google Sheet unlinked.", "ℹ️");
    };

    window.resetCatalogueToNil = async function () {
      if (!window.confirm("Reset local catalogue & photo cache to 0 items? Your Enquiries, Bills, and Cloud Google Sheet link will stay safe.")) return;
      if (autoSyncTimerId) clearInterval(autoSyncTimerId);
      PRODUCTS = [];
      isShowingSamplePreview = false;
      cart = [];
      expandedCardIds.clear();
      photoCache = {};
      photoStats = { extractedMedia: 0, mappedKeys: 0 };
      localStorage.removeItem(KEYS.PRODUCTS_CACHE);
      localStorage.removeItem(KEYS.PHOTO_STATS);
      localStorage.removeItem("ghws_v17_products_cache");
      localStorage.removeItem("ghws_v16_products_cache");
      localStorage.removeItem("ghws_v15_products_cache");
      localStorage.removeItem("ghws_v13_products_cache");
      saveAppConfig({
        sheetId: "",
        sheetTab: LOCKED_RATE_TAB,
        isDriveFileLink: false,
        driveXlsxUrl: PERMANENT_DRIVE_XLSX_URL,
        driveXlsxFileId: PERMANENT_DRIVE_XLSX_ID,
        driveLinkLocked: true
      }, true);
      await PhotoCacheDB.clear();
      document.getElementById("samplePreviewBanner").classList.add("hidden");
      updateCachedPhotoBadge();
      updateCartCountBadge();
      updateEnquiryBadges();
      populateFilterDropdowns();
      renderCatalogueGrid();
      updateProductCountHeader();
      showToast("Local catalogue cache reset to 0 items. Enquiries & Bills preserved.", "🗑️");
    };

    window.savePaymentAndPinConfig = function () {
      const upi = document.getElementById("settingsUpiInput").value.trim();
      const newPin = document.getElementById("settingsOwnerPinInput").value.trim();

      if (!upi) {
        showToast("Please enter your Online Estimate UPI ID.", "⚠️");
        return;
      }

      const updates = { upiId: upi };
      if (newPin) {
        if (newPin.length < 4) {
          showToast("Owner PIN must be at least 4 digits.", "⚠️");
          return;
        }
        updates.ownerPin = newPin;
      }
      saveAppConfig(updates);
      document.getElementById("settingsOwnerPinInput").value = "";
      showToast(
        newPin
          ? "UPI ID synced to Cloud & Owner PIN updated locally on this device!"
          : "Online Estimate UPI ID saved & synced to Cloud!",
        "✅"
      );
    };

    // =====================================================================
    // PART M: BOOTSTRAP & CROSS-TAB STORAGE SYNC ON PAGE LOAD
    // =====================================================================
    window.addEventListener("storage", (ev) => {
      if (ev.key === KEYS.ENQUIRIES) {
        if (typeof invalidateEnquiriesMemoryCache === "function") invalidateEnquiriesMemoryCache();
        updateEnquiryBadges();
        updateCustomerEstimateBadges();
        if (activeBottomNav === "enquiries") renderEnquiriesPage();
        if (activeBottomNav === "estimates") {
          if (!(typeof window.isUserEditingCustomerPaymentForm === "function" && window.isUserEditingCustomerPaymentForm())) {
            renderCustomerEstimatesPage(true);
          }
        }
      }
    });

    function runSilentBackgroundSync() {
  try {
    updateEnquiryBadges();
    updateCustomerEstimateBadges();
    if (typeof GhwsFirebaseSync !== "undefined" && typeof GhwsFirebaseSync.refreshEnquiriesFromServer === "function") {
      GhwsFirebaseSync.refreshEnquiriesFromServer();
    }
  } catch (e) {}
}

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        runSilentBackgroundSync();
      }
    });
    window.addEventListener("online", () => {
      runSilentBackgroundSync();
    });
    window.addEventListener("focus", () => {
      runSilentBackgroundSync();
    });

    window.addEventListener("resize", () => {
      if (typeof window.syncHeaderPadding === "function") window.syncHeaderPadding();
    });

    window.addEventListener("DOMContentLoaded", async () => {
      try {
        getOrCreateDeviceId();
        const headerEl = document.getElementById("fixedTopHeader");
        if (headerEl && typeof ResizeObserver !== "undefined") {
          new ResizeObserver(() => window.syncHeaderPadding()).observe(headerEl);
        }
        window.syncHeaderPadding();
        GhwsFirebaseSync.init();
        await hydrateCustomerPaymentDraftsFromDb();
        await initializeDatasetOnStartup();
        updateSettingsCustomerBadge();
        updateEnquiryBadges();

        const savedSession = readJson(KEYS.SESSION, null);
        if (savedSession && savedSession.phone && savedSession.role) {
          const blocked = getBlockedList();
          if (savedSession.role === "customer" && blocked.includes(savedSession.phone)) {
            localStorage.removeItem(KEYS.SESSION);
            const queuedItem = capturePendingDeepLinkFromUrl();
            if (queuedItem) showToast(`Log in to open Item #${queuedItem} directly.`, "🎯");
          } else {
            enterAppSession(savedSession, true);
          }
        } else {
          const queuedItem = capturePendingDeepLinkFromUrl();
          if (queuedItem) showToast(`Log in to open Item #${queuedItem} directly.`, "🎯");
          startThirtySecondAutoSync();
        }

        window.syncHeaderPadding();
        runSilentBackgroundSync();
      } catch (err) {
        console.error("Startup init warning:", err);
      }
    });
