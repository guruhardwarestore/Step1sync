
    // =====================================================================
    // PART G: COLUMN L ("DISPLAY CARD") & YOUTUBE VIDEO LINK PARSER
    // =====================================================================
    function parseCsvText(csvText) {
      const rows = [];
      let row = [];
      let field = "";
      let inQuotes = false;
      for (let i = 0; i < csvText.length; i++) {
        const ch = csvText[i];
        const next = csvText[i + 1];
        if (inQuotes) {
          if (ch === '"' && next === '"') {
            field += '"';
            i++;
          } else if (ch === '"') {
            inQuotes = false;
          } else {
            field += ch;
          }
        } else {
          if (ch === '"') {
            inQuotes = true;
          } else if (ch === ",") {
            row.push(field);
            field = "";
          } else if (ch === "\r" && next === "\n") {
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
            i++;
          } else if (ch === "\n" || ch === "\r") {
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
          } else {
            field += ch;
          }
        }
      }
      if (field.length > 0 || row.length > 0) {
        row.push(field);
        rows.push(row);
      }
      return rows;
    }

    function normalizeDriveImageUrl(url) {
      if (!url) return "";
      const trimmed = url.trim();
      if (trimmed.startsWith("data:image/")) return trimmed;
      const m1 = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9-_]+)/);
      if (m1 && m1[1]) return `https://drive.google.com/thumbnail?id=${m1[1]}&sz=w400`;
      const m2 = trimmed.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9-_]+)/);
      if (m2 && m2[1]) return `https://drive.google.com/thumbnail?id=${m2[1]}&sz=w400`;
      if (/^https?:\/\//i.test(trimmed)) return trimmed;
      return "";
    }

    function normalizeYouTubeUrl(url) {
      if (!url) return "";
      const trimmed = String(url).trim();
      if (!trimmed) return "";
      const m = trimmed.match(/(https?:\/\/(?:www\.)?(?:youtube\.com\/[^\s"'<>]+|youtu\.be\/[^\s"'<>]+))/i);
      if (m && m[1]) return m[1];
      if (/^(?:www\.)?(?:youtube\.com|youtu\.be)\//i.test(trimmed)) {
        return "https://" + trimmed;
      }
      return "";
    }

    function detectBrand(text) {
      const upper = (text || "").toUpperCase();
      for (const b of KNOWN_BRANDS) {
        const regex = new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
        if (regex.test(upper)) return b;
      }
      return "GENERAL";
    }

    function parseRangeOrSingleNumber(val) {
      if (val === undefined || val === null) return { high: 0, low: 0 };
      const str = String(val)
        .replace(/[\u00A0\u2000-\u200D\uFEFF\t]+/g, " ")
        .replace(/,/g, "")
        .trim();
      if (!str) return { high: 0, low: 0 };

      const rangeMatch = str.match(/([0-9]+(?:\.[0-9]+)?)\s*(?:[-–—\/]|\bto\b)\s*([0-9]+(?:\.[0-9]+)?)/i);
      if (rangeMatch) {
        const n1 = parseFloat(rangeMatch[1]) || 0;
        const n2 = parseFloat(rangeMatch[2]) || 0;
        return { high: n1, low: n2 > 0 ? n2 : n1 };
      }

      const singleMatch = str.match(/([0-9]+(?:\.[0-9]+)?)/);
      if (singleMatch) {
        const n = parseFloat(singleMatch[1]) || 0;
        return { high: n, low: n };
      }
      return { high: 0, low: 0 };
    }

    function parsePriceNum(val) {
      return parseRangeOrSingleNumber(val).high;
    }

    function normalizeDisplayCardText(rawText) {
      return String(rawText || "")
        .replace(/[\u00A0\u2000-\u200D\uFEFF\t]+/g, " ")
        .replace(/,/g, "");
    }

    function parseDisplayCardRates(displayCardText) {
      const result = { cost: 0, mrp: 0, rtlHigh: 0, rtlLow: 0, ws: 0 };
      if (!displayCardText) return result;
      const text = normalizeDisplayCardText(displayCardText);

      const costMatch = text.match(/\bCOST\s*[:\-]?\s*₹?\s*([0-9]+(?:\.[0-9]+)?)/i);
      if (costMatch) {
        result.cost = parseFloat(costMatch[1]) || 0;
      }

      const mrpMatch = text.match(/\bMRP\s*[:\-]?\s*₹?\s*([0-9]+(?:\.[0-9]+)?)/i);
      if (mrpMatch) {
        result.mrp = parseFloat(mrpMatch[1]) || 0;
      }

      const retailLineMatch = text.match(/\bRETAIL\b(?!\s*:)\s*₹?\s*([^\n\r]+)/i);
      if (retailLineMatch) {
        const retailLine = retailLineMatch[1].trim();
        const rateSegment = retailLine.split(/\s*(?:[-–—~]\s*[0-9]+(?:\.[0-9]+)?\s*%|[~|])/)[0].trim();
        const parsedRetail = parseRangeOrSingleNumber(rateSegment);
        result.rtlHigh = parsedRetail.high;
        result.rtlLow = parsedRetail.low;
      }

      const wsLineMatch =
        text.match(/(?:^|[\r\n|])\s*WS\b(?!\s*:)\s*₹?\s*([^\n\r]+)/i) ||
        text.match(/\bWS\b\s*[:\-]?\s*₹?\s*([0-9]+(?:\.[0-9]+)?[^\n\r]*)/i);
      if (wsLineMatch) {
        const wsLine = wsLineMatch[1].trim();
        const wsSegment = wsLine.split(/\s*(?:[-–—~]\s*[0-9]+(?:\.[0-9]+)?\s*%|[~|])/)[0].trim();
        const parsedWs = parseRangeOrSingleNumber(wsSegment);
        result.ws = parsedWs.high;
      }

      return result;
    }

    function calculateWsRateFromMarginOnSelling(cost, marginStr) {
      const c = Number(cost) || 0;
      if (c <= 0 || !marginStr) return 0;
      const wPct = parseFloat(String(marginStr).replace(/[^0-9.]/g, "")) || 0;
      if (wPct > 0 && wPct < 100) {
        return Math.round(((c / (1 - wPct / 100)) + Number.EPSILON) * 100) / 100;
      }
      return 0;
    }

    function isItemNoHeader(cellText) {
      const norm = String(cellText || "").toLowerCase().trim().replace(/[\s_.]+/g, "");
      return ["itemno", "item", "id", "no", "sr", "sno", "sl", "code", "itemcode"].includes(norm);
    }

    function parseMatrixToCatalogue(matrix, itemNoPhotoMap = {}) {
      if (!Array.isArray(matrix) || matrix.length === 0) return [];

      let headerRowIdx = 0;
      const colMap = {};
      const headerKeywords = ["item no", "product", "title", "head", "landing", "mrp", "rtl", "display card", "discription", "description", "photo", "brand", "stock", "qty", "tube", "video"];
      const scanLimit = Math.min(15, matrix.length);
      let bestScore = -1;

      for (let r = 0; r < scanLimit; r++) {
        const row = matrix[r] || [];
        let score = 0;
        row.forEach(cell => {
          const norm = String(cell || "").toLowerCase().trim();
          if (headerKeywords.some(k => norm === k || norm.includes(k))) score++;
        });
        if (score > bestScore) {
          bestScore = score;
          headerRowIdx = r;
        }
      }

      const headers = (matrix[headerRowIdx] || []).map(h => String(h || "").toLowerCase().trim());
      headers.forEach((h, idx) => {
        if ((h === "item no." || h === "item no" || h === "item_no" || h === "id" || h === "no" || h === "sr" || h === "s.no" || h === "sl" || h === "code") && colMap.id === undefined) colMap.id = idx;
        else if (h === "brand" || h === "company" || h === "make") colMap.brand = idx;
        else if (h === "head" || h === "category" || h === "group" || h === "section") colMap.head = idx;
        else if (h === "photo" || h === "image" || h === "image link" || h === "pic") colMap.photo = idx;
        else if (h === "stock" || h === "qty" || h === "quantity" || h === "available" || h === "bal" || h === "balance") colMap.stock = idx;
        else if (h === "product" || h === "products" || h === "title" || h === "item" || h === "items" || h === "item name" || h === "product name" || h === "particulars" || h === "name") colMap.title = idx;
        else if (h.includes("description") || h.includes("discription") || h.includes("feature") || h.includes("detail") || h.includes("size")) colMap.desc = idx;
        else if (h === "landing" || h === "cost" || h === "purchase" || h === "net rate") colMap.landing = idx;
        else if (h === "mrp") colMap.mrp = idx;
        else if (h === "w%" || h === "ws%" || h === "%" || h.includes("margin")) colMap.margin = idx;
        else if (h === "rtl" || h === "retail" || h === "rate" || h === "price" || h === "sale") colMap.rtl = idx;
        else if (h.includes("display card")) colMap.displayCard = idx;
        else if (h.includes("tube") || h.includes("video")) colMap.video = idx;
      });

      if (colMap.id === undefined) colMap.id = 0;
      if (colMap.title === undefined) colMap.title = headers.length >= 6 ? 5 : (headers.length >= 4 ? 3 : 0);
      if (colMap.displayCard === undefined && headers.length >= 12) colMap.displayCard = 11;
      if (colMap.video === undefined && headers.length >= 13) colMap.video = 12;

      const items = [];
      for (let r = headerRowIdx + 1; r < matrix.length && items.length < MAX_CATALOGUE_ROWS; r++) {
        const row = matrix[r] || [];
        const rawTitle = String(row[colMap.title] || "").trim();
        const rawDesc = colMap.desc !== undefined ? String(row[colMap.desc] || "").trim() : "";
        const title = rawTitle || sanitizeCleanDescription(rawDesc, "");
        if (!title || title.startsWith("% ") || ["product", "title", "item name", "particulars"].includes(title.toLowerCase())) continue;

        const rawIdCell = colMap.id !== undefined && row[colMap.id] !== undefined && String(row[colMap.id]).trim() !== ""
          ? String(row[colMap.id]).trim()
          : String(r);
        const idVal = normalizeItemNo(rawIdCell) || rawIdCell;

        const headVal = colMap.head !== undefined && row[colMap.head] ? String(row[colMap.head]).trim() : "General";
        const explicitBrand = colMap.brand !== undefined ? String(row[colMap.brand] || "").trim() : "";
        const brand = (explicitBrand || detectBrand(`${title} ${rawDesc}`)).toUpperCase();

        const displayCard = colMap.displayCard !== undefined ? String(row[colMap.displayCard] || "").trim() : "";
        const cardRates = parseDisplayCardRates(displayCard);

        const colLanding = colMap.landing !== undefined ? parsePriceNum(row[colMap.landing]) : 0;
        const colMrp = colMap.mrp !== undefined ? parsePriceNum(row[colMap.mrp]) : 0;
        const colRtlRange = colMap.rtl !== undefined ? parseRangeOrSingleNumber(row[colMap.rtl]) : { high: 0, low: 0 };

        const landing = cardRates.cost > 0 ? cardRates.cost : colLanding;
        const mrp = cardRates.mrp > 0 ? cardRates.mrp : colMrp;

        let rtlHigh = cardRates.rtlHigh > 0 ? cardRates.rtlHigh : colRtlRange.high;
        let rtlLow = cardRates.rtlLow > 0 ? cardRates.rtlLow : colRtlRange.low;
        if (!rtlHigh && mrp > 0) rtlHigh = mrp;
        if (!rtlLow) rtlLow = rtlHigh;

        const margin = colMap.margin !== undefined ? String(row[colMap.margin] || "").trim() : "";
        const wsRate = cardRates.ws > 0
          ? cardRates.ws
          : (calculateWsRateFromMarginOnSelling(landing, margin) || rtlLow);

        const rawStockCell = colMap.stock !== undefined ? row[colMap.stock] : "";
        const stockInfo = parseStockStatusValue(rawStockCell);

        const rawPhotoCell = colMap.photo !== undefined ? String(row[colMap.photo] || "").trim() : "";
        const pKey = itemNoPhotoKey(idVal);
        const image =
          (pKey && itemNoPhotoMap[pKey]) ||
          (pKey && photoCache[pKey]) ||
          normalizeDriveImageUrl(rawPhotoCell) ||
          "";

        const rawVideoCell = colMap.video !== undefined ? String(row[colMap.video] || "").trim() : "";
        const videoUrl = normalizeYouTubeUrl(rawVideoCell);

        items.push({
          id: idVal,
          b: brand,
          c: headVal || "General",
          n: title,
          desc: sanitizeCleanDescription(rawDesc, title),
          p: image,
          v: videoUrl,
          u: "Pc",
          s: stockInfo.qty,
          stockRaw: stockInfo.raw,
          stockState: stockInfo.state,
          r: rtlHigh,
          rh: rtlHigh,
          rl: rtlLow,
          ws: wsRate,
          mrp: mrp,
          displayCard: displayCard,
          dc: {
            cost: landing,
            margin: margin,
            rawDisplayCard: displayCard
          }
        });
      }
      return items;
    }

    function fetchGoogleVizJsonp(sheetId, tabName) {
      return new Promise((resolve, reject) => {
        const cbName = "gvizCb_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
        const script = document.createElement("script");
        const timeout = setTimeout(() => {
          cleanup();
          reject(new Error("Google Sheet request timed out. Check internet or sheet sharing."));
        }, 12000);

        function cleanup() {
          clearTimeout(timeout);
          delete window[cbName];
          if (script.parentNode) script.parentNode.removeChild(script);
        }

        window[cbName] = (resp) => {
          cleanup();
          if (!resp || resp.status === "error") {
            const msg = resp?.errors?.[0]?.detailed_message || resp?.errors?.[0]?.message || "ENTRY PAGE tab not accessible.";
            reject(new Error(msg));
            return;
          }
          const table = resp.table;
          if (!table || !table.rows) {
            resolve([]);
            return;
          }
          const matrix = [];
          if (table.cols && table.cols.some(c => c && c.label)) {
            matrix.push(table.cols.map(c => (c && c.label) ? String(c.label) : ""));
          }
          table.rows.forEach(r => {
            const cells = (r.c || []).map(cell => {
              if (!cell) return "";
              if (cell.f !== undefined && cell.f !== null) return String(cell.f);
              if (cell.v !== undefined && cell.v !== null) return String(cell.v);
              return "";
            });
            matrix.push(cells);
          });
          resolve(matrix);
        };

        const sheetParam = tabName ? `&sheet=${encodeURIComponent(tabName)}` : "";
        const tqQuery = encodeURIComponent(`select * limit ${MAX_CATALOGUE_ROWS}`);
        script.src = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:json;responseHandler:${cbName}&tq=${tqQuery}${sheetParam}&_=${Date.now()}`;
        script.onerror = () => {
          cleanup();
          reject(new Error("Unable to reach Google Sheets (file may be Restricted or an un-converted Excel file)."));
        };
        document.head.appendChild(script);
      });
    }

    async function fetchLockedEntryPageRates(sheetId) {
      const sheetQuery = `&sheet=${encodeURIComponent(LOCKED_RATE_TAB)}`;
      const tqQuery = encodeURIComponent(`select * limit ${MAX_CATALOGUE_ROWS}`);
      const csvUrls = [
        `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&tq=${tqQuery}${sheetQuery}&_=${Date.now()}`,
        `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/export?format=csv&range=A1:Z${MAX_CATALOGUE_ROWS + 20}${sheetQuery}&_=${Date.now()}`
      ];

      for (const url of csvUrls) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (res.ok) {
            const text = await res.text();
            if (text && !text.trim().startsWith("<!DOCTYPE html") && !text.includes("accounts.google.com")) {
              const rows = parseCsvText(text);
              const parsed = parseMatrixToCatalogue(rows, photoCache);
              if (parsed.length > 0) return parsed.slice(0, MAX_CATALOGUE_ROWS);
            }
          }
        } catch (e) {}
      }

      const jsonpRows = await fetchGoogleVizJsonp(sheetId, LOCKED_RATE_TAB);
      return parseMatrixToCatalogue(jsonpRows, photoCache).slice(0, MAX_CATALOGUE_ROWS);
    }

    // =====================================================================
    // PART H: EXACT EXCEL DRAWING ANCHOR & RICHDATA -> ROW -> ITEM NO. MAPPER
    // =====================================================================
    function colLettersToIndex(letters) {
      let col = 0;
      for (let i = 0; i < letters.length; i++) {
        col = col * 26 + (letters.charCodeAt(i) - 64);
      }
      return col - 1;
    }

    function guessImageMime(path) {
      const lower = path.toLowerCase();
      if (lower.endsWith(".png")) return "image/png";
      if (lower.endsWith(".webp")) return "image/webp";
      if (lower.endsWith(".gif")) return "image/gif";
      return "image/jpeg";
    }

    function uint8ToDataUrl(u8, mime) {
      let bin = "";
      const chunk = 0x8000;
      for (let i = 0; i < u8.length; i += chunk) {
        bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
      }
      return `data:${mime};base64,${btoa(bin)}`;
    }

    function normalizeZipRelTarget(baseDir, rawTarget) {
      const t = String(rawTarget || "").trim();
      if (!t) return "";
      if (t.startsWith("/")) return t.replace(/^\/+/, "");
      const parts = (baseDir ? baseDir.split("/") : []).concat(t.split("/"));
      const stack = [];
      for (const part of parts) {
        if (!part || part === ".") continue;
        if (part === "..") stack.pop();
        else stack.push(part);
      }
      return stack.join("/");
    }

    function getElementsByLocalName(root, localName) {
      if (!root) return [];
      const all = root.getElementsByTagName("*");
      const out = [];
      for (let i = 0; i < all.length; i++) {
        const el = all[i];
        const ln = el.localName || (el.nodeName ? el.nodeName.split(":").pop() : "");
        if (ln === localName) out.push(el);
      }
      return out;
    }

    function getFirstDirectChildByLocalName(parent, localName) {
      if (!parent || !parent.childNodes) return null;
      for (let i = 0; i < parent.childNodes.length; i++) {
        const node = parent.childNodes[i];
        if (node.nodeType === 1) {
          const ln = node.localName || (node.nodeName ? node.nodeName.split(":").pop() : "");
          if (ln === localName) return node;
        }
      }
      return null;
    }

    function parseWorksheetXmlToMatrixAndVm(wsDoc, sharedStrings) {
      const matrix = [];
      const cellVmByRow = {};
      const rowEls = getElementsByLocalName(wsDoc, "row");

      rowEls.forEach(rowEl => {
        const rNum = parseInt(rowEl.getAttribute("r") || "0", 10);
        const rIdx = rNum > 0 ? rNum - 1 : matrix.length;
        const rowArr = [];
        const cEls = getElementsByLocalName(rowEl, "c");

        cEls.forEach(cEl => {
          const ref = cEl.getAttribute("r") || "";
          const letters = ref.replace(/[0-9]/g, "");
          const cIdx = letters ? colLettersToIndex(letters) : rowArr.length;
          const type = cEl.getAttribute("t") || "";
          const vmAttr = cEl.getAttribute("vm");

          if (vmAttr !== null && vmAttr !== "") {
            if (!cellVmByRow[rIdx]) cellVmByRow[rIdx] = [];
            cellVmByRow[rIdx].push(parseInt(vmAttr, 10));
          }

          const vEl = getFirstDirectChildByLocalName(cEl, "v");
          const isEl = getFirstDirectChildByLocalName(cEl, "is");
          let val = "";
          if (type === "s" && vEl) {
            val = sharedStrings[parseInt(vEl.textContent, 10)] || "";
          } else if (type === "inlineStr" && isEl) {
            const tEls = getElementsByLocalName(isEl, "t");
            val = tEls.map(t => t.textContent || "").join("");
          } else if (type === "str" && vEl) {
            val = vEl.textContent || "";
          } else if (vEl) {
            val = vEl.textContent || "";
          }
          rowArr[cIdx] = val;
        });

        matrix[rIdx] = rowArr;
      });

      return { matrix, cellVmByRow };
    }

    async function extractXlsxEntryPageWithItemNoPhotos(arrayBuffer) {
      const entries = await NativeXlsxZip.extractAllEntries(arrayBuffer);
      const decoder = new TextDecoder("utf-8");
      const parser = new DOMParser();

      const sharedStrings = [];
      if (entries["xl/sharedStrings.xml"]) {
        const ssDoc = parser.parseFromString(decoder.decode(entries["xl/sharedStrings.xml"]), "application/xml");
        getElementsByLocalName(ssDoc, "si").forEach(si => {
          const parts = getElementsByLocalName(si, "t").map(t => t.textContent || "");
          sharedStrings.push(parts.join(""));
        });
      }

      const mediaDataUrls = {};
      for (const [path, u8] of Object.entries(entries)) {
        if (path.startsWith("xl/media/")) {
          mediaDataUrls[path] = uint8ToDataUrl(u8, guessImageMime(path));
        }
      }
      const totalExtractedMedia = Object.keys(mediaDataUrls).length;

      const sheetKeys = Object.keys(entries).filter(k => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort();
      if (sheetKeys.length === 0) throw new Error("No worksheet found inside .xlsx file.");

      let targetSheetPath = "";
      if (entries["xl/workbook.xml"] && entries["xl/_rels/workbook.xml.rels"]) {
        const wbDoc = parser.parseFromString(decoder.decode(entries["xl/workbook.xml"]), "application/xml");
        const wbRelsDoc = parser.parseFromString(decoder.decode(entries["xl/_rels/workbook.xml.rels"]), "application/xml");
        const relIdToTarget = {};
        getElementsByLocalName(wbRelsDoc, "Relationship").forEach(rel => {
          const id = rel.getAttribute("Id");
          const normTarget = normalizeZipRelTarget("xl", rel.getAttribute("Target"));
          if (id && normTarget) relIdToTarget[id] = normTarget;
        });

        getElementsByLocalName(wbDoc, "sheet").forEach(sh => {
          const name = String(sh.getAttribute("name") || "").trim().toUpperCase();
          const rId = sh.getAttribute("r:id") || sh.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
          if (name === LOCKED_RATE_TAB && rId && relIdToTarget[rId] && entries[relIdToTarget[rId]]) {
            targetSheetPath = relIdToTarget[rId];
          }
        });
      }

      let parsedSheet = null;
      if (targetSheetPath && entries[targetSheetPath]) {
        const wsDoc = parser.parseFromString(decoder.decode(entries[targetSheetPath]), "application/xml");
        parsedSheet = parseWorksheetXmlToMatrixAndVm(wsDoc, sharedStrings);
      } else {
        let bestRowCount = -1;
        for (const sk of sheetKeys) {
          const wsDoc = parser.parseFromString(decoder.decode(entries[sk]), "application/xml");
          const candidate = parseWorksheetXmlToMatrixAndVm(wsDoc, sharedStrings);
          if (candidate.matrix.length > bestRowCount) {
            bestRowCount = candidate.matrix.length;
            targetSheetPath = sk;
            parsedSheet = candidate;
          }
        }
      }

      const { matrix, cellVmByRow } = parsedSheet;

      let headerRowIdx = 0;
      let itemNoColIdx = 0;
      for (let r = 0; r < Math.min(15, matrix.length); r++) {
        const row = matrix[r] || [];
        const foundIdx = row.findIndex(cell => isItemNoHeader(cell));
        if (foundIdx >= 0) {
          headerRowIdx = r;
          itemNoColIdx = foundIdx;
          break;
        }
      }

      const rowToItemNo = {};
      for (let r = headerRowIdx + 1; r < matrix.length; r++) {
        const row = matrix[r] || [];
        const rawCell = row[itemNoColIdx];
        const norm = normalizeItemNo(rawCell);
        if (norm) {
          rowToItemNo[r] = norm;
        }
      }

      const itemNoPhotoMap = {};

      const sheetBaseFile = targetSheetPath.split("/").pop();
      const sheetRelsPath = `xl/worksheets/_rels/${sheetBaseFile}.rels`;
      const drawingPaths = [];

      if (entries[sheetRelsPath]) {
        const sRelsDoc = parser.parseFromString(decoder.decode(entries[sheetRelsPath]), "application/xml");
        getElementsByLocalName(sRelsDoc, "Relationship").forEach(rel => {
          const type = rel.getAttribute("Type") || "";
          const normTarget = normalizeZipRelTarget("xl/worksheets", rel.getAttribute("Target"));
          if (type.includes("drawing") && normTarget && entries[normTarget]) {
            drawingPaths.push(normTarget);
          }
        });
      }

      if (drawingPaths.length === 0) {
        const sheetNumMatch = targetSheetPath.match(/sheet(\d+)\.xml$/);
        const fallbackDrawing = sheetNumMatch ? `xl/drawings/drawing${sheetNumMatch[1]}.xml` : "";
        if (fallbackDrawing && entries[fallbackDrawing]) {
          drawingPaths.push(fallbackDrawing);
        } else {
          Object.keys(entries).filter(k => /^xl\/drawings\/drawing\d+\.xml$/.test(k)).forEach(d => drawingPaths.push(d));
        }
      }

      for (const drawingEntry of drawingPaths) {
        const drawingBaseName = drawingEntry.split("/").pop();
        const relsEntry = `xl/drawings/_rels/${drawingBaseName}.rels`;
        if (!entries[relsEntry]) continue;

        const rIdToTarget = {};
        const relsDoc = parser.parseFromString(decoder.decode(entries[relsEntry]), "application/xml");
        getElementsByLocalName(relsDoc, "Relationship").forEach(rel => {
          const id = rel.getAttribute("Id");
          const normTarget = normalizeZipRelTarget("xl/drawings", rel.getAttribute("Target"));
          if (id && normTarget) rIdToTarget[id] = normTarget;
        });

        const drawDoc = parser.parseFromString(decoder.decode(entries[drawingEntry]), "application/xml");
        const anchors = [
          ...getElementsByLocalName(drawDoc, "twoCellAnchor"),
          ...getElementsByLocalName(drawDoc, "oneCellAnchor"),
          ...getElementsByLocalName(drawDoc, "absoluteAnchor")
        ];

        anchors.forEach(anchor => {
          const fromEl = getFirstDirectChildByLocalName(anchor, "from");
          const toEl = getFirstDirectChildByLocalName(anchor, "to");
          const fromRowEl = getFirstDirectChildByLocalName(fromEl, "row");
          const fromRowOffEl = getFirstDirectChildByLocalName(fromEl, "rowOff");
          const toRowEl = getFirstDirectChildByLocalName(toEl, "row");

          const blips = getElementsByLocalName(anchor, "blip");
          const blip = blips.length > 0 ? blips[0] : null;
          const embedId = blip
            ? (blip.getAttribute("r:embed") || blip.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "embed"))
            : "";

          if (!fromRowEl || !embedId || !rIdToTarget[embedId] || !mediaDataUrls[rIdToTarget[embedId]]) return;

          const fromR = parseInt(fromRowEl.textContent, 10);
          const toR = toRowEl ? parseInt(toRowEl.textContent, 10) : fromR;
          const rowOffEmu = fromRowOffEl ? parseInt(fromRowOffEl.textContent, 10) : 0;

          const candidateRows = [];
          if (!isNaN(toR) && toR > fromR) {
            const midR = Math.floor((fromR + toR) / 2);
            candidateRows.push(midR, fromR, fromR + 1, toR);
          } else if (rowOffEmu > 150000) {
            candidateRows.push(fromR + 1, fromR);
          } else {
            candidateRows.push(fromR, fromR + 1);
          }

          let matchedItemNo = "";
          for (const candR of candidateRows) {
            if (candR > headerRowIdx && rowToItemNo[candR]) {
              matchedItemNo = rowToItemNo[candR];
              break;
            }
          }

          if (matchedItemNo) {
            const pKey = itemNoPhotoKey(matchedItemNo);
            if (pKey && !itemNoPhotoMap[pKey]) {
              itemNoPhotoMap[pKey] = mediaDataUrls[rIdToTarget[embedId]];
            }
          }
        });
      }

      const richValEntry = Object.keys(entries).find(k => /xl\/richData\/rdrichvalue\.xml$/i.test(k));
      const richRelEntry = Object.keys(entries).find(k => /xl\/richData\/rdRichValueRel\.xml$/i.test(k));
      const richRelRelsEntry = Object.keys(entries).find(k => /xl\/richData\/_rels\/rdRichValueRel\.xml\.rels$/i.test(k));

      if (richValEntry && richRelEntry && richRelRelsEntry) {
        const relIdxToMedia = {};
        const rrRelsDoc = parser.parseFromString(decoder.decode(entries[richRelRelsEntry]), "application/xml");
        const rrIdToTarget = {};
        getElementsByLocalName(rrRelsDoc, "Relationship").forEach(rel => {
          const id = rel.getAttribute("Id");
          const normTarget = normalizeZipRelTarget("xl/richData", rel.getAttribute("Target"));
          if (id && normTarget) rrIdToTarget[id] = normTarget;
        });

        const rrDoc = parser.parseFromString(decoder.decode(entries[richRelEntry]), "application/xml");
        getElementsByLocalName(rrDoc, "rel").forEach((relEl, idx) => {
          const rId = relEl.getAttribute("r:id") || relEl.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
          if (rId && rrIdToTarget[rId] && mediaDataUrls[rrIdToTarget[rId]]) {
            relIdxToMedia[idx] = mediaDataUrls[rrIdToTarget[rId]];
          }
        });

        const rvDoc = parser.parseFromString(decoder.decode(entries[richValEntry]), "application/xml");
        const rvList = getElementsByLocalName(rvDoc, "rv");
        const vmToDataUrl = {};
        rvList.forEach((rvEl, rvIdx) => {
          const vEls = getElementsByLocalName(rvEl, "v");
          for (const vEl of vEls) {
            const num = parseInt(vEl.textContent, 10);
            if (!isNaN(num) && relIdxToMedia[num]) {
              vmToDataUrl[rvIdx + 1] = relIdxToMedia[num];
              vmToDataUrl[rvIdx] = relIdxToMedia[num];
              break;
            }
          }
        });

        Object.entries(cellVmByRow).forEach(([rStr, vmIds]) => {
          const rIdx = parseInt(rStr, 10);
          if (rIdx <= headerRowIdx || !rowToItemNo[rIdx]) return;
          const pKey = itemNoPhotoKey(rowToItemNo[rIdx]);
          if (!pKey || itemNoPhotoMap[pKey]) return;
          for (const vmId of vmIds) {
            if (vmToDataUrl[vmId]) {
              itemNoPhotoMap[pKey] = vmToDataUrl[vmId];
              break;
            }
          }
        });
      }

      return {
        matrix,
        itemNoPhotoMap,
        totalExtractedMedia,
        mappedKeyCount: Object.keys(itemNoPhotoMap).length
      };
    }

    function computeMatchedCataloguePhotoStats() {
      const totalItems = PRODUCTS.length;
      let matchedItems = 0;
      PRODUCTS.forEach(item => {
        const pKey = itemNoPhotoKey(item.id);
        if ((pKey && photoCache[pKey]) || item.p) {
          matchedItems++;
        }
      });
      const cachedKeyCount = Object.keys(photoCache || {}).filter(k => k.startsWith("itemno:")).length;
      const extractedTotal = Math.max(photoStats.extractedMedia || 0, cachedKeyCount);
      return { matchedItems, totalItems, extractedTotal, cachedKeyCount };
    }

    function updateCachedPhotoBadge() {
      const stats = computeMatchedCataloguePhotoStats();
      const badge = document.getElementById("cachedPhotosBadge");
      if (badge) {
        badge.textContent = `Matched ${stats.matchedItems.toLocaleString()} / ${stats.totalItems.toLocaleString()} items (${stats.extractedTotal.toLocaleString()} .xlsx photos)`;
      }
    }

    async function syncGoogleDriveXlsxPhotos(isManual = false) {
      const cfg = getAppConfig();
      const fileId = cfg.driveXlsxFileId || extractDriveFileId(cfg.driveXlsxUrl);
      if (!fileId) return 0;
      const cachedPhotoCount = Object.keys(photoCache || {}).filter(k => k.startsWith("itemno:")).length;
      if (!isManual) {
        // Google Drive direct download URLs do not send CORS headers to browser fetches.
        // Avoid spamming CORS errors every 30s; keep cached/sheet photos and let users trigger manual sync or upload .xlsx.
        updateCachedPhotoBadge();
        return cachedPhotoCount;
      }

      const statusEl = document.getElementById("drivePhotoSyncStatusText");
      const downloadUrls = [
        `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`,
        `https://docs.google.com/spreadsheets/d/${encodeURIComponent(fileId)}/export?format=xlsx`
      ];

      let lastErr = "";
      for (const url of downloadUrls) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (!res.ok) {
            lastErr = `HTTP ${res.status}`;
            continue;
          }
          const contentType = (res.headers.get("content-type") || "").toLowerCase();
          if (contentType.includes("text/html")) {
            lastErr = "Google Drive file is Restricted or requires virus-scan confirmation.";
            continue;
          }
          const buf = await res.arrayBuffer();
          if (!buf || buf.byteLength < 256) continue;

          const { itemNoPhotoMap, totalExtractedMedia, mappedKeyCount } = await extractXlsxEntryPageWithItemNoPhotos(buf);
          photoStats = { extractedMedia: totalExtractedMedia, mappedKeys: mappedKeyCount };
          writeJson(KEYS.PHOTO_STATS, photoStats);

          if (mappedKeyCount > 0) {
            Object.assign(photoCache, itemNoPhotoMap);
            await PhotoCacheDB.saveBulk(itemNoPhotoMap);
          }

          PRODUCTS.forEach(item => {
            const pKey = itemNoPhotoKey(item.id);
            if (pKey && photoCache[pKey]) {
              item.p = photoCache[pKey];
            }
          });
          if (!isShowingSamplePreview) {
            writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
          }
          updateCachedPhotoBadge();
          renderCatalogueGrid();

          const stats = computeMatchedCataloguePhotoStats();
          const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
          if (statusEl) {
            statusEl.textContent = `✅ Synced ${timeStr} • Matched ${stats.matchedItems.toLocaleString()} / ${stats.totalItems.toLocaleString()} items (from ${totalExtractedMedia.toLocaleString()} .xlsx photos by Item no.)`;
          }
          return stats.matchedItems;
        } catch (err) {
          lastErr = err.message || "CORS / network blocked";
        }
      }

      if (statusEl && lastErr) {
        statusEl.textContent = `⚠️ Drive .xlsx auto-fetch notice: ${lastErr} (Ensure 'Anyone with the link' is enabled, or upload .xlsx below).`;
      }
      if (isManual && lastErr) {
        showToast(`Drive .xlsx sync notice: ${lastErr}`, "⚠️");
      }
      return 0;
    }

    window.handleExcelOrCsvUpload = async function (e) {
      const file = e.target.files?.[0];
      if (!file) return;

      const prog = document.getElementById("uploadProgressText");
      prog.classList.remove("hidden");
      prog.textContent = `Reading "${file.name}" (${LOCKED_RATE_TAB})...`;

      try {
        const lowerName = file.name.toLowerCase();
        if (lowerName.endsWith(".csv") || lowerName.endsWith(".txt")) {
          const text = await file.text();
          const rows = parseCsvText(text);
          const items = parseMatrixToCatalogue(rows, photoCache).slice(0, MAX_CATALOGUE_ROWS);
          if (items.length === 0) throw new Error("No product rows found in CSV.");
          PRODUCTS = items;
          isShowingSamplePreview = false;
          document.getElementById("samplePreviewBanner").classList.add("hidden");
          writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
          populateFilterDropdowns();
          updateCachedPhotoBadge();
          renderCatalogueGrid();
          updateProductCountHeader();
          if (typeof window.applyPendingProductDeepLink === "function") {
            window.applyPendingProductDeepLink(true);
          }
          prog.textContent = `Loaded ${items.length.toLocaleString()} items from CSV.`;
          showToast(`Loaded ${items.length.toLocaleString()} products from CSV!`, "✅");
          return;
        }

        const buf = await file.arrayBuffer();
        const { matrix, itemNoPhotoMap, totalExtractedMedia, mappedKeyCount } = await extractXlsxEntryPageWithItemNoPhotos(buf);
        photoStats = { extractedMedia: totalExtractedMedia, mappedKeys: mappedKeyCount };
        writeJson(KEYS.PHOTO_STATS, photoStats);

        if (mappedKeyCount > 0) {
          Object.assign(photoCache, itemNoPhotoMap);
          await PhotoCacheDB.saveBulk(itemNoPhotoMap);
        }

        if (PRODUCTS.length > 0 && !isShowingSamplePreview) {
          PRODUCTS.forEach(item => {
            const pKey = itemNoPhotoKey(item.id);
            if (pKey && photoCache[pKey]) {
              item.p = photoCache[pKey];
            }
          });
        } else {
          PRODUCTS = parseMatrixToCatalogue(matrix, photoCache).slice(0, MAX_CATALOGUE_ROWS);
          isShowingSamplePreview = false;
          document.getElementById("samplePreviewBanner").classList.add("hidden");
        }

        writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
        populateFilterDropdowns();
        updateCachedPhotoBadge();
        renderCatalogueGrid();
        updateProductCountHeader();
        if (typeof window.applyPendingProductDeepLink === "function") {
          window.applyPendingProductDeepLink(true);
        }

        const stats = computeMatchedCataloguePhotoStats();
        const summaryMsg = `Matched ${stats.matchedItems.toLocaleString()} / ${stats.totalItems.toLocaleString()} items (from ${totalExtractedMedia.toLocaleString()} .xlsx photos by Item no.)`;
        const statusEl = document.getElementById("drivePhotoSyncStatusText");
        if (statusEl) {
          statusEl.textContent = `✅ Local .xlsx loaded • ${summaryMsg}`;
        }
        prog.textContent = summaryMsg;
        showToast(summaryMsg, "📸");
      } catch (err) {
        prog.textContent = `Upload Error: ${err.message || "Could not read file"}`;
        showToast(err.message || "Failed to read Excel file", "❌");
      } finally {
        e.target.value = "";
      }
    };

    window.clearCachedPhotosOnly = async function () {
      photoCache = {};
      photoStats = { extractedMedia: 0, mappedKeys: 0 };
      writeJson(KEYS.PHOTO_STATS, photoStats);
      await PhotoCacheDB.clear();
      PRODUCTS.forEach(item => { item.p = ""; });
      if (!isShowingSamplePreview) {
        writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
      }
      updateCachedPhotoBadge();
      renderCatalogueGrid();
      showToast("Cached Item no. photos cleared.", "🗑️");
    };
window.exportCatalogCacheJson = function () {
  if (!Array.isArray(PRODUCTS) || PRODUCTS.length === 0) {
    showToast("Load products from ENTRY PAGE first!", "⚠️");
    return;
  }
  const lean = PRODUCTS.slice(0, MAX_CATALOGUE_ROWS).map(it => ({
    id: it.id,
    b: it.b || "",
    c: it.c || "",
    n: it.n || "",
    desc: it.desc || "",
    p: (it.p && /^https?:\/\//i.test(it.p)) ? it.p : "",
    v: it.v || "",
    u: it.u || "Pc",
    s: it.s,
    stockRaw: it.stockRaw || "",
    stockState: it.stockState || "on_the_way",
    r: Number(it.r || 0),
    rh: Number(it.rh || 0),
    rl: Number(it.rl || 0),
    ws: Number(it.ws || 0),
    mrp: Number(it.mrp || 0),
    displayCard: it.displayCard || "",
    dc: it.dc || {}
  }));
  const blob = new Blob([JSON.stringify(lean)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "catalog_cache.json";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    if (a.parentNode) a.parentNode.removeChild(a);
  }, 300);
  showToast(`Exported ${lean.length.toLocaleString()} items to catalog_cache.json!`, "⬇");
};

    async function syncLiveGoogleSheetRates(isManual = false) {
      const cfg = getAppConfig();
      if (!cfg.sheetId) return;

      const spinner = document.getElementById("headerSyncSpinner");
      if (spinner) spinner.classList.add("animate-spin");

      try {
        const items = await fetchLockedEntryPageRates(cfg.sheetId);
        if (items && items.length > 0) {
          PRODUCTS = items;
          isShowingSamplePreview = false;
          document.getElementById("samplePreviewBanner").classList.add("hidden");
          writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
          document.getElementById("sheetNoticeBanner").classList.add("hidden");
          document.getElementById("settingsSheetErrorBox").classList.add("hidden");

          populateFilterDropdowns();
          updateCachedPhotoBadge();
          renderCatalogueGrid();
          updateProductCountHeader();
          if (typeof window.applyPendingProductDeepLink === "function") {
            window.applyPendingProductDeepLink(true);
          }

          const stats = computeMatchedCataloguePhotoStats();
          const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
          document.getElementById("liveSyncStatusText").innerHTML =
            `🟢 ENTRY PAGE ${timeStr} • <span id="headerProdCount">${PRODUCTS.length}</span> / 4,000 items`;

          if (stats.extractedTotal > 0) {
            const statusEl = document.getElementById("drivePhotoSyncStatusText");
            if (statusEl && statusEl.textContent.includes("Matched")) {
              statusEl.textContent = `✅ Matched ${stats.matchedItems.toLocaleString()} / ${stats.totalItems.toLocaleString()} items (from ${stats.extractedTotal.toLocaleString()} .xlsx photos by Item no.)`;
            }
          }

          if (isManual) showToast(`Synced ${PRODUCTS.length.toLocaleString()} items from ENTRY PAGE!`, "🔄");
        }
      } catch (err) {
        const errMsg = err.message || "Unable to sync ENTRY PAGE from Google Sheet.";
        document.getElementById("sheetNoticeText").textContent = errMsg;
        document.getElementById("sheetNoticeBanner").classList.remove("hidden");
        const errBox = document.getElementById("settingsSheetErrorBox");
        if (errBox && !document.getElementById("ownerSettingsModal").classList.contains("hidden")) {
          errBox.textContent = errMsg;
          errBox.classList.remove("hidden");
        }
        if (isManual) showToast(errMsg, "⚠️");
      } finally {
        if (spinner) spinner.classList.remove("animate-spin");
      }
    }

    window.triggerFullSyncCycle = async function (isManual = false) {
      await syncLiveGoogleSheetRates(isManual);
      await syncGoogleDriveXlsxPhotos(isManual);
    };

        function startThirtySecondAutoSync() {
      if (autoSyncTimerId) clearInterval(autoSyncTimerId);
      autoSyncTimerId = setInterval(() => {
        window.triggerFullSyncCycle(false);
        if (typeof GhwsFirebaseSync !== "undefined" && typeof GhwsFirebaseSync.refreshEnquiriesFromServer === "function") {
          GhwsFirebaseSync.refreshEnquiriesFromServer();
        }
      }, 30000);
      if (typeof GhwsFirebaseSync !== "undefined" && typeof GhwsFirebaseSync.refreshEnquiriesFromServer === "function") {
        GhwsFirebaseSync.refreshEnquiriesFromServer();
      }
      updateEnquiryBadges();
      updateCustomerEstimateBadges();
    }


    async function initializeDatasetOnStartup() {
      photoCache = await PhotoCacheDB.getAll();
      photoStats = readJson(KEYS.PHOTO_STATS, { extractedMedia: 0, mappedKeys: 0 });

      const cached = readJson(KEYS.PRODUCTS_CACHE, null) || readJson("ghws_v17_products_cache", null) || readJson("ghws_v16_products_cache", null) || readJson("ghws_v15_products_cache", null) || readJson("ghws_v13_products_cache", null);
      if (Array.isArray(cached) && cached.length > 0) {
        isShowingSamplePreview = false;
        PRODUCTS = cached.slice(0, MAX_CATALOGUE_ROWS).map(item => {
          item.id = normalizeItemNo(item.id) || item.id;
          item.desc = sanitizeCleanDescription(item.desc, item.n);
          item.v = normalizeYouTubeUrl(item.v || "");
          const st = getProductStockState(item);
          item.s = st.qty;
          item.stockState = st.state;
          item.stockRaw = st.raw;
          if (item.displayCard) {
            const cr = parseDisplayCardRates(item.displayCard);
            if (cr.cost > 0) item.dc = Object.assign(item.dc || {}, { cost: cr.cost });
            if (cr.mrp > 0) item.mrp = cr.mrp;
            if (cr.rtlHigh > 0) {
              item.rh = cr.rtlHigh;
              item.r = cr.rtlHigh;
              item.rl = cr.rtlLow > 0 ? cr.rtlLow : cr.rtlHigh;
            }
            if (cr.ws > 0) {
              item.ws = cr.ws;
            } else {
              const calcWs = calculateWsRateFromMarginOnSelling(item.dc?.cost || 0, item.dc?.margin || "");
              if (calcWs > 0) item.ws = calcWs;
            }
          } else {
            const calcWs = calculateWsRateFromMarginOnSelling(item.dc?.cost || 0, item.dc?.margin || "");
            if (calcWs > 0) item.ws = calcWs;
          }
          const pKey = itemNoPhotoKey(item.id);
          if (pKey && photoCache[pKey]) {
            item.p = photoCache[pKey];
          }
          return item;
        });
        writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
      } else {
  try {
    const seedRes = await fetch("./catalog_cache.json", { cache: "no-cache" });
    if (seedRes.ok) {
      const seedItems = await seedRes.json();
      if (Array.isArray(seedItems) && seedItems.length > 0) {
        isShowingSamplePreview = false;
        PRODUCTS = seedItems.slice(0, MAX_CATALOGUE_ROWS).map(item => {
          item.id = normalizeItemNo(item.id) || item.id;
          const pKey = itemNoPhotoKey(item.id);
          if (pKey && photoCache[pKey]) item.p = photoCache[pKey];
          return item;
        });
        writeJson(KEYS.PRODUCTS_CACHE, PRODUCTS);
      }
    }
  } catch (e) {}

  if (PRODUCTS.length === 0) {
    isShowingSamplePreview = true;
    PRODUCTS = SAMPLE_PREVIEW_PRODUCTS.map(item => Object.assign({}, item));
    document.getElementById("samplePreviewBanner").classList.remove("hidden");
  }
}

      populateFilterDropdowns();
      updateCachedPhotoBadge();
      updateProductCountHeader();
    }

    function updateProductCountHeader() {
      const el = document.getElementById("headerProdCount");
      if (el) el.textContent = PRODUCTS.length.toLocaleString();
    }

