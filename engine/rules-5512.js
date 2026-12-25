// Engine Nhóm A, B, C, D (CV 5512 + TT 32/2018 + Slide 25 NLS) và Nhóm G (Định dạng, Căn lề, Phông chữ, Đánh số)
window.Rules5512 = (function () {
  function run({ raw, meta, secs, ctx, add }) {
    const { findQuote } = window.KHBDParsers;
    const { grade, periods, mins, bookObj, lesson, orient } = ctx;
    const hdr = (secs.headerText || raw.slice(0, 1200));

    // ====================================================
    // NHÓM A. PHẦN ĐẦU – THÔNG TIN CHUNG (CV 5512 PHỤ LỤC IV)
    // ====================================================
    const gA = "A. Phần đầu – Thông tin chung (CV 5512)";
    const reqFields = [
      { re: /trường\s*[:–-]/i, name: "Trường" },
      { re: /tổ\s*(chuyên\s*môn|tin\s*học|khtn|toán)?\s*[:–-]/i, name: "Tổ chuyên môn" },
      { re: /(họ\s*và\s*tên\s*g(iáo\s*)?v|giáo\s*viên\s*[:–-])/i, name: "Họ và tên GV" },
      { re: /(tên\s*bài\s*(dạy|học)|bài\s*\d+|chuyên\s*đề\s*\d+)/i, name: "Tên bài dạy" },
      { re: /(môn\s*(học)?\s*[:–-].*tin|tin\s*học.*lớp|lớp\s*[:–-]?\s*\d{1,2})/i, name: "Môn học / Lớp" },
      { re: /(thời\s*(gian\s*thực\s*hiện|lượng)\s*[:–-]|\d+\s*tiết|\d+\s*phút)/i, name: "Thời gian thực hiện" }
    ];
    const missFields = reqFields.filter(f => !f.re.test(hdr) && !f.re.test(raw.slice(0, 1800))).map(f => f.name);
    if (!missFields.length) {
      add(gA, "ok", 5, "Đầy đủ 6 trường thông tin bắt buộc theo Phụ lục IV CV 5512", "", "a1");
    } else {
      add(gA, "warning", 5,
        `Thiếu trường thông tin phần đầu (Phụ lục IV CV 5512): ${missFields.join(", ")}`,
        "Khung tiêu đề CV 5512 yêu cầu ghi rõ: Trường, Tổ, Họ tên GV, Tên bài dạy, Môn học/Lớp, Thời gian thực hiện.", "a1", "",
        `Bổ sung các dòng còn thiếu (${missFields.join(", ")}) ở phần đầu trang 1.`);
    }

    // Book-aware check (never hardcodes KNTT when user chooses another book!)
    if (bookObj && bookObj.id !== "FREE") {
      if (bookObj.wrongRegex && bookObj.wrongRegex.test(raw)) {
        add(gA, "error", 5,
          `Sai tên bộ SGK (${bookObj.name})`,
          bookObj.wrongHint, "a2",
          findQuote(raw, bookObj.wrongRegex),
          `Sửa lại chính xác: Bộ sách: ${bookObj.name}.`);
      } else if (bookObj.regex && bookObj.regex.test(raw)) {
        add(gA, "ok", 5, `Ghi đúng tên bộ SGK đã chọn: “${bookObj.name}”`, "", "a2");
      } else {
        add(gA, "warning", 4,
          `Chưa thấy dòng ghi tên bộ SGK “${bookObj.name}”`,
          "Trợ giảng lưu ý nên ghi rõ dòng Bộ sách ở phần đầu KHBD.", "a2", "",
          `Thêm dòng: Bộ sách: ${bookObj.name}.`);
      }
    }

    // Grade + Lesson + Periods check
    if (new RegExp(`lớp\\s*[:\\s]*${grade}\\b|tin\\s*học\\s*${grade}\\b`, "i").test(raw)) {
      add(gA, "ok", 3, `Khớp khối lớp đã chọn: Lớp ${grade}`, "", "a3");
    } else {
      add(gA, "warning", 3, `Chưa thấy ghi rõ “Lớp ${grade}” / “Tin học ${grade}”`, "", "a3", "",
        `Thêm dòng: Môn học: Tin học; Lớp: ${grade}.`);
    }

    if (lesson && !lesson.isGeneral) {
      const numMatch = lesson.title.match(/(?:bài|chuyên\s*đề)\s*[\d.a-z]+/i);
      const okLesson = numMatch ? new RegExp(numMatch[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*"), "i").test(raw) : true;
      if (okLesson) {
        add(gA, "ok", 3, `Khớp bài học đang chọn: ${lesson.title}`, "", "a3");
      } else {
        add(gA, "warning", 3, `Tiêu đề file chưa khớp bài đang chọn (“${lesson.title}”)`,
          "Kiểm tra xem bạn đã chọn đúng bài ở thanh cấu hình phía trên chưa.", "a3");
      }
    }

    if (new RegExp(`0?${periods}\\s*tiết|${mins}\\s*phút`, "i").test(raw)) {
      add(gA, "ok", 3, `Ghi rõ thời lượng khớp cấu hình (${periods} tiết / ${mins} phút)`, "", "a3");
    } else {
      add(gA, "warning", 3, `Chưa ghi rõ thời lượng ${periods} tiết (${mins} phút)`,
        "Cần ghi rõ tổng số tiết (và tiết mấy nếu trích 1 tiết trong bài nhiều tiết).", "a3", "",
        `Thêm dòng: Thời gian thực hiện: ${periods} tiết (${mins} phút).`);
    }

    if (Number(grade) >= 10 && orient !== "core") {
      if (/(định\s*hướng|chuyên\s*đề|tin\s*học\s*ứng\s*dụng|khoa\s*học\s*máy\s*tính)/i.test(raw)) {
        add(gA, "ok", 2, "Có ghi rõ định hướng / chuyên đề THPT", "", "a3");
      } else {
        add(gA, "warning", 2, "KHBD THPT phân hóa nên ghi rõ Định hướng (ICT / CS) hoặc Chuyên đề học tập", "", "a3");
      }
    }

    // ====================================================
    // NHÓM B. MỤC I – MỤC TIÊU (CV 5512 & TT 32/2018)
    // ====================================================
    const gB = "B. Mục I – Mục tiêu (CV 5512 & TT 32/2018)";
    const objText = secs.objText;
    if (objText) {
      const objLower = objText.toLowerCase();
      add(gB, "ok", 4, "Có đầy đủ Mục I. Mục tiêu", "", "b1");

      // Check 3 sub-parts: Kiến thức, Năng lực, Phẩm chất
      const subParts = [
        { ok: /kiến\s*thức/i.test(objText), name: "1. Về kiến thức" },
        { ok: /năng\s*lực/i.test(objText), name: "2. Về năng lực" },
        { ok: /phẩm\s*chất/i.test(objText), name: "3. Về phẩm chất" }
      ];
      const missSub = subParts.filter(s => !s.ok).map(s => s.name);
      if (!missSub.length) {
        add(gB, "ok", 4, "Tách bạch đủ 3 mục: Về kiến thức, Về năng lực, Về phẩm chất", "", "b1");
      } else {
        add(gB, "error", 5, `Mục I thiếu tiểu mục bắt buộc: ${missSub.join(", ")}`,
          "Phụ lục IV CV 5512 yêu cầu rõ 3 mục: 1. Về kiến thức, 2. Về năng lực, 3. Về phẩm chất.", "b1");
      }

      // Vague verbs
      const vagueFound = ["nắm được", "hiểu được", "biết được", "cảm nhận được"].filter(v => objLower.includes(v));
      if (vagueFound.length) {
        add(gB, "error", 7,
          `Mục tiêu dùng động từ mơ hồ không đo lường được: ${vagueFound.join(", ")}`,
          "Mục Về kiến thức bỏ động từ (viết đơn vị kiến thức); mục Năng lực dùng động từ quan sát/đo được.", "b2",
          findQuote(objText, new RegExp(vagueFound.join("|"), "i")),
          "Đổi sang: trình bày được, nêu được, phân biệt được, giải thích được, thực hiện được, tạo được...");
      } else {
        add(gB, "ok", 7, "Mục tiêu không dùng động từ mơ hồ (“nắm được / hiểu được / biết được / cảm nhận được”)", "", "b2");
      }

      // Activity leaked into Objectives
      const actInObjRe = /(?:hoạt\s*động\s*nhóm|chơi\s*trò\s*chơi|xem\s*video\s*sau\s*đó)/i;
      if (actInObjRe.test(objText)) {
        add(gB, "warning", 3,
          "Có dấu hiệu đưa mô tả “hoạt động dạy học” vào phần Mục tiêu",
          "Góp ý TA Tuần 8: phần Mục tiêu chỉ nêu kết quả đầu ra HS cần đạt, không ghi cách tổ chức hoạt động.", "b1",
          findQuote(objText, actInObjRe));
      }

      // YCCĐ coverage for selected lesson (supports 1-period split of multi-period lessons)
      if (lesson && !lesson.isGeneral && lesson.yccd && lesson.yccd.length) {
        const yMissing = lesson.yccd.filter(line => {
          const words = (line.toLowerCase().match(/[a-zà-ỹ0-9]{4,}/g) || []).filter(w => !["được", "trong", "những", "thông", "người", "không", "trình", "thành", "bằng", "dụng", "chức"].includes(w));
          const uniq = [...new Set(words)].slice(0, 5);
          if (!uniq.length) return false;
          const hits = uniq.filter(w => objLower.includes(w)).length;
          return hits < Math.min(2, uniq.length);
        });
        const coveredCount = lesson.yccd.length - yMissing.length;
        const isPartialPeriod = lesson.periods && periods < lesson.periods;
        if (!yMissing.length) {
          add(gB, "ok", 6, `Bao phủ đầy đủ ${lesson.yccd.length} YCCĐ trọng tâm của ${lesson.title}`, "", "b3");
        } else if (isPartialPeriod && coveredCount >= 1) {
          add(gB, "ok", 6,
            `Đã bao phủ ${coveredCount}/${lesson.yccd.length} YCCĐ của ${lesson.title} (phù hợp phạm vi ${periods} tiết trích từ bài chuẩn ${lesson.periods} tiết)`,
            `Các YCCĐ còn lại thuộc tiết khác (đối chiếu thêm ở tab Khung Gợi Ý & KHBD mẫu NXBGDVN nếu cần).`, "b3");
        } else {
          add(gB, "warning", 6,
            `Có thể chưa phủ hết ${yMissing.length}/${lesson.yccd.length} YCCĐ của ${lesson.title}`,
            `Ý cần đối chiếu thêm: ${yMissing.map(s => "“" + s.slice(0, 75) + (s.length > 75 ? "..." : "") + "”").join("; ")}`, "b3", "",
            "Đối chiếu nguyên văn YCCĐ CT GDPT 2018 & KHBD tham khảo NXBGDVN ở tab Khung Gợi Ý.");
        }
      }

      // 5 Tin học competencies (NLa–NLe)
      const tinFound = [...new Set((objText.match(/\bnl[a-e]\b/gi) || []).map(x => "NL" + x.slice(2).toLowerCase()))];
      if (tinFound.length) {
        add(gB, "ok", 4, `Có khai báo năng lực đặc thù Tin học: ${tinFound.join(", ")}`, "", "b4");
      } else {
        add(gB, "warning", 4,
          `Chưa khai báo mã thành phần năng lực Tin học (NLa–NLe)`,
          `Gợi ý cho bài đang chọn: ${(lesson?.tinCompetencies || ["NLa", "NLb", "NLc"]).join(", ")}.`, "b4");
      }

      // 3 official General Competencies (CT 2018)
      const genComps = [
        { re: /tự\s*chủ\s*và\s*tự\s*học/i, name: "Tự chủ và tự học" },
        { re: /giao\s*tiếp\s*và\s*hợp\s*tác/i, name: "Giao tiếp và hợp tác" },
        { re: /giải\s*quyết\s*vấn\s*đề\s*và\s*sáng\s*tạo/i, name: "Giải quyết vấn đề và sáng tạo" }
      ];
      const hitGen = genComps.filter(g => g.re.test(objText)).map(g => g.name);
      if (hitGen.length) {
        add(gB, "ok", 3, `Khai báo đúng chuẩn Năng lực chung CT 2018: ${hitGen.join("; ")}`, "", "b5");
      } else {
        add(gB, "warning", 3,
          "Chưa thấy đúng tên 3 Năng lực chung chuẩn CT 2018",
          "3 năng lực chung chuẩn gồm: Tự chủ và tự học; Giao tiếp và hợp tác; Giải quyết vấn đề và sáng tạo (gắn cụ thể vào bài).", "b5");
      }

      // 5 official Qualities validator (CT 2018)
      const stdQuals = [
        { re: /yêu\s*nước/i, name: "Yêu nước" },
        { re: /nhân\s*ái/i, name: "Nhân ái" },
        { re: /chăm\s*chỉ/i, name: "Chăm chỉ" },
        { re: /trung\s*thực/i, name: "Trung thực" },
        { re: /trách\s*nhiệm/i, name: "Trách nhiệm" }
      ];
      const hitQual = stdQuals.filter(q => q.re.test(objText)).map(q => q.name);
      const nonStdQuals = ["khiêm tốn", "thật thà", "đoàn kết", "kỷ luật", "kỉ luật", "dũng cảm"].filter(w => {
        const qualSlice = objText.split(/phẩm\s*chất/i)[1] || "";
        return qualSlice.toLowerCase().includes(w);
      });
      if (nonStdQuals.length) {
        add(gB, "error", 4,
          `Ghi phẩm chất NGOÀI danh mục 5 phẩm chất chuẩn CT 2018: ${nonStdQuals.join(", ")}`,
          "CT GDPT 2018 chỉ quy định đúng 5 phẩm chất: Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm.", "b6",
          findQuote(objText, new RegExp(nonStdQuals.join("|"), "i")),
          "Chuyển biểu hiện đó vào đúng 1 trong 5 phẩm chất chuẩn của CT 2018.");
      } else if (hitQual.length) {
        add(gB, "ok", 4, `Khai báo đúng nhóm 5 Phẩm chất chuẩn CT 2018: ${hitQual.join(", ")}`, "", "b6");
      }

      const emptyQualRe = /(?:^|\n)\s*[-–•]\s*(?:trách\s*nhiệm|chăm\s*chỉ|trung\s*thực|nhân\s*ái|yêu\s*nước)\s*:\s*(?:\n|$)/i;
      if (emptyQualRe.test(objText)) {
        add(gB, "error", 3,
          "Có đầu mục Phẩm chất bị bỏ trống biểu hiện",
          "Mỗi phẩm chất phải kèm biểu hiện hành vi cụ thể của HS trong bài.", "b6",
          findQuote(objText, emptyQualRe),
          "Viết bổ sung biểu hiện cụ thể sau dấu hai chấm hoặc xóa dòng trống.");
      }
    } else {
      add(gB, "error", 20, "Thiếu hẳn mục I. MỤC TIÊU (sai khung CV 5512)", "", "b1");
    }

    // ====================================================
    // NHÓM C. MỤC II – THIẾT BỊ DẠY HỌC & HỌC LIỆU
    // ====================================================
    const gC = "C. Mục II – Thiết bị dạy học & Học liệu (CV 5512 + NLS)";
    const matText = secs.matText;
    const procText = secs.procText || "";

    if (matText) {
      add(gC, "ok", 4, "Có mục II. Thiết bị dạy học và học liệu", "", "c1");
      const firstMatLine = (matText.split("\n")[0] || "").trim();
      if (!/học\s*liệu/i.test(firstMatLine)) {
        add(gC, "warning", 2, "Tiêu đề Mục II thiếu cụm “VÀ HỌC LIỆU” theo chuẩn CV 5512",
          "Khung chuẩn Phụ lục IV CV 5512 là: “II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU”.", "c1",
          `Tiêu đề hiện tại: “${firstMatLine}”`, "Sửa thành: II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU.");
      }

      const verbMatRe = /(?:nghiên\s+cứu\s+nội\s+dung|đọc\s+và\s+tìm\s+hiểu\s+trước|đọc\s+tài\s+liệu)/i;
      if (verbMatRe.test(matText)) {
        add(gC, "error", 4,
          "Dùng cụm động từ trong danh mục Thiết bị & Học liệu",
          "Góp ý TA Na Nguyễn: Mục II chỉ liệt kê danh từ thiết bị, phần mềm và học liệu, không viết hành động chuẩn bị.", "c2",
          findQuote(matText, verbMatRe),
          "Xóa cụm động từ; chỉ liệt kê SGK (kèm trang), slide, phần mềm, phiếu học tập, giấy A0/A4, bút dạ...");
      }

      // 1-1 cross-check Mục III vs Mục II
      const pairs = [
        { p: /giấy\s*a0/i, m: /giấy\s*a0/i, label: "giấy A0" },
        { p: /giấy\s*a4/i, m: /giấy\s*a4/i, label: "giấy A4" },
        { p: /bút\s*dạ/i, m: /bút\s*dạ/i, label: "bút dạ" },
        { p: /(phiếu\s*học\s*tập|pht)/i, m: /(phiếu\s*học\s*tập|pht|phụ\s*lục)/i, label: "Phiếu học tập" },
        { p: /\b(padlet|kahoot|quizizz|canva|inkscape|gimp|python|scratch|excel|phet|xmind|google\s*forms|sql|access)\b/i, m: /(padlet|kahoot|quizizz|canva|inkscape|gimp|python|scratch|excel|phet|xmind|google\s*forms|sql|access|phần\s*mềm|ứng\s*dụng)/i, label: "phần mềm / nền tảng số dùng ở Mục III" }
      ];
      const missMat = pairs.filter(x => x.p.test(procText) && !x.m.test(matText)).map(x => x.label);
      if (missMat.length) {
        add(gC, "error", 5, `Lệch 1–1: Mục III có dùng nhưng Mục II chưa khai báo: ${missMat.join(", ")}`,
          "Nguyên tắc CV 5512 & TA Tuần 13: dưới tiến trình dùng học liệu/phần mềm nào, trên Mục II phải khai báo đủ.", "c1", "",
          `Bổ sung ${missMat.join(", ")} vào Mục II.`);
      } else {
        add(gC, "ok", 5, "Khớp 1–1 các thiết bị/học liệu chính giữa Mục II và Mục III", "", "c1");
      }

      const digitalToolsRe = /(máy\s*tính|máy\s*chiếu|slide|powerpoint|canva|padlet|quizizz|kahoot|google\s*(forms|slides|docs|sheets)|inkscape|gimp|python|scratch|excel|phet|xmind|internet|video)/i;
      if (digitalToolsRe.test(matText)) {
        add(gC, "ok", 3, "Có liệt kê thiết bị số / phần mềm / nền tảng số (Slide 25 NLS)", "", "c3");
      } else {
        add(gC, "warning", 3, "Mục II chưa liệt kê thiết bị số hoặc công cụ/ứng dụng số nào",
          `Slide 25 NLS yêu cầu nêu rõ thiết bị số & phần mềm sử dụng (gợi ý: ${(lesson?.suggestedTools || ["Slide", "Padlet", "Quizizz"]).join(", ")}).`, "c3");
      }

      if (meta.linkCount > 0) {
        add(gC, "ok", 2, `Có đính kèm ${meta.linkCount} đường dẫn (link slide / học liệu số)`, "", "c3");
      } else {
        add(gC, "warning", 2, "Chưa thấy link slide / học liệu số đính kèm (góp ý TA Tuần 13)", "", "c3", "",
          "Đính kèm link Google Slides / Canva / Drive (đã mở quyền xem) cạnh dòng Slide bài giảng.");
      }

      if (meta.isDocx || meta.ext === "odt") {
        if (meta.mediaCount > 0) {
          add(gC, "ok", 2, `Có ${meta.mediaCount} hình ảnh / tư liệu trực quan nhúng trong tệp`, "", "c3");
        } else {
          add(gC, "warning", 2, "Tệp chưa có hình ảnh minh họa trực quan nào (nên chèn ảnh tình huống/sơ đồ)", "", "c3");
        }
      }
    } else {
      add(gC, "error", 10, "Thiếu hẳn mục II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU", "", "c1");
    }

    // ====================================================
    // NHÓM D. MỤC III – TIẾN TRÌNH DẠY HỌC (CV 5512)
    // ====================================================
    const gD = `D. Mục III – Tiến trình dạy học (${periods} tiết = ${mins} phút)`;
    if (secs.procText) {
      const actsDef = [
        { key: "HĐ 1 (Mở đầu / Khởi động)", re: /(?:^|\n)\s*(?:1\.\s*)?(?:hoạt\s*động|hđ)\s*1\b[^\n]*|(?:^|\n)\s*(?:1\.\s*)?(?:hoạt\s*động\s*)?(?:mở\s*đầu|khởi\s*động|xác\s*định\s*vấn\s*đề)[^\n]*/i },
        { key: "HĐ 2 (Hình thành kiến thức)", re: /(?:^|\n)\s*(?:2\.\s*)?(?:hoạt\s*động|hđ)\s*2\b[^\n]*|(?:^|\n)\s*(?:2\.\s*)?(?:hoạt\s*động\s*)?hình\s*thành\s*kiến\s*thức[^\n]*/i },
        { key: "HĐ 3 (Luyện tập)", re: /(?:^|\n)\s*(?:3\.\s*)?(?:hoạt\s*động|hđ)\s*3\b[^\n]*|(?:^|\n)\s*(?:3\.\s*)?(?:hoạt\s*động\s*)?luyện\s*tập[^\n]*/i },
        { key: "HĐ 4 (Vận dụng)", re: /(?:^|\n)\s*(?:4\.\s*)?(?:hoạt\s*động|hđ)\s*4\b[^\n]*|(?:^|\n)\s*(?:4\.\s*)?(?:hoạt\s*động\s*)?vận\s*dụng[^\n]*/i }
      ];

      const foundActs = actsDef.map(a => {
        const m = procText.match(a.re);
        return { key: a.key, idx: m ? m.index : -1 };
      });
      const missActs = foundActs.filter(a => a.idx < 0).map(a => a.key);
      if (!missActs.length) {
        add(gD, "ok", 6, "Có đủ 4 hoạt động chuẩn CV 5512: Mở đầu, Hình thành kiến thức, Luyện tập, Vận dụng", "", "d1");
      } else {
        add(gD, "error", 6, `Thiếu hoạt động bắt buộc: ${missActs.join(", ")}`, "", "d1");
      }

      // Per-activity a) / b) / c) / d) check!
      const ordered = foundActs.filter(a => a.idx >= 0).sort((a, b) => a.idx - b.idx);
      const subMissingReport = [];
      ordered.forEach((act, idx) => {
        const end = idx + 1 < ordered.length ? ordered[idx + 1].idx : procText.length;
        const block = procText.slice(act.idx, end);
        const miss = [];
        if (!/(?:^|\n)\s*a[.)]\s*mục\s*tiêu/i.test(block)) miss.push("a) Mục tiêu");
        if (!/(?:^|\n)\s*b[.)]\s*nội\s*dung/i.test(block)) miss.push("b) Nội dung");
        if (!/(?:^|\n)\s*c[.)]\s*sản\s*phẩm/i.test(block)) miss.push("c) Sản phẩm");
        if (!/(?:^|\n)\s*d[.)]\s*tổ\s*chức/i.test(block)) miss.push("d) Tổ chức thực hiện");
        if (miss.length) subMissingReport.push(`${act.key}: thiếu ${miss.join(", ")}`);
      });
      if (!subMissingReport.length && ordered.length) {
        add(gD, "ok", 6, "Tất cả hoạt động đều đủ 4 tiểu mục a) Mục tiêu, b) Nội dung, c) Sản phẩm, d) Tổ chức thực hiện", "", "d2");
      } else if (subMissingReport.length) {
        add(gD, "error", 6,
          "Một số hoạt động thiếu hoặc đánh sai tiểu mục a) / b) / c) / d) theo CV 5512",
          subMissingReport.join(" | "), "d2", "",
          "Đảm bảo mỗi hoạt động đều có đúng thứ tự: a) Mục tiêu, b) Nội dung, c) Sản phẩm, d) Tổ chức thực hiện.");
      }

      // 4-step depth check (Ghi chú 3, Phụ lục IV CV 5512)
      const stepChecks = [
        { ok: /chuyển\s*giao\s*nhiệm\s*vụ/i.test(procText), name: "B1 Chuyển giao nhiệm vụ" },
        { ok: /thực\s*hiện\s*nhiệm\s*vụ/i.test(procText), name: "B2 Thực hiện nhiệm vụ" },
        { ok: /báo\s*cáo[,\s]*(và\s*)?thảo\s*luận/i.test(procText), name: "B3 Báo cáo, thảo luận" },
        { ok: /kết\s*luận[,\s]*nhận\s*định/i.test(procText), name: "B4 Kết luận, nhận định" }
      ];
      const missStepNames = stepChecks.filter(s => !s.ok).map(s => s.name);
      if (!missStepNames.length) {
        const depthHints = [];
        if (!/(khó\s*khăn|hỗ\s*trợ|gợi\s*ý|giúp\s*đỡ|lúng\s*túng)/i.test(procText)) {
          depthHints.push("B2 chưa nêu dự kiến khó khăn của HS & cách GV hỗ trợ");
        }
        if (!/(nhận\s*xét|bổ\s*sung|phản\s*biện|lựa\s*chọn\s*nhóm|gọi\s*ngẫu\s*nhiên|chọn\s*nhóm)/i.test(procText)) {
          depthHints.push("B3 chưa nêu rõ ý đồ chọn nhóm báo cáo & cách nhận xét, bổ sung");
        }
        if (!depthHints.length) {
          add(gD, "ok", 5, "Đủ 4 bước tổ chức thực hiện có chiều sâu theo Ghi chú 3 Phụ lục IV CV 5512", "", "d3");
        } else {
          add(gD, "warning", 5, "Đủ nhãn 4 bước nhưng cần làm sâu hơn theo Ghi chú 3 CV 5512",
            depthHints.join("; "), "d3", "",
            "Bổ sung dự kiến khó khăn + hỗ trợ của GV ở Bước 2, ý đồ lựa chọn nhóm báo cáo + nhận xét bổ sung ở Bước 3.");
        }
      } else {
        add(gD, "warning", 5, `Chưa đủ tên 4 bước chuẩn CV 5512: thiếu ${missStepNames.join(", ")}`, "", "d3");
      }

      // Dialogue script detector (Ghi chú 2, Phụ lục IV CV 5512)
      const scriptMatches = procText.match(/(?:^|\n)\s*[-–•]?\s*(?:gv|giáo\s*viên|hs|học\s*sinh)\s*(?:nói|hỏi|giảng|trả\s*lời|đáp)\s*:/gi) || [];
      if (scriptMatches.length >= 2) {
        add(gD, "error", 5,
          `Phát hiện ${scriptMatches.length} dòng viết theo kiểu kịch bản thoại GV–HS (vi phạm Ghi chú 2 Phụ lục IV CV 5512)`,
          "CV 5512 quy định KHÔNG ghi nguyên lời nói/thoại GV–HS mà mô tả hoạt động cụ thể của GV và HS.", "d4",
          findQuote(procText, /(?:gv|giáo\s*viên|hs|học\s*sinh)\s*(?:nói|hỏi|giảng|trả\s*lời|đáp)\s*:/i),
          "Viết lại thành mô tả hành động (VD: “GV chiếu tình huống và yêu cầu HS phân tích...”; “HS thảo luận nhóm và ghi kết quả vào PHT”).");
      } else {
        add(gD, "ok", 4, "Không sa đà viết kịch bản thoại GV–HS (đúng Ghi chú 2 CV 5512)", "", "d4");
      }

      // Total minutes check (±3 minutes tolerance)
      const actTimes = [...procText.matchAll(/(?:^|\n)\s*(?:[1-4]\.\s*)?(?:hoạt\s*động|hđ)\s*(?:[1-4]|mở\s*đầu|khởi\s*động|hình\s*thành|luyện\s*tập|vận\s*dụng)(?!\s*\d\.\d)[^\n]{0,75}?\((\d{1,3})\s*(?:phút|p|')\)/gi)].map(m => Number(m[1]));
      if (actTimes.length) {
        const sum = actTimes.reduce((a, b) => a + b, 0);
        if (Math.abs(sum - mins) <= 3) {
          add(gD, "ok", 6, `Tổng thời lượng các hoạt động chính hợp lí: ${sum} phút / chuẩn ${mins} phút (${actTimes.join(" + ")})`, "", "d1");
        } else {
          add(gD, "warning", 6,
            `Tổng thời lượng = ${sum} phút (lệch > 3 phút so với ${mins} phút cho ${periods} tiết)`,
            `Các mốc đọc được: ${actTimes.join(" + ")} phút.`, "d1", "",
            `Điều chỉnh số phút các hoạt động về đúng ${mins} phút (hoặc đổi lại số tiết ở thanh cấu hình).`);
        }
      } else {
        add(gD, "warning", 6, "Chưa ghi rõ số phút dạng “(X phút)” ở đầu mỗi hoạt động", "", "d1");
      }

      // HĐ 3 practice group size & HĐ 4 homework + submission
      if (/\bnhóm\s+(?:[89]|1[0-2])\b/i.test(procText)) {
        add(gD, "warning", 3, "Phát hiện chia nhóm quá đông (8–12 HS)",
          "TA Tuần 13 nhắc: nhóm quá đông dễ ỷ lại; HĐ Luyện tập nên làm cá nhân hoặc cặp đôi.", "d6",
          findQuote(procText, /\bnhóm\s+(?:[89]|1[0-2])\b/i),
          "Chia nhóm 4–6 HS cho thảo luận và thiết kế luyện tập cá nhân/cặp đôi.");
      }

      const hd4 = ordered.find(a => a.key.includes("HĐ 4"));
      if (hd4) {
        const hd4Text = procText.slice(hd4.idx);
        const hasOutside = /(ngoài\s*giờ|ở\s*nhà|về\s*nhà|dự\s*án)/i.test(hd4Text);
        const hasSubmit = /(nộp|chia\s*sẻ|trao\s*đổi|đánh\s*giá|padlet|rubric|tiết\s*sau|báo\s*cáo)/i.test(hd4Text);
        if (hasOutside && hasSubmit) {
          add(gD, "ok", 4, "HĐ 4 (Vận dụng) giao ngoài giờ/ở nhà kèm hướng dẫn nộp, chia sẻ & đánh giá", "", "d7");
        } else {
          add(gD, "warning", 4,
            "HĐ 4 (Vận dụng) cần làm rõ: giao làm ngoài giờ/ở nhà VÀ cách nộp báo cáo để chia sẻ, đánh giá",
            "Không chỉ ghi ngắn gọn “Về nhà làm bài tập SGK”.", "d7", "",
            "Ghi rõ sản phẩm thực tiễn làm ở nhà, kênh nộp (Padlet/vở/giờ sau) và tiêu chí nhận xét.");
        }
      }

      // Mục II.3 CV 5512: Smartphone warning + Assessment by comments
      const phoneRe = /(điện\s*thoại(\s*di\s*động)?|smartphone|quét\s*(mã\s*)?qr)/i;
      if (phoneRe.test(procText)) {
        const hasBackup = /(dùng\s*chung\s*(điện\s*thoại|thiết\s*bị|nhóm)|không\s*bắt\s*buộc.{0,30}(điện\s*thoại|thiết\s*bị)|thiết\s*bị\s*thay\s*thế|phiếu\s*giấy\s*(thay\s*thế|cho\s*hs)|làm\s*(bài\s*)?trên\s*giấy)/i.test(procText);
        if (!hasBackup) {
          add(gD, "warning", 3,
            "Có sử dụng điện thoại di động / quét QR nhưng chưa nêu phương án cho HS không có thiết bị (Mục II.3 CV 5512)",
            "CV 5512 quy định không bắt buộc tất cả HS phải có điện thoại di động để phục vụ học tập.", "d8",
            findQuote(procText, phoneRe),
            "Ghi rõ phương án dùng chung theo nhóm hoặc phiếu giấy thay thế cho HS không mang điện thoại.");
        }
      }

      // CS Unplugged / lab backup suggestion for CS or practice lessons
      const isCsOrLab = orient === "CS" || /(lập\s*trình|python|scratch|thuật\s*toán|thực\s*hành|phòng\s*máy|sql|html|css|inkscape|gimp)/i.test(lesson?.title || raw.slice(0, 600));
      if (isCsOrLab) {
        if (/(dự\s*phòng|mất\s*điện|thiếu\s*máy|luân\s*phiên|unplugged|phiếu\s*giấy|2\s*hs\/máy)/i.test(raw)) {
          add(gD, "ok", 2, "Có phương án dự phòng phòng máy / thực hành (luân phiên / CS Unplugged)", "", "d9");
        } else {
          add(gD, "warning", 2,
            "Gợi ý đặc thù Tin học (bài thực hành / mạch CS): nên thêm phương án dự phòng khi thiếu máy tính hoặc mất điện (CS Unplugged / 2 HS dùng chung 1 máy)",
            "", "d9");
        }
      }

      if (/giấy\s*nháp/i.test(procText)) {
        add(gD, "warning", 2, "Yêu cầu ghi sản phẩm trên “giấy nháp” (TA khuyên đổi sang Phiếu học tập)", "", "d5",
          findQuote(procText, /giấy\s*nháp/i), "Đổi sang Phiếu học tập hoặc giấy A0/A4 để dễ trình bày & đối chiếu.");
      }
    } else {
      add(gD, "error", 20, "Thiếu hẳn mục III. TIẾN TRÌNH DẠY HỌC", "", "d1");
    }

    // ====================================================
    // NHÓM G. ĐỊNH DẠNG, CĂN LỀ, PHÔNG CHỮ & ĐÁNH SỐ
    // ====================================================
    const gG = "G. Định dạng, Căn lề, Phông chữ & Thể thức văn bản";

    if (meta.isDocx && meta.pageLayout) {
      const pl = meta.pageLayout;
      if (pl.wCm && pl.hCm) {
        const isA4 = (Math.abs(pl.wCm - 21) <= 0.5 && Math.abs(pl.hCm - 29.7) <= 0.6) ||
                     (Math.abs(pl.hCm - 21) <= 0.5 && Math.abs(pl.wCm - 29.7) <= 0.6);
        if (isA4) add(gG, "ok", 2, `Khổ giấy chuẩn A4 (${pl.wCm} × ${pl.hCm} cm)`, "", "g1");
        else add(gG, "warning", 2, `Khổ giấy chưa chuẩn A4 (${pl.wCm} × ${pl.hCm} cm)`, "Chuẩn hành chính Việt Nam là khổ A4 (21 × 29.7 cm).", "g1", "", "Layout → Size → A4.");
      }
      if (pl.top != null && pl.bottom != null && pl.left != null && pl.right != null) {
        const badM = [];
        if (pl.top < 1.8 || pl.top > 2.7) badM.push(`Trên ${pl.top}cm (2–2.5)`);
        if (pl.bottom < 1.8 || pl.bottom > 2.7) badM.push(`Dưới ${pl.bottom}cm (2–2.5)`);
        if (pl.left < 2.8 || pl.left > 3.7) badM.push(`Trái ${pl.left}cm (3–3.5)`);
        if (pl.right < 1.3 || pl.right > 2.2) badM.push(`Phải ${pl.right}cm (1.5–2)`);
        if (!badM.length) add(gG, "ok", 3, `Căn lề chuẩn NĐ 30/2020 (T:${pl.top} / D:${pl.bottom} / Tr:${pl.left} / P:${pl.right} cm)`, "", "g1");
        else add(gG, "warning", 3, `Căn lề chưa chuẩn NĐ 30/2020: ${badM.join("; ")}`, "", "g1", "", "Layout → Margins → Custom Margins.");
      }
    }

    if (meta.isDocx && meta.typography) {
      const fonts = Object.entries(meta.typography.fontCounts || {}).sort((a, b) => b[1] - a[1]);
      const mainFont = fonts[0]?.[0];
      if (fonts.length > 2) {
        add(gG, "warning", 2, `Trộn lẫn ${fonts.length} phông chữ (${fonts.slice(0, 4).map(f => f[0]).join(", ")})`, "", "g2", "", "Ctrl+A → chọn thống nhất Times New Roman.");
      } else if (mainFont && /times\s*new\s*roman/i.test(mainFont)) {
        add(gG, "ok", 2, "Phông chữ chuẩn: Times New Roman", "", "g2");
      } else if (mainFont) {
        add(gG, "warning", 2, `Phông chữ chính đang là “${mainFont}” (khuyến nghị Times New Roman)`, "", "g2");
      }
      const sizes = Object.entries(meta.typography.sizeCounts || {}).sort((a, b) => b[1] - a[1]);
      const mainSize = Number(sizes[0]?.[0]);
      if (mainSize) {
        if (mainSize >= 12 && mainSize <= 14) add(gG, "ok", 2, `Cỡ chữ nội dung chính hợp lí (${mainSize}pt)`, "", "g2");
        else add(gG, "warning", 2, `Cỡ chữ chính đang là ${mainSize}pt (khuyến nghị 13–14pt)`, "", "g2");
      }
      if (meta.typography.alignedCount > 5 && meta.typography.justifiedCount === 0) {
        add(gG, "warning", 1, "Chưa thấy đoạn văn căn đều hai bên (Justify)", "", "g2", "", "Chọn đoạn văn nội dung → Ctrl+J.");
      }
    }

    const doubleSpaces = (raw.match(/[^\S\r\n]{2,}/g) || []).length;
    const spaceBeforePunct = (raw.match(/[^\s]\s+[,.:;!?]/g) || []).length;
    const missingSpaceAfter = (raw.match(/[,;][A-Za-zÀ-ỹ]/g) || []).length;

    if (doubleSpaces > 5) {
      add(gG, "warning", 2, `Phát hiện ${doubleSpaces} chỗ thừa ≥2 dấu cách liên tiếp`, "", "g3",
        findQuote(raw, /[^\S\r\n]{2,}/), "Ctrl+H tìm 2 dấu cách → thay bằng 1 dấu cách.");
    } else {
      add(gG, "ok", 2, "Không bị thừa khoảng trắng hàng loạt", "", "g3");
    }
    if (spaceBeforePunct > 3) {
      add(gG, "warning", 2, `Phát hiện ${spaceBeforePunct} chỗ gõ dấu cách trước dấu câu (, . : ;)`, "", "g3",
        findQuote(raw, /[^\s]\s+[,.:;!?]/), "Xóa dấu cách thừa trước dấu câu.");
    }
    if (missingSpaceAfter > 3) {
      add(gG, "warning", 2, `Phát hiện ${missingSpaceAfter} chỗ thiếu dấu cách sau dấu phẩy/chấm phẩy`, "", "g3",
        findQuote(raw, /[,;][A-Za-zÀ-ỹ]/), "Thêm 1 dấu cách sau dấu phẩy, chấm phẩy.");
    }
  }

  return { run };
})();
