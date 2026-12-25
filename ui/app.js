// UI Controller cho Kiểm Duyệt KHBD Tin học 6–12 (Module hóa hoàn toàn, không hardcode Lớp 9 Bài 4)
(function () {
  const CHECKLIST_KEY = "khbd_checklist_state_v2";
  const CFG_KEY = "khbd_cfg_6_12_v2";
  const USER_KEY = "khbd_user_profile_v1";
  const FB_CFG_KEY = "khbd_firebase_cfg_v1";
  const HISTORY_PREFIX = "khbd_scan_history_v1_";

  function safeJson(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  }

  let checklistState = safeJson(CHECKLIST_KEY, {});
  let cfg = safeJson(CFG_KEY, {
    grade: "9",
    book: "KNTT",
    orient: "core",
    periods: 1,
    customPeriods: 10,
    lessonId: "tin9-bai4"
  });
  let currentUser = safeJson(USER_KEY, null);
  let stagedDoc = null;
  let lastScan = null;
  let currentSevFilter = "all";
  let firestoreDb = null;

  function saveCfg() { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
  function saveChecklist() { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklistState)); }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function gradeToTier(g) {
    const n = Number(g);
    if (n <= 7) return "TC1";
    if (n <= 9) return "TC2";
    return "NC1";
  }

  function gradeToScenarioTierKey(g) {
    const n = Number(g);
    if (n <= 7) return "L6-L7";
    if (n <= 9) return "L8-L9";
    return "L10-L11-L12";
  }

  function getActivePeriods() {
    return cfg.periods === "custom" ? Math.max(1, Number(cfg.customPeriods) || 1) : Number(cfg.periods) || 1;
  }

  function getFilteredLessons() {
    const g = Number(cfg.grade);
    const list = (window.LESSONS_6_12 || []).filter(l => {
      if (l.grade !== g) return false;
      if (g >= 10) {
        if (cfg.orient === "CD") return l.orientation === "CD";
        if (cfg.orient === "ICT") return l.orientation === "core" || l.orientation === "ICT";
        if (cfg.orient === "CS") return l.orientation === "core" || l.orientation === "CS";
        return l.orientation !== "CD";
      }
      return true;
    });
    const generalItem = {
      id: `gen-${g}`,
      grade: g,
      level: g <= 9 ? "THCS" : "THPT",
      nlsTier: gradeToTier(g),
      orientation: cfg.orient,
      book: cfg.book,
      topicCT2018: `Tất cả các chủ đề – Tin học ${g}`,
      topicBook: `Kiểm tra chung – Tin học ${g}`,
      title: `Kiểm tra chung bất kì bài nào – Tin học ${g}`,
      periods: g <= 9 ? 1 : 2,
      yccd: [],
      yccdKeywords: [],
      tinCompetencies: ["NLa", "NLb", "NLc", "NLd", "NLe"],
      nlsCodes: [],
      suggestedTools: ["Slide bài giảng", "Padlet", "Quizizz", "Phiếu học tập"],
      isGeneral: true
    };
    return [...list, generalItem];
  }

  function getActiveLesson() {
    const list = getFilteredLessons();
    return list.find(l => l.id === cfg.lessonId) || list[0];
  }

  function getContext() {
    const lesson = getActiveLesson();
    const periods = getActivePeriods();
    const mins = periods * 45;
    const nlsTier = gradeToTier(cfg.grade);
    const bookObj = window.BOOK_OPTIONS[cfg.book] || window.BOOK_OPTIONS.KNTT;
    return {
      grade: cfg.grade,
      nlsTier,
      book: cfg.book,
      bookObj,
      bookName: bookObj.name,
      orient: cfg.orient,
      periods,
      mins,
      lesson,
      lessonTitle: lesson.title,
      nlsCodes: lesson.nlsCodes || [],
      tinComps: lesson.tinCompetencies || []
    };
  }

  // ======================================================
  // USER PROFILE & FIREBASE FIRESTORE SYNC
  // ======================================================
  function userSlug(u) {
    if (!u || !u.name) return "guest";
    return `${u.name}_${u.className || ""}`.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "guest";
  }

  function historyStorageKey() { return HISTORY_PREFIX + userSlug(currentUser); }
  function loadLocalHistory() { return safeJson(historyStorageKey(), []); }
  function saveLocalHistory(list) {
    try { localStorage.setItem(historyStorageKey(), JSON.stringify(list.slice(0, 40))); } catch {}
  }

  function initFirebase() {
    let fbCfg = safeJson(FB_CFG_KEY, null) || window.KHBD_FIREBASE_CONFIG || null;
    const badge = document.getElementById("sync-badge");
    if (!fbCfg || !fbCfg.projectId) {
      firestoreDb = null;
      if (badge) badge.textContent = "💾 Lưu cục bộ";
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
    } catch {
      firestoreDb = null;
      if (badge) badge.textContent = "⚠️ Lỗi kết nối Firebase";
      return false;
    }
  }

  function renderUserBadge() {
    const el = document.getElementById("user-display-name");
    if (el) {
      el.textContent = currentUser && currentUser.name
        ? `${currentUser.name} (${currentUser.className})`
        : "Khách (chưa đăng nhập)";
    }
    const note = document.getElementById("history-owner-note");
    if (note) {
      note.textContent = currentUser && currentUser.name
        ? `Lịch sử của: ${currentUser.name} – Lớp ${currentUser.className}`
        : "Đang lưu ở chế độ Khách. Bấm “Đổi” trên góc phải để nhập Họ tên + Lớp.";
    }
    const badge = document.getElementById("history-count-badge");
    if (badge) badge.textContent = loadLocalHistory().length;
  }

  // ======================================================
  // 5-FIELD CONFIG BAR + DYNAMIC SYNC ACROSS ALL 6 TABS
  // ======================================================
  function syncAllUI() {
    const g = Number(cfg.grade);
    const isThpt = g >= 10;
    document.getElementById("cfg-grade").value = cfg.grade;
    document.getElementById("cfg-book").value = cfg.book;
    document.getElementById("cfg-orient").value = cfg.orient;
    document.getElementById("cfg-orient-wrap").classList.toggle("hidden", !isThpt);

    const pSel = document.getElementById("cfg-periods");
    const pCustom = document.getElementById("cfg-custom-periods");
    if (cfg.periods === "custom") {
      pSel.value = "custom";
      pCustom.classList.remove("hidden");
      pCustom.value = cfg.customPeriods || 10;
    } else {
      pSel.value = String(cfg.periods);
      pCustom.classList.add("hidden");
    }

    // Build optgrouped lesson selector
    const lessons = getFilteredLessons();
    if (!lessons.some(l => l.id === cfg.lessonId)) {
      cfg.lessonId = lessons[0].id;
      saveCfg();
    }
    const lessonSel = document.getElementById("cfg-lesson");
    const byTopic = new Map();
    lessons.forEach(l => {
      const grp = l.isGeneral ? "Kiểm tra tổng quát" : (l.topicBook || l.topicCT2018);
      if (!byTopic.has(grp)) byTopic.set(grp, []);
      byTopic.get(grp).push(l);
    });
    lessonSel.innerHTML = [...byTopic.entries()].map(([grp, items]) =>
      `<optgroup label="${escapeHtml(grp)}">${items.map(l =>
        `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)}</option>`
      ).join("")}</optgroup>`
    ).join("");
    lessonSel.value = cfg.lessonId;

    const ctx = getContext();
    document.getElementById("brand-badge").textContent = `TIN ${ctx.grade} · ${ctx.nlsTier}`;
    const orientTxt = isThpt ? ` · ${cfg.orient === "ICT" ? "ICT" : cfg.orient === "CS" ? "CS" : cfg.orient === "CD" ? "Chuyên đề" : "Cốt lõi"}` : "";
    document.getElementById("header-subtitle").innerHTML =
      `${escapeHtml(ctx.lesson.topicBook)} · <strong>${escapeHtml(ctx.lesson.title)}</strong> · Bộ sách <em>${escapeHtml(ctx.bookName)}</em>`;
    document.getElementById("student-meta").textContent =
      `Lớp ${ctx.grade} (${ctx.nlsTier}${orientTxt}) · ${ctx.periods} tiết (${ctx.mins} phút)`;
    document.getElementById("tab-btn-blueprint").textContent = `🧭 Khung Gợi Ý Lớp ${ctx.grade} (${ctx.mins}')`;

    // Sync lookup default tier to current grade tier
    const tierLookup = document.getElementById("nls-lookup-tier");
    if (tierLookup && ["TC1", "TC2", "NC1"].includes(ctx.nlsTier)) {
      tierLookup.value = ctx.nlsTier;
    }

    renderChecklist();
    renderScannerRefBar();
    renderReferences();
    renderDynamicLessonNlsCard();
    renderNlsLookup();
    renderBlueprint();
  }

  function getMatchingReferences(ctx, externalOnly = false) {
    const g = Number(ctx.grade);
    return (window.REFERENCE_SOURCES || []).filter(ref => {
      if (externalOnly && !ref.url) return false;
      const gradeOk = !ref.grades || ref.grades.includes(g);
      const bookOk = !ref.books || ref.books.includes(ctx.book);
      const explicitLesson = ref.lessonIds && ref.lessonIds.includes(ctx.lesson?.id);
      return explicitLesson || (gradeOk && bookOk);
    });
  }

  function renderScannerRefBar() {
    const bar = document.getElementById("scanner-ref-bar");
    if (!bar) return;
    const ctx = getContext();
    const refs = getMatchingReferences(ctx, true);
    if (!refs.length) {
      bar.classList.add("hidden");
      bar.innerHTML = "";
      return;
    }
    const primary = refs[0];
    const isExactLesson = primary.lessonIds && primary.lessonIds.includes(ctx.lesson?.id);
    bar.classList.remove("hidden");
    bar.innerHTML = `
      <div class="ref-banner-main">
        <div class="ref-banner-head">
          <span class="tag tag-CT2018">📚 Nguồn tham khảo chính thức</span>
          ${isExactLesson ? `<span class="tag tag-ok">★ Khớp bài đang chọn</span>` : ""}
          <span class="circular-date">${escapeHtml(primary.date || "")}</span>
        </div>
        <div class="ref-banner-title">${escapeHtml(primary.title)}</div>
        <div class="muted" style="font-size:0.84rem;">${escapeHtml(primary.desc)}</div>
      </div>
      <div class="ref-banner-actions">
        <a class="btn btn-primary ref-link-btn" href="${escapeHtml(primary.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(primary.linkLabel || "Mở tài liệu ↗")}</a>
        <button type="button" class="btn btn-secondary" id="btn-jump-references">Xem tất cả nguồn</button>
      </div>
    `;
    const jumpBtn = document.getElementById("btn-jump-references");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        switchTab("circulars");
        document.getElementById("references-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function renderReferences() {
    const container = document.getElementById("references-container");
    if (!container) return;
    const ctx = getContext();
    const g = Number(ctx.grade);
    const list = window.REFERENCE_SOURCES || [];
    container.innerHTML = list.map(ref => {
      const isMatch = (ref.lessonIds && ref.lessonIds.includes(ctx.lesson?.id)) ||
        (ref.url && ref.grades?.includes(g) && ref.books?.includes(ctx.book));
      return `
        <div class="circular-card ${isMatch ? "ref-card-highlight" : ""}">
          <div class="badge-row">
            <span class="tag ${escapeHtml(ref.tagClass || "tag-CV5512")}">${escapeHtml(ref.badge)}</span>
            ${isMatch ? `<span class="tag tag-ok">★ Khớp cấu hình hiện tại</span>` : ""}
            <span class="circular-date">${escapeHtml(ref.date || "")}</span>
          </div>
          <h4>${escapeHtml(ref.title)}</h4>
          <p class="muted" style="margin:6px 0 0;">${escapeHtml(ref.desc)}</p>
          ${ref.url ? `<div style="margin-top:10px;"><a class="btn btn-primary ref-link-btn" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ref.linkLabel || "Mở tài liệu tham khảo ↗")}</a></div>` : ""}
        </div>
      `;
    }).join("");
  }

  // ======================================================
  // TAB 1: UPLOAD, STAGING, SAMPLES & GRADING
  // ======================================================
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("docx-input");

  dropZone.addEventListener("click", (e) => {
    if (e.target.closest("button") || e.target.closest("label") || e.target.closest("select")) return;
    fileInput.click();
  });
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); }
  });
  ["dragenter", "dragover"].forEach(ev => dropZone.addEventListener(ev, e => { e.preventDefault(); dropZone.classList.add("dragover"); }));
  ["dragleave", "drop"].forEach(ev => dropZone.addEventListener(ev, e => { e.preventDefault(); dropZone.classList.remove("dragover"); }));
  dropZone.addEventListener("drop", (e) => {
    const f = e.dataTransfer?.files?.[0];
    if (f) handleFile(f);
  });
  fileInput.addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  });

  async function handleFile(file) {
    const statusEl = document.getElementById("loaded-file-name");
    statusEl.innerHTML = `⏳ Đang đọc tệp: <strong>${escapeHtml(file.name)}</strong>...`;
    try {
      const { meta, text } = await window.KHBDParsers.readFile(file);
      document.getElementById("khbd-text").value = text;
      stageDocument(meta, text);
    } catch (err) {
      statusEl.innerHTML = `❌ ${escapeHtml(err.message)}`;
    }
  }

  function stageDocument(meta, text) {
    stagedDoc = { meta, text };
    document.getElementById("loaded-file-name").innerHTML =
      `📎 Đã nạp: <strong>${escapeHtml(meta.fileName)}</strong> — bấm <strong>“🚀 Chấm bài ngay”</strong> để kiểm tra.`;
    document.getElementById("staged-bar").classList.remove("hidden");
    document.getElementById("staged-title").textContent = `📄 Sẵn sàng chấm: ${meta.fileName}`;
    const info = [`${meta.wordCount.toLocaleString("vi-VN")} từ`];
    if (meta.pageCount) info.push(`${meta.pageCount} trang`);
    if (meta.isDocx || meta.ext === "odt" || meta.ext === "html" || meta.ext === "htm") {
      info.push(`${meta.tableCount} bảng`, `${meta.mediaCount} ảnh`, `${meta.linkCount} link`);
    }
    if (meta.existingComments?.length) info.push(`${meta.existingComments.length} cmt Word`);
    document.getElementById("staged-meta").textContent = info.join(" · ");
  }

  function clearStaged() {
    stagedDoc = null;
    document.getElementById("staged-bar").classList.add("hidden");
    document.getElementById("loaded-file-name").textContent = "Chưa chọn tệp nào";
    fileInput.value = "";
  }

  document.getElementById("btn-grade-now").addEventListener("click", () => {
    if (!stagedDoc) return;
    document.getElementById("khbd-text").value = stagedDoc.text;
    runGrade(stagedDoc.meta, true);
  });
  document.getElementById("btn-clear-staged").addEventListener("click", clearStaged);

  // 3 representative error samples (TC1 / TC2 / NC1)
  document.getElementById("sample-select").addEventListener("change", (e) => {
    const key = e.target.value;
    if (!key || !window.SAMPLE_KHBD_SET[key]) return;
    const s = window.SAMPLE_KHBD_SET[key];
    cfg.grade = s.grade;
    cfg.book = s.book;
    cfg.orient = s.orient;
    cfg.periods = s.periods;
    cfg.lessonId = s.lessonId;
    saveCfg();
    syncAllUI();

    const text = s.text.normalize("NFC");
    document.getElementById("khbd-text").value = text;
    stageDocument({
      fileName: s.fileName,
      isDocx: false,
      ext: "txt",
      mediaCount: 0,
      tableCount: 0,
      tables: [],
      linkCount: 0,
      pageCount: 0,
      existingComments: [],
      boldRuns: [],
      wordCount: text.split(/\s+/).filter(Boolean).length
    }, text);
    e.target.value = "";
  });

  document.getElementById("btn-run-scan").addEventListener("click", () => {
    const text = document.getElementById("khbd-text").value.normalize("NFC");
    if (!text.trim()) { alert("Vui lòng dán nội dung hoặc tải tệp trước khi chấm."); return; }
    runGrade({
      fileName: "noi-dung-dan-truc-tiep.txt",
      isDocx: false,
      ext: "txt",
      mediaCount: 0,
      tableCount: 0,
      tables: [],
      linkCount: (text.match(/https?:\/\/[^\s)]+/gi) || []).length,
      pageCount: 0,
      existingComments: [],
      boldRuns: [],
      wordCount: text.split(/\s+/).filter(Boolean).length
    }, true);
  });

  // Google Docs / Word Online URL loader
  function showUrlFeedback(html, isErr = false) {
    const el = document.getElementById("url-feedback");
    el.innerHTML = html;
    el.classList.remove("hidden");
    el.classList.toggle("err", isErr);
  }

  document.getElementById("btn-fetch-url").addEventListener("click", async () => {
    const url = document.getElementById("doc-url-input").value.trim();
    if (!url) { showUrlFeedback("Vui lòng dán link Google Docs hoặc Word Online / OneDrive.", true); return; }
    const gId = window.KHBDParsers.extractGoogleDocId(url);
    if (gId) {
      const docxUrl = `https://docs.google.com/document/d/${gId}/export?format=docx`;
      const txtUrl = `https://docs.google.com/document/d/${gId}/export?format=txt`;
      showUrlFeedback("⏳ Đang tải nội dung từ Google Docs...");
      try {
        const res = await fetch(docxUrl, { mode: "cors" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        const meta = { fileName: `google-doc-${gId.slice(0, 8)}.docx`, isDocx: true, ext: "docx", mediaCount: 0, tableCount: 0, tables: [], linkCount: 0, pageCount: 0, existingComments: [], boldRuns: [], wordCount: 0 };
        const text = await window.KHBDParsers.parseDocxArrayBuffer(buf, meta);
        meta.wordCount = text.split(/\s+/).filter(Boolean).length;
        meta.linkCount += (text.match(/https?:\/\/[^\s)]+/gi) || []).length;
        document.getElementById("khbd-text").value = text;
        showUrlFeedback(`✅ Đã nạp Google Docs (${meta.wordCount.toLocaleString("vi-VN")} từ). Bấm <strong>“🚀 Chấm bài ngay”</strong>!`);
        stageDocument(meta, text);
      } catch {
        showUrlFeedback(`Google Docs chặn CORS hoặc chưa bật công khai. Bấm <a href="${escapeHtml(docxUrl)}" target="_blank" rel="noopener">⬇️ Tải .docx</a> hoặc <a href="${escapeHtml(txtUrl)}" target="_blank" rel="noopener">tải .txt</a> rồi kéo thả vào khung trên.`, true);
      }
      return;
    }
    if (window.KHBDParsers.isWordOnlineUrl(url)) {
      const dl = url.includes("?") ? `${url}&download=1` : `${url}?download=1`;
      showUrlFeedback(`Word Online / OneDrive yêu cầu đăng nhập & chặn CORS. Bấm <a href="${escapeHtml(dl)}" target="_blank" rel="noopener">⬇️ Tải tệp .docx</a> (hoặc Tệp → Tạo bản sao → Tải xuống) rồi kéo thả vào khung trên!`, false);
      return;
    }
    showUrlFeedback("⏳ Đang thử tải trực tiếp từ link...");
    try {
      const res = await fetch(url, { mode: "cors" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const name = url.split("/").pop()?.split("?")[0] || "bai-lam.docx";
      await handleFile(new File([blob], name, { type: blob.type }));
      showUrlFeedback(`✅ Đã nạp <strong>${escapeHtml(name)}</strong>. Bấm <strong>“🚀 Chấm bài ngay”</strong>!`);
    } catch {
      showUrlFeedback(`Không tải trực tiếp được do CORS. <a href="${escapeHtml(url)}" target="_blank" rel="noopener">Mở link tải tệp về máy</a> rồi kéo thả vào khung trên.`, true);
    }
  });

  // ======================================================
  // RUN ENGINE (7 GROUPS A–G)
  // ======================================================
  function runGrade(meta, saveToHistory = false) {
    const raw = document.getElementById("khbd-text").value.normalize("NFC");
    const previewEl = document.getElementById("extracted-preview");
    if (previewEl) previewEl.textContent = raw.slice(0, 6500) + (raw.length > 6500 ? "\n\n... (còn nữa)" : "");

    const secs = window.KHBDParsers.extractSections(raw);
    const ctx = getContext();
    const findings = [];
    const add = (group, level, weight, title, snippet = "", checkId = null, quote = "", fix = "") => {
      findings.push({ group, level, weight, title, snippet, checkId, quote, fix });
    };

    window.Rules5512.run({ raw, meta, secs, ctx, add });
    const nlsSummary = window.RulesNLS.run({ raw, secs, ctx, add });
    window.RulesMCQ.run({ raw, meta, secs, ctx, add });

    // Order findings cleanly A → G
    const orderKey = g => g.slice(0, 1);
    findings.sort((a, b) => orderKey(a.group).localeCompare(orderKey(b.group)));

    let totalW = 0, earnedW = 0;
    findings.forEach(f => {
      totalW += f.weight;
      if (f.level === "ok") earnedW += f.weight;
      else if (f.level === "warning") earnedW += f.weight * 0.5;
    });
    const score = totalW ? Math.round((earnedW / totalW) * 100) : 0;

    lastScan = { meta, findings, score, nlsSummary, ctxSnapshot: { grade: ctx.grade, periods: ctx.periods, lessonTitle: ctx.lessonTitle, nlsTier: ctx.nlsTier } };
    currentSevFilter = "all";
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c.dataset.sev === "all"));
    renderScanResults(lastScan);

    if (saveToHistory) saveScanToHistory(lastScan);
  }

  function renderScanResults(scan) {
    const { meta, findings, score, nlsSummary } = scan;
    const errs = findings.filter(f => f.level === "error").length;
    const warns = findings.filter(f => f.level === "warning").length;
    const oks = findings.filter(f => f.level === "ok").length;

    const banner = document.getElementById("score-banner");
    banner.classList.remove("grade-good", "grade-mid", "grade-low");
    let gradeText = "";
    if (score >= 85 && errs === 0) {
      banner.classList.add("grade-good");
      gradeText = "Rất tốt – Sẵn sàng nộp (rà thêm cảnh báo nhỏ nếu có)";
    } else if (score >= 65) {
      banner.classList.add("grade-mid");
      gradeText = "Khá – Cần khắc phục các mục đỏ trước khi nộp";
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
      <span>📝 ${(meta.wordCount || 0).toLocaleString("vi-VN")} từ</span>
      ${meta.pageCount ? `<span>📃 ${meta.pageCount} trang</span>` : ""}
      ${meta.isDocx ? `<span>📊 ${meta.tableCount} bảng</span><span>🖼️ ${meta.mediaCount} ảnh</span><span>🔗 ${meta.linkCount} link</span><span>💬 ${(meta.existingComments || []).length} cmt</span>` : `<span>🔗 ${meta.linkCount || 0} link</span>`}
    `;

    // 7-group breakdown A–G
    const byG = new Map();
    findings.forEach(f => {
      if (!byG.has(f.group)) byG.set(f.group, { w: 0, e: 0, ok: 0, err: 0, total: 0 });
      const b = byG.get(f.group);
      b.w += f.weight;
      b.e += f.level === "ok" ? f.weight : f.level === "warning" ? f.weight * 0.5 : 0;
      if (f.level === "ok") b.ok++;
      if (f.level === "error") b.err++;
      b.total++;
    });
    document.getElementById("group-breakdown-grid").innerHTML = [...byG.entries()].map(([gName, b]) => {
      const pct = b.w ? Math.round((b.e / b.w) * 100) : 0;
      const color = b.err ? "var(--fix)" : pct >= 85 ? "var(--pass)" : "var(--warn)";
      return `
        <div class="grp-chip">
          <div class="grp-chip-title" title="${escapeHtml(gName)}">${escapeHtml(gName.split("–")[0].trim())}</div>
          <div class="grp-chip-bar"><div class="grp-chip-fill" style="width:${pct}%;background:${color};"></div></div>
          <div class="muted" style="font-size:0.74rem;">${pct}% · ${b.ok}/${b.total} đạt${b.err ? ` · ${b.err} lỗi` : ""}</div>
        </div>
      `;
    }).join("");

    // NLS badges bar
    const nlsBar = document.getElementById("nls-detected-bar");
    const ns = nlsSummary || { detected: [], missingSuggested: [], suggestScenarioComps: [] };
    const badges = [];
    ns.detected.forEach(d => {
      const cls = d.status === "ok" ? "tag-ok" : "tag-err";
      badges.push(`<span class="tag ${cls}" title="${escapeHtml(d.note)}">${d.status === "ok" ? "✅" : "❌"} ${escapeHtml(d.code)}</span>`);
    });
    ns.missingSuggested.forEach(c => {
      badges.push(`<span class="tag tag-warn" title="Gợi ý bổ sung theo phân phối bài học">+ Gợi ý: ${escapeHtml(c)}</span>`);
    });
    nlsBar.innerHTML = `<strong>Mã NLS phát hiện:</strong> ${badges.length ? badges.join("") : `<span class="muted">Chưa phát hiện mã NLS nào trong văn bản</span>`}`;

    // Scenario drawer button
    const btnSc = document.getElementById("btn-toggle-scenarios");
    const drawer = document.getElementById("scenario-drawer");
    drawer.classList.add("hidden");
    const comps = ns.suggestScenarioComps && ns.suggestScenarioComps.length
      ? ns.suggestScenarioComps
      : [...new Set((getActiveLesson().nlsCodes || []).map(c => c.slice(0, 3)))];
    if (comps.length) {
      btnSc.classList.remove("hidden");
      const tierKey = gradeToScenarioTierKey(cfg.grade);
      drawer.innerHTML = `<strong>💡 Gợi ý hoạt động sư phạm số chuẩn cho bậc ${tierKey} (Phụ lục 2 tài liệu NLS):</strong>` +
        comps.map(code => {
          const sc = window.NLS_SCENARIOS[code];
          if (!sc) return "";
          const ideas = sc.tiers[tierKey] || Object.values(sc.tiers)[0] || [];
          return `
            <div class="scenario-card">
              <div><span class="tag tag-nls">${escapeHtml(code)}</span> <strong>${escapeHtml(sc.name)}</strong></div>
              <ul class="clean-list">${ideas.map(it => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
            </div>
          `;
        }).join("");
    } else {
      btnSc.classList.add("hidden");
    }

    // Filtered findings
    const shown = findings.filter(f => currentSevFilter === "all" || f.level === currentSevFilter);
    document.getElementById("filtered-count").textContent = `Hiển thị ${shown.length}/${findings.length} mục kiểm tra`;
    const groupsMap = new Map();
    shown.forEach(f => {
      if (!groupsMap.has(f.group)) groupsMap.set(f.group, []);
      groupsMap.get(f.group).push(f);
    });
    const groupsEl = document.getElementById("scan-groups");
    groupsEl.innerHTML = shown.length ? [...groupsMap.entries()].map(([gName, list]) => `
      <div class="section-group">
        <div class="section-header">
          <h2>${escapeHtml(gName)}</h2>
          <span class="section-count">${list.filter(i => i.level === "ok").length}/${list.length} đạt</span>
        </div>
        ${list.map(f => `
          <div class="finding ${f.level}">
            <div class="finding-title">${f.level === "error" ? "❌" : f.level === "warning" ? "⚠️" : "✅"} ${escapeHtml(f.title)}</div>
            ${f.quote ? `<div class="finding-quote">📍 ${escapeHtml(f.quote)}</div>` : ""}
            ${f.snippet ? `<div class="finding-snippet">${escapeHtml(f.snippet)}</div>` : ""}
            ${f.fix ? `<div class="finding-fix">💡 <strong>Cách sửa:</strong> ${escapeHtml(f.fix)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `).join("") : `<div class="card muted">Không có mục nào ở bộ lọc này.</div>`;

    const cBox = document.getElementById("existing-comments-box");
    if (meta.existingComments?.length) {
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

  document.getElementById("btn-toggle-scenarios").addEventListener("click", () => {
    document.getElementById("scenario-drawer").classList.toggle("hidden");
  });

  // ======================================================
  // TAB 2: HISTORY (LOCAL + FIREBASE FIRESTORE)
  // ======================================================
  async function saveScanToHistory(scan) {
    const { meta, findings, score, nlsSummary } = scan;
    const errs = findings.filter(f => f.level === "error").length;
    const warns = findings.filter(f => f.level === "warning").length;
    const oks = findings.filter(f => f.level === "ok").length;
    const ctx = getContext();

    const list = loadLocalHistory();
    const prevSame = list.find(it => it.fileName === meta.fileName || String(it.grade) === String(ctx.grade));
    const delta = prevSame ? score - prevSame.score : null;

    const entry = {
      id: `s_${Date.now()}`,
      userKey: userSlug(currentUser),
      userName: currentUser?.name || "Khách",
      userClass: currentUser?.className || "",
      fileName: meta.fileName,
      grade: ctx.grade,
      nlsTier: ctx.nlsTier,
      periods: ctx.periods,
      lessonName: ctx.lessonTitle,
      score,
      delta,
      errs,
      warns,
      oks,
      createdAt: new Date().toISOString(),
      meta: {
        fileName: meta.fileName, isDocx: !!meta.isDocx, ext: meta.ext || "",
        wordCount: meta.wordCount || 0, tableCount: meta.tableCount || 0,
        mediaCount: meta.mediaCount || 0, linkCount: meta.linkCount || 0,
        pageCount: meta.pageCount || 0, existingComments: meta.existingComments || []
      },
      nlsSummary,
      findings
    };

    list.unshift(entry);
    saveLocalHistory(list);
    renderHistory();
    renderUserBadge();

    if (firestoreDb) {
      try {
        await firestoreDb.collection("khbd_history").doc(entry.id).set(entry);
        const badge = document.getElementById("sync-badge");
        if (badge) badge.textContent = "☁️ Đã đồng bộ Firebase";
      } catch {
        const badge = document.getElementById("sync-badge");
        if (badge) badge.textContent = "⚠️ Lưu cục bộ (Firebase từ chối)";
      }
    }
  }

  async function fetchCloudHistory() {
    if (!firestoreDb) return;
    try {
      const snap = await firestoreDb.collection("khbd_history").where("userKey", "==", userSlug(currentUser)).limit(30).get();
      const cloud = [];
      snap.forEach(d => cloud.push(d.data()));
      cloud.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      if (cloud.length) saveLocalHistory(cloud);
      renderHistory();
      renderUserBadge();
    } catch {}
  }

  function renderHistory() {
    const container = document.getElementById("history-container");
    const list = loadLocalHistory();
    if (!list.length) {
      container.innerHTML = `<div class="muted" style="padding:14px 0;">Chưa có lịch sử chấm nào cho tài khoản này.</div>`;
      return;
    }
    container.innerHTML = list.map(it => {
      const dt = new Date(it.createdAt);
      const timeStr = isNaN(dt) ? it.createdAt : dt.toLocaleString("vi-VN");
      const deltaHtml = it.delta == null ? `<span class="delta-same">Lần đầu</span>`
        : it.delta > 0 ? `<span class="delta-up">▲ +${it.delta}đ</span>`
        : it.delta < 0 ? `<span class="delta-down">▼ ${it.delta}đ</span>`
        : `<span class="delta-same">= 0đ</span>`;
      const color = it.score >= 85 ? "var(--pass)" : it.score >= 65 ? "var(--warn)" : "var(--fix)";
      return `
        <div class="history-row">
          <div class="history-score" style="color:${color};">${it.score}<div style="font-size:0.7rem;color:var(--muted);">/100</div>${deltaHtml}</div>
          <div class="history-row-main">
            <div class="history-title">📄 ${escapeHtml(it.fileName)}</div>
            <div class="history-meta">Lớp ${escapeHtml(it.grade)} (${escapeHtml(it.nlsTier || gradeToTier(it.grade))} · ${it.periods} tiết) · ${escapeHtml(timeStr)} · <span style="color:var(--fix);font-weight:700;">❌ ${it.errs} lỗi</span> · <span style="color:var(--warn);font-weight:700;">⚠️ ${it.warns} cảnh báo</span> · <span style="color:var(--pass);font-weight:700;">✅ ${it.oks} đạt</span></div>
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
        lastScan = { meta: entry.meta, findings: entry.findings, score: entry.score, nlsSummary: entry.nlsSummary };
        currentSevFilter = "all";
        document.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c.dataset.sev === "all"));
        renderScanResults(lastScan);
        switchTab("scanner");
      });
    });

    container.querySelectorAll("[data-del-id]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.delId;
        saveLocalHistory(loadLocalHistory().filter(x => x.id !== id));
        renderHistory();
        renderUserBadge();
        if (firestoreDb) { try { await firestoreDb.collection("khbd_history").doc(id).delete(); } catch {} }
      });
    });
  }

  // ======================================================
  // TAB 3: DYNAMIC 34-ITEM CHECKLIST
  // ======================================================
  function getItemSt(id) { return checklistState[id] || { status: "pending", note: "" }; }

  function renderChecklist() {
    const sections = window.buildChecklistSections(getContext());
    const all = sections.flatMap(s => s.items);
    let pass = 0, fix = 0, pending = 0;
    all.forEach(it => {
      const s = getItemSt(it.id).status;
      if (s === "pass") pass++; else if (s === "fix") fix++; else pending++;
    });
    const pct = all.length ? Math.round(((pass + fix) / all.length) * 100) : 0;
    document.getElementById("stat-progress").textContent = `${pct}% (${pass}/${all.length} đạt)`;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("stat-pass").textContent = pass;
    document.getElementById("stat-fix").textContent = fix;
    document.getElementById("stat-pending").textContent = pending;

    const fs = document.getElementById("filter-status").value;
    const fsrc = document.getElementById("filter-source").value;
    const q = document.getElementById("search-checklist").value.trim().toLowerCase();
    const container = document.getElementById("checklist-container");
    container.innerHTML = "";

    sections.forEach(sec => {
      const items = sec.items.filter(it => {
        const st = getItemSt(it.id).status;
        if (fs !== "all" && st !== fs) return false;
        if (fsrc !== "all" && !it.sources.includes(fsrc)) return false;
        if (q && !(it.title.toLowerCase().includes(q) || it.detail.toLowerCase().includes(q))) return false;
        return true;
      });
      if (!items.length) return;
      const g = document.createElement("div");
      g.className = "section-group";
      g.innerHTML = `<div class="section-header"><h2>${escapeHtml(sec.title)}</h2><span class="section-count">${items.filter(i => getItemSt(i.id).status === "pass").length}/${items.length} đạt</span></div>`;
      items.forEach(it => {
        const stObj = getItemSt(it.id);
        const row = document.createElement("div");
        row.className = `check-item status-${stObj.status}`;
        row.innerHTML = `
          <div>
            <div class="item-title">${escapeHtml(it.title)}</div>
            <div class="item-detail">${escapeHtml(it.detail)}</div>
            <div class="badge-row">${it.sources.map(s => `<span class="tag tag-${s}">${s}</span>`).join("")}</div>
            <input class="item-note" type="text" placeholder="Ghi chú sửa..." value="${escapeHtml(stObj.note || "")}" />
          </div>
          <div class="status-pills">
            <button class="pill-btn ${stObj.status === "pass" ? "active-pass" : ""}" data-s="pass">Đạt</button>
            <button class="pill-btn ${stObj.status === "fix" ? "active-fix" : ""}" data-s="fix">Cần sửa</button>
            <button class="pill-btn ${stObj.status === "pending" ? "active-pending" : ""}" data-s="pending">Chưa rà</button>
          </div>
        `;
        row.querySelectorAll(".pill-btn").forEach(b => b.addEventListener("click", () => {
          checklistState[it.id] = { ...getItemSt(it.id), status: b.dataset.s };
          saveChecklist();
          renderChecklist();
        }));
        row.querySelector(".item-note").addEventListener("change", (e) => {
          checklistState[it.id] = { ...getItemSt(it.id), note: e.target.value };
          saveChecklist();
        });
        g.appendChild(row);
      });
      container.appendChild(g);
    });
    if (!container.innerHTML) container.innerHTML = `<div class="card muted">Không có tiêu chí nào khớp bộ lọc.</div>`;
  }

  // ======================================================
  // TAB 4: CIRCULARS + NLS QUICK LOOKUP + 19 LEGAL TERMS
  // ======================================================
  function renderDynamicLessonNlsCard() {
    const ctx = getContext();
    const fw = window.NLS_FRAMEWORK;
    const card = document.getElementById("dynamic-lesson-nls-card");
    const codes = ctx.nlsCodes;
    const listHtml = codes.length
      ? codes.map(full => {
          const m = full.match(/^([1-6]\.[1-6])\.(CB1|CB2|TC1|TC2|NC1)([a-d])?$/i);
          let desc = "";
          if (m && fw.components[m[1]]) {
            const comp = fw.components[m[1]];
            const sub = (m[3] || "a").toLowerCase();
            desc = (comp.tiers[m[2].toUpperCase()] || {})[sub] || comp.name;
          }
          return `<div class="nls-item"><span class="tag tag-nls">${escapeHtml(full)}</span><div>${escapeHtml(desc)}</div></div>`;
        }).join("")
      : `<p class="muted">Đang ở chế độ kiểm tra chung Lớp ${ctx.grade} (bậc <strong>${ctx.nlsTier}</strong>). Dùng công cụ tra cứu ngay bên dưới để chọn mã phù hợp bài dạy.</p>`;

    card.innerHTML = `
      <h3>🎯 Mã Năng lực số gợi ý cho bài đang chọn: ${escapeHtml(ctx.lessonTitle)} (Lớp ${ctx.grade} · Bậc ${ctx.nlsTier})</h3>
      <div class="code-pills">${listHtml}</div>
    `;
  }

  function renderNlsLookup() {
    const fw = window.NLS_FRAMEWORK;
    const dom = document.getElementById("nls-lookup-domain").value;
    const tier = document.getElementById("nls-lookup-tier").value;
    const q = document.getElementById("nls-lookup-q").value.trim().toLowerCase();
    const out = document.getElementById("nls-lookup-results");

    const rows = Object.values(fw.components).filter(comp => {
      if (dom !== "all" && String(comp.domain) !== dom) return false;
      const tMap = comp.tiers[tier] || {};
      const entries = Object.entries(tMap);
      if (!entries.length && comp.code !== "6.1") return false;
      if (!q) return true;
      if (comp.code.includes(q) || comp.name.toLowerCase().includes(q)) return true;
      return entries.some(([sub, txt]) => `${comp.code}.${tier}${sub}`.toLowerCase().includes(q) || txt.toLowerCase().includes(q));
    });

    out.innerHTML = rows.length ? rows.map(comp => {
      const tMap = comp.tiers[tier] || {};
      const entries = Object.entries(tMap);
      const btns = entries.length
        ? entries.map(([sub, txt]) => {
            const full = `${comp.code}.${tier}${sub}`;
            const payload = `${full}: ${txt}`;
            return `<button type="button" class="nls-code-btn" data-copy="${escapeHtml(payload)}" title="Bấm để copy mã + mô tả"><span class="tag tag-nls">${escapeHtml(full)}</span><span>${escapeHtml(txt)}</span></button>`;
          }).join("")
        : `<div class="muted" style="margin-top:6px;">Không có chỉ báo ở bậc ${tier} (${escapeHtml(comp.note || "bắt đầu từ bậc cao hơn")}).</div>`;

      return `
        <div class="nls-lookup-item">
          <div><strong>${escapeHtml(comp.code)}. ${escapeHtml(comp.name)}</strong> ${comp.note ? `<span class="small-note">(${escapeHtml(comp.note)})</span>` : ""}</div>
          ${btns}
        </div>
      `;
    }).join("") : `<div class="muted">Không tìm thấy chỉ báo NLS phù hợp.</div>`;

    out.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, `Đã copy: ${btn.dataset.copy.slice(0, 60)}...`));
    });
  }

  function renderStaticFrameworkBlocks() {
    const fw = window.NLS_FRAMEWORK;
    document.getElementById("pillars-grid").innerHTML = fw.pillars.map(p => `
      <div class="circular-card"><h4 style="margin-top:0;">${escapeHtml(p.title)}</h4><p class="muted" style="margin:4px 0 0;">${escapeHtml(p.desc)}</p></div>
    `).join("");

    document.getElementById("tiers-table-wrap").innerHTML = `
      <table class="data-table">
        <thead><tr><th>Bậc CV 3456</th><th>Khối lớp</th><th>Quy chiếu TT 02/2025</th><th>Nhiệm vụ dạy học</th><th>Mức độ tự chủ</th></tr></thead>
        <tbody>${fw.tiers.map(t => `<tr><td><strong>${t.code}</strong> (${t.name})</td><td>${t.grades}</td><td>${t.tt02}</td><td>${t.task}</td><td>${t.autonomy}</td></tr>`).join("")}</tbody>
      </table>
    `;

    document.getElementById("circulars-container").innerHTML = window.CIRCULARS_DATA.map(c => `
      <div class="circular-card">
        <div class="badge-row"><span class="tag ${c.tagClass}">${escapeHtml(c.status)}</span><span class="circular-date">${escapeHtml(c.date)}</span></div>
        <h4>${escapeHtml(c.badge)}</h4>
        <p class="muted" style="margin:6px 0 0;">${escapeHtml(c.desc)}</p>
      </div>
    `).join("");
  }

  function renderLegalTerms() {
    const q = document.getElementById("terms-search").value.trim().toLowerCase();
    const list = window.NLS_FRAMEWORK.legalTerms.filter(t => !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q));
    document.getElementById("legal-terms-list").innerHTML = list.length ? list.map(t => `
      <details class="term-item"><summary>${t.id}. ${escapeHtml(t.term)}</summary><p>${escapeHtml(t.def)}</p></details>
    `).join("") : `<div class="muted" style="padding:8px 0;">Không tìm thấy thuật ngữ phù hợp.</div>`;
  }

  // ======================================================
  // TAB 5: TA COMMENTS
  // ======================================================
  function renderComments() {
    const docF = document.getElementById("filter-doc").value;
    const q = document.getElementById("search-comments").value.trim().toLowerCase();
    const blocks = window.TA_COMMENTS.filter(g => docF === "all" || g.doc === docF).map(g => {
      const items = g.items.filter(it => !q || it.toLowerCase().includes(q));
      if (!items.length) return "";
      return `
        <div class="comment-group-card">
          <div class="section-header"><h2>${escapeHtml(g.docName)}</h2><span class="section-count">${escapeHtml(g.author)} · ${escapeHtml(g.date)} (${items.length} ý)</span></div>
          ${items.map((it, i) => `<div class="comment-row"><div><strong>#${i + 1}.</strong> ${escapeHtml(it)}</div><span class="comment-meta">${escapeHtml(g.author)}</span></div>`).join("")}
        </div>
      `;
    }).filter(Boolean);
    document.getElementById("comments-container").innerHTML = blocks.join("") || `<div class="card muted">Không tìm thấy góp ý phù hợp.</div>`;
  }

  // ======================================================
  // TAB 6: DYNAMIC BLUEPRINT + COPY PHÂN TÍCH NLS TABLE
  // ======================================================
  function renderBlueprint() {
    const ctx = getContext();
    const fw = window.NLS_FRAMEWORK;
    const tab = document.getElementById("tab-blueprint");
    const { lesson, periods, mins, nlsTier } = ctx;

    const p1 = Math.max(5, Math.round(mins * 0.11));
    const p2 = Math.round(mins * 0.52);
    const p3 = Math.round(mins * 0.24);
    const p4 = Math.max(5, mins - p1 - p2 - p3);

    const nlsDetailHtml = (lesson.nlsCodes || []).map(full => {
      const m = full.match(/^([1-6]\.[1-6])\.(CB1|CB2|TC1|TC2|NC1)([a-d])?$/i);
      const desc = m && fw.components[m[1]] ? ((fw.components[m[1]].tiers[m[2].toUpperCase()] || {})[(m[3] || "a").toLowerCase()] || fw.components[m[1]].name) : "";
      return `<li><span class="tag tag-nls">${escapeHtml(full)}</span> ${escapeHtml(desc)}</li>`;
    }).join("");

    const tierKey = gradeToScenarioTierKey(ctx.grade);
    const comps = [...new Set((lesson.nlsCodes || []).map(c => c.slice(0, 3)))];
    const scenarioHtml = comps.map(code => {
      const sc = window.NLS_SCENARIOS[code];
      if (!sc) return "";
      const ideas = sc.tiers[tierKey] || Object.values(sc.tiers)[0] || [];
      return `<div class="mini-box"><h4><span class="tag tag-nls">${code}</span> ${escapeHtml(sc.name)} (${tierKey})</h4><ul class="clean-list">${ideas.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul></div>`;
    }).join("");

    const matchedExtRefs = getMatchingReferences(ctx, true);
    const refCardHtml = matchedExtRefs.length ? `
      <div class="card ref-blueprint-card">
        <h3>📚 Nguồn tham khảo chính thức cho bài đang chọn</h3>
        ${matchedExtRefs.map(ref => `
          <div class="ref-blueprint-row">
            <div>
              <div style="font-weight:700;color:var(--primary-dark);">${escapeHtml(ref.title)}</div>
              <div class="muted" style="font-size:0.86rem;margin-top:3px;">${escapeHtml(ref.desc)}</div>
            </div>
            <a class="btn btn-primary ref-link-btn" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ref.linkLabel || "Mở tài liệu ↗")}</a>
          </div>
        `).join("")}
        ${lesson.periodPlan ? `
          <div class="period-split-box">
            <strong>🧩 ${periods < (lesson.periods || 1)
              ? `Gợi ý tách KHBD ${periods} tiết (${mins} phút) từ phân phối chuẩn ${lesson.periods} tiết`
              : `Phân bổ chuẩn ${lesson.periods} tiết theo SGK & KHBD mẫu NXBGDVN (hữu ích khi tách dạy 1 tiết)`}:</strong>
            <ul class="clean-list" style="margin-top:6px;">
              ${lesson.periodPlan.map(p => `<li><strong>${escapeHtml(p.label)}:</strong> ${escapeHtml(p.focus)}</li>`).join("")}
            </ul>
            <div class="muted" style="font-size:0.83rem;">💡 Lưu ý khi làm bài xây dựng KHBD 1 tiết (45 phút): chọn rõ Tiết 1/2 hoặc Tiết 2/2 (hoặc trọng tâm 1 tiết) và ghi rõ <code>Thời gian thực hiện: 1 tiết (45 phút)</code> ở phần đầu KHBD.</div>
          </div>
        ` : ""}
      </div>
    ` : "";

    tab.innerHTML = `
      <div class="card">
        <div class="results-header">
          <h2 style="margin:0;">🧭 Khung Gợi Ý KHBD – Tin học ${ctx.grade} (${periods} tiết = ${mins} phút)</h2>
          <button type="button" class="btn btn-primary" id="btn-copy-nls-table">📋 Copy mẫu Bảng Phân tích phát triển NLS</button>
        </div>
        <div class="meta-grid" style="margin-top:10px;">
          <div><strong>Khối lớp / Bậc NLS:</strong> Lớp ${ctx.grade} (${lesson.level} · Bậc <code>${nlsTier}</code>)</div>
          <div><strong>Bộ SGK:</strong> ${escapeHtml(ctx.bookName)}</div>
          <div><strong>Chủ đề CT 2018:</strong> ${escapeHtml(lesson.topicCT2018)}</div>
          <div><strong>Chủ đề SGK:</strong> ${escapeHtml(lesson.topicBook)}</div>
          <div><strong>Bài học:</strong> ${escapeHtml(lesson.title)}</div>
          <div><strong>Công cụ số gợi ý:</strong> ${escapeHtml((lesson.suggestedTools || []).join(", "))}</div>
        </div>
      </div>

      ${refCardHtml}

      <div class="card">
        <h3>1. Yêu cầu cần đạt (Thông tư 32/2018/TT-BGDĐT)</h3>
        ${lesson.yccd?.length ? `<ul class="clean-list">${lesson.yccd.map(y => `<li>${escapeHtml(y)}</li>`).join("")}</ul>` : `<p class="muted">Đang ở chế độ kiểm tra chung Lớp ${ctx.grade}. Hãy chọn một bài cụ thể ở thanh cấu hình trên để xem YCCĐ nguyên văn.</p>`}
      </div>

      <div class="card">
        <h3>2. Năng lực Tin học &amp; Mã Năng lực số gợi ý (TT 02/2025 &amp; CV 3456)</h3>
        <p><strong>Thành phần Năng lực Tin học:</strong> ${(lesson.tinCompetencies || []).map(c => `<code>${c}</code>`).join(" ")}</p>
        ${nlsDetailHtml ? `<ul class="clean-list">${nlsDetailHtml}</ul>` : `<p class="muted">Tra cứu mã bậc <code>${nlsTier}</code> tại Tab 4 để gắn vào Mục I và Mục III.</p>`}
      </div>

      <div class="card">
        <h3>3. Phân bổ thời gian gợi ý (${periods} tiết = ${mins} phút) – Đủ 4 HĐ &amp; a/b/c/d CV 5512</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Hoạt động</th><th>Thời lượng</th><th>Tổ chức thực hiện (4 bước sâu)</th><th>Sản phẩm số / Học liệu</th></tr></thead>
            <tbody>
              <tr><td><strong>HĐ 1: Mở đầu / Xác định vấn đề</strong></td><td>${p1} phút</td><td>Tình huống trực quan tạo nhu cầu nhận thức; không thoại GV–HS</td><td>Bảng Dự kiến trả lời &amp; Xử lí GV</td></tr>
              <tr><td><strong>HĐ 2: Hình thành kiến thức mới</strong></td><td>${p2} phút</td><td>B1 giao chi tiết + B2 hỗ trợ khó khăn + B3 ý đồ chọn nhóm + B4 chốt kiến thức</td><td>PHT số 1–2 / sản phẩm số (${escapeHtml((lesson.suggestedTools || []).slice(0, 2).join(", "))})</td></tr>
              <tr><td><strong>HĐ 3: Luyện tập</strong></td><td>${p3} phút</td><td>Cá nhân / cặp đôi (tránh nhóm đông); bài tập phân mức NB–TH–VD</td><td>Phiếu trả lời / Quizizz / bài thực hành</td></tr>
              <tr><td><strong>HĐ 4: Vận dụng</strong></td><td>${p4} phút giao việc</td><td>Giao làm ngoài giờ / ở nhà + hướng dẫn nộp, chia sẻ &amp; đánh giá nhận xét</td><td>Sản phẩm thực tiễn + Rubric (10đ/100đ)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      ${scenarioHtml ? `<div class="card"><h3>4. Gợi ý tình huống sư phạm số (Phụ lục 2 tài liệu tập huấn NLS)</h3><div class="two-col">${scenarioHtml}</div></div>` : ""}
    `;

    document.getElementById("btn-copy-nls-table").addEventListener("click", () => {
      const codes = (lesson.nlsCodes || []).join(", ") || `[mã ${nlsTier}]`;
      const mdTable = `### BẢNG PHÂN TÍCH PHÁT TRIỂN NĂNG LỰC SỐ CHO HỌC SINH\n` +
        `**Bài dạy:** ${lesson.title} (Tin học ${ctx.grade} – ${periods} tiết)\n\n` +
        `| TT | Tên hoạt động | Tổ chức dạy học (tương tác công nghệ số) | Năng lực số |\n` +
        `|---|---|---|---|\n` +
        `| 1 | Hoạt động 1: Mở đầu | GV trình chiếu tình huống trực quan; HS quan sát, dự đoán và chia sẻ câu trả lời. | ${lesson.nlsCodes?.[0] || codes} |\n` +
        `| 2 | Hoạt động 2: Hình thành kiến thức mới | HS làm việc nhóm sử dụng công cụ số (${(lesson.suggestedTools || ["Slide/PHT"]).slice(0, 2).join(", ")}) để khai thác/tạo sản phẩm số hoàn thành PHT. | ${codes} |\n` +
        `| 3 | Hoạt động 3: Luyện tập | HS thực hiện bài tập cá nhân/cặp đôi và đối chiếu kết quả trên hệ thống đánh giá. | ${lesson.nlsCodes?.[0] || codes} |\n` +
        `| 4 | Hoạt động 4: Vận dụng | HS hoàn thiện sản phẩm số tại nhà, nộp lên Padlet/LMS và đánh giá đồng đẳng theo Rubric. | ${codes} |\n`;
      copyText(mdTable, "Đã copy mẫu Bảng Phân tích phát triển NLS (4 cột)!");
    });
  }

  // ======================================================
  // HELPERS, MODALS & EVENT WIRING
  // ======================================================
  function switchTab(name) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${name}`));
  }

  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); alert(okMsg); }
    catch { prompt("Copy nội dung dưới đây:", text); }
  }

  document.querySelectorAll(".tab-btn").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.querySelectorAll(".filter-chip").forEach(chip => chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentSevFilter = chip.dataset.sev;
    if (lastScan) renderScanResults(lastScan);
  }));

  // 5-field config listeners
  document.getElementById("cfg-grade").addEventListener("change", (e) => {
    cfg.grade = e.target.value;
    if (Number(cfg.grade) < 10) cfg.orient = "core";
    const list = getFilteredLessons();
    cfg.lessonId = list[0].id;
    cfg.periods = list[0].periods || (Number(cfg.grade) <= 9 ? 1 : 2);
    saveCfg();
    syncAllUI();
    if (lastScan) runGrade(lastScan.meta, false);
  });
  document.getElementById("cfg-book").addEventListener("change", (e) => {
    cfg.book = e.target.value;
    saveCfg();
    syncAllUI();
    if (lastScan) runGrade(lastScan.meta, false);
  });
  document.getElementById("cfg-orient").addEventListener("change", (e) => {
    cfg.orient = e.target.value;
    const list = getFilteredLessons();
    cfg.lessonId = list[0].id;
    if (list[0].periods) {
      if ([1, 2, 3].includes(list[0].periods)) cfg.periods = list[0].periods;
      else { cfg.periods = "custom"; cfg.customPeriods = list[0].periods; }
    }
    saveCfg();
    syncAllUI();
    if (lastScan) runGrade(lastScan.meta, false);
  });
  document.getElementById("cfg-periods").addEventListener("change", (e) => {
    cfg.periods = e.target.value === "custom" ? "custom" : Number(e.target.value);
    saveCfg();
    syncAllUI();
    if (lastScan) runGrade(lastScan.meta, false);
  });
  document.getElementById("cfg-custom-periods").addEventListener("change", (e) => {
    cfg.customPeriods = Math.max(1, Math.min(35, Number(e.target.value) || 10));
    saveCfg();
    syncAllUI();
    if (lastScan) runGrade(lastScan.meta, false);
  });
  document.getElementById("cfg-lesson").addEventListener("change", (e) => {
    cfg.lessonId = e.target.value;
    const l = getActiveLesson();
    if (l && l.periods) {
      if ([1, 2, 3].includes(l.periods)) cfg.periods = l.periods;
      else { cfg.periods = "custom"; cfg.customPeriods = l.periods; }
    }
    saveCfg();
    syncAllUI();
    if (lastScan) runGrade(lastScan.meta, false);
  });

  // Sync scan results → Checklist
  document.getElementById("btn-sync-checklist").addEventListener("click", () => {
    if (!lastScan) return;
    const seenFix = new Set();
    let count = 0;
    lastScan.findings.forEach(f => {
      if (!f.checkId) return;
      const isOk = f.level === "ok";
      if (!isOk) seenFix.add(f.checkId);
      const status = seenFix.has(f.checkId) ? "fix" : "pass";
      checklistState[f.checkId] = {
        status,
        note: isOk ? (getItemSt(f.checkId).note || "") : `${f.title}${f.snippet ? ` — ${f.snippet}` : ""}`
      };
      count++;
    });
    saveChecklist();
    renderChecklist();
    alert(`Đã đồng bộ ${count} kết quả sang tab Checklist Chi Tiết!`);
  });

  // Exports
  document.getElementById("btn-export-scan-md").addEventListener("click", () => {
    if (!lastScan) return;
    const ctx = getContext();
    let md = `# Báo cáo kiểm duyệt KHBD: ${lastScan.meta.fileName}\n\n`;
    md += `- Lớp ${ctx.grade} (${ctx.nlsTier}) · Bộ sách: ${ctx.bookName} · ${ctx.periods} tiết (${ctx.mins} phút)\n`;
    md += `- Bài học: ${ctx.lessonTitle}\n`;
    md += `- Điểm ước tính: **${lastScan.score}/100**\n\n`;
    lastScan.findings.forEach(f => {
      const ic = f.level === "ok" ? "[x]" : f.level === "error" ? "[!]" : "[~]";
      md += `- ${ic} **${f.group}** — ${f.title}${f.quote ? ` (${f.quote})` : ""}${f.fix ? ` → _Cách sửa: ${f.fix}_` : ""}\n`;
    });
    copyText(md, "Đã copy báo cáo chấm lỗi (Markdown)!");
  });

  document.getElementById("btn-export-md").addEventListener("click", () => {
    const ctx = getContext();
    let md = `# Checklist kiểm duyệt KHBD – Tin học ${ctx.grade} (${ctx.lessonTitle})\n\n`;
    window.buildChecklistSections(ctx).forEach(s => {
      md += `## ${s.title}\n`;
      s.items.forEach(it => {
        const st = getItemSt(it.id);
        const ic = st.status === "pass" ? "[x]" : st.status === "fix" ? "[!]" : "[ ]";
        md += `- ${ic} ${it.title}${st.note ? ` — _${st.note}_` : ""}\n`;
      });
      md += "\n";
    });
    copyText(md, "Đã copy báo cáo Checklist Markdown!");
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ cfg, checklistState }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `khbd-tin${cfg.grade}-check.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("btn-print").addEventListener("click", () => window.print());
  document.getElementById("btn-print-scan").addEventListener("click", () => window.print());
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Đặt lại toàn bộ trạng thái và ghi chú Checklist?")) {
      checklistState = {};
      saveChecklist();
      renderChecklist();
    }
  });

  // Filters
  ["filter-status", "filter-source"].forEach(id => document.getElementById(id).addEventListener("change", renderChecklist));
  document.getElementById("search-checklist").addEventListener("input", renderChecklist);
  ["nls-lookup-domain", "nls-lookup-tier"].forEach(id => document.getElementById(id).addEventListener("change", renderNlsLookup));
  document.getElementById("nls-lookup-q").addEventListener("input", renderNlsLookup);
  document.getElementById("terms-search").addEventListener("input", renderLegalTerms);
  document.getElementById("filter-doc").addEventListener("change", renderComments);
  document.getElementById("search-comments").addEventListener("input", renderComments);

  // History actions
  document.getElementById("btn-clear-history").addEventListener("click", async () => {
    if (!confirm("Xóa toàn bộ lịch sử chấm của tài khoản hiện tại?")) return;
    const old = loadLocalHistory();
    saveLocalHistory([]);
    renderHistory();
    renderUserBadge();
    if (firestoreDb) {
      for (const it of old) { try { await firestoreDb.collection("khbd_history").doc(it.id).delete(); } catch {} }
    }
  });
  document.getElementById("btn-refresh-cloud").addEventListener("click", async () => {
    if (!firestoreDb) { alert("Chưa kết nối Firebase."); return; }
    await fetchCloudHistory();
    alert("Đã đồng bộ lại lịch sử từ Firebase!");
  });

  // Login modal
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
    if (!name || !className) { alert("Vui lòng nhập đầy đủ Họ và tên và Lớp!"); return; }
    currentUser = { name, className };
    localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    loginModal.classList.add("hidden");
    renderUserBadge();
    renderHistory();
    if (firestoreDb) await fetchCloudHistory();
  });

  // Firebase config modal
  const fbModal = document.getElementById("fb-modal");
  document.getElementById("btn-open-fb-cfg").addEventListener("click", () => {
    const cur = safeJson(FB_CFG_KEY, null) || window.KHBD_FIREBASE_CONFIG;
    document.getElementById("fb-config-input").value = cur ? JSON.stringify(cur, null, 2) : "";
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
      msg.textContent = ok ? `✅ Đã kết nối Firebase: ${parsed.projectId}` : "⚠️ Chưa khởi tạo được Firebase.";
      if (ok) await fetchCloudHistory();
    } catch (err) {
      msg.classList.remove("hidden");
      msg.classList.add("err");
      msg.textContent = `❌ JSON không hợp lệ: ${err.message}`;
    }
  });

  // INIT
  renderStaticFrameworkBlocks();
  renderLegalTerms();
  renderComments();
  syncAllUI();
  renderUserBadge();
  renderHistory();
  window.addEventListener("load", async () => {
    if (initFirebase()) await fetchCloudHistory();
    if (!currentUser) loginModal.classList.remove("hidden");
  });
})();
