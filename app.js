const STORAGE_KEY = "khbd_tin9_bai4_checker_v1";

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

let state = loadState();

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

// Tabs
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Filters
["filter-status", "filter-source"].forEach(id => {
  document.getElementById(id).addEventListener("change", renderChecklist);
});
document.getElementById("search-checklist").addEventListener("input", renderChecklist);
document.getElementById("filter-doc").addEventListener("change", renderComments);
document.getElementById("search-comments").addEventListener("input", renderComments);

// Export MD / JSON / Print / Reset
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
  try {
    await navigator.clipboard.writeText(md);
    alert("Đã copy báo cáo Markdown vào clipboard!");
  } catch {
    prompt("Copy báo cáo Markdown dưới đây:", md);
  }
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

document.getElementById("btn-reset").addEventListener("click", () => {
  if (confirm("Đặt lại toàn bộ trạng thái và ghi chú checklist?")) {
    state = {};
    saveState();
    renderChecklist();
  }
});

// Scanner: read .docx / .txt
document.getElementById("docx-input").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  document.getElementById("loaded-file-name").textContent = file.name;

  if (file.name.toLowerCase().endsWith(".docx")) {
    if (typeof JSZip === "undefined") {
      alert("Chưa tải xong thư viện đọc .docx. Bạn có thể dán trực tiếp văn bản vào ô bên dưới.");
      return;
    }
    try {
      const buf = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(buf);
      const docXml = await zip.file("word/document.xml")?.async("string");
      if (!docXml) {
        alert("Không tìm thấy nội dung word/document.xml trong tệp .docx.");
        return;
      }
      const parser = new DOMParser();
      const xml = parser.parseFromString(docXml, "application/xml");
      const paragraphs = Array.from(xml.getElementsByTagName("w:p"));
      const text = paragraphs.map(p => p.textContent).join("\n").replace(/\n{3,}/g, "\n\n").trim();
      document.getElementById("khbd-text").value = text;
      runScan();
    } catch (err) {
      alert("Lỗi đọc tệp .docx: " + err.message);
    }
  } else {
    const text = await file.text();
    document.getElementById("khbd-text").value = text;
    runScan();
  }
});

document.getElementById("btn-load-sample").addEventListener("click", () => {
  document.getElementById("khbd-text").value = SAMPLE_KHBD;
  document.getElementById("loaded-file-name").textContent = "Văn bản mẫu chứa lỗi thường gặp";
  runScan();
});

document.getElementById("btn-run-scan").addEventListener("click", runScan);

function runScan() {
  const raw = document.getElementById("khbd-text").value;
  if (!raw.trim()) {
    alert("Vui lòng dán nội dung KHBD hoặc tải tệp .docx trước khi kiểm tra.");
    return;
  }

  const findings = [];
  const lower = raw.toLowerCase();

  const add = (level, title, snippet = "") => findings.push({ level, title, snippet });

  // 1. Wrong textbook name
  if (/kết\s+nối\s+tri\s+thức\s+và\s+cuộc\s+sống/i.test(raw)) {
    add("error", "Sai tên bộ sách (TA Na Nguyễn đã bắt lỗi!)", "Phát hiện “Kết nối tri thức VÀ cuộc sống” → sửa thành “Kết nối tri thức VỚI cuộc sống”.");
  } else if (/kết\s+nối\s+tri\s+thức\s+với\s+cuộc\s+sống/i.test(raw)) {
    add("ok", "Tên bộ sách chính xác", "Đã ghi đúng “Kết nối tri thức với cuộc sống”.");
  } else {
    add("warning", "Chưa thấy dòng ghi tên bộ sách", "Nên ghi rõ: Bộ sách: Kết nối tri thức với cuộc sống.");
  }

  // 2. Topic code check
  if (/chủ\s+đề\s+d\b/i.test(raw) && !/chủ\s+đề\s+3\b/i.test(raw)) {
    add("warning", "Lưu ý số thứ tự Chủ đề trong SGK KNTT", "Trong SGK Tin học 9 KNTT, Bài 4 thuộc “Chủ đề 3”. Còn “Chủ đề D” là kí hiệu trong CT GDPT 2018.");
  }

  // 3. Required CV 5512 sections
  [
    { re: /i\.\s*mục\s*tiêu/i, name: "I. Mục tiêu" },
    { re: /ii\.\s*thiết\s*bị\s*dạy\s*học/i, name: "II. Thiết bị dạy học và học liệu" },
    { re: /iii\.\s*tiến\s*trình\s*dạy\s*học/i, name: "III. Tiến trình dạy học" },
    { re: /iv\.\s*phụ\s*lục/i, name: "IV. Phụ lục (Phiếu học tập / Rubric)" }
  ].forEach(sec => {
    if (!sec.re.test(raw)) {
      add("error", `Thiếu mục chuẩn CV 5512: ${sec.name}`);
    } else {
      add("ok", `Có mục chuẩn: ${sec.name}`);
    }
  });

  // 4. Vague verbs inside Mục tiêu
  const objMatch = raw.match(/i\.\s*mục\s*tiêu[\s\S]*?(?=ii\.\s*thiết\s*bị|$)/i);
  if (objMatch) {
    const objText = objMatch[0];
    const vague = ["nắm được", "hiểu được", "biết được"].filter(v => objText.toLowerCase().includes(v));
    if (vague.length) {
      add("error", `Mục tiêu còn dùng động từ mơ hồ / không đo đếm được: ${vague.join(", ")}`, "Ở mục Về kiến thức hãy bỏ hẳn động từ; ở mục Năng lực hãy đổi sang động từ đo lường được (trình bày được, nêu được, phân biệt được...).");
    } else {
      add("ok", "Mục tiêu không chứa cụm “nắm được / hiểu được / biết được”.");
    }
  }

  // 5. Verb inside Học liệu
  const matMatch = raw.match(/ii\.\s*thiết\s*bị[\s\S]*?(?=iii\.\s*tiến\s*trình|$)/i);
  if (matMatch) {
    const matText = matMatch[0];
    if (/nghiên\s+cứu\s+nội\s+dung/i.test(matText)) {
      add("error", "Dùng động từ “Nghiên cứu nội dung” trong mục Học liệu", "TA Na Nguyễn lưu ý: không dùng động từ ở mục II, chỉ liệt kê thiết bị và học liệu.");
    }
    if (!/(giấy\s*a0|giấy\s*a4|phiếu\s*học\s*tập|pht)/i.test(matText)) {
      add("warning", "Kiểm tra lại học liệu Phiếu học tập / giấy A0–A4", "Nếu Mục III có dùng phiếu học tập hoặc giấy A0/A4 thì Mục II bắt buộc phải liệt kê.");
    }
  }

  // 6. Common typos
  const typoChecks = [
    { re: /\btrang\s+wed\b|\bwed\b/i, msg: "Lỗi chính tả “wed” → phải là “web”." },
    { re: /\bdơ\s+tay\b/i, msg: "Lỗi chính tả “dơ tay” → phải là “giơ tay”." },
    { re: /\bphóng\s+ngừa\b/i, msg: "Lỗi chính tả “phóng ngừa” → phải là “phòng ngừa”." },
    { re: /\bbắt\s+trên\s+mạng\b/i, msg: "Thiếu từ “bắt trên mạng” → phải là “bắt nạt trên mạng”." },
    { re: /\bnhóm\s+(10|11|12)\b/i, msg: "Cảnh báo quy mô nhóm lớn (10–12 HS) → TA khuyên nên chia nhóm nhỏ hoặc cá nhân cho phần Luyện tập." }
  ];
  typoChecks.forEach(t => {
    if (t.re.test(raw)) add("error", t.msg);
  });

  // 7. 4 steps check
  const missingSteps = [1, 2, 3, 4].filter(n => !new RegExp(`bước\\s*${n}\\b`, "i").test(raw));
  if (missingSteps.length) {
    add("warning", `Thiếu ghi chú rõ các bước: Bước ${missingSteps.join(", ")}`, "CV 5512 khuyến nghị trình bày đủ Bước 1–4 (Chuyển giao, Thực hiện, Báo cáo/thảo luận, Kết luận/nhận định) kèm số phút.");
  }

  // 8. Total minutes of top-level activities (heuristic)
  const actTimes = [...raw.matchAll(/(?:hoạt\s*động|hđ)\s*(?:\d|khởi\s*động|hình\s*thành|luyện\s*tập|vận\s*dụng)[^\n]{0,60}?\((\d{1,2})\s*(?:phút|p|')\)/gi)].map(m => Number(m[1]));
  if (actTimes.length) {
    const sum = actTimes.reduce((a, b) => a + b, 0);
    if (sum === 45) {
      add("ok", `Tổng thời lượng các hoạt động chính khớp 45 phút (${actTimes.join(" + ")} = 45').`);
    } else if (sum !== 45) {
      add("warning", `Tổng thời lượng phát hiện ở các tiêu đề Hoạt động = ${sum} phút (khác 45 phút cho 1 tiết!)`, `Các mốc phát hiện: ${actTimes.join(", ")} phút. Hãy kiểm tra lại để đảm bảo không cộng trùng hoạt động con.`);
    }
  } else {
    add("warning", "Chưa phát hiện ghi chú số phút dạng “(X phút)” ở các hoạt động", "TA yêu cầu ghi rõ số phút cho từng hoạt động và từng bước.");
  }

  // 9. Digital Competency (NLS) check
  const hasNlsRef = /(02\/2025|3456|2\.5\.tc2a|2\.5\.tc2b|3\.3\.tc2a)/i.test(raw);
  if (hasNlsRef) {
    add("ok", "Có tham chiếu Khung Năng lực số (TT 02/2025 / CV 3456 / mã TC2).");
  } else if (lower.includes("năng lực số")) {
    add("warning", "Có nhắc “Năng lực số” nhưng chưa thấy mã chỉ báo TT 02/2025 / CV 3456", "Gợi ý chuẩn Bài 4 lớp 9: 2.5.TC2a, 2.5.TC2b, 3.3.TC2a.");
  } else {
    add("warning", "Chưa thấy mục Năng lực số theo TT 02/2025 (tùy chọn nhưng nên bổ sung đúng chuẩn)", "Mã gợi ý cho Bài 4 lớp 9: 2.5.TC2a, 2.5.TC2b, 3.3.TC2a.");
  }

  // 10. Multiple-choice longest option check
  const mcBlocks = raw.match(/câu\s*\d+[\s\S]*?a\.[\s\S]*?b\.[\s\S]*?c\.[\s\S]*?d\.[^\n]*/gi) || [];
  mcBlocks.forEach((blk, idx) => {
    const opts = ["A", "B", "C", "D"].map(letter => {
      const m = blk.match(new RegExp(`${letter}\\.\\s*([^\\n]+)`, "i"));
      return m ? m[1].trim() : "";
    });
    const lens = opts.map(o => o.length);
    const maxLen = Math.max(...lens);
    const sorted = [...lens].sort((a, b) => b - a);
    if (sorted[0] > 40 && sorted[0] > sorted[1] * 2.2) {
      const winner = ["A", "B", "C", "D"][lens.indexOf(maxLen)];
      add("warning", `Câu trắc nghiệm #${idx + 1}: Phương án ${winner} dài vượt trội so với các phương án nhiễu`, "Cần cân bằng độ dài các phương án để đáp án đúng không bị lộ.");
    }
  });

  // Render
  const errs = findings.filter(f => f.level === "error").length;
  const warns = findings.filter(f => f.level === "warning").length;
  const oks = findings.filter(f => f.level === "ok").length;

  document.getElementById("scan-summary-badges").innerHTML = `
    <span class="tag tag-err">${errs} lỗi cần sửa</span>
    <span class="tag tag-warn">${warns} cảnh báo</span>
    <span class="tag tag-ok">${oks} đạt</span>
  `;

  document.getElementById("scan-findings").innerHTML = findings.map(f => `
    <div class="finding ${f.level}">
      <div class="finding-title">${f.level === "error" ? "❌" : f.level === "warning" ? "⚠️" : "✅"} ${escapeHtml(f.title)}</div>
      ${f.snippet ? `<div class="finding-snippet">${escapeHtml(f.snippet)}</div>` : ""}
    </div>
  `).join("");

  document.getElementById("scan-results").classList.remove("hidden");
}

// Init
renderChecklist();
renderCirculars();
renderComments();
