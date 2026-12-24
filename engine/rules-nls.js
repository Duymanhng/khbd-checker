// Engine Nhóm E: Kiểm tra Năng lực số thực chất theo TT 02/2025/TT-BGDĐT & CV 3456/BGDĐT-GDPT + Slide 25–26
window.RulesNLS = (function () {
  const NLS_REGEX = /\b([1-6]\.[1-6])\.(CB1|CB2|TC1|TC2|NC1)([a-d])?\b/gi;

  function run({ raw, secs, ctx, add }) {
    const { findQuote } = window.KHBDParsers;
    const fw = window.NLS_FRAMEWORK;
    const { grade, nlsTier, lesson } = ctx;
    const gE = `E. Năng lực số thực chất – Bậc ${nlsTier} (TT 02/2025 & CV 3456)`;

    const objText = secs.objText || "";
    const matText = secs.matText || "";
    const procText = secs.procText || "";

    const extractCodes = (text) => {
      const list = [];
      const seen = new Set();
      let m;
      const re = new RegExp(NLS_REGEX.source, "gi");
      while ((m = re.exec(text)) !== null) {
        const comp = m[1];
        const tier = m[2].toUpperCase();
        const sub = (m[3] || "").toLowerCase();
        const full = `${comp}.${tier}${sub}`;
        if (!seen.has(full)) {
          seen.add(full);
          list.push({ full, comp, tier, sub, index: m.index });
        }
      }
      return list;
    };

    const allCodes = extractCodes(raw);
    const objCodes = extractCodes(objText);
    const procCodes = extractCodes(procText);

    const summary = {
      detected: [],      // { code, status: 'ok'|'wrong-tier'|'invalid', note }
      missingSuggested: [],
      suggestScenarioComps: []
    };

    const expectedLessonCodes = (lesson && lesson.nlsCodes) || [];

    if (!allCodes.length) {
      if (/năng\s*lực\s*số/i.test(objText)) {
        add(gE, "error", 7,
          `Có mục Năng lực số nhưng KHÔNG ghi mã chỉ báo chuẩn bậc ${nlsTier} (TT 02/2025 & CV 3456)`,
          "TA Na Nguyễn (Tuần 13): “Sai NL số, phải đối chiếu với TT 02/2025”.", "e1",
          findQuote(objText, /năng\s*lực\s*số/i),
          `Gắn mã chuẩn bậc ${nlsTier}${expectedLessonCodes.length ? `: ${expectedLessonCodes.join(", ")}` : ""}.`);
      } else {
        add(gE, "warning", 7,
          `Chưa tích hợp mã chỉ báo Năng lực số (bậc ${nlsTier}) theo TT 02/2025 & CV 3456`,
          expectedLessonCodes.length ? `Mã gợi ý cho bài đang chọn: ${expectedLessonCodes.join(", ")}.` : `Lớp ${grade} sử dụng bậc ${nlsTier}.`,
          "e1", "",
          "Bổ sung mục tiêu Năng lực số (mã + động từ hành động cụ thể) và gắn vào các hoạt động trong Mục III.");
      }
      summary.missingSuggested = expectedLessonCodes;
      summary.suggestScenarioComps = [...new Set(expectedLessonCodes.map(c => c.slice(0, 3)))];
      return summary;
    }

    // 1. Validate each detected code against 24 components & tier
    const invalidCodes = [];
    const wrongTierCodes = [];
    const aiGrade12Notes = [];
    const validCorrectCodes = [];

    allCodes.forEach(c => {
      const compObj = fw && fw.components ? fw.components[c.comp] : null;
      if (!compObj) {
        invalidCodes.push(c.full);
        summary.detected.push({ code: c.full, status: "invalid", note: "Không thuộc 24 năng lực thành phần TT 02/2025" });
        return;
      }

      // Check 6.1 CB1 special rule
      if (c.comp === "6.1" && c.tier === "CB1") {
        invalidCodes.push(`${c.full} (6.1 chỉ bắt đầu từ CB2)`);
        summary.detected.push({ code: c.full, status: "invalid", note: "6.1 không có chỉ báo ở CB1" });
        return;
      }

      // Check sub-indicator letter exists in CV 3456 table
      const tierMap = compObj.tiers ? compObj.tiers[c.tier] : null;
      if (c.sub && tierMap && Object.keys(tierMap).length && !tierMap[c.sub]) {
        invalidCodes.push(`${c.full} (chỉ có: ${Object.keys(tierMap).join(", ")})`);
        summary.detected.push({ code: c.full, status: "invalid", note: `Không có chỉ báo "${c.sub}" ở bậc ${c.tier}` });
        return;
      }

      // Tier check vs grade
      if (c.tier !== nlsTier) {
        // Special soft note for Grade 12 AI (6.1.CB2a / 6.3.CB1a per THPT training doc)
        if (Number(grade) === 12 && (c.comp === "6.1" || c.comp === "6.3") && (c.tier === "CB2" || c.tier === "CB1")) {
          aiGrade12Notes.push(c.full);
          summary.detected.push({ code: c.full, status: "ok", note: "Chấp nhận theo tài liệu tập huấn THPT Miền 6 AI" });
          validCorrectCodes.push(c);
        } else {
          const suggested = `${c.comp}.${nlsTier}${c.sub || "a"}`;
          wrongTierCodes.push(`${c.full} → nên là ${suggested}`);
          summary.detected.push({ code: c.full, status: "wrong-tier", note: `Sai bậc (Lớp ${grade} phải là ${nlsTier})` });
        }
      } else {
        validCorrectCodes.push(c);
        summary.detected.push({ code: c.full, status: "ok", note: compObj.name });
      }
    });

    if (invalidCodes.length) {
      add(gE, "error", 6,
        `Phát hiện mã NLS không hợp lệ theo bảng 24 NLTP CV 3456: ${invalidCodes.join(", ")}`,
        "Kiểm tra lại tra cứu Khung NLS ở Tab Thông tư & Chuẩn 2025–2026.", "e1");
    }

    if (wrongTierCodes.length) {
      add(gE, "error", 7,
        `Dùng SAI BẬC Năng lực số cho Lớp ${grade} (đúng phải là bậc ${nlsTier}): ${wrongTierCodes.join("; ")}`,
        "Quy định CV 3456: Lớp 6–7 dùng TC1; Lớp 8–9 dùng TC2; Lớp 10–12 dùng NC1.", "e1",
        findQuote(raw, new RegExp(wrongTierCodes[0].split(" ")[0].replace(/\./g, "\\."), "i")),
        `Chuyển toàn bộ mã NLS sai bậc sang đúng bậc ${nlsTier}.`);
    } else if (validCorrectCodes.length) {
      add(gE, "ok", 7,
        `Khai báo mã NLS hợp lệ & đúng bậc ${nlsTier}: ${validCorrectCodes.map(x => x.full).join(", ")}`, "", "e1");
    }

    if (aiGrade12Notes.length) {
      add(gE, "ok", 2,
        `Ghi chú nhẹ Miền 6 (AI) Lớp 12: chấp nhận ${aiGrade12Notes.join(", ")} theo tài liệu tập huấn THPT (có thể cân nhắc nâng lên bậc NC1 nếu bài chuyên sâu)`,
        "", "e1");
    }

    // 2. Check action verb alongside NLS code in Mục I (Slide 25)
    if (objCodes.length) {
      const bareCodes = [];
      const lines = objText.split("\n");
      objCodes.forEach(c => {
        const line = lines.find(l => l.toUpperCase().includes(c.full.toUpperCase())) || "";
        const rest = line.replace(new RegExp(c.full.replace(/\./g, "\\."), "gi"), "").replace(/[-–•:,;()]/g, "").trim();
        const hasActionVerb = /(sử\s*dụng|tìm\s*kiếm|đánh\s*giá|tạo|thiết\s*kế|áp\s*dụng|trình\s*bày|phân\s*tích|lựa\s*chọn|tổ\s*chức|chia\s*sẻ|bảo\s*vệ|nhận\s*diện|giải\s*thích|thực\s*hiện|tuân\s*thủ|vận\s*dụng|hợp\s*tác|xác\s*định)/i.test(rest);
        if (rest.length < 18 || !hasActionVerb) {
          bareCodes.push(c.full);
        }
      });
      if (bareCodes.length) {
        add(gE, "warning", 4,
          `Mã NLS ở Mục I chưa có mô tả biểu hiện bằng động từ hành động cụ thể: ${bareCodes.join(", ")}`,
          "Slide 25 (TS. Kiều Phương Thuỳ): Không chỉ liệt kê mã trống; phải mô tả rõ HS làm gì với công nghệ số trong bài này.", "e2",
          findQuote(objText, new RegExp(bareCodes[0].replace(/\./g, "\\."), "i")),
          `Ví dụ: “${bareCodes[0]}: HS áp dụng công cụ số (...) để ... trong bài học.”`);
      } else {
        add(gE, "ok", 4, "Mục tiêu NLS ở Mục I đã mô tả kèm động từ hành động cụ thể (đúng Slide 25)", "", "e2");
      }
    }

    // 3. Compare against expected lesson NLS codes
    if (expectedLessonCodes.length) {
      const detectedUpper = new Set(allCodes.map(c => c.full.toUpperCase()));
      const matched = expectedLessonCodes.filter(c => detectedUpper.has(c.toUpperCase()));
      const missing = expectedLessonCodes.filter(c => !detectedUpper.has(c.toUpperCase()));
      summary.missingSuggested = missing;
      if (!missing.length) {
        add(gE, "ok", 4, `Khớp đầy đủ mã NLS theo phân phối gợi ý của bài (${matched.join(", ")})`, "", "e1");
      } else {
        add(gE, "warning", 4,
          `So với phân phối gợi ý của bài: đã có ${matched.length ? matched.join(", ") : "0 mã"}; có thể cân nhắc bổ sung: ${missing.join(", ")}`,
          "Không bắt buộc đưa hết mọi mã nếu 1 tiết không đủ thời lượng, nhưng cần đảm bảo trọng tâm bài học.", "e1");
      }
    }

    // 4. Anti-formalism 3-tier cross-check (Mục I – II – III per Slide 25–26)
    const hasDigitalMat = /(máy\s*tính|máy\s*chiếu|phần\s*mềm|ứng\s*dụng|canva|padlet|quizizz|kahoot|google\s*(forms|docs|sheets|slides|sites)|inkscape|gimp|python|scratch|excel|phet|xmind|internet|video|ai|chatgpt)/i.test(matText);
    const hasDigitalProd = /(file|tệp|slide|poster|infographic|chương\s*trình|code|mã\s*nguồn|padlet|quizizz|kahoot|google\s*(forms|sheets|docs|sites)|bảng\s*tính|sản\s*phẩm\s*số|ảnh\s*số|video|trang\s*web|csdl|biểu\s*đồ)/i.test(procText);
    const formalismIssues = [];
    if (!hasDigitalMat) formalismIssues.push("Mục II thiếu thiết bị số / phần mềm / nền tảng số tương ứng");
    if (!hasDigitalProd) formalismIssues.push("Mục III chưa mô tả HS tương tác công nghệ số và tạo sản phẩm số cụ thể");
    if (!procCodes.length) formalismIssues.push("Chưa gắn mã NLS cụ thể vào mục tiêu từng Hoạt động trong Mục III");

    if (!formalismIssues.length) {
      add(gE, "ok", 5, "Tích hợp NLS thực chất, đồng bộ cả 3 tầng Mục I – Mục II – Mục III (Slide 25–26)", "", "e3");
    } else {
      add(gE, "warning", 5,
        "Nguy cơ tích hợp Năng lực số mang tính hình thức",
        formalismIssues.join("; ") + ".", "e3", "",
        "Bổ sung công cụ số ở Mục II, gắn mã NLS vào mục a) của HĐ tương ứng ở Mục III và chỉ rõ sản phẩm số HS tạo ra (xem gợi ý tình huống sư phạm bên dưới).");
      summary.suggestScenarioComps = [...new Set(allCodes.map(c => c.comp))];
    }

    // 5. Check "Bảng Phân tích phát triển NLS cho học sinh" at end of KHBD
    if (/phân\s*tích\s*phát\s*triển\s*(năng\s*lực\s*số|nls)/i.test(raw)) {
      add(gE, "ok", 2, "Có Bảng “Phân tích phát triển NLS cho học sinh” cuối KHBD (đúng mẫu Bộ GDĐT)", "", "e4");
    } else {
      add(gE, "warning", 2,
        "Gợi ý bổ sung Bảng “Phân tích phát triển NLS cho học sinh” cuối KHBD",
        "Mẫu Bộ GDĐT gồm 4 cột: TT | Tên hoạt động | Tổ chức dạy học | Năng lực số (có thể copy sẵn ở tab Khung Gợi Ý).", "e4");
    }

    return summary;
  }

  return { run };
})();
