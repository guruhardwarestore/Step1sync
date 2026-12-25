// =====================================================================
// PART A: OFFLINE PURE-JS QR CODE GENERATOR
// =====================================================================
const PureQrGenerator = (function () {
  const VERSION_TABLE = [
    null,
    { cap: 17, ec: 7, blocks: 1, align: [] },
    { cap: 32, ec: 10, blocks: 1, align: [6, 18] },
    { cap: 53, ec: 15, blocks: 1, align: [6, 22] },
    { cap: 78, ec: 20, blocks: 1, align: [6, 26] },
    { cap: 106, ec: 26, blocks: 1, align: [6, 30] },
    { cap: 134, ec: 18, blocks: 2, align: [6, 34] },
    { cap: 154, ec: 20, blocks: 2, align: [6, 22, 38] },
    { cap: 192, ec: 24, blocks: 2, align: [6, 24, 42] },
    { cap: 230, ec: 30, blocks: 2, align: [6, 26, 46] },
    { cap: 271, ec: 18, blocks: 4, align: [6, 28, 50] }
  ];

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Array(ecLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem.shift();
      rem.push(0);
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  function buildMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    let ver = 1;
    while (ver < VERSION_TABLE.length && VERSION_TABLE[ver].cap < bytes.length + 2) {
      ver++;
    }
    if (ver >= VERSION_TABLE.length) ver = VERSION_TABLE.length - 1;

    const info = VERSION_TABLE[ver];
    const size = 17 + ver * 4;
    const dataCap = info.cap;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, ver >= 10 ? 16 : 8);
    bytes.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let cw = 0;
      for (let j = 0; j < 8; j++) cw = (cw << 1) | bits[i + j];
      codewords.push(cw);
    }
    const pads = [0xec, 0x11];
    let pIdx = 0;
    while (codewords.length < dataCap) {
      codewords.push(pads[pIdx % 2]);
      pIdx++;
    }

    const numBlocks = info.blocks;
    const shortLen = Math.floor(dataCap / numBlocks);
    const longCount = dataCap % numBlocks;
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let b = 0; b < numBlocks; b++) {
      const len = shortLen + (b >= numBlocks - longCount ? 1 : 0);
      const slice = codewords.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(slice);
      ecBlocks.push(rsComputeRemainder(slice, info.ec));
    }

    const finalStream = [];
    const maxDataLen = shortLen + (longCount > 0 ? 1 : 0);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < numBlocks; b++) {
        if (i < dataBlocks[b].length) finalStream.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < info.ec; i++) {
      for (let b = 0; b < numBlocks; b++) {
        finalStream.push(ecBlocks[b][i]);
      }
    }

    const mod = Array.from({ length: size }, () => new Array(size).fill(null));
    const isFunc = Array.from({ length: size }, () => new Array(size).fill(false));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mod[r][c] = val ? 1 : 0;
        isFunc[r][c] = true;
      }
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          setFunc(r0 + dr, c0 + dc, inOuter && (onBorder || inInner));
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    const al = info.align;
    for (let i = 0; i < al.length; i++) {
      for (let j = 0; j < al.length; j++) {
        const r = al[i], c = al[j];
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFunc(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    for (let i = 8; i < size - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    for (let i = 0; i < 9; i++) {
      if (!isFunc[8][i]) setFunc(8, i, 0);
      if (!isFunc[i][8]) setFunc(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, 0);
      setFunc(size - 1 - i, 8, 0);
    }
    setFunc(size - 8, 8, 1);

    const bitList = [];
    finalStream.forEach(cw => {
      for (let b = 7; b >= 0; b--) bitList.push((cw >>> b) & 1);
    });

    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? (size - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            const rawBit = bitIdx < bitList.length ? bitList[bitIdx++] : 0;
            const masked = rawBit ^ (((r + c) % 2 === 0) ? 1 : 0);
            mod[r][c] = masked;
          }
        }
      }
      upward = !upward;
    }

    const fmt = 0x77c4;
    for (let i = 0; i < 6; i++) setFunc(8, i, (fmt >>> (14 - i)) & 1);
    setFunc(8, 7, (fmt >>> 8) & 1);
    setFunc(8, 8, (fmt >>> 7) & 1);
    setFunc(7, 8, (fmt >>> 6) & 1);
    for (let i = 0; i < 6; i++) setFunc(5 - i, 8, (fmt >>> (5 - i)) & 1);

    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, (fmt >>> (14 - i)) & 1);
    for (let i = 0; i < 7; i++) setFunc(8, size - 7 + i, (fmt >>> (6 - i)) & 1);

    return mod;
  }

  function renderToCanvas(canvas, text, pixelSize = 260) {
    const matrix = buildMatrix(text);
    const count = matrix.length;
    const quiet = 3;
    const totalModules = count + quiet * 2;
    const scale = Math.max(4, Math.floor(pixelSize / totalModules));
    const dim = totalModules * scale;

    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, dim, dim);

    ctx.fillStyle = "#1A100C";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (matrix[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return canvas;
  }

  function createBrandedQrPngDataUrl(upiUri, amountText, upiIdText) {
    const qrCanvas = document.createElement("canvas");
    renderToCanvas(qrCanvas, upiUri, 320);

    const pad = 28;
    const headerH = 66;
    const footerH = 64;
    const outW = qrCanvas.width + pad * 2;
    const outH = qrCanvas.height + headerH + footerH + pad;

    const out = document.createElement("canvas");
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext("2d");

    ctx.fillStyle = "#FAF6F0";
    ctx.fillRect(0, 0, outW, outH);

    ctx.fillStyle = "#241711";
    ctx.fillRect(0, 0, outW, headerH);
    ctx.fillStyle = "#F59E0B";
    ctx.fillRect(0, headerH - 4, outW, 4);

    ctx.fillStyle = "#FBBF24";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GURU HARDWARE STORE (GHWS)", outW / 2, 28);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "13px sans-serif";
    ctx.fillText("Scan & Pay via Any UPI App", outW / 2, 49);

    ctx.drawImage(qrCanvas, pad, headerH + 14);

    const footY = headerH + 14 + qrCanvas.height + 24;
    ctx.fillStyle = "#1A100C";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(`Amount: ${amountText}`, outW / 2, footY);

    ctx.fillStyle = "#57534E";
    ctx.font = "bold 13px monospace";
    ctx.fillText(`UPI ID: ${upiIdText}`, outW / 2, footY + 24);

    return out.toDataURL("image/png");
  }

  return { renderToCanvas, createBrandedQrPngDataUrl };
})();

// =====================================================================
// PART B: BINARY PDF 1.4 BUILDER + WHATSAPP SHARE DISPATCHER
// =====================================================================
const WhatsAppPdfShare = (function () {
  function pdfEsc(str) {
    return String(str || "")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  function buildPdfBytes(pagesCommands) {
    const objects = [];
    objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
    objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

    const pageKids = [];
    let nextObjId = 5;

    pagesCommands.forEach(cmdStream => {
      const pageObjId = nextObjId++;
      const contentObjId = nextObjId++;
      pageKids.push(`${pageObjId} 0 R`);

      objects[pageObjId] =
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ` +
        `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>`;

      objects[contentObjId] =
        `<< /Length ${cmdStream.length} >>\nstream\n${cmdStream}\nendstream`;
    });

    objects[2] = `<< /Type /Pages /Kids [${pageKids.join(" ")}] /Count ${pageKids.length} >>`;

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    for (let id = 1; id < objects.length; id++) {
      offsets[id] = pdf.length;
      pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
    }

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length}\n`;
    pdf += "0000000000 65535 f \n";
    for (let id = 1; id < objects.length; id++) {
      pdf += String(offsets[id]).padStart(10, "0") + " 00000 n \n";
    }
    pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return bytes;
  }

  function createInvoicePdfBytes({ docTitle, partyName, partyPhone, dateStr, items, subtotal, transportCharge, discount, netTotal, paid, due, utr, noteNo, deliveryMethod, receiver, handoverAt }) {
    const pages = [];
    let cmds = [];
    let y = 795;

    const addHeader = () => {
      cmds.push("0.141 0.090 0.067 rg 36 765 523 48 re f");
      cmds.push("0.961 0.620 0.043 rg 36 761 523 4 re f");
      cmds.push("BT /F2 16 Tf 0.984 0.749 0.141 rg 48 791 Td (GURU HARDWARE STORE \\(GHWS\\)) Tj ET");
      cmds.push("BT /F1 9 Tf 1 1 1 rg 48 775 Td (Hazaribagh, Jharkhand | Phone: +91 9430193770) Tj ET");
      cmds.push(`BT /F2 10 Tf 0.984 0.749 0.141 rg 435 791 Td (${pdfEsc(docTitle)}) Tj ET`);
      cmds.push(`BT /F1 9 Tf 1 1 1 rg 435 775 Td (Date: ${pdfEsc(dateStr)}) Tj ET`);

      cmds.push(`BT /F2 10 Tf 0.10 0.06 0.04 rg 40 742 Td (Customer / Party: ${pdfEsc(partyName)} ${partyPhone ? "(+91 " + pdfEsc(partyPhone) + ")" : ""}) Tj ET`);
      const metaLine = [
        deliveryMethod ? `Mode: ${deliveryMethod}` : "",
        utr ? `UPI UTR: ${utr}` : "",
        noteNo ? `Rs.10 Note OTP: ${noteNo}` : "",
        receiver ? `Handover: ${receiver}` : "",
        handoverAt ? `Time: ${handoverAt}` : ""
      ].filter(Boolean).join(" | ");
      if (metaLine) {
        cmds.push(`BT /F1 8 Tf 0.25 0.20 0.16 rg 40 729 Td (${pdfEsc(metaLine.slice(0, 102))}) Tj ET`);
      }

      cmds.push("0.141 0.090 0.067 rg 36 704 523 20 re f");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 44 710 Td (#) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 70 710 Td (Product Description) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 345 710 Td (Qty) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 415 710 Td (Rate) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 488 710 Td (Amount) Tj ET");
      y = 686;
    };

    addHeader();

    items.forEach((it, idx) => {
      if (y < 155) {
        pages.push(cmds.join("\n"));
        cmds = [];
        addHeader();
      }
      if (idx % 2 === 1) {
        cmds.push(`0.980 0.965 0.941 rg 36 ${y - 5} 523 18 re f`);
      }
      const nameClean = String(it.name || "").slice(0, 46);
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 44 ${y} Td (${idx + 1}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.11 0.08 0.06 rg 70 ${y} Td (${pdfEsc(nameClean)}) Tj ET`);
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 345 ${y} Td (${pdfEsc(it.qty + " " + (it.unit || "Pc"))}) Tj ET`);
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 415 ${y} Td (Rs. ${Number(it.rate).toFixed(2)}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.11 0.08 0.06 rg 488 ${y} Td (Rs. ${Number(it.amount).toFixed(2)}) Tj ET`);
      y -= 20;
    });

    y -= 12;
    if (y < 135) {
      pages.push(cmds.join("\n"));
      cmds = [];
      y = 760;
    }
    cmds.push(`0.996 0.953 0.780 rg 325 ${y - 92} 234 102 re f`);
    cmds.push(`0.961 0.620 0.043 RG 1 w 325 ${y - 92} 234 102 re S`);

    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 337 ${y - 8} Td (Subtotal:) Tj ET`);
    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 475 ${y - 8} Td (Rs. ${Number(subtotal).toFixed(2)}) Tj ET`);

    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 337 ${y - 23} Td (Transport Charge:) Tj ET`);
    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 475 ${y - 23} Td (+ Rs. ${Number(transportCharge || 0).toFixed(2)}) Tj ET`);

    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 337 ${y - 38} Td (Discount:) Tj ET`);
    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 475 ${y - 38} Td (- Rs. ${Number(discount).toFixed(2)}) Tj ET`);

    cmds.push(`BT /F2 11 Tf 0.141 0.090 0.067 rg 337 ${y - 58} Td (NET TOTAL:) Tj ET`);
    cmds.push(`BT /F2 11 Tf 0.141 0.090 0.067 rg 475 ${y - 58} Td (Rs. ${Number(netTotal).toFixed(2)}) Tj ET`);

    cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 337 ${y - 74} Td (Paid: Rs. ${Number(paid).toFixed(2)}) Tj ET`);
    cmds.push(`BT /F2 9 Tf 0.72 0.11 0.11 rg 465 ${y - 74} Td (Due: Rs. ${Number(due).toFixed(2)}) Tj ET`);

    cmds.push(`BT /F1 8 Tf 0.35 0.33 0.31 rg 36 ${y - 116} Td (Note: Transporting / freight expenses are borne by the customer. Thank you for your business!) Tj ET`);

    pages.push(cmds.join("\n"));
    return buildPdfBytes(pages);
  }

  function createMonthlyLedgerPdfBytes(bills) {
    const pages = [];
    let cmds = [];
    let y = 795;
    let grandTotal = 0;
    let grandPaid = 0;

    const addHeader = () => {
      cmds.push("0.141 0.090 0.067 rg 36 765 523 48 re f");
      cmds.push("0.961 0.620 0.043 rg 36 761 523 4 re f");
      cmds.push("BT /F2 15 Tf 0.984 0.749 0.141 rg 48 791 Td (GURU HARDWARE STORE - MONTHLY BILL LEDGER) Tj ET");
      cmds.push(`BT /F1 9 Tf 1 1 1 rg 48 775 Td (Generated: ${pdfEsc(new Date().toLocaleDateString("en-IN"))} | Total Bills: ${bills.length}) Tj ET`);

      cmds.push("0.141 0.090 0.067 rg 36 732 523 20 re f");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 44 738 Td (#) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 72 738 Td (Bill ID) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 145 738 Td (Date) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 225 738 Td (Party / Customer) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 385 738 Td (Total) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 445 738 Td (Paid) Tj ET");
      cmds.push("BT /F2 9 Tf 0.984 0.749 0.141 rg 505 738 Td (Due) Tj ET");
      y = 714;
    };

    addHeader();

    bills.forEach((b, idx) => {
      const tot = Number(b.total || 0);
      const pd = Number(b.paid || 0);
      const due = Math.max(0, tot - pd);
      grandTotal += tot;
      grandPaid += pd;

      if (y < 110) {
        pages.push(cmds.join("\n"));
        cmds = [];
        addHeader();
      }
      if (idx % 2 === 1) {
        cmds.push(`0.980 0.965 0.941 rg 36 ${y - 5} 523 18 re f`);
      }
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 44 ${y} Td (${idx + 1}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.11 0.08 0.06 rg 72 ${y} Td (${pdfEsc(b.id)}) Tj ET`);
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 145 ${y} Td (${pdfEsc(b.date)}) Tj ET`);
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 225 ${y} Td (${pdfEsc(String(b.party || "").slice(0, 26))}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.11 0.08 0.06 rg 385 ${y} Td (Rs. ${tot.toFixed(0)}) Tj ET`);
      cmds.push(`BT /F1 9 Tf 0.11 0.08 0.06 rg 445 ${y} Td (Rs. ${pd.toFixed(0)}) Tj ET`);
      cmds.push(`BT /F2 9 Tf 0.72 0.11 0.11 rg 505 ${y} Td (Rs. ${due.toFixed(0)}) Tj ET`);
      y -= 20;
    });

    y -= 14;
    cmds.push(`0.996 0.953 0.780 rg 36 ${y - 12} 523 26 re f`);
    cmds.push(`0.961 0.620 0.043 RG 1 w 36 ${y - 12} 523 26 re S`);
    cmds.push(`BT /F2 10 Tf 0.141 0.090 0.067 rg 48 ${y - 3} Td (MONTHLY GRAND SUMMARY:) Tj ET`);
    cmds.push(`BT /F2 10 Tf 0.141 0.090 0.067 rg 255 ${y - 3} Td (Total: Rs. ${grandTotal.toFixed(2)}) Tj ET`);
    cmds.push(`BT /F2 10 Tf 0.08 0.45 0.22 rg 385 ${y - 3} Td (Paid: Rs. ${grandPaid.toFixed(2)}) Tj ET`);
    cmds.push(`BT /F2 10 Tf 0.72 0.11 0.11 rg 480 ${y - 3} Td (Due: Rs. ${Math.max(0, grandTotal - grandPaid).toFixed(2)}) Tj ET`);

    pages.push(cmds.join("\n"));
    return buildPdfBytes(pages);
  }

  async function sharePdfOrTextOnWhatsApp({ filename, pdfBytes, title, textMessage, targetPhone }) {
    try {
      if (typeof navigator !== "undefined" && navigator.share && typeof File !== "undefined") {
        const pdfFile = new File([pdfBytes], filename, { type: "application/pdf" });
        if (!navigator.canShare || navigator.canShare({ files: [pdfFile] })) {
          await navigator.share({
            files: [pdfFile],
            title: title || "Guru Hardware Store PDF",
            text: textMessage
          });
          return "file_shared";
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") {
        return "cancelled";
      }
    }

    const digits = String(targetPhone || "").replace(/\D/g, "");
    const waPhone = digits.length === 10 ? `91${digits}` : (digits.length === 12 ? digits : "");
    const waUrl = waPhone
      ? `https://wa.me/${waPhone}?text=${encodeURIComponent(textMessage)}`
      : `https://wa.me/?text=${encodeURIComponent(textMessage)}`;
    launchDirectWhatsAppUrl(waUrl);
    return "whatsapp_text";
  }

  return { createInvoicePdfBytes, createMonthlyLedgerPdfBytes, sharePdfOrTextOnWhatsApp };
})();

function launchDirectWhatsAppUrl(waUrl) {
  try {
    const a = document.createElement("a");
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 250);
  } catch (e) {
    window.location.href = waUrl;
  }
}

// =====================================================================
// PART C: NATIVE .XLSX ZIP READER & INDEXEDDB ITEM-NO PHOTO CACHE
// =====================================================================
const NativeXlsxZip = {
  async extractAllEntries(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const bytes = new Uint8Array(arrayBuffer);
    let eocdOffset = -1;
    const minSearch = Math.max(0, bytes.length - 65558);
    for (let i = bytes.length - 22; i >= minSearch; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset === -1) throw new Error("Invalid .xlsx archive structure");

    const cdCount = view.getUint16(eocdOffset + 10, true);
    let cdOffset = view.getUint32(eocdOffset + 16, true);
    const decoder = new TextDecoder("utf-8");
    const files = {};

    for (let i = 0; i < cdCount; i++) {
      if (cdOffset + 46 > bytes.length || view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const compression = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localHeaderOffset = view.getUint32(cdOffset + 42, true);
      const fileName = decoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
      cdOffset += 46 + nameLen + extraLen + commentLen;

      if (fileName.endsWith("/") || localHeaderOffset + 30 > bytes.length) continue;
      const localNameLen = view.getUint16(localHeaderOffset + 26, true);
      const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);

      if (compression === 0) {
        files[fileName] = compData;
      } else if (compression === 8 && typeof DecompressionStream !== "undefined") {
        try {
          const ds = new DecompressionStream("deflate-raw");
          const writer = ds.writable.getWriter();
          writer.write(compData);
          writer.close();
          const outBuf = await new Response(ds.readable).arrayBuffer();
          files[fileName] = new Uint8Array(outBuf);
        } catch (e) {}
      }
    }
    return files;
  }
};

const PhotoCacheDB = {
  dbName: "GuruHardwarePhotosDB_v3",
  storeName: "item_photos",

  open() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
      const req = indexedDB.open(this.dbName, 1);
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

  async saveBulk(photoMap) {
    try {
      const db = await this.open();
      await new Promise((resolve) => {
        const tx = db.transaction(this.storeName, "readwrite");
        const store = tx.objectStore(this.storeName);
        Object.entries(photoMap).forEach(([k, v]) => {
          if (k && v) store.put(v, k);
        });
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
  },

  async clear() {
    try {
      const db = await this.open();
      await new Promise((resolve) => {
        const tx = db.transaction(this.storeName, "readwrite");
        tx.objectStore(this.storeName).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch (e) {}
  }
};
