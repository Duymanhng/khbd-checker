const STORAGE_KEY = "khbd_tin9_bai4_checker_v1";
const CFG_KEY = "khbd_multi_grade_cfg_v1";
const USER_KEY = "khbd_user_profile_v1";
const FB_CFG_KEY = "khbd_firebase_cfg_v1";
const HISTORY_PREFIX = "khbd_scan_history_v1_";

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
      lessonId: "g9_b4"
    };
  } catch {
    return { grade: "9", periods: 1, orient: "ICT", lessonId: "g9_b4" };
  }
}

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
}

let state = loadState();
let cfg = loadCfg();
let currentUser = loadUser();
let stagedDoc = null;
let lastScan = null;
let currentSevFilter = "all";
let firestoreDb = null;

function userSlug(u) {
  if (!u || !u.name) return "guest";
  const raw = `${u.name}_${u.className || ""}`.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  return raw || "guest";
}

function historyStorageKey() {
  return HISTORY_PREFIX + userSlug(currentUser);
}

function loadLocalHistory() {
  try {
    return JSON.parse(localStorage.getItem(historyStorageKey())) || [];
  } catch {
    return [];
  }
}

function saveLocalHistory(list) {
  try {
    localStorage.setItem(historyStorageKey(), JSON.stringify(list.slice(0, 40)));
  } catch {
    // ignore quota errors
  }
}

function initFirebase() {
  let fbCfg = window.KHBD_FIREBASE_CONFIG || null;
  if (!fbCfg) {
    try {
      const saved = localStorage.getItem(FB_CFG_KEY);
      if (saved) fbCfg = JSON.parse(saved);
    } catch {
      fbCfg = null;
    }
  }
  const badge = document.getElementById("sync-badge");
  if (!fbCfg || !fbCfg.projectId) {
    firestoreDb = null;
    if (badge) badge.textContent = "💾 Lưu cục bộ (chưa gắn Firebase)";
    return false;
  }
  if (typeof firebase === "undefined" || !firebase.firestore) {
    firestoreDb = null;
    if (badge) badge.textContent = "⚠️ Chưa tải được SDK Firebase";
    return false;
  }
  try {
    if (!firebase.apps.length) firebase.initializeApp(fbCfg);
    firestoreDb = firebase.firestore();
    if (badge) badge.textContent = `☁️ Firebase: ${fbCfg.projectId}`;
    return true;
  } catch (e) {
    firestoreDb = null;
    if (badge) badge.textContent = "⚠️ Lỗi kết nối Firebase";
    return false;
  }
}

function renderUserBadge() {
  const nameEl = document.getElementById("user-display-name");
  if (!nameEl) return;
  if (currentUser && currentUser.name) {
    nameEl.textContent = `${currentUser.name} (${currentUser.className})`;
  } else {
    nameEl.textContent = "Khách (chưa đăng nhập)";
  }
  const ownerNote = document.getElementById("history-owner-note");
  if (ownerNote) {
    ownerNote.textContent = currentUser && currentUser.name
      ? `Lịch sử của: ${currentUser.name} – Lớp ${currentUser.className}`
      : "Đang lưu ở chế độ Khách. Bấm “Đổi” trên góc phải để nhập Họ tên + Lớp.";
  }
  updateHistoryBadge();
}

function updateHistoryBadge() {
  const el = document.getElementById("history-count-badge");
  if (el) el.textContent = loadLocalHistory().length;
}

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
    `Lớp ${cfg.grade} · ${cfg.periods} tiết (${mins} phút)${orientText}`;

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
      <h3>2. Ví dụ &amp; Câu hỏi bám sát SGK Kết nối tri thức với cuộc sống</h3>
      <div class="two-col">
        <div class="mini-box">
          <h4>📘 Ví dụ / Tình huống SGK KNTT</h4>
          <p style="margin:4px 0 0;">${escapeHtml(lesson.sgkExample || "Tham khảo ví dụ mở đầu và kiến thức mới trong SGK KNTT.")}</p>
        </div>
        <div class="mini-box">
          <h4>❓ Câu hỏi / Bài tập SGK KNTT</h4>
          <p style="margin:4px 0 0;">${escapeHtml(lesson.sgkQuestion || "Tham khảo câu hỏi giữa bài, Luyện tập và Vận dụng trong SGK KNTT.")}</p>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>3. Gợi ý khai báo Năng lực Tin học &amp; Năng lực số (TT 02/2025 &amp; CV 3456)</h3>
      <p><strong>Năng lực Tin học gợi ý:</strong> ${escapeHtml(lesson.nlHint)}</p>
      <p><strong>Mã chỉ báo Năng lực số gợi ý (mức <code>${prof.level}</code>):</strong> ${nlsBadges || `<span class="muted">Tra bảng phụ lục TT 02/2025 theo mạch nội dung</span>`}</p>
      <p class="small-note">Lưu ý của trợ giảng Na Nguyễn: <em>“Sai NL số, phải đối chiếu với TT 02/2025. Nếu chưa biết viết thì không cần thêm vào.”</em></p>
    </div>

    <div class="card">
      <h3>4. Gợi ý phân bổ thời gian (${cfg.periods} tiết = ${mins} phút) – đủ 4 hoạt động CV 5512</h3>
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
  const tblNodes = Array.from(xml.getElementsByTagName("w:tbl"));
  meta.tableCount = tblNodes.length;
  meta.tables = tblNodes.map(tbl =>
    Array.from(tbl.getElementsByTagName("w:tr")).map(tr =>
      Array.from(tr.getElementsByTagName("w:tc")).map(tc =>
        Array.from(tc.getElementsByTagName("w:p")).map(p => p.textContent.trim()).filter(Boolean).join(" ")
      )
    )
  );
  meta.mediaCount = Object.keys(zip.files).filter(k => k.startsWith("word/media/") && !zip.files[k].dir).length;

  // Page layout: size & margins (1 cm ≈ 566.93 twips)
  const pgSz = xml.getElementsByTagName("w:pgSz")[0];
  const pgMar = xml.getElementsByTagName("w:pgMar")[0];
  const tw2cm = v => v ? Math.round((Number(v) / 566.93) * 10) / 10 : null;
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

  // Fonts, sizes & paragraph alignment counts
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
      text: (c.textContent || "").trim()
    })).filter(c => c.text);
  }

  const paragraphs = Array.from(xml.getElementsByTagName("w:p"));
  return paragraphs.map(p => p.textContent).join("\n").normalize("NFC").replace(/\n{3,}/g, "\n\n").trim();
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

  text = text.normalize("NFC");
  meta.wordCount = text.split(/\s+/).filter(Boolean).length;
  meta.linkCount += (text.match(/https?:\/\/[^\s)]+/gi) || []).length;

  document.getElementById("khbd-text").value = text;
  stageDocument(meta, text);
}

function stageDocument(meta, text) {
  stagedDoc = { meta, text };
  const statusEl = document.getElementById("loaded-file-name");
  statusEl.innerHTML = `📎 Đã sẵn sàng: <strong>${escapeHtml(meta.fileName)}</strong> — bấm <strong>“🚀 Chấm bài ngay”</strong> bên dưới để bắt đầu kiểm tra.`;

  const bar = document.getElementById("staged-bar");
  bar.classList.remove("hidden");
  document.getElementById("staged-title").textContent = `📄 Đã nạp: ${meta.fileName}`;
  const parts = [`${meta.wordCount.toLocaleString("vi-VN")} từ`];
  if (meta.pageCount) parts.push(`${meta.pageCount} trang`);
  if (meta.isDocx || meta.ext === "odt" || meta.ext === "html" || meta.ext === "htm") {
    parts.push(`${meta.tableCount} bảng`);
    parts.push(`${meta.mediaCount} ảnh`);
    parts.push(`${meta.linkCount} link`);
  }
  if (meta.existingComments && meta.existingComments.length) {
    parts.push(`${meta.existingComments.length} cmt Word có sẵn`);
  }
  document.getElementById("staged-meta").textContent = parts.join(" · ");
}

function clearStaged() {
  stagedDoc = null;
  document.getElementById("staged-bar").classList.add("hidden");
  document.getElementById("loaded-file-name").textContent = "Chưa chọn tệp nào";
  document.getElementById("docx-input").value = "";
}

document.getElementById("btn-grade-now").addEventListener("click", () => {
  if (!stagedDoc) {
    alert("Chưa có tệp nào được nạp.");
    return;
  }
  document.getElementById("khbd-text").value = stagedDoc.text;
  runScan(stagedDoc.meta, true);
});

document.getElementById("btn-clear-staged").addEventListener("click", clearStaged);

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
        showUrlFeedback(`✅ Đã nạp từ Google Docs (${meta.wordCount.toLocaleString("vi-VN")} từ). Bấm <strong>“🚀 Chấm bài ngay”</strong> để chấm!`);
        stageDocument(meta, text);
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
  stageDocument({
    fileName: "mau-loi-khbd-bai4.txt",
    isDocx: false,
    ext: "txt",
    mediaCount: 0,
    tableCount: 0,
    linkCount: 0,
    pageCount: 0,
    existingComments: [],
    wordCount: SAMPLE_KHBD.split(/\s+/).filter(Boolean).length
  }, SAMPLE_KHBD);
});

document.getElementById("btn-run-scan").addEventListener("click", () => {
  const raw = document.getElementById("khbd-text").value;
  if (!raw.trim()) {
    alert("Vui lòng dán nội dung KHBD hoặc tải tệp trước khi chấm.");
    return;
  }
  runScan({
    fileName: "noi-dung-dan-truc-tiep.txt",
    isDocx: false,
    ext: "txt",
    mediaCount: 0,
    tableCount: 0,
    linkCount: (raw.match(/https?:\/\/[^\s)]+/gi) || []).length,
    pageCount: 0,
    existingComments: [],
    wordCount: raw.split(/\s+/).filter(Boolean).length
  }, true);
});

function findQuote(text, re) {
  const m = text.match(re);
  if (!m || m.index == null) return "";
  const lines = text.split("\n");
  const pos = m.index;
  let acc = 0;
  for (let i = 0; i < lines.length; i++) {
    const lineLen = lines[i].length + 1;
    if (pos < acc + lineLen) {
      const q = lines[i].trim().slice(0, 140);
      return `Dòng ${i + 1}: “${q}${lines[i].length > 140 ? "..." : ""}”`;
    }
    acc += lineLen;
  }
  return `“${m[0].slice(0, 120)}”`;
}

// ==========================================
// ROBUST SECTION HEADING DETECTOR (NFC normalized + Word auto-numbering + PDF line splits)
// ==========================================
function extractSections(raw) {
  const norm = raw.normalize("NFC");
  const lines = norm.split(/\r?\n/);

  const findLineIdx = (re, startAt = 0) => {
    for (let i = startAt; i < lines.length; i++) {
      const t = lines[i].replace(/\s+/g, " ").trim();
      if (t.length > 0 && t.length <= 105 && re.test(t)) return i;
    }
    return -1;
  };

  // Match optional Roman numeral (I/II/III/IV), Arabic numeral (1/2/3/4), or bare heading (Word <w:numPr>)
  const idxI   = findLineIdx(/^(?:(?:i|1)\s*[.):–-]?\s*)?mục\s*tiêu\b/i);
  const idxII  = findLineIdx(/^(?:(?:ii|2)\s*[.):–-]?\s*)?thiết\s*bị\s*dạy\s*học/i, Math.max(0, idxI + 1));
  const idxIII = findLineIdx(/^(?:(?:iii|3)\s*[.):–-]?\s*)?tiến\s*trình\s*dạy\s*học/i, Math.max(0, idxII >= 0 ? idxII + 1 : idxI + 1));
  const idxIV  = findLineIdx(/^(?:(?:iv|4)\s*[.):–-]?\s*)?phụ\s*lục\b/i, Math.max(0, idxIII >= 0 ? idxIII + 1 : 0));

  const sliceBetween = (start, ...nexts) => {
    if (start < 0) return null;
    const validNexts = nexts.filter(n => n > start);
    const end = validNexts.length ? Math.min(...validNexts) : lines.length;
    return lines.slice(start, end).join("\n");
  };

  return {
    idxI, idxII, idxIII, idxIV,
    objText: sliceBetween(idxI, idxII, idxIII, idxIV),
    matText: sliceBetween(idxII, idxIII, idxIV),
    procText: sliceBetween(idxIII, idxIV),
    appText: sliceBetween(idxIV)
  };
}

// ==========================================
// DEEP AUTO-GRADING ENGINE (Grades 6–12)
// ==========================================
function runScan(meta, saveToHistory = false) {
  const raw = document.getElementById("khbd-text").value.normalize("NFC");
  const previewEl = document.getElementById("extracted-preview");
  if (previewEl) previewEl.textContent = raw.slice(0, 6000) + (raw.length > 6000 ? "\n\n... (còn nữa)" : "");

  const prof = getProfile();
  const lesson = getLesson();
  const mins = targetMinutes();
  const expectedLevel = prof.level; // TC1 (6-7), TC2 (8-9), NC1 (10-12)
  const allLevels = ["TC1", "TC2", "NC1"];
  const wrongLevels = allLevels.filter(l => l !== expectedLevel);
  const findings = [];
  const secs = extractSections(raw);

  const add = (group, level, weight, title, snippet = "", checkId = null, quote = "", fix = "") => {
    findings.push({ group, level, weight, title, snippet, checkId, quote, fix });
  };

  // --- GROUP A: THÔNG TIN CHUNG ---
  const wrongBookRe = /kết\s+nối\s+tri\s+thức\s+và\s+cuộc\s+sống/i;
  if (wrongBookRe.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "error", 6,
      "Sai tên bộ sách (lỗi TA Na Nguyễn đã bắt ở Tuần 13)",
      "Không có bộ sách “Kết nối tri thức VÀ cuộc sống”.", "h1",
      findQuote(raw, wrongBookRe),
      "Đổi chữ “và” thành “với”: Bộ sách: Kết nối tri thức với cuộc sống.");
  } else if (/kết\s+nối\s+tri\s+thức\s+với\s+cuộc\s+sống/i.test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 6,
      "Tên bộ sách đúng chuẩn: “Kết nối tri thức với cuộc sống”", "", "h1");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 4,
      "Chưa thấy dòng ghi tên bộ sách",
      "TA Tuần 8 yêu cầu ghi rõ dòng Bộ sách ở phần đầu KHBD.", "h1", "",
      "Thêm dòng: Bộ sách: Kết nối tri thức với cuộc sống.");
  }

  if (cfg.grade === "9" && lesson.id === "g9_b4") {
    if (/chủ\s+đề\s+3/i.test(raw)) {
      add("A. Phần đầu – Thông tin chung", "ok", 4, "Đúng số Chủ đề trong SGK Tin học 9 KNTT (Chủ đề 3)", "", "h2");
    } else if (/chủ\s+đề\s+d\b/i.test(raw)) {
      add("A. Phần đầu – Thông tin chung", "warning", 4,
        "Ghi “Chủ đề D” thay vì “Chủ đề 3” của SGK KNTT",
        "Trong SGK Tin học 9 KNTT là Chủ đề 3 (CT 2018 mới kí hiệu là Chủ đề D).", "h2",
        findQuote(raw, /chủ\s+đề\s+d\b/i),
        "Sửa tiêu đề thành: CHỦ ĐỀ 3: ĐẠO ĐỨC, PHÁP LUẬT VÀ VĂN HOÁ TRONG MÔI TRƯỜNG SỐ.");
    } else {
      add("A. Phần đầu – Thông tin chung", "warning", 4,
        "Chưa thấy tên Chủ đề 3", "", "h2", "",
        "Thêm dòng: CHỦ ĐỀ 3: ĐẠO ĐỨC, PHÁP LUẬT VÀ VĂN HOÁ TRONG MÔI TRƯỜNG SỐ.");
    }
  } else if (new RegExp(`lớp\\s*[:\\s]*${cfg.grade}\\b|tin\\s*học\\s*${cfg.grade}\\b`, "i").test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 4, `Khớp khối lớp đã chọn: Lớp ${cfg.grade}`, "", "h2");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 4, `Chưa thấy ghi rõ “Lớp ${cfg.grade}” / “Tin học ${cfg.grade}”`, "", "h2", "",
      `Thêm dòng: Môn học: Tin học; Lớp: ${cfg.grade}.`);
  }

  // Match selected lesson number or name
  const lessonMatched = lesson.num && lesson.num !== 0
    ? new RegExp(`bài\\s*0?${String(lesson.num).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(raw)
    : new RegExp(`lớp\\s*[:\\s]*${cfg.grade}\\b|tin\\s*học\\s*${cfg.grade}\\b`, "i").test(raw);
  if (lessonMatched) {
    add("A. Phần đầu – Thông tin chung", "ok", 3, `Khớp bài học đã chọn: ${lesson.name}`, "", "h3");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 3,
      `Chưa thấy đúng số/tên “${lesson.name}”`,
      "Kiểm tra lại tiêu đề bài học trong file hoặc chọn đúng bài ở thanh cấu hình trên đầu trang.", "h3");
  }

  if (new RegExp(`0?${cfg.periods}\\s*tiết|${mins}\\s*phút`, "i").test(raw)) {
    add("A. Phần đầu – Thông tin chung", "ok", 3, `Đã ghi rõ thời lượng ${cfg.periods} tiết / ${mins} phút`, "", "h3");
  } else {
    add("A. Phần đầu – Thông tin chung", "warning", 3,
      `Chưa ghi rõ thời lượng ${cfg.periods} tiết (${mins} phút)`,
      "TA yêu cầu ghi rõ thời lượng và tiết mấy nếu bài gốc nhiều tiết.", "h3", "",
      `Thêm dòng: Thời lượng: ${cfg.periods} tiết (${mins} phút).`);
  }

  if (Number(cfg.grade) >= 10) {
    if (/định\s*hướng/i.test(raw)) {
      add("A. Phần đầu – Thông tin chung", "ok", 2, "Đã ghi rõ dòng Định hướng (ICT / CS)", "", "h3");
    } else {
      add("A. Phần đầu – Thông tin chung", "warning", 2,
        "Chưa ghi dòng Định hướng (THPT Lớp 10–12)", "", "h3", "",
        "Thêm dòng: Định hướng: Tin học ứng dụng (hoặc Khoa học máy tính).");
    }
  }

  // --- GROUP B: MỤC I – MỤC TIÊU ---
  const objText = secs.objText;
  if (objText) {
    const objLower = objText.toLowerCase();
    add("B. Mục I – Mục tiêu", "ok", 4, "Có đầy đủ Mục I. Mục tiêu", "", "o1");

    const vagueFound = ["nắm được", "hiểu được", "biết được"].filter(v => objLower.includes(v));
    if (vagueFound.length) {
      add("B. Mục I – Mục tiêu", "error", 8,
        `Mục tiêu chứa động từ mơ hồ không đo đếm được: ${vagueFound.join(", ")}`,
        "Theo NHỮNG LƯU Ý KHI LÀM KHBD.docx & TA Tuần 8, tuyệt đối không dùng “nắm được, hiểu được, biết được”.", "o1",
        findQuote(raw, new RegExp(vagueFound.join("|"), "i")),
        "Mục 1 (Về kiến thức): xóa hẳn động từ, giữ đơn vị kiến thức. Mục 2 (Năng lực): đổi sang động từ đo được (trình bày được, nêu được, phân biệt được, giải thích được...).");
    } else {
      add("B. Mục I – Mục tiêu", "ok", 8,
        "Mục tiêu không dính động từ mơ hồ (“nắm được / hiểu được / biết được”)", "", "o1");
    }

    if (lesson.yccd && lesson.yccd.length) {
      const missingYccd = lesson.yccd.filter(y => {
        if (!y.kws || !y.kws.length) return false;
        const hits = y.kws.filter(k => objLower.includes(k)).length;
        return hits < Math.min(2, y.kws.length);
      }).map(y => y.short);
      if (!missingYccd.length) {
        add("B. Mục I – Mục tiêu", "ok", 6,
          `Bao phủ đủ ${lesson.yccd.length} YCCĐ trọng tâm của ${lesson.name} (CT 2018)`, "", "o2");
      } else {
        add("B. Mục I – Mục tiêu", "warning", 6,
          `Có thể thiếu YCCĐ CT GDPT 2018: ${missingYccd.join("; ")}`,
          `Cần đối chiếu nguyên văn Thông tư 32/2018 ở tab Khung Gợi Ý Lớp ${cfg.grade}.`, "o2", "",
          "Bổ sung đầy đủ các ý YCCĐ còn thiếu vào mục 1 (Kiến thức) và mục 2a (Năng lực Tin học).");
      }
    }

    if (/nl[a-e]\b/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 5, "Có khai báo mã năng lực Tin học (NLa–NLe)", "", "o3");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 5,
        `Chưa khai báo mã thành phần năng lực Tin học`, "", "o3", "",
        `Thêm mã năng lực phù hợp: ${lesson.nlHint}.`);
    }

    const expectedRe = new RegExp(`\\b[1-6]\\.[1-6]\\.${expectedLevel}[a-z]?\\b`, "i");
    const wrongRe = new RegExp(`\\b[1-6]\\.[1-6]\\.(${wrongLevels.join("|")})[a-z]?\\b`, "i");
    const wrongMatch = objText.match(wrongRe);
    if (wrongMatch) {
      add("B. Mục I – Mục tiêu", "error", 6,
        `Dùng sai bậc Năng lực số cho Lớp ${cfg.grade}: phát hiện mã ${wrongMatch[0]} (đúng phải là bậc ${expectedLevel})`,
        "Theo TT 02/2025 & CV 3456: Lớp 6–7 là TC1; Lớp 8–9 là TC2; Lớp 10–12 là NC1.", "o4",
        findQuote(objText, wrongRe),
        `Đổi sang mã mức ${expectedLevel}, gợi ý cho bài này: ${lesson.nlsCodes.join(", ")}.`);
    } else if (expectedRe.test(objText) || /(02\/2025|3456)/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 6,
        `Có đối chiếu Năng lực số đúng chuẩn ${expectedLevel} (TT 02/2025 & CV 3456)`, "", "o4");
    } else if (/năng\s*lực\s*số/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "error", 6,
        `Có mục Năng lực số nhưng chưa thấy mã chỉ báo ${expectedLevel} (TT 02/2025 & CV 3456)`,
        "TA Na Nguyễn (Tuần 13): “Sai NL số, phải đối chiếu TT 02/2025. Nếu chưa biết viết thì không cần thêm vào.”", "o4",
        findQuote(objText, /năng\s*lực\s*số/i),
        `Gắn đúng mã chỉ báo ${expectedLevel}: ${lesson.nlsCodes.join(", ")}.`);
    } else {
      add("B. Mục I – Mục tiêu", "warning", 6,
        `Chưa bổ sung Năng lực số theo TT 02/2025 & CV 3456`, "", "o4", "",
        `Gợi ý mã ${expectedLevel} cho Lớp ${cfg.grade}: ${lesson.nlsCodes.join(", ")}.`);
    }

    if (/năng\s*lực\s*chung|giao\s*tiếp\s*và\s*hợp\s*tác|giải\s*quyết\s*vấn\s*đề/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 3, "Có mục Năng lực chung", "", "o5");
    } else {
      add("B. Mục I – Mục tiêu", "warning", 3, "Chưa thấy mục Năng lực chung", "", "o5", "",
        "Chọn biểu hiện Năng lực chung trong CT Tổng thể 2018 rồi gắn đuôi cụ thể vào nhiệm vụ của bài này.");
    }

    if (/phẩm\s*chất/i.test(objText)) {
      add("B. Mục I – Mục tiêu", "ok", 3, "Có mục Phẩm chất", "", "o6");
      const emptyQualRe = /(?:^|\n)\s*[-–•]\s*(?:trách\s*nhiệm|chăm\s*chỉ|trung\s*thực|nhân\s*ái|yêu\s*nước)\s*:\s*(?:\n|$)/i;
      if (emptyQualRe.test(objText)) {
        add("B. Mục I – Mục tiêu", "error", 3,
          "Có đầu mục Phẩm chất bị bỏ trống nội dung biểu hiện",
          "Mỗi phẩm chất liệt kê phải kèm biểu hiện hành vi cụ thể gắn với bài học.", "o6",
          findQuote(objText, emptyQualRe),
          "Viết bổ sung biểu hiện cụ thể ngay sau dấu hai chấm hoặc xóa dòng trống.");
      }
    } else {
      add("B. Mục I – Mục tiêu", "error", 3, "Thiếu mục 3. Về phẩm chất", "Bắt buộc theo CV 5512 Phụ lục IV.", "o6", "",
        "Thêm mục 3. Về phẩm chất (VD: Trách nhiệm, Trung thực, Chăm chỉ) gắn hành vi cụ thể của HS.");
    }

    // Check if NLS codes declared in Mục I also appear in Mục III (per TS. Kiều Phương Thuỳ slide 25-26 & Bộ GDĐT sample)
    const declaredNls = [...new Set((objText.match(/\b[1-6]\.[1-6]\.(?:CB[12]|TC[12]|NC1)[a-z]?\b/gi) || []).map(s => s.toUpperCase()))];
    if (declaredNls.length && secs.procText) {
      const procUpper = secs.procText.toUpperCase();
      const usedInProc = declaredNls.filter(c => procUpper.includes(c));
      if (usedInProc.length) {
        add("B. Mục I – Mục tiêu", "ok", 3,
          `Mã Năng lực số đã được gắn cụ thể vào Hoạt động ở Mục III (${usedInProc.join(", ")})`, "", "o4");
      } else {
        add("B. Mục I – Mục tiêu", "warning", 3,
          `Đã khai báo mã NLS ở Mục I (${declaredNls.join(", ")}) nhưng chưa thấy gắn vào mục tiêu từng Hoạt động ở Mục III`,
          "Theo tài liệu tập huấn NLS Bộ GDĐT & slide TS. Kiều Phương Thuỳ (tr. 25–26, 97–102), nên chỉ rõ mã NLS phát triển ở hoạt động nào.", "o4", "",
          `Bổ sung mã ${declaredNls.join(", ")} vào mục a) Mục tiêu của các hoạt động tương ứng trong Phần III.`);
      }
    }
  } else {
    add("B. Mục I – Mục tiêu", "error", 20, "Thiếu hẳn mục I. MỤC TIÊU (sai khung CV 5512)", "", "o1", "",
      "Thêm mục I. MỤC TIÊU gồm: 1. Về kiến thức, 2. Về năng lực, 3. Về phẩm chất.");
  }

  // --- GROUP C: MỤC II – THIẾT BỊ & HỌC LIỆU ---
  const matText = secs.matText;
  const procText = secs.procText || "";

  if (matText) {
    add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 4, "Có mục II. Thiết bị dạy học và học liệu", "", "m1");
    const firstMatLine = (matText.split("\n")[0] || "").trim();
    if (!/học\s*liệu/i.test(firstMatLine)) {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "warning", 2,
        "Tiêu đề Mục II thiếu cụm “VÀ HỌC LIỆU” theo đúng tên CV 5512",
        "Khung chuẩn Phụ lục IV CV 5512 là: “II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU”.", "m1",
        `Tiêu đề hiện tại: “${firstMatLine}”`,
        "Sửa thành: II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU.");
    }

    const verbMatRe = /(?:nghiên\s+cứu\s+nội\s+dung|đọc\s+và\s+tìm\s+hiểu\s+trước)/i;
    if (verbMatRe.test(matText)) {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "error", 5,
        "Dùng cụm động từ (“Nghiên cứu nội dung / Đọc và tìm hiểu trước”) trong mục Thiết bị & Học liệu",
        "TA Na Nguyễn (Tuần 13): Không dùng động từ ở đây vì không phải thiết bị hay học liệu.", "m3",
        findQuote(matText, verbMatRe),
        "Xóa cụm này, chỉ liệt kê danh từ: SGK (ghi rõ trang), slide bài giảng (có link), PHT, giấy A0/A4, bút dạ...");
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
        `Mục III có sử dụng nhưng Mục II CHƯA khai báo: ${missingItems.join(", ")}`,
        "Nguyên tắc: phần dưới dùng gì thì phần trên phải liệt kê đủ.", "m1", "",
        `Bổ sung ngay “${missingItems.join(", ")}” vào mục II. Thiết bị dạy học và học liệu.`);
    } else {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 6,
        "Khớp học liệu cơ bản (A0/A4/bút dạ/PHT) giữa Mục II và Mục III", "", "m1");
    }

    if (meta.linkCount > 0) {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 4,
        `Tìm thấy ${meta.linkCount} đường dẫn (link slide / học liệu / video) trong bài`, "", "m2");
    } else {
      add("C. Mục II – Thiết bị dạy học & Học liệu", "warning", 4,
        "Không thấy link slide / học liệu số đính kèm",
        "TA Tuần 13 bắt lỗi: “Không thấy link slide…”.", "m2", "",
        "Gắn link Google Slides / Canva / Drive (đã mở quyền xem) cạnh dòng Slide bài giảng.");
    }

    if (meta.isDocx || meta.ext === "odt") {
      if (meta.mediaCount > 0) {
        add("C. Mục II – Thiết bị dạy học & Học liệu", "ok", 4,
          `Tệp có ${meta.mediaCount} hình ảnh/tư liệu trực quan nhúng sẵn`, "", "m4");
      } else {
        add("C. Mục II – Thiết bị dạy học & Học liệu", "warning", 4,
          "Tệp chưa có hình ảnh minh họa trực quan nào",
          "TA Tuần 13 khuyên dùng ảnh chụp màn hình mô phỏng tình huống thay vì chỉ viết văn bản dài.", "m4", "",
          "Chèn thêm ảnh chụp màn hình minh họa tin giả, bình luận xúc phạm hoặc sơ đồ trực quan.");
      }
    }
  } else {
    add("C. Mục II – Thiết bị dạy học & Học liệu", "error", 10, "Thiếu hẳn mục II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU", "", "m1");
  }

  // --- GROUP D: MỤC III – TIẾN TRÌNH DẠY HỌC ---
  const groupD = `D. Mục III – Tiến trình dạy học (${cfg.periods} tiết = ${mins} phút)`;
  if (secs.procText) {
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
      add(groupD, "error", 6, `Thiếu hoạt động: ${missActs.join(", ")}`, "", "p2", "",
        "Bổ sung đủ 4 hoạt động: Khởi động, Hình thành kiến thức, Luyện tập, Vận dụng.");
    }

    const missingSteps = [1, 2, 3, 4].filter(n => !new RegExp(`bước\\s*${n}\\b`, "i").test(procText));
    if (!missingSteps.length) {
      add(groupD, "ok", 5, "Trình bày đủ Bước 1–4 trong tổ chức thực hiện", "", "p6");
    } else {
      add(groupD, "warning", 5, `Thiếu nhãn bước: Bước ${missingSteps.join(", ")}`, "", "p6", "",
        "Ghi rõ 4 bước: Chuyển giao nhiệm vụ → Thực hiện nhiệm vụ → Báo cáo, thảo luận → Kết luận, nhận định (kèm số phút).");
    }

    const actTimes = [...procText.matchAll(/(?:^|\n)\s*(?:[1-4]\.\s*)?(?:hoạt\s*động|hđ)\s*(?:[1-4]|khởi\s*động|hình\s*thành|luyện\s*tập|vận\s*dụng)[^\n]{0,70}?\((\d{1,3})\s*(?:phút|p|')\)/gi)].map(m => Number(m[1]));
    if (actTimes.length) {
      const sum = actTimes.reduce((a, b) => a + b, 0);
      if (sum === mins) {
        add(groupD, "ok", 8, `Tổng thời lượng các hoạt động chính = ${mins} phút (${actTimes.join(" + ")})`, "", "p1");
      } else {
        add(groupD, "warning", 8,
          `Tổng số phút ở tiêu đề hoạt động = ${sum} phút (khác ${mins} phút cho ${cfg.periods} tiết)`,
          `Các mốc đọc được: ${actTimes.join(" + ")} phút.`, "p1", "",
          `Điều chỉnh phân bổ phút để cộng đúng ${mins} phút (hoặc đổi lại Thời lượng ở thanh trên).`);
      }
    } else {
      add(groupD, "warning", 8,
        "Chưa ghi rõ số phút dạng “(X phút)” ở đầu mỗi hoạt động",
        "TA yêu cầu ghi rõ thời lượng cho cả hoạt động lẫn từng bước.", "p1", "",
        "Thêm (5 phút), (25 phút)... ngay sau tên từng hoạt động và từng Bước 1–4.");
    }

    if (/dự\s*kiến\s*(câu\s*)?trả\s*lời/i.test(procText) && /xử\s*l[íy]\s*của\s*g(iáo\s*)?v(iên)?/i.test(procText)) {
      add(groupD, "ok", 4, "Có bảng Dự kiến câu trả lời của HS & Xử lý của GV", "", "p5");
    } else {
      add(groupD, "warning", 4,
        "Chưa thấy đầy đủ bảng “Dự kiến câu trả lời” và “Xử lý của GV”",
        "Theo hướng dẫn HNUE, phần Sản phẩm nên lập bảng gồm phương án HS trả lời đúng, trả lời sai và cách xử lí của GV.", "p5");
    }

    const bigGroupRe = /\bnhóm\s+(10|11|12)\b/i;
    if (bigGroupRe.test(procText)) {
      add(groupD, "warning", 4,
        "Phát hiện nhóm đông (10–12 HS)",
        "TA Tuần 13 nhắc: nhóm đông + nhiệm vụ đơn giản dễ ỷ lại.", "p7",
        findQuote(procText, bigGroupRe),
        "Nên chia nhóm 4–6 HS cho HĐ thảo luận hoặc làm cá nhân ở HĐ Luyện tập.");
    }

    const draftRe = /giấy\s*nháp/i;
    if (draftRe.test(procText)) {
      add(groupD, "warning", 3,
        "Có yêu cầu ghi sản phẩm trên “giấy nháp”",
        "TA Tuần 13: Sản phẩm ghi giấy nháp khó trình bày, đối chiếu & chấm điểm.", "p5",
        findQuote(procText, draftRe),
        "Đổi thành Phiếu học tập số X (Phụ lục) hoặc giấy A0/A4.");
    }

    // Detect skipped sub-part label (e.g. "d) Sản phẩm", "e) Tổ chức thực hiện" skipping c)!)
    const skipSubRe = /(?:^|\n)\s*d\)\s*sản\s*phẩm/i;
    if (skipSubRe.test(procText)) {
      add(groupD, "error", 3,
        "Đánh nhầm thứ tự mục nhỏ: ghi “d) Sản phẩm” (nhảy cóc mất mục c)",
        "Theo CV 5512, mỗi hoạt động gồm đúng 4 mục: a) Mục tiêu, b) Nội dung, c) Sản phẩm, d) Tổ chức thực hiện.", "p6",
        findQuote(procText, skipSubRe),
        "Sửa “d) Sản phẩm” → “c) Sản phẩm” và “e) Tổ chức thực hiện” → “d) Tổ chức thực hiện”.");
    }
  } else {
    add(groupD, "error", 20, "Thiếu hẳn mục III. TIẾN TRÌNH DẠY HỌC", "", "p1");
  }

  // --- GROUP E: PHỤ LỤC, RUBRIC, TRẮC NGHIỆM & CHÍNH TẢ ---
  const appText = secs.appText;
  if (appText) {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 4, "Có mục IV. Phụ lục", "", "a1");

    const usedPht = new Set([...procText.matchAll(/phiếu\s*(?:học\s*tập|pht)\s*(?:số\s*)?0?(\d+)/gi)].map(m => Number(m[1])));
    const definedPht = new Set([...appText.matchAll(/phiếu\s*(?:học\s*tập|pht)\s*(?:số\s*)?0?(\d+)/gi)].map(m => Number(m[1])));
    const missingPht = [...usedPht].filter(n => !definedPht.has(n));
    if (missingPht.length) {
      add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "error", 6,
        `Mục III gọi Phiếu học tập số ${missingPht.join(", ")} nhưng Mục IV không thấy`, "", "a1", "",
        `Bổ sung mẫu Phiếu học tập số ${missingPht.join(", ")} vào Mục IV. Phụ lục.`);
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
          "Lỗi TA Na Nguyễn bắt ở Tuần 13.", "a2",
          findQuote(appText, /rubric|phiếu\s*đánh\s*giá/i),
          "Ghi rõ dưới tiêu đề Rubric: “(Sử dụng để đánh giá sản phẩm ở Hoạt động 4: Vận dụng)”.");
      }
    }
  } else {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "warning", 6,
      "Chưa thấy mục IV. Phụ lục (Phiếu học tập / Rubric đánh giá)", "", "a1", "",
      "Thêm mục IV. PHỤ LỤC chứa đầy đủ Phiếu học tập và Rubric.");
  }

  // Typos with exact quotes (including real errors from KHBD CUỐI KÌ.docx & Nhóm 1)
  const typos = [
    { re: /\btrang\s+wed\b|\bwed\b/i, msg: "Lỗi chính tả “wed”", fix: "Sửa “wed” → “web”." },
    { re: /\bdơ\s+tay\b/i, msg: "Lỗi chính tả “dơ tay”", fix: "Sửa “dơ tay” → “giơ tay”." },
    { re: /\bphóng\s+(?:ngừa|tránh)\b/i, msg: "Lỗi chính tả “phóng ngừa / phóng tránh”", fix: "Sửa thành “phòng ngừa / phòng tránh”." },
    { re: /\bbắt\s+trên\s+mạng\b/i, msg: "Thiếu từ “bắt trên mạng”", fix: "Sửa thành “bắt nạt trên mạng”." },
    { re: /\bhạot\s+động\b/i, msg: "Lỗi đánh máy “hạot động”", fix: "Sửa thành “hoạt động”." },
    { re: /\bthống\s+nhát\b/i, msg: "Lỗi đánh máy “thống nhát”", fix: "Sửa thành “thống nhất”." },
    { re: /\bquấy\s+dối\b/i, msg: "Lỗi chính tả “quấy dối”", fix: "Sửa thành “quấy rối”." },
    { re: /\bnhân\s+phảm\b/i, msg: "Lỗi đánh máy “nhân phảm”", fix: "Sửa thành “nhân phẩm”." },
    { re: /\btổn\s+tương\b/i, msg: "Lỗi đánh máy “tổn tương”", fix: "Sửa thành “tổn thương”." },
    { re: /\bgiả\s+mại\b/i, msg: "Lỗi đánh máy “giả mại”", fix: "Sửa thành “giả mạo”." },
    { re: /\bnắm\s+vứng\b/i, msg: "Lỗi đánh máy “nắm vứng”", fix: "Sửa thành “nắm vững” (và tránh dùng trong mục tiêu)." },
    { re: /\btiệp\s+đính\s+kèm\b/i, msg: "Lỗi chính tả “tiệp đính kèm”", fix: "Sửa thành “tệp đính kèm”." },
    { re: /\bngắn\s+ngừa\b/i, msg: "Lỗi chính tả “ngắn ngừa”", fix: "Sửa thành “ngăn ngừa”." }
  ];
  const hitTypos = typos.filter(t => t.re.test(raw));
  if (!hitTypos.length) {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 4,
      "Không phát hiện lỗi chính tả quen thuộc (wed / dơ tay / phóng ngừa / bắt trên mạng)", "", "a4");
  } else {
    hitTypos.forEach(t => add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "error", 3,
      t.msg, "Lỗi đánh máy từng xuất hiện trong sản phẩm mẫu.", "a4", findQuote(raw, t.re), t.fix));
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
      const winIdx = lens.indexOf(Math.max(...lens));
      const winner = ["A", "B", "C", "D"][winIdx];
      add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "warning", 3,
        `Câu trắc nghiệm #${idx + 1}: Phương án ${winner} dài vượt trội so với các phương án nhiễu`,
        "Đáp án đúng dài hơn hẳn rất dễ đoán bằng mẹo loại trừ.", "a3",
        `Phương án ${winner}: “${opts[winIdx].slice(0, 120)}${opts[winIdx].length > 120 ? "..." : ""}”`,
        "Rút gọn phương án dài hoặc viết thêm chi tiết hợp lí cho 3 phương án nhiễu.");
    }
  });
  if (mcBlocks.length && mcIssues === 0) {
    add("E. Mục IV – Phụ lục, Rubric, Trắc nghiệm & Chính tả", "ok", 3,
      `Đã quét ${mcBlocks.length} câu trắc nghiệm: độ dài các phương án tương đối cân đối`, "", "a3");
  }

  // --- GROUP F: CĂN LỀ, PHÔNG CHỮ, VĂN BẢN & CHECK RUBRIC ---
  const groupF = "F. Định dạng văn bản, Căn lề, Phông chữ & Rubric";

  // 1. Page size & margins (Nghị định 30/2020/NĐ-CP)
  if (meta.isDocx && meta.pageLayout) {
    const pl = meta.pageLayout;
    if (pl.wCm && pl.hCm) {
      const isA4 = Math.abs(pl.wCm - 21) <= 0.5 && Math.abs(pl.hCm - 29.7) <= 0.6;
      const isA4Land = Math.abs(pl.hCm - 21) <= 0.5 && Math.abs(pl.wCm - 29.7) <= 0.6;
      if (isA4 || isA4Land) {
        add(groupF, "ok", 3, `Khổ giấy chuẩn A4 (${pl.wCm} × ${pl.hCm} cm)`);
      } else {
        add(groupF, "warning", 3,
          `Khổ giấy chưa chuẩn A4 (${pl.wCm} × ${pl.hCm} cm)`,
          "Văn bản hành chính / KHBD Việt Nam theo NĐ 30/2020 dùng khổ A4 (21 × 29.7 cm).", null, "",
          "Vào Layout → Size → chọn A4.");
      }
    }
    if (pl.top != null && pl.bottom != null && pl.left != null && pl.right != null) {
      const badMargins = [];
      if (pl.top < 1.8 || pl.top > 2.7) badMargins.push(`Trên: ${pl.top}cm (chuẩn 2–2.5)`);
      if (pl.bottom < 1.8 || pl.bottom > 2.7) badMargins.push(`Dưới: ${pl.bottom}cm (chuẩn 2–2.5)`);
      if (pl.left < 2.8 || pl.left > 3.7) badMargins.push(`Trái: ${pl.left}cm (chuẩn 3–3.5)`);
      if (pl.right < 1.3 || pl.right > 2.2) badMargins.push(`Phải: ${pl.right}cm (chuẩn 1.5–2)`);
      if (!badMargins.length) {
        add(groupF, "ok", 4,
          `Căn lề đạt chuẩn NĐ 30/2020 (T:${pl.top} / D:${pl.bottom} / Tr:${pl.left} / P:${pl.right} cm)`);
      } else {
        add(groupF, "warning", 4,
          `Căn lề chưa chuẩn NĐ 30/2020: ${badMargins.join("; ")}`,
          "Chuẩn khuyến nghị: Trên/Dưới 2–2.5 cm, Trái 3–3.5 cm, Phải 1.5–2 cm.", null, "",
          "Vào Layout → Margins → Custom Margins để chỉnh lại.");
      }
    }
  }

  // 2. Font & font size consistency (.docx)
  if (meta.isDocx && meta.typography) {
    const fonts = Object.entries(meta.typography.fontCounts || {}).sort((a, b) => b[1] - a[1]);
    const mainFont = fonts[0]?.[0];
    if (fonts.length > 2) {
      add(groupF, "warning", 3,
        `Dùng trộn lẫn ${fonts.length} phông chữ: ${fonts.slice(0, 4).map(f => f[0]).join(", ")}`,
        "KHBD nên thống nhất 1 phông chữ duy nhất (thường là Times New Roman).", null, "",
        "Nhấn Ctrl+A rồi chọn lại phông Times New Roman cho toàn bộ văn bản.");
    } else if (mainFont && /times\s*new\s*roman/i.test(mainFont)) {
      add(groupF, "ok", 3, `Phông chữ chuẩn: Times New Roman`);
    } else if (mainFont) {
      add(groupF, "warning", 3,
        `Phông chữ chính đang là “${mainFont}” (khuyến nghị Times New Roman)`, "", null, "",
        "Đổi phông chữ sang Times New Roman (cỡ 13–14pt) để thống nhất thể thức.");
    }

    const sizes = Object.entries(meta.typography.sizeCounts || {}).sort((a, b) => b[1] - a[1]);
    const mainSize = Number(sizes[0]?.[0]);
    if (mainSize) {
      if (mainSize >= 12 && mainSize <= 14) {
        add(groupF, "ok", 2, `Cỡ chữ nội dung chính hợp lí (${mainSize}pt)`);
      } else {
        add(groupF, "warning", 2,
          `Cỡ chữ nội dung chính đang là ${mainSize}pt (nên dùng 13–14pt)`, "", null, "",
          "Điều chỉnh cỡ chữ văn bản chính về 13pt hoặc 14pt.");
      }
    }

    if (meta.typography.alignedCount > 5 && meta.typography.justifiedCount === 0) {
      add(groupF, "warning", 2,
        "Chưa thấy đoạn văn nào căn đều hai bên (Justify)",
        "Các đoạn mô tả mục tiêu, nội dung và kết luận nên căn đều hai bên cho gọn gàng.", null, "",
        "Chọn các đoạn văn nội dung → Ctrl+J (Justify).");
    }
  }

  // 3. Text spacing & punctuation errors (all formats)
  const doubleSpaces = (raw.match(/[^\S\r\n]{2,}/g) || []).length;
  const spaceBeforePunct = (raw.match(/[^\s]\s+[,.:;!?]/g) || []).length;
  if (doubleSpaces > 5) {
    add(groupF, "warning", 2,
      `Phát hiện ${doubleSpaces} chỗ thừa khoảng trắng liên tiếp (≥2 dấu cách)`,
      "Nên dọn khoảng trắng thừa để văn bản trình bày chuyên nghiệp.", null,
      findQuote(raw, /[^\S\r\n]{2,}/),
      "Trong Word nhấn Ctrl+H: tìm 2 dấu cách → thay bằng 1 dấu cách.");
  } else {
    add(groupF, "ok", 2, "Không bị lỗi thừa khoảng trắng hàng loạt");
  }
  if (spaceBeforePunct > 3) {
    add(groupF, "warning", 2,
      `Phát hiện ${spaceBeforePunct} chỗ đặt dấu cách trước dấu câu (, . : ;)`,
      "Theo quy tắc gõ tiếng Việt, không gõ khoảng trắng trước dấu câu.", null,
      findQuote(raw, /[^\s]\s+[,.:;!?]/),
      "Xóa dấu cách trước dấu phẩy, chấm, hai chấm, chấm phẩy.");
  }

  // 4. Deep Rubric math check (from .docx tables)
  if (meta.isDocx && Array.isArray(meta.tables) && meta.tables.length) {
    const rubricTbl = meta.tables.find(rows => {
      const flat = rows.flat().join(" ").toLowerCase();
      return /tiêu\s*chí/.test(flat) && /(mức\s*1|chưa\s*đạt|điểm)/.test(flat);
    });
    if (rubricTbl) {
      const critPoints = [];
      const rowWarnings = [];
      const headerMaxMatch = (rubricTbl[0] || []).join(" ").match(/(?:2[,.]5\s*[-–]\s*3|3\s*đ|tốt[^)]*?(\d+(?:[,.]\d+)?)\s*đ)/i);
      const globalTopMax = headerMaxMatch ? parseFloat((headerMaxMatch[1] || "3").replace(",", ".")) : null;

      rubricTbl.slice(1).forEach(cells => {
        const first = cells[0] || "";
        const m = first.match(/(\d+(?:[,.]\d+)?)\s*(?:điểm|đ)\b/i);
        if (m) {
          const pts = parseFloat(m[1].replace(",", "."));
          if (pts > 0 && pts < 10) {
            critPoints.push(pts);
            if (globalTopMax && pts < globalTopMax) {
              rowWarnings.push(`“${first.slice(0, 35)}” chỉ tối đa ${pts}đ < mức cột đầu bảng (${globalTopMax}đ)`);
            }
          }
        }
      });

      if (critPoints.length >= 2) {
        const sumPts = Math.round(critPoints.reduce((a, b) => a + b, 0) * 100) / 100;
        if (Math.abs(sumPts - 10) < 0.01 || Math.abs(sumPts - 100) < 0.01) {
          add(groupF, "ok", 4, `Rubric cộng đúng tổng ${sumPts} điểm (${critPoints.join(" + ")} = ${sumPts}đ)`);
        } else {
          add(groupF, "error", 4,
            `Tổng điểm các tiêu chí trong Rubric = ${sumPts}đ (không bằng 10đ hoặc 100đ!)`,
            `Các mức đọc được: ${critPoints.join(" + ")}đ.`, "a2", "",
            "Chỉnh lại trọng số từng tiêu chí sao cho tổng cộng đúng 10 điểm (hoặc 100 điểm theo thang 100).");
        }
      }
      if (rowWarnings.length) {
        add(groupF, "error", 4,
          "Mâu thuẫn thang điểm trong bảng Rubric (lỗi TA Na Nguyễn Tuần 13!)",
          rowWarnings.join("; "), "a2", "",
          "Điều chỉnh nhãn điểm ở tiêu đề cột (VD: ghi tỉ lệ % hoặc tách rõ thang điểm riêng cho từng tiêu chí).");
      }
    }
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

  if (saveToHistory) {
    saveScanToHistory(lastScan);
  }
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
            ${f.quote ? `<div class="finding-quote">📍 ${escapeHtml(f.quote)}</div>` : ""}
            ${f.snippet ? `<div class="finding-snippet">${escapeHtml(f.snippet)}</div>` : ""}
            ${f.fix ? `<div class="finding-fix">💡 <strong>Cách sửa:</strong> ${escapeHtml(f.fix)}</div>` : ""}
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

// ==========================================
// HISTORY (LOCAL + FIREBASE FIRESTORE)
// ==========================================
async function saveScanToHistory(scan) {
  const { meta, findings, score } = scan;
  const errs = findings.filter(f => f.level === "error").length;
  const warns = findings.filter(f => f.level === "warning").length;
  const oks = findings.filter(f => f.level === "ok").length;

  const list = loadLocalHistory();
  const prevSame = list.find(it => it.fileName === meta.fileName || it.grade === cfg.grade);
  const delta = prevSame ? score - prevSame.score : null;

  const entry = {
    id: `s_${Date.now()}`,
    userKey: userSlug(currentUser),
    userName: currentUser?.name || "Khách",
    userClass: currentUser?.className || "",
    fileName: meta.fileName,
    grade: cfg.grade,
    periods: cfg.periods,
    lessonName: getLesson().name,
    score,
    delta,
    errs,
    warns,
    oks,
    createdAt: new Date().toISOString(),
    meta: {
      fileName: meta.fileName,
      isDocx: !!meta.isDocx,
      ext: meta.ext || "",
      wordCount: meta.wordCount || 0,
      tableCount: meta.tableCount || 0,
      mediaCount: meta.mediaCount || 0,
      linkCount: meta.linkCount || 0,
      pageCount: meta.pageCount || 0,
      existingComments: meta.existingComments || []
    },
    findings
  };

  list.unshift(entry);
  saveLocalHistory(list);
  renderHistory();
  updateHistoryBadge();

  if (firestoreDb) {
    try {
      await firestoreDb.collection("khbd_history").doc(entry.id).set(entry);
      const badge = document.getElementById("sync-badge");
      if (badge) badge.textContent = "☁️ Đã lưu lên Firebase";
    } catch (e) {
      const badge = document.getElementById("sync-badge");
      if (badge) badge.textContent = "⚠️ Lưu cục bộ (Firebase bị từ chối)";
    }
  }
}

async function fetchCloudHistory() {
  if (!firestoreDb) return;
  const uk = userSlug(currentUser);
  try {
    const snap = await firestoreDb
      .collection("khbd_history")
      .where("userKey", "==", uk)
      .limit(30)
      .get();
    const cloudItems = [];
    snap.forEach(doc => cloudItems.push(doc.data()));
    cloudItems.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    if (cloudItems.length) {
      saveLocalHistory(cloudItems);
    }
    renderHistory();
    updateHistoryBadge();
  } catch {
    // keep local history if cloud rules block read
  }
}

function renderHistory() {
  const container = document.getElementById("history-container");
  if (!container) return;
  const list = loadLocalHistory();
  if (!list.length) {
    container.innerHTML = `<div class="muted" style="padding:14px 0;">Chưa có lịch sử chấm nào cho tài khoản này. Hãy tải tệp và bấm <strong>“🚀 Chấm bài ngay”</strong>!</div>`;
    return;
  }

  container.innerHTML = list.map(it => {
    const dt = new Date(it.createdAt);
    const timeStr = isNaN(dt) ? it.createdAt : dt.toLocaleString("vi-VN");
    const deltaHtml = it.delta == null
      ? `<span class="delta-same">Lần đầu</span>`
      : it.delta > 0
      ? `<span class="delta-up">▲ +${it.delta}đ</span>`
      : it.delta < 0
      ? `<span class="delta-down">▼ ${it.delta}đ</span>`
      : `<span class="delta-same">= 0đ</span>`;
    const color = it.score >= 85 ? "var(--pass)" : it.score >= 65 ? "var(--warn)" : "var(--fix)";

    return `
      <div class="history-row">
        <div class="history-score" style="color:${color};">
          ${it.score}<div style="font-size:0.7rem;color:var(--muted);">/100</div>
          ${deltaHtml}
        </div>
        <div class="history-row-main">
          <div class="history-title">📄 ${escapeHtml(it.fileName)}</div>
          <div class="history-meta">
            Lớp ${escapeHtml(it.grade)} (${it.periods} tiết) · ${escapeHtml(timeStr)} ·
            <span style="color:var(--fix);font-weight:700;">❌ ${it.errs} lỗi</span> ·
            <span style="color:var(--warn);font-weight:700;">⚠️ ${it.warns} cảnh báo</span> ·
            <span style="color:var(--pass);font-weight:700;">✅ ${it.oks} đạt</span>
          </div>
        </div>
        <div class="action-group">
          <button type="button" class="btn btn-secondary" data-view-id="${escapeHtml(it.id)}">👁️ Xem lại</button>
          <button type="button" class="btn btn-danger-outline" data-del-id="${escapeHtml(it.id)}">🗑️</button>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-view-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const entry = loadLocalHistory().find(x => x.id === btn.dataset.viewId);
      if (!entry) return;
      lastScan = { meta: entry.meta, findings: entry.findings, score: entry.score };
      currentSevFilter = "all";
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c.dataset.sev === "all"));
      renderScanResults(lastScan);
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "scanner"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-scanner"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  container.querySelectorAll("[data-del-id]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.delId;
      saveLocalHistory(loadLocalHistory().filter(x => x.id !== id));
      renderHistory();
      updateHistoryBadge();
      if (firestoreDb) {
        try { await firestoreDb.collection("khbd_history").doc(id).delete(); } catch {}
      }
    });
  });
}

document.getElementById("btn-clear-history").addEventListener("click", async () => {
  if (!confirm("Xóa toàn bộ lịch sử chấm của tài khoản hiện tại?")) return;
  const old = loadLocalHistory();
  saveLocalHistory([]);
  renderHistory();
  updateHistoryBadge();
  if (firestoreDb) {
    for (const it of old) {
      try { await firestoreDb.collection("khbd_history").doc(it.id).delete(); } catch {}
    }
  }
});

document.getElementById("btn-refresh-cloud").addEventListener("click", async () => {
  if (!firestoreDb) {
    alert("Chưa gắn Firebase Config. Bấm nút “☁️ Cấu hình Firebase” để dán firebaseConfig.");
    return;
  }
  await fetchCloudHistory();
  alert("Đã tải lại lịch sử từ Firebase!");
});

// ==========================================
// LOGIN MODAL (Name + Class like quiz apps)
// ==========================================
const loginModal = document.getElementById("login-modal");
document.getElementById("btn-open-login").addEventListener("click", () => {
  document.getElementById("login-name").value = currentUser?.name || "";
  document.getElementById("login-class").value = currentUser?.className || "";
  loginModal.classList.remove("hidden");
});
document.getElementById("btn-cancel-login").addEventListener("click", () => loginModal.classList.add("hidden"));
document.getElementById("btn-save-login").addEventListener("click", async () => {
  const name = document.getElementById("login-name").value.trim();
  const className = document.getElementById("login-class").value.trim();
  if (!name || !className) {
    alert("Vui lòng nhập đầy đủ Họ và tên và Lớp!");
    return;
  }
  currentUser = { name, className };
  localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
  loginModal.classList.add("hidden");
  renderUserBadge();
  renderHistory();
  if (firestoreDb) await fetchCloudHistory();
});

// ==========================================
// FIREBASE CONFIG MODAL
// ==========================================
const fbModal = document.getElementById("fb-modal");
document.getElementById("btn-open-fb-cfg").addEventListener("click", () => {
  const saved = localStorage.getItem(FB_CFG_KEY) || (window.KHBD_FIREBASE_CONFIG ? JSON.stringify(window.KHBD_FIREBASE_CONFIG, null, 2) : "");
  document.getElementById("fb-config-input").value = saved;
  document.getElementById("fb-status-msg").classList.add("hidden");
  fbModal.classList.remove("hidden");
});
document.getElementById("btn-cancel-fb").addEventListener("click", () => fbModal.classList.add("hidden"));
document.getElementById("btn-clear-fb-cfg").addEventListener("click", () => {
  localStorage.removeItem(FB_CFG_KEY);
  initFirebase();
  fbModal.classList.add("hidden");
});
document.getElementById("btn-save-fb-cfg").addEventListener("click", async () => {
  const raw = document.getElementById("fb-config-input").value.trim();
  const msg = document.getElementById("fb-status-msg");
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.projectId || !parsed.apiKey) throw new Error("Thiếu apiKey hoặc projectId.");
    localStorage.setItem(FB_CFG_KEY, JSON.stringify(parsed));
    const ok = initFirebase();
    msg.classList.remove("hidden", "err");
    msg.textContent = ok ? `✅ Đã kết nối Firebase project: ${parsed.projectId}` : "⚠️ Chưa khởi tạo được Firebase.";
    if (ok) await fetchCloudHistory();
  } catch (err) {
    msg.classList.remove("hidden");
    msg.classList.add("err");
    msg.textContent = `❌ JSON không hợp lệ: ${err.message}`;
  }
});

// Config selector listeners
document.getElementById("cfg-grade").addEventListener("change", (e) => {
  cfg.grade = e.target.value;
  const prof = getProfile();
  cfg.periods = prof.defaultPeriods;
  cfg.lessonId = prof.defaultLesson;
  saveCfg();
  syncHeaderAndConfigUI();
  if (lastScan) runScan(lastScan.meta, false);
});

document.getElementById("cfg-periods").addEventListener("change", (e) => {
  cfg.periods = Number(e.target.value);
  saveCfg();
  syncHeaderAndConfigUI();
  if (lastScan) runScan(lastScan.meta, false);
});

document.getElementById("cfg-orient").addEventListener("change", (e) => {
  cfg.orient = e.target.value;
  saveCfg();
  syncHeaderAndConfigUI();
});

document.getElementById("cfg-lesson").addEventListener("change", (e) => {
  cfg.lessonId = e.target.value;
  const selected = getLesson();
  if (selected && selected.periods) {
    cfg.periods = selected.periods;
  }
  saveCfg();
  syncHeaderAndConfigUI();
  if (lastScan) runScan(lastScan.meta, false);
});

// Init
syncHeaderAndConfigUI();
renderUserBadge();
renderChecklist();
renderCirculars();
renderComments();
renderHistory();
window.addEventListener("load", async () => {
  if (initFirebase()) await fetchCloudHistory();
  if (!currentUser) {
    loginModal.classList.remove("hidden");
  }
});
