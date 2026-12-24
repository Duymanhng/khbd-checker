// Module đọc & chuẩn hóa mọi định dạng tệp phía trình duyệt (.docx, .pdf, .odt, .rtf, .html, .txt, .md) + Google Docs / OneDrive URL
window.KHBDParsers = (function () {
  function rtfToText(rtf) {
    let out = rtf
      .replace(/\\par[d]?\b/g, "\n")
      .replace(/\\tab\b/g, "\t")
      .replace(/\\line\b/g, "\n")
      .replace(/\\u(-?\d+)\??/g, (_, code) => {
        const n = Number(code);
        return String.fromCharCode(n < 0 ? n + 65536 : n);
      })
      .replace(/\\'([0-9a-fA-F]{2})/g, (_, hex) => {
        try {
          return new TextDecoder("windows-1258").decode(new Uint8Array([parseInt(hex, 16)]));
        } catch {
          return "";
        }
      })
      .replace(/\{\\[^{}]*\}/g, "")
      .replace(/\\[a-zA-Z]+-?\d* ?/g, "")
      .replace(/[{}]/g, "");
    return out.normalize("NFC").replace(/\n{3,}/g, "\n\n").trim();
  }

  async function parseDocxArrayBuffer(buf, meta) {
    if (typeof JSZip === "undefined") {
      throw new Error("Chưa tải được thư viện đọc .docx (JSZip). Kiểm tra kết nối mạng hoặc dán văn bản.");
    }
    const zip = await JSZip.loadAsync(buf);
    const docXml = await zip.file("word/document.xml")?.async("string");
    if (!docXml) throw new Error("Tệp .docx không hợp lệ (thiếu word/document.xml).");

    const parser = new DOMParser();
    const xml = parser.parseFromString(docXml, "application/xml");
    const tblNodes = Array.from(xml.getElementsByTagName("w:tbl"));
    meta.tableCount = tblNodes.length;
    meta.tables = tblNodes.map(tbl =>
      Array.from(tbl.getElementsByTagName("w:tr")).map(tr =>
        Array.from(tr.getElementsByTagName("w:tc")).map(tc =>
          Array.from(tc.getElementsByTagName("w:p")).map(p => p.textContent.normalize("NFC").trim()).filter(Boolean).join(" ")
        )
      )
    );
    meta.mediaCount = Object.keys(zip.files).filter(k => k.startsWith("word/media/") && !zip.files[k].dir).length;

    // Page layout (1 cm ≈ 566.93 twips)
    const pgSz = xml.getElementsByTagName("w:pgSz")[0];
    const pgMar = xml.getElementsByTagName("w:pgMar")[0];
    const tw2cm = v => (v ? Math.round((Number(v) / 566.93) * 10) / 10 : null);
    meta.pageLayout = {};
    if (pgSz) {
      meta.pageLayout.wCm = tw2cm(pgSz.getAttribute("w:w"));
      meta.pageLayout.hCm = tw2cm(pgSz.getAttribute("w:h"));
    }
    if (pgMar) {
      meta.pageLayout.top = tw2cm(pgMar.getAttribute("w:top"));
      meta.pageLayout.bottom = tw2cm(pgMar.getAttribute("w:bottom"));
      meta.pageLayout.left = tw2cm(pgMar.getAttribute("w:left"));
      meta.pageLayout.right = tw2cm(pgMar.getAttribute("w:right"));
    }

    // Typography & bold text runs (also useful to detect bolded negative words in MCQ!)
    const fontCounts = {};
    Array.from(xml.getElementsByTagName("w:rFonts")).forEach(el => {
      const f = el.getAttribute("w:ascii") || el.getAttribute("w:hAnsi") || el.getAttribute("w:cs");
      if (f) fontCounts[f] = (fontCounts[f] || 0) + 1;
    });
    const sizeCounts = {};
    Array.from(xml.getElementsByTagName("w:sz")).forEach(el => {
      const val = Number(el.getAttribute("w:val"));
      if (val > 0) {
        const pt = val / 2;
        sizeCounts[pt] = (sizeCounts[pt] || 0) + 1;
      }
    });
    let justifiedCount = 0;
    let alignedCount = 0;
    Array.from(xml.getElementsByTagName("w:jc")).forEach(el => {
      const v = el.getAttribute("w:val");
      if (v) alignedCount++;
      if (v === "both" || v === "distribute") justifiedCount++;
    });

    const boldWords = new Set();
    Array.from(xml.getElementsByTagName("w:r")).forEach(r => {
      const rPr = r.getElementsByTagName("w:rPr")[0];
      if (rPr && rPr.getElementsByTagName("w:b").length) {
        const t = r.textContent.normalize("NFC").trim().toLowerCase();
        if (t && t.length <= 40) boldWords.add(t);
      }
    });
    meta.boldRuns = [...boldWords];
    meta.typography = { fontCounts, sizeCounts, justifiedCount, alignedCount };

    const relsXml = await zip.file("word/_rels/document.xml.rels")?.async("string");
    if (relsXml) {
      const rXml = parser.parseFromString(relsXml, "application/xml");
      const rels = Array.from(rXml.getElementsByTagName("Relationship"));
      meta.linkCount = rels.filter(r =>
        (r.getAttribute("TargetMode") || "").toLowerCase() === "external" ||
        /^https?:/i.test(r.getAttribute("Target") || "")
      ).length;
    }

    const commentsXml = await zip.file("word/comments.xml")?.async("string");
    if (commentsXml) {
      const cXml = parser.parseFromString(commentsXml, "application/xml");
      meta.existingComments = Array.from(cXml.getElementsByTagName("w:comment")).map(c => ({
        author: c.getAttribute("w:author") || "Người nhận xét",
        date: (c.getAttribute("w:date") || "").slice(0, 10),
        text: (c.textContent || "").normalize("NFC").trim()
      })).filter(c => c.text);
    }

    const paragraphs = Array.from(xml.getElementsByTagName("w:p"));
    return paragraphs.map(p => p.textContent).join("\n").normalize("NFC").replace(/\n{3,}/g, "\n\n").trim();
  }

  async function parseOdtArrayBuffer(buf, meta) {
    if (typeof JSZip === "undefined") throw new Error("Chưa tải được thư viện giải nén (JSZip).");
    const zip = await JSZip.loadAsync(buf);
    const contentXml = await zip.file("content.xml")?.async("string");
    if (!contentXml) throw new Error("Tệp .odt không hợp lệ (thiếu content.xml).");
    const parser = new DOMParser();
    const xml = parser.parseFromString(contentXml, "application/xml");
    meta.tableCount = xml.getElementsByTagName("table:table").length;
    meta.mediaCount = Object.keys(zip.files).filter(k => k.startsWith("Pictures/") && !zip.files[k].dir).length;
    meta.linkCount = xml.getElementsByTagName("text:a").length;
    const paragraphs = Array.from(xml.querySelectorAll("text\\:p, text\\:h, p, h"));
    return paragraphs.map(p => p.textContent).join("\n").normalize("NFC").replace(/\n{3,}/g, "\n\n").trim();
  }

  async function parsePdfArrayBuffer(buf, meta) {
    if (typeof pdfjsLib === "undefined") {
      throw new Error("Chưa tải được thư viện đọc PDF (pdf.js). Kiểm tra kết nối mạng hoặc thử tải lại trang.");
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    meta.pageCount = pdf.numPages;
    const pages = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const tc = await page.getTextContent();
      let out = "";
      let lastY = null;
      let lastRight = null;
      for (const item of tc.items) {
        const str = (item.str || "").normalize("NFC");
        const tr = item.transform || [12, 0, 0, 12, 0, 0];
        const fontSize = Math.max(6, Math.hypot(tr[0], tr[1]) || Math.abs(tr[3]) || 12);
        const x = tr[4];
        const y = tr[5];
        const width = item.width || 0;

        if (lastY !== null && Math.abs(y - lastY) > fontSize * 0.45) {
          out += "\n";
          lastRight = null;
        } else if (lastRight !== null && str.length > 0) {
          const gap = x - lastRight;
          if (gap > fontSize * 0.18 && !out.endsWith(" ") && !out.endsWith("\n") && !str.startsWith(" ")) {
            out += " ";
          }
        }
        out += str;
        if (item.hasEOL) {
          out += "\n";
          lastY = null;
          lastRight = null;
        } else {
          lastY = y;
          lastRight = x + width;
        }
      }
      pages.push(out.replace(/[ \t]+\n/g, "\n").trim());
    }
    return pages.join("\n\n").normalize("NFC").replace(/\n{3,}/g, "\n\n").trim();
  }

  async function readFile(file) {
    const lowerName = file.name.toLowerCase();
    const ext = lowerName.includes(".") ? lowerName.split(".").pop() : "";
    const meta = {
      fileName: file.name,
      isDocx: ext === "docx",
      ext,
      mediaCount: 0,
      tableCount: 0,
      tables: [],
      linkCount: 0,
      pageCount: 0,
      existingComments: [],
      boldRuns: [],
      wordCount: 0
    };

    if (ext === "doc") {
      throw new Error("Tệp .doc (Word 97–2003 nhị phân cũ) không đọc trực tiếp an toàn trên trình duyệt. Hãy mở bằng Word / Google Docs rồi Lưu thành .docx hoặc .pdf và tải lại.");
    }

    let text = "";
    if (ext === "docx") {
      text = await parseDocxArrayBuffer(await file.arrayBuffer(), meta);
    } else if (ext === "odt") {
      text = await parseOdtArrayBuffer(await file.arrayBuffer(), meta);
    } else if (ext === "pdf") {
      text = await parsePdfArrayBuffer(await file.arrayBuffer(), meta);
    } else if (ext === "rtf") {
      text = rtfToText(await file.text());
    } else if (ext === "html" || ext === "htm") {
      const html = await file.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      meta.tableCount = doc.querySelectorAll("table").length;
      meta.mediaCount = doc.querySelectorAll("img").length;
      meta.linkCount = doc.querySelectorAll("a[href]").length;
      text = (doc.body?.innerText || doc.body?.textContent || "").normalize("NFC").trim();
    } else {
      text = (await file.text()).normalize("NFC");
    }

    if (!text.trim()) {
      throw new Error(`Không trích xuất được chữ từ ${file.name} (nếu là PDF scan ảnh, hãy xuất bản văn bản hoặc dán text).`);
    }

    meta.wordCount = text.split(/\s+/).filter(Boolean).length;
    meta.linkCount += (text.match(/https?:\/\/[^\s)]+/gi) || []).length;
    return { meta, text };
  }

  function extractSections(raw) {
    const norm = (raw || "").normalize("NFC");
    const lines = norm.split(/\r?\n/);
    const findLineIdx = (re, startAt = 0) => {
      for (let i = startAt; i < lines.length; i++) {
        const t = lines[i].replace(/\s+/g, " ").trim();
        if (t.length > 0 && t.length <= 105 && re.test(t)) return i;
      }
      return -1;
    };

    const idxI = findLineIdx(/^(?:(?:i|1)\s*[.):–-]?\s*)?mục\s*tiêu\b/i);
    const idxII = findLineIdx(/^(?:(?:ii|2)\s*[.):–-]?\s*)?thiết\s*bị\s*dạy\s*học/i, Math.max(0, idxI + 1));
    const idxIII = findLineIdx(/^(?:(?:iii|3)\s*[.):–-]?\s*)?tiến\s*trình\s*dạy\s*học/i, Math.max(0, idxII >= 0 ? idxII + 1 : idxI + 1));
    const idxIV = findLineIdx(/^(?:(?:iv|4)\s*[.):–-]?\s*)?phụ\s*lục\b/i, Math.max(0, idxIII >= 0 ? idxIII + 1 : 0));

    const sliceBetween = (start, ...nexts) => {
      if (start < 0) return null;
      const validNexts = nexts.filter(n => n > start);
      const end = validNexts.length ? Math.min(...validNexts) : lines.length;
      return lines.slice(start, end).join("\n");
    };

    const headerEnd = [idxI, idxII, idxIII].filter(n => n >= 0)[0] ?? Math.min(25, lines.length);
    return {
      idxI, idxII, idxIII, idxIV,
      headerText: lines.slice(0, headerEnd).join("\n"),
      objText: sliceBetween(idxI, idxII, idxIII, idxIV),
      matText: sliceBetween(idxII, idxIII, idxIV),
      procText: sliceBetween(idxIII, idxIV),
      appText: sliceBetween(idxIV)
    };
  }

  function findQuote(text, re) {
    if (!text) return "";
    const m = text.match(re);
    if (!m || m.index == null) return "";
    const lines = text.split("\n");
    const pos = m.index;
    let acc = 0;
    for (let i = 0; i < lines.length; i++) {
      const lineLen = lines[i].length + 1;
      if (pos < acc + lineLen) {
        const q = lines[i].trim().slice(0, 145);
        return `Dòng ${i + 1}: “${q}${lines[i].length > 145 ? "..." : ""}”`;
      }
      acc += lineLen;
    }
    return `“${m[0].slice(0, 120)}”`;
  }

  function extractGoogleDocId(url) {
    const m = (url || "").match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/i);
    return m ? m[1] : null;
  }

  function isWordOnlineUrl(url) {
    return /(onedrive\.live\.com|1drv\.ms|sharepoint\.com|office\.com|officeapps\.live\.com)/i.test(url || "");
  }

  return {
    readFile,
    parseDocxArrayBuffer,
    extractSections,
    findQuote,
    extractGoogleDocId,
    isWordOnlineUrl
  };
})();
