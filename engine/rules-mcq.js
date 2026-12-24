// Engine Nhóm F: Phụ lục PHT 1–1, Toán học Rubric (10/100đ + lệch cột), 5 quy tắc Trắc nghiệm & Chính tả
window.RulesMCQ = (function () {
  function run({ raw, meta, secs, add }) {
    const { findQuote } = window.KHBDParsers;
    const gF = "F. Phụ lục, Rubric, Câu hỏi trắc nghiệm & Chính tả";
    const procText = secs.procText || "";
    const appText = secs.appText;

    // 1. Appendix & PHT 1-1 check
    if (appText) {
      add(gF, "ok", 4, "Có mục IV. Phụ lục", "", "f1");
      const usedPht = new Set([...procText.matchAll(/phiếu\s*(?:học\s*tập|pht)\s*(?:số\s*)?0?(\d+)/gi)].map(m => Number(m[1])));
      const definedPht = new Set([...appText.matchAll(/phiếu\s*(?:học\s*tập|pht)\s*(?:số\s*)?0?(\d+)/gi)].map(m => Number(m[1])));
      const missingPht = [...usedPht].filter(n => !definedPht.has(n));
      if (missingPht.length) {
        add(gF, "error", 5,
          `Mục III gọi Phiếu học tập số ${missingPht.join(", ")} nhưng Mục IV. Phụ lục không có`,
          "Cần đính kèm đầy đủ mẫu Phiếu học tập trùng số hiệu đã gọi ở Tiến trình.", "f1", "",
          `Bổ sung mẫu Phiếu học tập số ${missingPht.join(", ")} vào Mục IV.`);
      } else if (usedPht.size) {
        add(gF, "ok", 5, `Khớp 1–1 Phiếu học tập giữa Mục III và Phụ lục (số ${[...usedPht].sort((a, b) => a - b).join(", ")})`, "", "f1");
      }

      if (/rubric|phiếu\s*đánh\s*giá/i.test(appText)) {
        if (/(dùng\s*(ở|cho)|sử\s*dụng\s*(ở|cho))\s*(hđ|hoạt\s*động)/i.test(appText)) {
          add(gF, "ok", 3, "Rubric / Phiếu đánh giá đã ghi rõ sử dụng ở hoạt động nào", "", "f2");
        } else {
          add(gF, "warning", 3, "Rubric / Phiếu đánh giá chưa ghi rõ sử dụng ở hoạt động nào",
            "Lỗi TA Na Nguyễn bắt ở Tuần 13.", "f2",
            findQuote(appText, /rubric|phiếu\s*đánh\s*giá/i),
            "Ghi rõ dưới tiêu đề Rubric: “(Sử dụng để đánh giá ở Hoạt động ...)”.");
        }
      }
    } else {
      add(gF, "warning", 5, "Chưa thấy mục IV. Phụ lục (Phiếu học tập / Rubric đánh giá)", "", "f1", "",
        "Thêm mục IV. PHỤ LỤC gồm các Phiếu học tập và Rubric đánh giá.");
    }

    // 2. Rubric math check (tables in .docx OR text fallback!)
    let checkedRubricMath = false;
    if (meta.isDocx && Array.isArray(meta.tables) && meta.tables.length) {
      const rubricTbl = meta.tables.find(rows => {
        const flat = rows.flat().join(" ").toLowerCase();
        return /tiêu\s*chí/.test(flat) && /(mức\s*1|chưa\s*đạt|điểm)/.test(flat);
      });
      if (rubricTbl) {
        checkedRubricMath = true;
        const critPoints = [];
        const rowWarnings = [];
        const headerMaxMatch = (rubricTbl[0] || []).join(" ").match(/(?:2[,.]5\s*[-–]\s*3|3\s*đ|tốt[^)]*?(\d+(?:[,.]\d+)?)\s*đ)/i);
        const globalTopMax = headerMaxMatch ? parseFloat((headerMaxMatch[1] || "3").replace(",", ".")) : null;

        rubricTbl.slice(1).forEach(cells => {
          const first = cells[0] || "";
          const m = first.match(/(\d+(?:[,.]\d+)?)\s*(?:điểm|đ)\b/i);
          if (m) {
            const pts = parseFloat(m[1].replace(",", "."));
            if (pts > 0 && pts < 100) {
              critPoints.push(pts);
              if (globalTopMax && pts < globalTopMax && pts <= 10) {
                rowWarnings.push(`“${first.slice(0, 35)}” chỉ tối đa ${pts}đ < mức cột đầu bảng (${globalTopMax}đ)`);
              }
            }
          }
        });
        if (critPoints.length >= 2) {
          const sumPts = Math.round(critPoints.reduce((a, b) => a + b, 0) * 100) / 100;
          if (Math.abs(sumPts - 10) < 0.01 || Math.abs(sumPts - 100) < 0.01) {
            add(gF, "ok", 4, `Rubric cộng đúng tổng ${sumPts} điểm (${critPoints.join(" + ")} = ${sumPts}đ)`, "", "f2");
          } else {
            add(gF, "error", 4, `Tổng điểm các tiêu chí trong Rubric = ${sumPts}đ (không bằng 10đ hoặc 100đ!)`,
              `Các mức đọc được: ${critPoints.join(" + ")}đ.`, "f2", "",
              "Chỉnh lại trọng số từng tiêu chí để cộng đúng 10 điểm (hoặc 100 điểm).");
          }
        }
        if (rowWarnings.length) {
          add(gF, "error", 4, "Mâu thuẫn thang điểm trong bảng Rubric (lỗi TA Na Nguyễn Tuần 13)",
            rowWarnings.join("; "), "f2", "",
            "Sửa tiêu đề mức cột sang tỉ lệ % hoặc tách rõ thang điểm cho từng tiêu chí.");
        }
      }
    }
    if (!checkedRubricMath && appText && /rubric|phiếu\s*đánh\s*giá/i.test(appText)) {
      const pts = [...appText.matchAll(/\((\d+(?:[,.]\d+)?)\s*(?:điểm|đ)\)/gi)].map(m => parseFloat(m[1].replace(",", ".")));
      if (pts.length >= 2) {
        const sumPts = Math.round(pts.reduce((a, b) => a + b, 0) * 100) / 100;
        if (Math.abs(sumPts - 10) < 0.01 || Math.abs(sumPts - 100) < 0.01) {
          add(gF, "ok", 3, `Rubric cộng đúng tổng ${sumPts} điểm (${pts.join(" + ")})`, "", "f2");
        } else {
          add(gF, "warning", 3, `Tổng điểm đọc được trong Rubric = ${sumPts}đ (kiểm tra lại có đủ 10đ / 100đ không)`, "", "f2");
        }
      }
    }

    // 3. Full 5-rule Multiple-Choice Question (MCQ) technical analyzer
    const mcBlocks = raw.match(/câu\s*\d+\s*[:.)][\s\S]*?(?:^|\n)\s*a[.)][\s\S]*?(?:^|\n)\s*b[.)][\s\S]*?(?:^|\n)\s*c[.)][\s\S]*?(?:^|\n)\s*d[.)][^\n]*/gim) || [];
    let mcqIssueCount = 0;
    const boldSet = new Set((meta.boldRuns || []).map(s => s.toLowerCase()));

    mcBlocks.forEach((blk, idx) => {
      const qNum = idx + 1;
      const lines = blk.split("\n").map(l => l.trim()).filter(Boolean);
      const aLineIdx = lines.findIndex(l => /^a[.)]\s*/i.test(l));
      const stem = lines.slice(0, Math.max(1, aLineIdx)).join(" ");
      const opts = ["A", "B", "C", "D"].map(letter => {
        const m = blk.match(new RegExp(`(?:^|\\n)\\s*${letter}[.)]\\s*([^\\n]+)`, "i"));
        return m ? m[1].trim() : "";
      });
      const wordCounts = opts.map(o => o.split(/\s+/).filter(Boolean).length);
      const sortedW = [...wordCounts].sort((a, b) => b - a);
      const qErrors = [];

      // (1) Word-count imbalance (longest/shortest)
      if (sortedW[0] >= 10 && sortedW[1] > 0 && sortedW[0] > sortedW[1] * 2.1) {
        const winL = ["A", "B", "C", "D"][wordCounts.indexOf(sortedW[0])];
        qErrors.push(`Phương án ${winL} dài vượt trội (${sortedW[0]} từ so với ${sortedW[1]} từ) dễ lộ đáp án đúng`);
      }

      // (2) Unbolded negative word in stem
      const negMatch = stem.match(/\b(không|ngoại\s*trừ|chưa\s*đúng|sai)\b/i);
      if (negMatch) {
        const w = negMatch[1];
        const isAllCaps = w === w.toUpperCase();
        const isBolded = boldSet.has(w.toLowerCase()) || [...boldSet].some(b => b.includes(w.toLowerCase()));
        if (!isAllCaps && !isBolded) {
          qErrors.push(`Từ phủ định “${w}” ở câu dẫn chưa được IN HOA / in đậm nhấn mạnh`);
        }
      }

      // (3) Degenerate options
      const degenRe = /(tất\s*cả\s*(các\s*phương\s*án\s*)?(trên\s*)?đều\s*(đúng|sai)|cả\s*[a-d]\s*và\s*[a-d]|cả\s*ba\s*phương\s*án)/i;
      const hitDegen = opts.find(o => degenRe.test(o));
      if (hitDegen) {
        qErrors.push(`Có phương án suy thoái (“${hitDegen.slice(0, 45)}”) — cần viết phương án nhiễu độc lập`);
      }

      // (4) Absolute or disputed comparison words
      const absMatch = blk.match(/\b(luôn\s*luôn|tuyệt\s*đối|duy\s*nhất|đúng\s*nhất|chính\s*xác\s*nhất)\b/i);
      if (absMatch) {
        qErrors.push(`Dùng từ tuyệt đối hóa / dễ gây tranh cãi (“${absMatch[1]}”)`);
      }

      // (5) Stem missing '?' or options missing '.'
      if (!/[?:…]$/.test(stem.trim())) {
        qErrors.push("Câu dẫn trắc nghiệm thiếu dấu chấm hỏi (?) hoặc hai chấm (:) kết thúc");
      }
      const noDotOpts = opts.filter(o => o.length > 0 && !/[.!?]$/.test(o));
      if (noDotOpts.length >= 2) {
        qErrors.push(`${noDotOpts.length}/4 phương án thiếu dấu chấm (.) kết thúc`);
      }

      if (qErrors.length) {
        mcqIssueCount++;
        add(gF, "warning", 3,
          `Câu trắc nghiệm #${qNum} cần chỉnh kĩ thuật (${qErrors.length} lỗi)`,
          qErrors.join("; ") + ".", "f3",
          `“${stem.slice(0, 125)}${stem.length > 125 ? "..." : ""}”`,
          "Cân bằng độ dài 4 phương án, in đậm/IN HOA từ phủ định, bỏ “Tất cả đều đúng/sai” và chuẩn hóa dấu câu.");
      }
    });
    if (mcBlocks.length && mcqIssueCount === 0) {
      add(gF, "ok", 4, `Đã kiểm tra kĩ thuật ${mcBlocks.length} câu trắc nghiệm: đạt chuẩn 5 tiêu chí`, "", "f3");
    }

    // 4. Comprehensive Vietnamese spell/typo checker
    const typos = [
      { re: /\btrang\s+wed\b|\bwed\b/i, msg: "Lỗi chính tả “wed”", fix: "Sửa “wed” → “web”." },
      { re: /\bdơ\s+tay\b/i, msg: "Lỗi chính tả “dơ tay”", fix: "Sửa “dơ tay” → “giơ tay”." },
      { re: /\bphần\s+mền\b/i, msg: "Lỗi chính tả “phần mền”", fix: "Sửa “phần mền” → “phần mềm”." },
      { re: /\bphóng\s+(?:ngừa|tránh)\b/i, msg: "Lỗi chính tả “phóng ngừa / phóng tránh”", fix: "Sửa thành “phòng ngừa / phòng tránh”." },
      { re: /\bbắt\s+trên\s+mạng\b/i, msg: "Thiếu từ “bắt trên mạng”", fix: "Sửa thành “bắt nạt trên mạng”." },
      { re: /\bhạot\s+động\b/i, msg: "Lỗi đánh máy “hạot động”", fix: "Sửa thành “hoạt động”." },
      { re: /\bthống\s+nhát\b/i, msg: "Lỗi đánh máy “thống nhát”", fix: "Sửa thành “thống nhất”." },
      { re: /\bquấy\s+dối\b/i, msg: "Lỗi chính tả “quấy dối”", fix: "Sửa thành “quấy rối”." },
      { re: /\bnhân\s+phảm\b/i, msg: "Lỗi đánh máy “nhân phảm”", fix: "Sửa thành “nhân phẩm”." },
      { re: /\btổn\s+tương\b/i, msg: "Lỗi đánh máy “tổn tương”", fix: "Sửa thành “tổn thương”." },
      { re: /\bgiả\s+mại\b/i, msg: "Lỗi đánh máy “giả mại”", fix: "Sửa thành “giả mạo”." },
      { re: /\bnắm\s+vứng\b/i, msg: "Lỗi đánh máy “nắm vứng”", fix: "Sửa thành “nắm vững”." },
      { re: /\btiệp\s+đính\s+kèm\b/i, msg: "Lỗi chính tả “tiệp đính kèm”", fix: "Sửa thành “tệp đính kèm”." },
      { re: /\bngắn\s+ngừa\b/i, msg: "Lỗi chính tả “ngắn ngừa”", fix: "Sửa thành “ngăn ngừa”." }
    ];
    const hitTypos = typos.filter(t => t.re.test(raw));
    if (!hitTypos.length) {
      add(gF, "ok", 4, "Không phát hiện lỗi chính tả / đánh máy phổ biến", "", "f4");
    } else {
      hitTypos.forEach(t => add(gF, "error", 2, t.msg, "Lỗi chính tả hay bị trừ điểm hình thức.", "f4", findQuote(raw, t.re), t.fix));
    }
  }

  return { run };
})();
