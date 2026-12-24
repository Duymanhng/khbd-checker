const STORAGE_KEY = "khbd_tin9_bai4_checker_v1";
const CFG_KEY = "khbd_multi_grade_cfg_v1";

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function loadCfg() {
  try {
    return JSON.parse(localStorage.getItem(CFG_KEY)) || {
      grade: "9",
      periods: 1,
      orient: "ICT",
      lessonId: "b4"
    };
  } catch {
    return { grade: "9", periods: 1, orient: "ICT", lessonId: "b4" };
  }
}

let state = loadState();
let cfg = loadCfg();
let lastScan = null;
let currentSevFilter = "all";

function saveCfg() {
  localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
}

function getProfile() {
  return GRADE_PROFILES[cfg.grade] || GRADE_PROFILES["9"];
}

function getLesson() {
  const prof = getProfile();
  return prof.lessons.find(l => l.id === cfg.lessonId) || prof.lessons[0];
}

function targetMinutes() {
  return Number(cfg.periods) * 45;
}

function syncHeaderAndConfigUI() {
  const prof = getProfile();
  const lesson = getLesson();
  const mins = targetMinutes();
  const isThpt = Number(cfg.grade) >= 10;

  document.getElementById("cfg-grade").value = cfg.grade;
  document.getElementById("cfg-periods").value = String(cfg.periods);
  document.getElementById("cfg-orient").value = cfg.orient;
  document.getElementById("cfg-orient-wrap").classList.toggle("hidden", !isThpt);

  const lessonSel = document.getElementById("cfg-lesson");
  lessonSel.innerHTML = prof.lessons.map(l =>
    `<option value="${escapeHtml(l.id)}">${escapeHtml(l.name)}</option>`
  ).join("");
  lessonSel.value = lesson.id;

  document.getElementById("brand-badge").textContent = `KHBD ${cfg.grade}`;
  const orientText = isThpt ? ` · Định hướng: ${cfg.orient === "ICT" ? "Tin học ứng dụng" : cfg.orient === "CS" ? "Khoa học máy tính" : "Cốt lõi"}` : "";
  document.getElementById("header-subtitle").innerHTML =
    `${escapeHtml(lesson.topic)} · <strong>${escapeHtml(lesson.name)}</strong> · Bộ sách <em>Kết nối tri thức với cuộc sống</em>`;
  document.getElementById("student-meta").textContent =
    `MSV: 745102063 · Lớp ${cfg.grade} · ${cfg.periods} tiết (${mins} phút)${orientText}`;

  const bpBtn = document.getElementById("tab-btn-blueprint");
  if (bpBtn) bpBtn.textContent = `🧭 Khung Gợi Ý Lớp ${cfg.grade} (${mins}')`;

  renderBlueprintDynamic();
}

function renderBlueprintDynamic() {
  const prof = getProfile();
  const lesson = getLesson();
  const mins = targetMinutes();
  const isThpt = Number(cfg.grade) >= 10;
  const tab = document.getElementById("tab-blueprint");
  if (!tab) return;

  const yccdHtml = lesson.yccd.length
    ? `<ul class="clean-list">${lesson.yccd.map(y => `<li>${escapeHtml(y.text)}</li>`).join("")}</ul>`
    : `<p class="muted">Đang ở chế độ <strong>Kiểm tra chung Lớp ${cfg.grade}</strong>. Khi kiểm tra một bài cụ thể, hãy đối chiếu YCCĐ nguyên văn trong <em>Thông tư 32/2018/TT-BGDĐT</em> (môn Tin học, Lớp ${cfg.grade}).</p>`;

  const nlsBadges = lesson.nlsCodes.map(c => `<span class="tag tag-nls">${escapeHtml(c)}</span>`).join(" ");

  const pacingRows = Number(cfg.periods) === 1
    ? `
      <tr><td><strong>HĐ 1: Khởi động</strong></td><td>5 phút (1'+1'+2'+1')</td><td>Cá nhân / ảnh tình huống ngắn gọn</td><td>Slide tình huống; bảng Dự kiến trả lời &amp; Xử lí GV</td></tr>
      <tr><td><strong>HĐ 2: Hình thành kiến thức</strong></td><td>25 phút (chia HĐ 2.1, 2.2)</td><td>Nhóm 4 / cặp đôi + PHT trực quan</td><td>Phiếu học tập số 1–2 (Phụ lục)</td></tr>
      <tr><td><strong>HĐ 3: Luyện tập</strong></td><td>10 phút (1'+4'+3'+2')</td><td>Cá nhân (tránh ỷ lại nhóm đông)</td><td>Bài tập / trắc nghiệm chuẩn câu dẫn</td></tr>
      <tr><td><strong>HĐ 4: Vận dụng</strong></td><td>5 phút giao việc (làm ở nhà)</td><td>Dự án nhỏ cá nhân / cặp đôi</td><td>Rubric đánh giá tổng 10đ khớp thang điểm</td></tr>
    `
    : Number(cfg.periods) === 2
    ? `
      <tr><td><strong>HĐ 1: Khởi động</strong></td><td>5 phút (1'+1'+2'+1')</td><td>Cá nhân trả lời câu hỏi tình huống ngắn</td><td>Slide; bảng Dự kiến trả lời &amp; Xử lí GV</td></tr>
      <tr><td><strong>HĐ 2.1: Hình thành kiến thức (Tiết 1)</strong></td><td>20 phút</td><td>Nhóm 4 phân tích tình huống trực quan</td><td>Phiếu học tập số 1</td></tr>
      <tr><td><strong>HĐ 2.2: Hình thành kiến thức (Tiết 1–2)</strong></td><td>25 phút</td><td>Nhóm / thực hành minh họa trên máy</td><td>Phiếu học tập số 2 / sản phẩm thực hành</td></tr>
      <tr><td><strong>HĐ 3: Luyện tập (Tiết 2)</strong></td><td>20 phút</td><td>Cá nhân hoặc cặp đôi (đánh giá từng HS)</td><td>Phiếu trả lời / bài luyện tập</td></tr>
      <tr><td><strong>HĐ 4: Vận dụng (Tiết 2)</strong></td><td>20 phút (hoặc giao về nhà)</td><td>Dự án nhóm nhỏ + đánh giá đồng đẳng</td><td>Rubric tổng 10đ ghi rõ dùng cho HĐ 4</td></tr>
    `
    : `
      <tr><td><strong>HĐ 1: Khởi động</strong></td><td>10 phút</td><td>Tình huống thực tiễn gợi vấn đề</td><td>Slide / ảnh trực quan</td></tr>
      <tr><td><strong>HĐ 2: Hình thành kiến thức</strong></td><td>65 phút (chia 2–3 HĐ nhỏ)</td><td>Kết hợp lí thuyết &amp; thực hành</td><td>PHT 1–3, sản phẩm nhóm/cá nhân</td></tr>
      <tr><td><strong>HĐ 3: Luyện tập</strong></td><td>35 phút</td><td>Cá nhân / cặp đôi + chữa bài</td><td>Phiếu bài tập / bài thực hành</td></tr>
      <tr><td><strong>HĐ 4: Vận dụng</strong></td><td>25 phút</td><td>Dự án nhỏ &amp; đánh giá Rubric</td><td>Rubric tổng 10đ khớp thang điểm</td></tr>
    `;

  tab.innerHTML = `
    <div class="card">
      <h2>Khung Gợi Ý KHBD – ${escapeHtml(prof.label)} (${cfg.periods} tiết = ${mins} phút)</h2>
      <div class="meta-grid">
        <div><strong>Môn học / Lớp:</strong> Tin học – Lớp ${cfg.grade}</div>
        <div><strong>Bộ sách:</strong> Kết nối tri thức với cuộc sống</div>
        <div><strong>Chủ đề:</strong> ${escapeHtml(lesson.topic)}</div>
        <div><strong>Bài học:</strong> ${escapeHtml(lesson.name)}</div>
        <div><strong>Thời lượng:</strong> ${cfg.periods} tiết (${mins} phút)</div>
        <div><strong>Mức Năng lực số:</strong> ${escapeHtml(prof.levelLabel)}</div>
        ${isThpt ? `<div><strong>Định hướng:</strong> ${cfg.orient === "ICT" ? "Tin học ứng dụng (ICT)" : cfg.orient === "CS" ? "Khoa học máy tính (CS)" : "Cốt lõi"}</div>` : ""}
      </div>
    </div>

    <div class="card">
      <h3>1. Yêu cầu cần đạt (Thông tư 32/2018/TT-BGDĐT)</h3>
      ${yccdHtml}
    </div>

    <div class="card">
      <h3>2. Gợi ý khai báo Năng lực Tin học &amp; Năng lực số (TT 02/2025 &amp; CV 3456)</h3>
      <p><strong>Năng lực Tin học gợi ý:</strong> ${escapeHtml(lesson.nlHint)}</p>
      <p><strong>Mã chỉ báo Năng lực số gợi ý (mức <code>${prof.level}</code>):</strong> ${nlsBadges}</p>
      <p class="small-note">Lưu ý của trợ giảng Na Nguyễn: <em>“Sai NL số, phải đối chiếu với TT 02/2025. Nếu chưa biết viết thì không cần thêm vào.”</em></p>
    </div>

    <div class="card">
      <h3>3. Gợi ý phân bổ thời gian (${cfg.periods} tiết = ${mins} phút) – đủ 4 hoạt động CV 5512</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Hoạt động</th><th>Thời lượng</th><th>Hình thức tổ chức gợi ý</th><th>Học liệu &amp; Sản phẩm kiểm tra</th></tr>
          </thead>
          <tbody>${pacingRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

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
  return out.replace(/\n{3,}/g, "\n\n").trim();
}

async function parseDocxArrayBuffer(buf, meta) {
  if (typeof JSZip === "undefined") {
    throw new Error("Chưa tải được thư viện đọc .docx (JSZip). Kiểm tra kết nối mạng hoặc dán văn bản ở mục bên dưới.");
  }
  const zip = await JSZip.loadAsync(buf);
  const docXml = await zip.file("word/document.xml")?.async("string");
  if (!docXml) throw new Error("Tệp .docx không hợp lệ (thiếu word/document.xml).");

  const parser = new DOMParser();
  const xml = parser.parseFromString(docXml, "application/xml");
  meta.tableCount = xml.getElementsByTagName("w:tbl").length;
  meta.mediaCount = Object.keys(zip.files).filter(k => k.startsWith("word/media/") && !zip.files[k].dir).length;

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
      text: (c.textContent || "").trim()
    })).filter(c => c.text);
  }

  const paragraphs = Array.from(xml.getElementsByTagName("w:p"));
  return paragraphs.map(p => p.textContent).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

async function parseOdtArrayBuffer(buf, meta) {
  if (typeof JSZip === "undefined") {
    throw new Error("Chưa tải được thư viện giải nén (JSZip).");
  }
  const zip = await JSZip.loadAsync(buf);
  const contentXml = await zip.file("content.xml")?.async("string");
  if (!contentXml) throw new Error("Tệp .odt không hợp lệ (thiếu content.xml).");
  const parser = new DOMParser();
  const xml = parser.parseFromString(contentXml, "application/xml");
  meta.tableCount = xml.getElementsByTagName("table:table").length;
  meta.mediaCount = Object.keys(zip.files).filter(k => k.startsWith("Pictures/") && !zip.files[k].dir).length;
  meta.linkCount = xml.getElementsByTagName("text:a").length;
  const paragraphs = Array.from(xml.querySelectorAll("text\\:p, text\\:h, p, h"));
  return paragraphs.map(p => p.textContent).join("\n").replace(/\n{3,}/g, "\n\n").trim();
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
    let line = "";
    let lastY = null;
    for (const item of tc.items) {
      const y = item.transform ? Math.round(item.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
        line += "\n";
      } else if (line && !line.endsWith(" ") && !line.endsWith("\n")) {
        line += " ";
      }
      line += item.str || "";
      lastY = y;
    }
    pages.push(line);
  }
  return pages.join("\n\n").trim();
}

async function handleUploadedFile(file) {
  const statusEl = document.getElementById("loaded-file-name");
  statusEl.innerHTML = `Đang đọc tệp: <strong>${escapeHtml(file.name)}</strong> (${(file.size / 1024).toFixed(1)} KB)...`;

  const lowerName = file.name.toLowerCase();
  const ext = lowerName.includes(".") ? lowerName.split(".").pop() : "";

  const meta = {
    fileName: file.name,
    isDocx: ext === "docx",
    ext,
    mediaCount: 0,
    tableCount: 0,
    linkCount: 0,
    pageCount: 0,
    existingComments: [],
    wordCount: 0
  };

  let text = "";

  try {
    if (ext === "doc") {
      statusEl.innerHTML = `⚠️ Tệp <strong>.doc</strong> (Word 97–2003 nhị phân cũ) không đọc trực tiếp an toàn trên trình duyệt. Hãy mở bằng Word / Google Docs rồi chọn <strong>Lưu thành .docx</strong> hoặc <strong>.pdf</strong> và tải lại.`;
      return;
    } else if (ext === "docx") {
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
      text = (doc.body?.innerText || doc.body?.textContent || "").trim();
    } else {
      text = await file.text();
    }
  } catch (err) {
    statusEl.innerHTML = `❌ Lỗi đọc tệp <strong>${escapeHtml(file.name)}</strong>: ${escapeHtml(err.message)}`;
    return;
  }

  if (!text.trim()) {
    statusEl.innerHTML = `⚠️ Không trích xuất được chữ từ <strong>${escapeHtml(file.name)}</strong> (nếu là PDF scan ảnh, hãy xuất bản văn bản hoặc dán text).`;
    return;
  }

  meta.wordCount = text.split(/\s+/).filter(Boolean).length;
  meta.linkCount += (text.match(/https?:\/\/[^\s)]+/gi) || []).length;

  document.getElementById("khbd-text").value = text;
  statusEl.innerHTML = `✅ Đã kiểm tra: <strong>${escapeHtml(file.name)}</strong> (${meta.wordCount.toLocaleString("vi-VN")} từ${meta.pageCount ? `, ${meta.pageCount} trang` : ""})`;
  runScan(meta);
}

// ==========================================
// GOOGLE DOCS & WORD ONLINE LINK LOADER
// ==========================================
function extractGoogleDocId(url) {
  const m = url.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/i);
  return m ? m[1] : null;
}

function isWordOnlineUrl(url) {
  return /(onedrive\.live\.com|1drv\.ms|sharepoint\.com|office\.com|officeapps\.live\.com)/i.test(url);
}

function showUrlFeedback(html, isErr = false) {
  const el = document.getElementById("url-feedback");
  el.innerHTML = html;
  el.classList.remove("hidden");
  el.classList.toggle("err", isErr);
}

document.getElementById("btn-fetch-url").addEventListener("click", async () => {
  const rawUrl = document.getElementById("doc-url-input").value.trim();
  if (!rawUrl) {
    showUrlFeedback("Vui lòng dán đường dẫn Google Docs hoặc Word Online / OneDrive.", true);
    return;
  }

  const gId = extractGoogleDocId(rawUrl);
  if (gId) {
    const docxExport = `https://docs.google.com/document/d/${gId}/export?format=docx`;
    const txtExport = `https://docs.google.com/document/d/${gId}/export?format=txt`;
    showUrlFeedback("⏳ Đang tải nội dung từ Google Docs...");

    try {
      const res = await fetch(docxExport, { mode: "cors" });
      if (res.ok) {
        const buf = await res.arrayBuffer();
        const meta = {
          fileName: `google-doc-${gId.slice(0, 8)}.docx`,
          isDocx: true,
          ext: "docx",
          mediaCount: 0,
          tableCount: 0,
          linkCount: 0,
          pageCount: 0,
          existingComments: [],
          wordCount: 0
        };
        const text = await parseDocxArrayBuffer(buf, meta);
        meta.wordCount = text.split(/\s+/).filter(Boolean).length;
        meta.linkCount += (text.match(/https?:\/\/[^\s)]+/gi) || []).length;
        document.getElementById("khbd-text").value = text;
        showUrlFeedback(`✅ Đã tải thành công từ Google Docs (${meta.wordCount.toLocaleString("vi-VN")} từ)!`);
        runScan(meta);
        return;
      }
      throw new Error(`HTTP ${res.status}`);
    } catch {
      // Fallback: show 1-click download links (CORS or private doc)
      showUrlFeedback(
        `Google Docs chưa cho trình duyệt đọc trực tiếp (do quyền riêng tư hoặc chặn CORS). ` +
        `Đảm bảo tài liệu đã bật <em>“Bất kì ai có đường liên kết đều xem được”</em>, rồi bấm ` +
        `<a href="${escapeHtml(docxExport)}" target="_blank" rel="noopener">⬇️ Tải nhanh .docx</a> ` +
        `hoặc <a href="${escapeHtml(txtExport)}" target="_blank" rel="noopener">tải .txt</a> rồi kéo thả vào khung trên.`,
        true
      );
      return;
    }
  }

  if (isWordOnlineUrl(rawUrl)) {
    const dlUrl = rawUrl.includes("?") ? `${rawUrl}&download=1` : `${rawUrl}?download=1`;
    showUrlFeedback(
      `Word trên web (OneDrive / SharePoint HNUE) luôn yêu cầu đăng nhập Microsoft & chặn trình duyệt bên ngoài tự tải (CORS). ` +
      `Bạn bấm <a href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener">⬇️ Tải tệp .docx từ OneDrive</a> ` +
      `(hoặc mở link → <strong>Tệp → Tạo bản sao → Tải xuống</strong>) rồi kéo thả vào khung trên để web tự chấm đầy đủ ảnh, bảng, link &amp; comment Word!`,
      false
    );
    return;
  }

  // Generic direct URL attempt (.docx / .pdf / .txt)
  showUrlFeedback("⏳ Đang thử tải trực tiếp từ đường dẫn...");
  try {
    const res = await fetch(rawUrl, { mode: "cors" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const guessedName = rawUrl.split("/").pop()?.split("?")[0] || "bai-lam.docx";
    const file = new File([blob], guessedName, { type: blob.type });
    showUrlFeedback(`✅ Đã tải <strong>${escapeHtml(guessedName)}</strong>, đang kiểm tra...`);
    await handleUploadedFile(file);
  } catch {
    showUrlFeedback(
      `Không tải trực tiếp được đường dẫn này do chính sách bảo mật CORS của trang gốc. ` +
      `Hãy <a href="${escapeHtml(rawUrl)}" target="_blank" rel="noopener">mở link tải tệp về máy</a> rồi kéo thả vào khung trên nhé.`,
      true
    );
  }
});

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
// DEEP AUTO-GRADING ENGINE (Grades 9–12)
// ==========================================
function runScan(meta) {
  const raw = document.getElementById("khbd-text").value;
  const lower = raw.toLowerCase();
  const prof = getProfile();
  const lesson = getLesson();
  const mins = targetMinutes();
  const expectedLevel = prof.level; // TC2 for 9, NC1 for 10-12
  const wrongLevel = expectedLevel === "TC2" ? "NC1" : "TC2";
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

  if (cfg.grade === "9" && lesson.id === "b4") {
    if (/chủ\s+đề\s+3/i.test(raw)) {
      add("A. Phần đầu – Thông tin chung", "ok", 4, "Đúng số Chủ đề trong SGK Tin học 9 KNTT (Chủ đề 3)", "", "h2");
    } else if (/chủ\s+đề\s+d\b/i.test(raw)) {
      add("A. Phần đầu – Thông tin chung", "warning", 4,
        "Ghi “Chủ đề D” thay vì “Chủ đề 3” của SGK KNTT",
        "TA Tuần 8 nhắc: theo sách KNTT lớp 9 là Chủ đề 3 (CT 2018 mới kí hiệu là Chủ đề D).", "h2");
    } else {
      add("A. Phần đầu – Thông tin chung", "warning", 4,
        "Chưa thấy tên Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số", "", "h2");
    }
  } else if (new RegExp(`lớp\\s*[:\\s]*${cfg.grade}\\b|tin\\s*học\\s*${cfg.grade}\\b`, "i").test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 4, `Khớp khối lớp đã chọn: Lớp ${cfg.grade}`, "", "h2");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 4, `Chưa thấy ghi rõ “Lớp ${cfg.grade}” / “Tin học ${cfg.grade}”`, "", "h2");
  }

  if (lesson.matchRegex.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 3, `Khớp bài học / chế độ: ${lesson.name}`, "", "h3");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 3,
      `Chưa thấy đúng tên “${lesson.name}” (kiểm tra lại dropdown chọn bài ở đầu trang)`, "", "h3");
  }

  if (new RegExp(`${cfg.periods}\\s*tiết|${mins}\\s*phút`, "i").test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 3, `Đã ghi rõ thời lượng ${cfg.periods} tiết / ${mins} phút`, "", "h3");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 3,
      `Chưa ghi rõ thời lượng ${cfg.periods} tiết (${mins} phút)`,
      `Nếu trích từ bài dài hơn, hãy ghi rõ “Tiết 1/2 (45 phút)” hoặc đổi bộ chọn Thời lượng ở đầu trang.`, "h3");
  }

  if (Number(cfg.grade) >= 10) {
    if (/định\s*hướng/i.test(raw)) {
      add("A. Phần đầu – Thông tin chung", "ok", 2, "Đã ghi rõ dòng Định hướng (Tin học ứng dụng / Khoa học máy tính)", "", "h3");
    } else {
      add("A. Phần đầu – Thông tin chung", "warning", 2,
        "Với KHBD THPT (Lớp 10–12), nên ghi rõ dòng Định hướng (ICT / CS) theo CT 2018", "", "h3");
    }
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

    // Lesson-specific YCCĐ
    if (lesson.yccd.length) {
      const missingYccd = lesson.yccd.filter(y => !y.kw.test(objLower)).map(y => y.short);
      if (!missingYccd.length) {
        add("B. Mục I – Mục tiêu", "ok", 6,
          `Bao phủ đủ ${lesson.yccd.length} YCCĐ trọng tâm của ${lesson.name} (CT 2018)`, "", "o2");
      } else {
        add("B. Mục I – Mục tiêu", "warning", 6,
          `Có thể thiếu YCCĐ CT GDPT 2018: ${missingYccd.join("; ")}`,
          `Đối chiếu nguyên văn YCCĐ ở tab Khung Gợi Ý Lớp ${cfg.grade}.`, "o2");
      }
    }

    // NLa-NLe
    if (/nl[a-e]\b/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 5,
        "Có khai báo mã năng lực Tin học (NLa–NLe)", "", "o3");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 5,
        `Chưa khai báo mã thành phần năng lực Tin học (gợi ý: ${lesson.nlHint})`, "", "o3");
    }

    // NLS TT 02/2025 level-aware (TC2 vs NC1)
    const hasExpected = new RegExp(`\\b[1-6]\\.[1-6]\\.${expectedLevel}[a-z]?\\b`, "i").test(objText);
    const hasWrong = new RegExp(`\\b[1-6]\\.[1-6]\\.${wrongLevel}[a-z]?\\b`, "i").test(objText);
    if (hasWrong) {
      add("B. Mục I – Mục tiêu", "error", 6,
        `Dùng sai bậc Năng lực số cho Lớp ${cfg.grade}: phát hiện mã ${wrongLevel} (đúng phải là ${expectedLevel})`,
        `Theo TT 02/2025 & CV 3456: Lớp 8–9 dùng mức TC2; Lớp 10–12 dùng mức NC1. Gợi ý: ${lesson.nlsCodes.join(", ")}.`, "o4");
    } else if (hasExpected || /(02\/2025|3456)/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 6,
        `Có đối chiếu Năng lực số đúng chuẩn ${expectedLevel} (TT 02/2025 & CV 3456)`, "", "o4");
    } else if (/năng\s*lực\s*số/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "error", 6,
        `Có mục Năng lực số nhưng chưa thấy mã chỉ báo ${expectedLevel} (TT 02/2025 & CV 3456)`,
        `TA Na Nguyễn: “Sai NL số, phải đối chiếu TT 02/2025”. Mã gợi ý Lớp ${cfg.grade}: ${lesson.nlsCodes.join(", ")}.`, "o4");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 6,
        `Chưa bổ sung Năng lực số theo TT 02/2025 & CV 3456 (gợi ý ${expectedLevel}: ${lesson.nlsCodes.join(", ")})`, "", "o4");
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
  const groupD = `D. Mục III – Tiến trình dạy học (${cfg.periods} tiết = ${mins} phút)`;
  if (procMatch) {
    const acts = [
      { re: /khởi\s*động|mở\s*đầu/i, name: "HĐ 1: Khởi động" },
      { re: /hình\s*thành\s*kiến\s*thức/i, name: "HĐ 2: Hình thành kiến thức" },
      { re: /luyện\s*tập/i, name: "HĐ 3: Luyện tập" },
      { re: /vận\s*dụng/i, name: "HĐ 4: Vận dụng" }
    ];
    const missActs = acts.filter(a => !a.re.test(procText)).map(a => a.name);
    if (!missActs.length) {
      add(groupD, "ok", 6, "Có đủ 4 hoạt động theo khung CV 5512", "", "p2");
    } else {
      add(groupD, "error", 6, `Thiếu hoạt động: ${missActs.join(", ")}`, "", "p2");
    }

    const missingSteps = [1, 2, 3, 4].filter(n => !new RegExp(`bước\\s*${n}\\b`, "i").test(procText));
    if (!missingSteps.length) {
      add(groupD, "ok", 5, "Trình bày đủ Bước 1–4 trong tổ chức thực hiện", "", "p6");
    } else {
      add(groupD, "warning", 5, `Thiếu nhãn bước: Bước ${missingSteps.join(", ")}`, "", "p6");
    }

    const actTimes = [...procText.matchAll(/(?:^|\n)\s*(?:[1-4]\.\s*)?(?:hoạt\s*động|hđ)\s*(?:[1-4]|khởi\s*động|hình\s*thành|luyện\s*tập|vận\s*dụng)[^\n]{0,70}?\((\d{1,3})\s*(?:phút|p|')\)/gi)].map(m => Number(m[1]));
    if (actTimes.length) {
      const sum = actTimes.reduce((a, b) => a + b, 0);
      if (sum === mins) {
        add(groupD, "ok", 8, `Tổng thời lượng các hoạt động chính = ${mins} phút (${actTimes.join(" + ")})`, "", "p1");
      } else {
        add(groupD, "warning", 8,
          `Tổng số phút ở tiêu đề hoạt động = ${sum} phút (khác ${mins} phút cho ${cfg.periods} tiết)`,
          `Các mốc đọc được: ${actTimes.join(" + ")} phút. Kiểm tra lại để đảm bảo không cộng trùng hoạt động con hoặc chọn lại Thời lượng ở đầu trang.`, "p1");
      }
    } else {
      add(groupD, "warning", 8,
        "Chưa ghi rõ số phút dạng “(X phút)” ở đầu mỗi hoạt động",
        "TA yêu cầu ghi rõ thời lượng cho cả hoạt động lẫn từng bước.", "p1");
    }

    if (/dự\s*kiến\s*(câu\s*)?trả\s*lời/i.test(procText) && /xử\s*l[íy]\s*của\s*g(iáo\s*)?v(iên)?/i.test(procText)) {
      add(groupD, "ok", 4, "Có bảng Dự kiến câu trả lời của HS & Xử lý của GV", "", "p5");
    } else {
      add(groupD, "warning", 4,
        "Chưa thấy đầy đủ cặp mục “Dự kiến câu trả lời” và “Xử lý của GV”",
        "Theo hướng dẫn HNUE, phần Sản phẩm nên lập bảng gồm phương án HS trả lời đúng, trả lời sai và cách xử lí của GV.", "p5");
    }

    if (/\bnhóm\s+(10|11|12)\b/i.test(procText)) {
      add(groupD, "warning", 4,
        "Phát hiện nhóm đông (10–12 HS)",
        "TA Tuần 13 nhắc: nhóm đông + nhiệm vụ đơn giản dễ ỷ lại; HĐ Luyện tập nên làm cá nhân hoặc cặp đôi.", "p7");
    }

    if (/giấy\s*nháp/i.test(procText)) {
      add(groupD, "warning", 3,
        "Có yêu cầu ghi sản phẩm trên “giấy nháp”",
        "TA Tuần 13: Sản phẩm ghi giấy nháp khó trình bày/đánh giá → nên đổi sang Phiếu học tập.", "p5");
    }
  } else {
    add(groupD, "error", 20, "Thiếu hẳn mục III. TIẾN TRÌNH DẠY HỌC", "", "p1");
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

// Config selector listeners
document.getElementById("cfg-grade").addEventListener("change", (e) => {
  cfg.grade = e.target.value;
  const prof = getProfile();
  cfg.periods = prof.defaultPeriods;
  cfg.lessonId = prof.defaultLesson;
  saveCfg();
  syncHeaderAndConfigUI();
  if (lastScan) runScan(lastScan.meta);
});

document.getElementById("cfg-periods").addEventListener("change", (e) => {
  cfg.periods = Number(e.target.value);
  saveCfg();
  syncHeaderAndConfigUI();
  if (lastScan) runScan(lastScan.meta);
});

document.getElementById("cfg-orient").addEventListener("change", (e) => {
  cfg.orient = e.target.value;
  saveCfg();
  syncHeaderAndConfigUI();
});

document.getElementById("cfg-lesson").addEventListener("change", (e) => {
  cfg.lessonId = e.target.value;
  saveCfg();
  syncHeaderAndConfigUI();
  if (lastScan) runScan(lastScan.meta);
});

// Init
syncHeaderAndConfigUI();
renderChecklist();
renderCirculars();
renderComments();
