const STORAGE_KEY = "khbd_tin9_bai4_checker_v1";

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

let state = loadState();
let lastScan = null;
let currentSevFilter = "all";

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getItemState(id) {
  return state[id] || { status: "pending", note: "" };
}

function setItemState(id, patch) {
  state[id] = { ...getItemState(id), ...patch };
  saveState();
  renderChecklist();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sourceLabel(code) {
  const map = {
    CV5512: "CV 5512",
    TA: "Trợ giảng",
    NLS: "TT 02/2025 & CV 3456",
    CT2018: "CT 2018",
    FORMAT: "Chính tả & TN"
  };
  return map[code] || code;
}

// ==========================================
// CHECKLIST TAB
// ==========================================
function updateStats() {
  const all = CHECKLIST_SECTIONS.flatMap(s => s.items);
  const total = all.length;
  let pass = 0, fix = 0, pending = 0;
  all.forEach(item => {
    const st = getItemState(item.id).status;
    if (st === "pass") pass++;
    else if (st === "fix") fix++;
    else pending++;
  });
  const pct = total ? Math.round(((pass + fix) / total) * 100) : 0;
  document.getElementById("stat-progress").textContent = `${pct}% (${pass}/${total} đạt)`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("stat-pass").textContent = pass;
  document.getElementById("stat-fix").textContent = fix;
  document.getElementById("stat-pending").textContent = pending;
}

function renderChecklist() {
  const filterStatus = document.getElementById("filter-status").value;
  const filterSource = document.getElementById("filter-source").value;
  const q = document.getElementById("search-checklist").value.trim().toLowerCase();

  const container = document.getElementById("checklist-container");
  container.innerHTML = "";

  CHECKLIST_SECTIONS.forEach(section => {
    const filtered = section.items.filter(item => {
      const st = getItemState(item.id).status;
      if (filterStatus !== "all" && st !== filterStatus) return false;
      if (filterSource !== "all" && !item.sources.includes(filterSource)) return false;
      if (q && !(item.title.toLowerCase().includes(q) || item.detail.toLowerCase().includes(q))) return false;
      return true;
    });

    if (!filtered.length) return;

    const passCount = filtered.filter(i => getItemState(i.id).status === "pass").length;
    const group = document.createElement("div");
    group.className = "section-group";
    group.innerHTML = `
      <div class="section-header">
        <h2>${escapeHtml(section.title)}</h2>
        <span class="section-count">${passCount}/${filtered.length} đạt</span>
      </div>
    `;

    filtered.forEach(item => {
      const stObj = getItemState(item.id);
      const row = document.createElement("div");
      row.className = `check-item status-${stObj.status}`;

      const tagsHtml = item.sources
        .map(s => `<span class="tag tag-${s}">${sourceLabel(s)}</span>`)
        .join("");

      row.innerHTML = `
        <div>
          <div class="item-title">${escapeHtml(item.title)}</div>
          <div class="item-detail">${escapeHtml(item.detail)}</div>
          <div class="badge-row">${tagsHtml}</div>
          <input class="item-note" type="text" placeholder="Ghi chú sửa ở trang/mục nào trong KHBD của bạn..." value="${escapeHtml(stObj.note || "")}" data-note-id="${item.id}" />
        </div>
        <div class="status-pills">
          <button class="pill-btn ${stObj.status === "pass" ? "active-pass" : ""}" data-id="${item.id}" data-status="pass">Đạt</button>
          <button class="pill-btn ${stObj.status === "fix" ? "active-fix" : ""}" data-id="${item.id}" data-status="fix">Cần sửa</button>
          <button class="pill-btn ${stObj.status === "pending" ? "active-pending" : ""}" data-id="${item.id}" data-status="pending">Chưa rà</button>
        </div>
      `;

      row.querySelectorAll(".pill-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          setItemState(item.id, { status: btn.dataset.status });
        });
      });

      const noteInput = row.querySelector(".item-note");
      noteInput.addEventListener("change", () => {
        state[item.id] = { ...getItemState(item.id), note: noteInput.value };
        saveState();
      });

      group.appendChild(row);
    });

    container.appendChild(group);
  });

  if (!container.innerHTML) {
    container.innerHTML = `<div class="card muted">Không có tiêu chí nào khớp bộ lọc hiện tại.</div>`;
  }

  updateStats();
}

// ==========================================
// CIRCULARS & COMMENTS TABS
// ==========================================
function renderCirculars() {
  const container = document.getElementById("circulars-container");
  container.innerHTML = CIRCULARS_DATA.map(c => `
    <div class="circular-card">
      <div class="badge-row">
        <span class="tag ${c.tagClass}">${escapeHtml(c.status)}</span>
        <span class="circular-date">${escapeHtml(c.date)}</span>
      </div>
      <h4>${escapeHtml(c.badge)}</h4>
      <p class="muted" style="margin: 6px 0 0;">${escapeHtml(c.desc)}</p>
    </div>
  `).join("");
}

function renderComments() {
  const docFilter = document.getElementById("filter-doc").value;
  const q = document.getElementById("search-comments").value.trim().toLowerCase();
  const container = document.getElementById("comments-container");

  const blocks = TA_COMMENTS.filter(g => docFilter === "all" || g.doc === docFilter)
    .map(g => {
      const items = g.items.filter(it => !q || it.toLowerCase().includes(q));
      if (!items.length) return "";
      return `
        <div class="comment-group-card">
          <div class="section-header">
            <h2>${escapeHtml(g.docName)}</h2>
            <span class="section-count">${escapeHtml(g.author)} · ${escapeHtml(g.date)} (${items.length} ý)</span>
          </div>
          ${items.map((it, idx) => `
            <div class="comment-row">
              <div><strong>#${idx + 1}.</strong> ${escapeHtml(it)}</div>
              <span class="comment-meta">${escapeHtml(g.author)}</span>
            </div>
          `).join("")}
        </div>
      `;
    })
    .filter(Boolean);

  container.innerHTML = blocks.join("") || `<div class="card muted">Không tìm thấy góp ý phù hợp.</div>`;
}

// ==========================================
// NAVIGATION & FILTERS
// ==========================================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

["filter-status", "filter-source"].forEach(id => {
  document.getElementById(id).addEventListener("change", renderChecklist);
});
document.getElementById("search-checklist").addEventListener("input", renderChecklist);
document.getElementById("filter-doc").addEventListener("change", renderComments);
document.getElementById("search-comments").addEventListener("input", renderComments);

document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentSevFilter = chip.dataset.sev;
    if (lastScan) renderScanResults(lastScan);
  });
});

// Checklist exports
document.getElementById("btn-export-md").addEventListener("click", async () => {
  let md = `# Báo cáo tự kiểm tra KHBD 1 tiết – Tin học 9 (Bài 4)\n\n`;
  md += `- Học viên: Nguyễn Duy Mạnh (MSV: 745102063)\n`;
  md += `- Bộ sách: Kết nối tri thức với cuộc sống\n\n`;
  CHECKLIST_SECTIONS.forEach(s => {
    md += `## ${s.title}\n`;
    s.items.forEach(it => {
      const st = getItemState(it.id);
      const icon = st.status === "pass" ? "[x]" : st.status === "fix" ? "[!]" : "[ ]";
      md += `- ${icon} ${it.title}${st.note ? ` — _Ghi chú: ${st.note}_` : ""}\n`;
    });
    md += `\n`;
  });
  copyText(md, "Đã copy báo cáo Checklist Markdown!");
});

document.getElementById("btn-export-json").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "khbd-tin9-bai4-check.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("btn-print").addEventListener("click", () => window.print());
document.getElementById("btn-print-scan").addEventListener("click", () => window.print());

document.getElementById("btn-reset").addEventListener("click", () => {
  if (confirm("Đặt lại toàn bộ trạng thái và ghi chú checklist?")) {
    state = {};
    saveState();
    renderChecklist();
  }
});

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    alert(successMsg);
  } catch {
    prompt("Copy nội dung dưới đây:", text);
  }
}

// ==========================================
// FILE UPLOAD & DRAG-DROP (.docx / .txt)
// ==========================================
const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("docx-input");

dropZone.addEventListener("click", (e) => {
  if (e.target.closest("button") || e.target.closest("label")) return;
  fileInput.click();
});
dropZone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fileInput.click();
  }
});

["dragenter", "dragover"].forEach(evt => {
  dropZone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });
});
["dragleave", "drop"].forEach(evt => {
  dropZone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
  });
});
dropZone.addEventListener("drop", (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (file) handleUploadedFile(file);
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (file) handleUploadedFile(file);
});

async function handleUploadedFile(file) {
  document.getElementById("loaded-file-name").innerHTML = `Đang kiểm tra: <strong>${escapeHtml(file.name)}</strong> (${(file.size / 1024).toFixed(1)} KB)...`;

  const meta = {
    fileName: file.name,
    isDocx: file.name.toLowerCase().endsWith(".docx"),
    mediaCount: 0,
    tableCount: 0,
    linkCount: 0,
    existingComments: [],
    wordCount: 0
  };

  let text = "";

  if (meta.isDocx) {
    if (typeof JSZip === "undefined") {
      alert("Chưa tải xong thư viện đọc .docx. Hãy kiểm tra kết nối mạng hoặc dán văn bản ở mục bên dưới.");
      return;
    }
    try {
      const buf = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(buf);
      const docXml = await zip.file("word/document.xml")?.async("string");
      if (!docXml) {
        alert("Tệp .docx không hợp lệ (thiếu word/document.xml).");
        return;
      }

      const parser = new DOMParser();
      const xml = parser.parseFromString(docXml, "application/xml");

      // Tables
      meta.tableCount = xml.getElementsByTagName("w:tbl").length;

      // Media images
      meta.mediaCount = Object.keys(zip.files).filter(k => k.startsWith("word/media/") && !zip.files[k].dir).length;

      // Hyperlinks
      const relsXml = await zip.file("word/_rels/document.xml.rels")?.async("string");
      if (relsXml) {
        const rXml = parser.parseFromString(relsXml, "application/xml");
        const rels = Array.from(rXml.getElementsByTagName("Relationship"));
        meta.linkCount = rels.filter(r => (r.getAttribute("TargetMode") || "").toLowerCase() === "external" || /^https?:/i.test(r.getAttribute("Target") || "")).length;
      }

      // Existing Word comments
      const commentsXml = await zip.file("word/comments.xml")?.async("string");
      if (commentsXml) {
        const cXml = parser.parseFromString(commentsXml, "application/xml");
        meta.existingComments = Array.from(cXml.getElementsByTagName("w:comment")).map(c => ({
          author: c.getAttribute("w:author") || "Người nhận xét",
          date: (c.getAttribute("w:date") || "").slice(0, 10),
          text: (c.textContent || "").trim()
        })).filter(c => c.text);
      }

      // Extract paragraphs preserving line breaks
      const paragraphs = Array.from(xml.getElementsByTagName("w:p"));
      text = paragraphs.map(p => p.textContent).join("\n").replace(/\n{3,}/g, "\n\n").trim();
    } catch (err) {
      alert("Không đọc được tệp .docx: " + err.message);
      return;
    }
  } else {
    text = await file.text();
  }

  meta.wordCount = text.split(/\s+/).filter(Boolean).length;
  meta.linkCount += (text.match(/https?:\/\/[^\s)]+/gi) || []).length;

  document.getElementById("khbd-text").value = text;
  document.getElementById("loaded-file-name").innerHTML = `✅ Đã kiểm tra: <strong>${escapeHtml(file.name)}</strong> (${meta.wordCount.toLocaleString("vi-VN")} từ)`;
  runScan(meta);
}

document.getElementById("btn-load-sample").addEventListener("click", () => {
  document.getElementById("khbd-text").value = SAMPLE_KHBD;
  document.getElementById("loaded-file-name").innerHTML = `✨ Đang kiểm tra: <strong>Văn bản mẫu chứa lỗi thường gặp</strong>`;
  runScan({
    fileName: "mau-loi-khbd-bai4.txt",
    isDocx: false,
    mediaCount: 0,
    tableCount: 0,
    linkCount: 0,
    existingComments: [],
    wordCount: SAMPLE_KHBD.split(/\s+/).filter(Boolean).length
  });
});

document.getElementById("btn-run-scan").addEventListener("click", () => {
  const raw = document.getElementById("khbd-text").value;
  if (!raw.trim()) {
    alert("Vui lòng dán nội dung KHBD hoặc tải tệp .docx trước khi kiểm tra.");
    return;
  }
  runScan({
    fileName: "noi-dung-dan-truc-tiep.txt",
    isDocx: false,
    mediaCount: 0,
    tableCount: 0,
    linkCount: (raw.match(/https?:\/\/[^\s)]+/gi) || []).length,
    existingComments: [],
    wordCount: raw.split(/\s+/).filter(Boolean).length
  });
});

// ==========================================
// DEEP AUTO-GRADING ENGINE
// ==========================================
function runScan(meta) {
  const raw = document.getElementById("khbd-text").value;
  const lower = raw.toLowerCase();
  const findings = [];

  const add = (group, level, weight, title, snippet = "", checkId = null) => {
    findings.push({ group, level, weight, title, snippet, checkId });
  };

  // --- GROUP A: THÔNG TIN CHUNG ---
  if (/kết\s+nối\s+tri\s+thức\s+và\s+cuộc\s+sống/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "error", 6,
      "Sai tên bộ sách (lỗi TA Na Nguyễn từng bắt)",
      "Tìm thấy “Kết nối tri thức VÀ cuộc sống” → sửa thành “Kết nối tri thức VỚI cuộc sống”.", "h1");
  } else if (/kết\s+nối\s+tri\s+thức\s+với\s+cuộc\s+sống/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 6,
      "Tên bộ sách đúng chuẩn: “Kết nối tri thức với cuộc sống”", "", "h1");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 4,
      "Chưa thấy dòng ghi tên bộ sách",
      "Thêm dòng: Bộ sách: Kết nối tri thức với cuộc sống.", "h1");
  }

  if (/chủ\s+đề\s+3/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 4,
      "Đúng số Chủ đề trong SGK Tin học 9 KNTT (Chủ đề 3)", "", "h2");
  } else if (/chủ\s+đề\s+d\b/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "warning", 4,
      "Ghi “Chủ đề D” thay vì “Chủ đề 3” của SGK KNTT",
      "TA Tuần 8 nhắc: theo sách KNTT lớp 9 là Chủ đề 3 (CT 2018 mới kí hiệu là Chủ đề D).", "h2");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 4,
      "Chưa thấy tên Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số", "", "h2");
  }

  if (/bài\s*4[\s.:–-]+một\s+số\s+vấn\s+đề\s+pháp\s+l[íi]/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 3, "Đúng tên Bài 4 Tin học 9", "", "h3");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 3,
      "Chưa thấy đúng tên “Bài 4. Một số vấn đề pháp lí về sử dụng dịch vụ Internet”", "", "h3");
  }

  if (/1\s*tiết/i.test(raw) || /45\s*phút/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 3, "Đã ghi rõ thời lượng 1 tiết / 45 phút", "", "h3");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 3,
      "Chưa ghi rõ thời lượng 1 tiết (45 phút)",
      "Nếu dùng bài gốc 2 tiết mà nộp 1 tiết, hãy ghi rõ “Tiết 1/2 (45 phút)”.", "h3");
  }

  // --- GROUP B: MỤC I – MỤC TIÊU ---
  const objMatch = raw.match(/i\.\s*mục\s*tiêu[\s\S]*?(?=ii\.\s*thiết\s*bị|$)/i);
  if (objMatch) {
    const objText = objMatch[0];
    const objLower = objText.toLowerCase();
    add("B. Mục I – Mục tiêu", "ok", 4, "Có đầy đủ Mục I. Mục tiêu", "", "o1");

    const vague = ["nắm được", "hiểu được", "biết được"].filter(v => objLower.includes(v));
    if (vague.length) {
      add("B. Mục I – Mục tiêu", "error", 8,
        `Mục tiêu còn dùng động từ mơ hồ: ${vague.join(", ")}`,
        "Theo NHỮNG LƯU Ý KHI LÀM KHBD.docx: mục Kiến thức bỏ hẳn động từ; mục Năng lực đổi sang động từ đo được (trình bày được, nêu được, phân biệt được...).", "o1");
    } else {
      add("B. Mục I – Mục tiêu", "ok", 8,
        "Mục tiêu không dính động từ mơ hồ (“nắm được / hiểu được / biết được”)", "", "o1");
    }

    // Check 3 YCCĐ keywords
    const yccdHits = [
      { ok: /tác\s*động\s*tiêu\s*cực/.test(objLower), name: "tác động tiêu cực của công nghệ số" },
      { ok: /(luật\s*công\s*nghệ\s*thông\s*tin|luật\s*cntt|nghị\s*định)/.test(objLower), name: "Luật CNTT / nghị định dịch vụ Internet" },
      { ok: /(vi\s*phạm\s*pháp\s*luật|trái\s*đạo\s*đức|thiếu\s*văn\s*ho[áa])/.test(objLower), name: "hành vi vi phạm pháp luật, trái đạo đức, thiếu văn hoá" }
    ];
    const missingYccd = yccdHits.filter(x => !x.ok).map(x => x.name);
    if (!missingYccd.length) {
      add("B. Mục I – Mục tiêu", "ok", 6,
        "Bao phủ đủ 3 YCCĐ của Bài 4 theo CT GDPT 2018 (tr. 37)", "", "o2");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 6,
        `Có thể thiếu YCCĐ CT GDPT 2018: ${missingYccd.join("; ")}`,
        "Đối chiếu nguyên văn 3 YCCĐ ở tab Khung Gợi Ý Bài 4.", "o2");
    }

    // NLa-NLe
    if (/nl[a-e]\b/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 5,
        "Có khai báo mã năng lực Tin học (NLa–NLe)", "", "o3");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 5,
        "Chưa khai báo mã thành phần năng lực Tin học (gợi ý: NLb)",
        "Bài 4 chủ yếu phát triển NLb – Ứng xử phù hợp trong môi trường số.", "o3");
    }

    // NLS TT 02/2025
    if (/(2\.5\.tc2a|2\.5\.tc2b|3\.3\.tc2a|02\/2025|3456)/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 6,
        "Có đối chiếu Năng lực số chuẩn TT 02/2025 / CV 3456", "", "o4");
    } else if (/năng\s*lực\s*số/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "error", 6,
        "Có mục Năng lực số nhưng chưa thấy mã chỉ báo TT 02/2025 / CV 3456",
        "TA Na Nguyễn: “Sai NL số, phải đối chiếu TT 02/2025”. Mã chuẩn Bài 4 lớp 9: 2.5.TC2a, 2.5.TC2b, 3.3.TC2a.", "o4");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 6,
        "Chưa bổ sung Năng lực số theo TT 02/2025 & CV 3456 (gợi ý: 2.5.TC2a, 2.5.TC2b, 3.3.TC2a)", "", "o4");
    }

    if (/năng\s*lực\s*chung|giao\s*tiếp\s*và\s*hợp\s*tác|giải\s*quyết\s*vấn\s*đề/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 3, "Có mục Năng lực chung", "", "o5");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 3, "Chưa thấy mục Năng lực chung gắn với bài học", "", "o5");
    }

    if (/phẩm\s*chất/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 3, "Có mục Phẩm chất", "", "o6");
    } else {
      add("B. Mục I – Mục tiêu", "error", 3, "Thiếu mục 3. Về phẩm chất", "", "o6");
    }
  } else {
    add("B. Mục I – Mục tiêu", "error", 20, "Thiếu hẳn mục I. MỤC TIÊU (sai khung CV 5512)", "", "o1");
  }

  // --- GROUP C: MỤC II – THIẾT BỊ & HỌC LIỆU ---
  const matMatch = raw.match(/ii\.\s*thiết\s*bị[\s\S]*?(?=iii\.\s*tiến\s*trình|$)/i);
  const procMatch = raw.match(/iii\.\s*tiến\s*trình[\s\S]*?(?=iv\.\s*phụ\s*lục|$)/i);
  const procText = procMatch ? procMatch[0] : "";

  if (matMatch) {
    const matText = matMatch[0];
    add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 4, "Có mục II. Thiết bị dạy học và học liệu", "", "m1");

    if (/nghiên\s+cứu\s+nội\s+dung/i.test(matText)) {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "error", 5,
        "Dùng động từ “Nghiên cứu nội dung” trong mục Học liệu",
        "TA Na Nguyễn (Tuần 13): Không dùng động từ ở đây, chỉ liệt kê thiết bị & học liệu.", "m3");
    }

    // Cross-check Mục III vs Mục II
    const checks1to1 = [
      { procRe: /giấy\s*a0/i, matRe: /giấy\s*a0/i, label: "giấy A0" },
      { procRe: /giấy\s*a4/i, matRe: /giấy\s*a4/i, label: "giấy A4" },
      { procRe: /bút\s*dạ/i, matRe: /bút\s*dạ/i, label: "bút dạ" },
      { procRe: /(phiếu\s*học\s*tập|pht)/i, matRe: /(phiếu\s*học\s*tập|pht|phụ\s*lục)/i, label: "Phiếu học tập" }
    ];
    const missingItems = checks1to1.filter(c => c.procRe.test(procText) && !c.matRe.test(matText)).map(c => c.label);
    if (missingItems.length) {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "error", 6,
        `Mục III có dùng nhưng Mục II CHƯA khai báo: ${missingItems.join(", ")}`,
        "Lỗi đúng như TA Na Nguyễn bắt ở Tuần 13 (“Chưa có giấy A0/A4, bút dạ mặc dù có yêu cầu HS trình bày trên giấy”).", "m1");
    } else {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 6,
        "Không phát hiện lệch học liệu (A0/A4/bút dạ/PHT) giữa Mục II và Mục III", "", "m1");
    }

    if (meta.linkCount > 0) {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 4,
        `Tìm thấy ${meta.linkCount} đường dẫn (link slide / học liệu / video) trong bài`, "", "m2");
    } else {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "warning", 4,
        "Không thấy link slide / học liệu số đính kèm",
        "TA Tuần 13: “Không thấy link slide…”. Nên gắn link Google Slides / Canva / Drive (nhớ mở quyền xem).", "m2");
    }

    if (meta.isDocx) {
      if (meta.mediaCount > 0) {
        add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 4,
          `Tệp .docx có ${meta.mediaCount} hình ảnh/tư liệu trực quan nhúng sẵn`, "", "m4");
      } else {
        add("C. Mục II – Thiết bị dạy học & Học liệu", "warning", 4,
          "Tệp .docx chưa có ảnh minh họa trực quan nào",
          "TA Tuần 13 khuyên nên chèn ảnh chụp màn hình mô phỏng tin giả, bình luận xúc phạm, lừa đảo... thay vì chỉ viết văn bản.", "m4");
      }
    }
  } else {
    add("C. Mục II – Thiết bị dạy học & Học liệu", "error", 10, "Thiếu hẳn mục II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU", "", "m1");
  }

  // --- GROUP D: MỤC III – TIẾN TRÌNH DẠY HỌC ---
  if (procMatch) {
    const acts = [
      { re: /khởi\s*động|mở\s*đầu/i, name: "HĐ 1: Khởi động" },
      { re: /hình\s*thành\s*kiến\s*thức/i, name: "HĐ 2: Hình thành kiến thức" },
      { re: /luyện\s*tập/i, name: "HĐ 3: Luyện tập" },
      { re: /vận\s*dụng/i, name: "HĐ 4: Vận dụng" }
    ];
    const missActs = acts.filter(a => !a.re.test(procText)).map(a => a.name);
    if (!missActs.length) {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "ok", 6, "Có đủ 4 hoạt động theo khung CV 5512", "", "p2");
    } else {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "error", 6, `Thiếu hoạt động: ${missActs.join(", ")}`, "", "p2");
    }

    const missingSteps = [1, 2, 3, 4].filter(n => !new RegExp(`bước\\s*${n}\\b`, "i").test(procText));
    if (!missingSteps.length) {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "ok", 5, "Trình bày đủ Bước 1–4 trong tổ chức thực hiện", "", "p6");
    } else {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "warning", 5, `Thiếu nhãn bước: Bước ${missingSteps.join(", ")}`, "", "p6");
    }

    const actTimes = [...procText.matchAll(/(?:^|\n)\s*(?:[1-4]\.\s*)?(?:hoạt\s*động|hđ)\s*(?:[1-4]|khởi\s*động|hình\s*thành|luyện\s*tập|vận\s*dụng)[^\n]{0,70}?\((\d{1,2})\s*(?:phút|p|')\)/gi)].map(m => Number(m[1]));
    if (actTimes.length) {
      const sum = actTimes.reduce((a, b) => a + b, 0);
      if (sum === 45) {
        add("D. Mục III – Tiến trình dạy học (45 phút)", "ok", 8, `Tổng thời lượng các hoạt động chính = 45 phút (${actTimes.join(" + ")})`, "", "p1");
      } else {
        add("D. Mục III – Tiến trình dạy học (45 phút)", "warning", 8,
          `Tổng số phút ở tiêu đề hoạt động = ${sum} phút (khác 45 phút cho 1 tiết)`,
          `Các mốc đọc được: ${actTimes.join(" + ")} phút. Kiểm tra lại để đảm bảo không cộng trùng hoạt động con hoặc vượt quá 1 tiết.`, "p1");
      }
    } else {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "warning", 8,
        "Chưa ghi rõ số phút dạng “(X phút)” ở đầu mỗi hoạt động",
        "TA yêu cầu ghi rõ thời lượng cho cả hoạt động lẫn từng bước.", "p1");
    }

    if (/dự\s*kiến\s*(câu\s*)?trả\s*lời/i.test(procText) && /xử\s*l[íy]\s*của\s*g(iáo\s*)?v(iên)?/i.test(procText)) {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "ok", 4,
        "Có bảng Dự kiến câu trả lời của HS & Xử lý của GV", "", "p5");
    } else {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "warning", 4,
        "Chưa thấy đầy đủ cặp mục “Dự kiến câu trả lời” và “Xử lý của GV”",
        "Theo hướng dẫn HNUE, phần Sản phẩm nên lập bảng gồm phương án HS trả lời đúng, trả lời sai và cách xử lí của GV.", "p5");
    }

    if (/\bnhóm\s+(10|11|12)\b/i.test(procText)) {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "warning", 4,
        "Phát hiện nhóm đông (10–12 HS)",
        "TA Tuần 13 nhắc: nhóm đông + nhiệm vụ đơn giản dễ ỷ lại; HĐ Luyện tập nên làm cá nhân hoặc cặp đôi.", "p7");
    }

    if (/giấy\s*nháp/i.test(procText)) {
      add("D. Mục III – Tiến trình dạy học (45 phút)", "warning", 3,
        "Có yêu cầu ghi sản phẩm trên “giấy nháp”",
        "TA Tuần 13: Sản phẩm ghi giấy nháp khó trình bày/đánh giá → nên đổi sang Phiếu học tập.", "p5");
    }
  } else {
    add("D. Mục III – Tiến trình dạy học (45 phút)", "error", 20, "Thiếu hẳn mục III. TIẾN TRÌNH DẠY HỌC", "", "p1");
  }

  // --- GROUP E: PHỤ LỤC, RUBRIC, TRẮC NGHIỆM & CHÍNH TẢ ---
  const appMatch = raw.match(/iv\.\s*phụ\s*lục[\s\S]*$/i);
  if (appMatch) {
    const appText = appMatch[0];
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 4, "Có mục IV. Phụ lục", "", "a1");

    const usedPht = new Set([...procText.matchAll(/phiếu\s*(?:học\s*tập|pht)\s*(?:số\s*)?0?(\d+)/gi)].map(m => Number(m[1])));
    const definedPht = new Set([...appText.matchAll(/phiếu\s*(?:học\s*tập|pht)\s*(?:số\s*)?0?(\d+)/gi)].map(m => Number(m[1])));
    const missingPht = [...usedPht].filter(n => !definedPht.has(n));
    if (missingPht.length) {
      add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "error", 6,
        `Mục III gọi Phiếu học tập số ${missingPht.join(", ")} nhưng Mục IV không thấy`, "", "a1");
    } else if (usedPht.size) {
      add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 6,
        `Khớp số lượng Phiếu học tập đã gọi (số ${[...usedPht].sort().join(", ")})`, "", "a1");
    }

    if (/rubric|phiếu\s*đánh\s*giá/i.test(appText)) {
      if (/(dùng\s*(ở|cho)|sử\s*dụng\s*(ở|cho))\s*(hđ|hoạt\s*động)/i.test(appText)) {
        add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 4,
          "Rubric / Phiếu đánh giá đã ghi rõ dùng cho hoạt động nào", "", "a2");
      } else {
        add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "warning", 4,
          "Rubric / Phiếu đánh giá chưa ghi rõ sử dụng ở hoạt động nào",
          "Lỗi TA Na Nguyễn bắt ở Tuần 13.", "a2");
      }
    }
  } else {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "warning", 6,
      "Chưa thấy mục IV. Phụ lục (Phiếu học tập / Rubric đánh giá)", "", "a1");
  }

  // Typos
  const typos = [
    { re: /\btrang\s+wed\b|\bwed\b/i, msg: "Lỗi chính tả “wed” → sửa thành “web”." },
    { re: /\bdơ\s+tay\b/i, msg: "Lỗi chính tả “dơ tay” → sửa thành “giơ tay”." },
    { re: /\bphóng\s+ngừa\b/i, msg: "Lỗi chính tả “phóng ngừa” → sửa thành “phòng ngừa”." },
    { re: /\bbắt\s+trên\s+mạng\b/i, msg: "Thiếu chữ: “bắt trên mạng” → sửa thành “bắt nạt trên mạng”." }
  ];
  const hitTypos = typos.filter(t => t.re.test(raw));
  if (!hitTypos.length) {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 4,
      "Không phát hiện lỗi chính tả quen thuộc (wed / dơ tay / phóng ngừa / bắt trên mạng)", "", "a4");
  } else {
    hitTypos.forEach(t => add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "error", 3, t.msg, "", "a4"));
  }

  // Multiple choice longest option
  const mcBlocks = raw.match(/câu\s*\d+[\s\S]*?a\.[\s\S]*?b\.[\s\S]*?c\.[\s\S]*?d\.[^\n]*/gi) || [];
  let mcIssues = 0;
  mcBlocks.forEach((blk, idx) => {
    const opts = ["A", "B", "C", "D"].map(letter => {
      const m = blk.match(new RegExp(`${letter}\\.\\s*([^\\n]+)`, "i"));
      return m ? m[1].trim() : "";
    });
    const lens = opts.map(o => o.length);
    const sorted = [...lens].sort((a, b) => b - a);
    if (sorted[0] > 40 && sorted[0] > sorted[1] * 2.1) {
      mcIssues++;
      const winner = ["A", "B", "C", "D"][lens.indexOf(Math.max(...lens))];
      add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "warning", 3,
        `Câu trắc nghiệm #${idx + 1}: Phương án ${winner} dài vượt trội so với các phương án nhiễu`,
        "Nên cân bằng độ dài 4 phương án để tránh lộ đáp án đúng.", "a3");
    }
  });
  if (mcBlocks.length && mcIssues === 0) {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 3,
      `Đã quét ${mcBlocks.length} câu trắc nghiệm: độ dài các phương án tương đối cân đối`, "", "a3");
  }

  // Compute score (0–100)
  let totalW = 0, earnedW = 0;
  findings.forEach(f => {
    totalW += f.weight;
    if (f.level === "ok") earnedW += f.weight;
    else if (f.level === "warning") earnedW += f.weight * 0.5;
  });
  const score = totalW ? Math.round((earnedW / totalW) * 100) : 0;

  lastScan = { meta, findings, score };
  currentSevFilter = "all";
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c.dataset.sev === "all"));
  renderScanResults(lastScan);
}

function renderScanResults(scan) {
  const { meta, findings, score } = scan;
  const errs = findings.filter(f => f.level === "error").length;
  const warns = findings.filter(f => f.level === "warning").length;
  const oks = findings.filter(f => f.level === "ok").length;

  const banner = document.getElementById("score-banner");
  banner.classList.remove("grade-good", "grade-mid", "grade-low");
  let gradeText = "";
  if (score >= 85 && errs === 0) {
    banner.classList.add("grade-good");
    gradeText = "Rất tốt – Sẵn sàng nộp (nên rà lại cảnh báo nhỏ nếu có)";
  } else if (score >= 65) {
    banner.classList.add("grade-mid");
    gradeText = "Khá – Cần sửa thêm các lỗi đỏ trước khi nộp";
  } else {
    banner.classList.add("grade-low");
    gradeText = "Cần chỉnh sửa nhiều – Bổ sung theo các mục đỏ bên dưới";
  }

  document.getElementById("score-value").textContent = score;
  document.getElementById("score-grade").textContent = gradeText;
  document.getElementById("scan-summary-badges").innerHTML = `
    <span class="tag tag-err">❌ ${errs} lỗi cần sửa</span>
    <span class="tag tag-warn">⚠️ ${warns} cảnh báo</span>
    <span class="tag tag-ok">✅ ${oks} đạt</span>
  `;

  document.getElementById("file-meta-row").innerHTML = `
    <span>📄 ${escapeHtml(meta.fileName)}</span>
    <span>📝 ${meta.wordCount.toLocaleString("vi-VN")} từ</span>
    ${meta.isDocx ? `<span>📊 ${meta.tableCount} bảng</span><span>🖼️ ${meta.mediaCount} ảnh nhúng</span><span>🔗 ${meta.linkCount} liên kết</span><span>💬 ${meta.existingComments.length} cmt Word</span>` : `<span>🔗 ${meta.linkCount} liên kết</span>`}
  `;

  // Group findings
  const shown = findings.filter(f => currentSevFilter === "all" || f.level === currentSevFilter);
  document.getElementById("filtered-count").textContent = `Hiển thị ${shown.length}/${findings.length} mục kiểm tra`;

  const groupsMap = new Map();
  shown.forEach(f => {
    if (!groupsMap.has(f.group)) groupsMap.set(f.group, []);
    groupsMap.get(f.group).push(f);
  });

  const groupsEl = document.getElementById("scan-groups");
  if (!shown.length) {
    groupsEl.innerHTML = `<div class="card muted">Không có mục nào ở bộ lọc này.</div>`;
  } else {
    groupsEl.innerHTML = [...groupsMap.entries()].map(([gName, list]) => `
      <div class="section-group">
        <div class="section-header">
          <h2>${escapeHtml(gName)}</h2>
          <span class="section-count">${list.filter(i => i.level === "ok").length}/${list.length} đạt</span>
        </div>
        ${list.map(f => `
          <div class="finding ${f.level}">
            <div class="finding-title">
              ${f.level === "error" ? "❌" : f.level === "warning" ? "⚠️" : "✅"} ${escapeHtml(f.title)}
            </div>
            ${f.snippet ? `<div class="finding-snippet">${escapeHtml(f.snippet)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `).join("");
  }

  // Show existing Word comments if any
  const cBox = document.getElementById("existing-comments-box");
  if (meta.existingComments && meta.existingComments.length) {
    cBox.classList.remove("hidden");
    document.getElementById("existing-comments-list").innerHTML = meta.existingComments.map((c, i) => `
      <div class="comment-row">
        <div><strong>#${i + 1}.</strong> ${escapeHtml(c.text)}</div>
        <span class="comment-meta">${escapeHtml(c.author)} · ${escapeHtml(c.date)}</span>
      </div>
    `).join("");
  } else {
    cBox.classList.add("hidden");
  }

  document.getElementById("scan-results").classList.remove("hidden");
}

// Sync scan results into Checklist tab
document.getElementById("btn-sync-checklist").addEventListener("click", () => {
  if (!lastScan) return;
  let updated = 0;
  lastScan.findings.forEach(f => {
    if (!f.checkId) return;
    const mapped = f.level === "ok" ? "pass" : "fix";
    const cur = getItemState(f.checkId);
    // Keep "fix" if any rule mapped to same checkId fails
    const status = cur.status === "fix" && updated > 0 && mapped === "pass" ? "fix" : mapped;
    state[f.checkId] = {
      status,
      note: f.level === "ok" ? cur.note : (f.title + (f.snippet ? ` — ${f.snippet}` : ""))
    };
    updated++;
  });
  saveState();
  renderChecklist();
  alert(`Đã đồng bộ ${updated} kết quả tự động sang tab Checklist Chi Tiết!`);
});

document.getElementById("btn-export-scan-md").addEventListener("click", () => {
  if (!lastScan) return;
  let md = `# Kết quả chấm tự động KHBD: ${lastScan.meta.fileName}\n\n`;
  md += `- Điểm ước tính: **${lastScan.score}/100**\n\n`;
  lastScan.findings.forEach(f => {
    const icon = f.level === "ok" ? "[x]" : f.level === "error" ? "[!]" : "[~]";
    md += `- ${icon} **${f.group}** — ${f.title}${f.snippet ? `: _${f.snippet}_` : ""}\n`;
  });
  copyText(md, "Đã copy báo cáo chấm lỗi (Markdown)!");
});

// Init
renderChecklist();
renderCirculars();
renderComments();
