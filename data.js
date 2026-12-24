const CHECKLIST_SECTIONS = [
  {
    id: "header",
    title: "A. Phần đầu – Thông tin chung KHBD",
    items: [
      {
        id: "h1",
        title: "Ghi chính xác tên bộ sách: “Kết nối tri thức với cuộc sống”",
        detail: "Trợ giảng Na Nguyễn (Tuần 13) đã bắt lỗi “Sai tên sách” khi viết “và cuộc sống”. Phải ghi rõ dòng Bộ sách (Tuần 8).",
        sources: ["TA", "FORMAT"]
      },
      {
        id: "h2",
        title: "Đúng số Chủ đề trong SGK KNTT (Chủ đề 3) & đối chiếu CT 2018 (Chủ đề D)",
        detail: "Trong SGK Tin học 9 KNTT là “Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số” – Bài 4. Một số vấn đề pháp lí về sử dụng dịch vụ Internet.",
        sources: ["TA", "CT2018"]
      },
      {
        id: "h3",
        title: "Đầy đủ thông tin Trường, Tổ, Họ tên GV, Môn học, Lớp, Thời lượng",
        detail: "Chuẩn Phụ lục IV CV 5512. Thời lượng ghi rõ: 1 tiết (45 phút). Nếu bài gốc 2 tiết mà chỉ nộp 1 tiết, ghi rõ “Tiết 1/2” hoặc thiết kế trọn vẹn 1 tiết 45 phút.",
        sources: ["CV5512", "TA"]
      }
    ]
  },
  {
    id: "objectives",
    title: "B. Mục I – Mục tiêu (Kiến thức, Năng lực, Phẩm chất)",
    items: [
      {
        id: "o1",
        title: "Về kiến thức: BỎ động từ đo lường, viết dưới dạng các đơn vị kiến thức",
        detail: "Theo NHỮNG LƯU Ý KHI LÀM KHBD.docx & TA Tuần 8: xóa các từ “hiểu được, nắm được, nêu được” ở mục 1; chỉ giữ lại đơn vị kiến thức.",
        sources: ["TA", "CV5512"]
      },
      {
        id: "o2",
        title: "Phân rã YCCĐ nâng dần mức độ, tham chiếu đúng CT GDPT 2018 (Lớp 9 – Chủ đề D)",
        detail: "Đủ 3 YCCĐ: (1) tác động tiêu cực của công nghệ số + ví dụ; (2) Luật CNTT, nghị định Internet, khía cạnh pháp lí sở hữu/sử dụng/trao đổi thông tin; (3) hành vi vi phạm pháp luật, trái đạo đức, thiếu văn hoá.",
        sources: ["CT2018", "TA"]
      },
      {
        id: "o3",
        title: "Năng lực Tin học: Khai báo đúng thành phần năng lực (NLa–NLe) & biểu hiện cụ thể",
        detail: "Với Bài 4 trọng tâm là NLb (Ứng xử phù hợp trong môi trường số); không dùng động từ mơ hồ (“nắm được, hiểu được, biết được”).",
        sources: ["CT2018", "TA"]
      },
      {
        id: "o4",
        title: "Năng lực số: Đối chiếu đúng Thông tư 02/2025/TT-BGDĐT & CV 3456/BGDĐT-GDPT",
        detail: "Gợi ý chuẩn cho Bài 4 lớp 9 (mức TC2): 2.5.TC2a, 2.5.TC2b, 3.3.TC2a. Nếu chưa chắc chắn cách viết thì KHÔNG tự bịa mã NLa–NLe vào mục Năng lực số.",
        sources: ["NLS", "TA"]
      },
      {
        id: "o5",
        title: "Năng lực chung: Lấy từ CT Tổng thể & GẮN ĐUÔI cụ thể vào Bài 4",
        detail: "Theo Chú ý.docx: thử chuyển câu mô tả sang bài học khác — nếu vẫn hợp nghĩa thì chưa đạt. Phải gắn cụ thể với tình huống pháp lí/dịch vụ Internet của Bài 4.",
        sources: ["CT2018", "TA"]
      },
      {
        id: "o6",
        title: "Về phẩm chất: Biểu hiện hành vi, thái độ cụ thể (không gộp bullet lộn xộn)",
        detail: "Trách nhiệm, Trung thực, Chăm chỉ… gắn với hành vi tôn trọng bản quyền, không lan truyền tin giả, ứng xử văn minh trên mạng.",
        sources: ["CV5512", "TA"]
      },
      {
        id: "o7",
        title: "Không đưa “hoạt động học” vào phần Mục tiêu",
        detail: "Trợ giảng Na Nguyễn (Tuần 8) lưu ý: tách riêng từng ý, không viết mô tả hoạt động tổ chức vào mục I.",
        sources: ["TA"]
      }
    ]
  },
  {
    id: "materials",
    title: "C. Mục II – Thiết bị dạy học và học liệu",
    items: [
      {
        id: "m1",
        title: "Khớp 1–1 với Mục III (dưới dùng gì, trên phải khai báo đủ)",
        detail: "Nếu HĐ yêu cầu HS trình bày trên giấy A0/A4, bút dạ, xem slide, ảnh chụp màn hình mô phỏng, PHT số mấy thì mục II phải liệt kê đầy đủ.",
        sources: ["CV5512", "TA"]
      },
      {
        id: "m2",
        title: "Có link Slide / học liệu số và ghi rõ số trang SGK, số Phụ lục",
        detail: "TA Tuần 13 bắt lỗi: “Không thấy link slide…”, thiếu ghi rõ bộ sách, số trang SGK và tên Phiếu học tập ở Phụ lục nào.",
        sources: ["TA"]
      },
      {
        id: "m3",
        title: "Không dùng động từ (“Nghiên cứu nội dung...”) trong mục Học liệu",
        detail: "TA Tuần 13 nhắc: “Không dùng động từ ở đây, không liên quan đến học liệu.” Chỉ liệt kê danh từ thiết bị/học liệu.",
        sources: ["TA"]
      },
      {
        id: "m4",
        title: "Học liệu trực quan (không chỉ văn bản dài hay SGK thuần túy)",
        detail: "Nên chuẩn bị ảnh chụp màn hình mô phỏng tin giả, bình luận xúc phạm, bài đăng vi phạm bản quyền, lừa đảo/deepfake để tăng tính trực quan.",
        sources: ["TA"]
      }
    ]
  },
  {
    id: "activities",
    title: "D. Mục III – Tiến trình dạy học (4 hoạt động – 45 phút)",
    items: [
      {
        id: "p1",
        title: "Tổng thời lượng đúng 45 phút & ghi rõ số phút cho TỪNG bước",
        detail: "Mỗi hoạt động phải có thời lượng; bên trong từng Bước 1–4 cũng ghi rõ số phút (gợi ý: 5' + 10' + 15' + 10' + 5' = 45').",
        sources: ["CV5512", "TA"]
      },
      {
        id: "p2",
        title: "HĐ 1 (Khởi động): Tạo hứng thú + vấn đề nhận thức để dẫn vào Bài 4",
        detail: "Chủ thể mục tiêu là HS; câu hỏi/tình huống ngắn gọn, khả thi trong 5 phút (không dùng 5 câu dài dòng); đưa vào bảng Dự kiến trả lời & Xử lí GV.",
        sources: ["CV5512", "TA"]
      },
      {
        id: "p3",
        title: "HĐ 2 (Hình thành kiến thức): Tên HĐ bắt đầu bằng động từ (Tìm hiểu...)",
        detail: "Phải bao quát đủ nội dung kiến thức (tác động tiêu cực, quy định pháp lí/bản quyền, hành vi vi phạm). Không chỉ đặt tên hẹp hơn nội dung.",
        sources: ["TA"]
      },
      {
        id: "p4",
        title: "Mục b) Nội dung tuân thủ công thức: HS + hình thức + hành động + địa chỉ",
        detail: "Ví dụ: “HS làm việc nhóm 4, đọc mục 2 (SGK Tin học 9 KNTT, tr. …), quan sát ảnh tình huống và hoàn thành Phiếu học tập số 2 (Phụ lục 2).”",
        sources: ["TA", "CV5512"]
      },
      {
        id: "p5",
        title: "Mục c) Sản phẩm khớp với Nội dung, trình bày bảng Dự kiến trả lời & Xử lí GV",
        detail: "Có cả phương án HS trả lời đúng và phương án HS trả lời sai/thiếu. Ưu tiên làm trên Phiếu học tập thay vì giấy nháp để dễ chấm, đối chiếu.",
        sources: ["TA", "CV5512"]
      },
      {
        id: "p6",
        title: "Mục d) Tổ chức thực hiện đủ 4 bước đúng chủ thể & vai trò",
        detail: "B1 Chuyển giao (GV giao chi tiết, KHÔNG trích lời nói trực tiếp); B2 Thực hiện (HS làm + GV hỗ trợ khi khó khăn); B3 Báo cáo (nêu ý đồ gọi nhóm + nhận xét bổ sung); B4 Kết luận (chốt đúng mục tiêu).",
        sources: ["CV5512", "TA"]
      },
      {
        id: "p7",
        title: "HĐ 3 (Luyện tập): Quy mô phù hợp (ưu tiên cá nhân/cặp đôi cho nhiệm vụ đơn giản)",
        detail: "TA Tuần 13 góp ý: nhóm 10–11 HS làm việc đơn giản dễ ỷ lại; nên thiết kế cá nhân để đánh giá chính xác năng lực từng em.",
        sources: ["TA"]
      },
      {
        id: "p8",
        title: "Đảm bảo đánh giá được TẤT CẢ nhóm/HS (không chỉ 2 nhóm đại diện)",
        detail: "Ghi rõ cách thu, chấm chéo, đối chiếu hoặc nhận xét sản phẩm của các nhóm còn lại không lên bảng trình bày.",
        sources: ["TA"]
      },
      {
        id: "p9",
        title: "HĐ 4 (Vận dụng): Gắn thực tiễn & có hướng dẫn nộp/đánh giá rõ ràng",
        detail: "Với bài lí thuyết 1 tiết, theo CV 5512 nên giao làm ngoài giờ/dự án nhỏ tại nhà (poster quy tắc mạng, phân tích tình huống thực tế).",
        sources: ["CV5512", "TA"]
      }
    ]
  },
  {
    id: "appendix",
    title: "E. Mục IV – Phụ lục, Rubric, Chính tả & Trắc nghiệm",
    items: [
      {
        id: "a1",
        title: "Đủ tất cả Phiếu học tập đã gọi ở Mục III (không thiếu, không thừa)",
        detail: "Số hiệu PHT ở Mục II, III và IV phải trùng khớp hoàn toàn; không có phiếu mâu thuẫn giữa phần Sản phẩm và Phụ lục.",
        sources: ["TA"]
      },
      {
        id: "a2",
        title: "Rubric / Phiếu đánh giá ghi rõ DÙNG Ở HĐ NÀO & cộng đủ 10 điểm",
        detail: "TA Tuần 13 bắt lỗi: tiêu chí 3 và 4 chỉ tối đa 2đ nhưng cột mức Tốt lại ghi 2,5–3đ! Kiểm tra lại toán học của Rubric.",
        sources: ["TA"]
      },
      {
        id: "a3",
        title: "Soát câu hỏi trắc nghiệm: đáp án đúng không dài nhất/lệch pha",
        detail: "Dùng câu dẫn chuẩn (“Phương án nào sau đây...”), không lặp từ ở các đáp án, phương án nhiễu phải đủ mạnh.",
        sources: ["FORMAT", "TA"]
      },
      {
        id: "a4",
        title: "Rà soát chính tả & lỗi đánh máy thường gặp",
        detail: "Kiểm tra: “trang web” (không phải “wed”), “giơ tay” (không phải “dơ tay”), “bắt nạt” (không thiếu chữ “nạt”), “phòng ngừa” (không phải “phóng ngừa”).",
        sources: ["FORMAT"]
      }
    ]
  }
];

const CIRCULARS_DATA = [
  {
    badge: "Thông tư 32/2018/TT-BGDĐT",
    status: "Hiện hành (Gốc)",
    tagClass: "tag-CT2018",
    date: "Ban hành: 26/12/2018",
    desc: "Khung pháp lí gốc của Chương trình GDPT 2018 môn Tin học. Toàn bộ 3 YCCĐ của Lớp 9 – Chủ đề D (Một số vấn đề pháp lí về sử dụng dịch vụ Internet) vẫn lấy nguyên văn từ văn bản này (tr. 37)."
  },
  {
    badge: "Công văn 5512/BGDĐT-GDTrH",
    status: "Hiện hành",
    tagClass: "tag-CV5512",
    date: "Ban hành: 18/12/2020",
    desc: "Phụ lục IV quy định khung KHBD gồm 4 phần (Mục tiêu, Thiết bị & học liệu, Tiến trình 4 hoạt động, Phụ lục). Không trích nguyên lời nói GV/HS; tập trung mô tả hành động."
  },
  {
    badge: "Thông tư 02/2025/TT-BGDĐT",
    status: "Mới – Hiện hành",
    tagClass: "tag-NLS",
    date: "Ban hành: 24/01/2025",
    desc: "Quy định Khung Năng lực số cho người học gồm 6 miền năng lực, 24 năng lực thành phần, 4 trình độ và 8 bậc (từ cơ bản đến chuyên sâu)."
  },
  {
    badge: "Công văn 3456/BGDĐT-GDPT",
    status: "Mới – Hiện hành",
    tagClass: "tag-NLS",
    date: "Ban hành: 27/06/2025",
    desc: "Hướng dẫn triển khai Khung NLS cho học sinh phổ thông từ năm học 2025–2026 theo tinh thần không gây quá tải. Lớp 8–9 ứng với mức TC2 (mã Bài 4: 2.5.TC2a, 2.5.TC2b, 3.3.TC2a)."
  },
  {
    badge: "Thông tư 17/2025/TT-BGDĐT",
    status: "Mới – Hiện hành",
    tagClass: "tag-CV5512",
    date: "Ban hành: 12/09/2025",
    desc: "Sửa đổi, bổ sung một số nội dung trong Chương trình GDPT 2018 (chủ yếu cập nhật địa giới hành chính và các môn Lịch sử, Địa lí, GDCD)."
  },
  {
    badge: "Quyết định 2422/QĐ-BGDĐT",
    status: "Mới – 2026",
    tagClass: "tag-NLS",
    date: "Ban hành: 18/08/2026",
    desc: "Ban hành Khung nội dung giáo dục Trí tuệ nhân tạo (AI) cho học sinh phổ thông, làm căn cứ lồng ghép kiến thức AI và an toàn AI (như deepfake, tin giả AI) vào môn Tin học."
  },
  {
    badge: "Dự thảo sửa đổi CT môn Tin học",
    status: "Dự thảo lấy ý kiến",
    tagClass: "tag-FORMAT",
    date: "Cuối năm 2026 (CV 9156/BGDĐT-GDPT)",
    desc: "Định hướng đưa Tin học thành môn bắt buộc ở cả 3 cấp (gồm THPT), tách Tin học & Công nghệ ở Tiểu học, 1 chương trình chung ở THPT, thống nhất 52 tiết/năm và tăng cường an toàn mạng, dữ liệu cá nhân, AI."
  }
];

const TA_COMMENTS = [
  {
    doc: "Tuan13",
    docName: "Nhom1_Tuan13_KHBD.docx",
    author: "Na Nguyễn",
    date: "2026-12-06 → 08",
    items: [
      "Sai tên sách (phải là “Kết nối tri thức với cuộc sống”, không phải “và cuộc sống”).",
      "Sai NL số, phải đối chiếu với TT 02/2025. Nếu chưa biết viết thì không cần thêm vào.",
      "Chưa có giấy A0/A4, bút dạ mặc dù có yêu cầu HS trình bày sản phẩm trên giấy.",
      "Không thấy link slide…",
      "Không dùng động từ ở mục Học liệu, không liên quan đến học liệu.",
      "Chưa xác định rõ vấn đề nhận thức cần đặt ra để HS có nhu cầu tìm hiểu kiến thức mới.",
      "Các câu hỏi khởi động nên đưa vào bảng. Câu hỏi dài nên khởi động trong 5 phút có thể không khả thi.",
      "Nội dung hỗ trợ HS gặp khó khăn nên chuyển sang Bước 2.",
      "Chủ yếu HS đọc SGK (cần đa dạng phương pháp & học liệu).",
      "Cần ghi rõ tiết mấy nữa.",
      "Sản phẩm ghi trên giấy nháp chưa thuận lợi cho trình bày, đối chiếu và đánh giá (nên làm phiếu).",
      "Nên thiết kế học liệu trực quan hơn (ảnh chụp màn hình mô phỏng thư lừa đảo, tin nhắn giả mạo…) thay vì văn bản.",
      "Chưa hệ thống hóa đầy đủ nguy cơ, tác hại và biện pháp phòng tránh tương ứng với mục tiêu.",
      "Đổi tên HĐ thành “tìm hiểu” vì còn có tác hại, biện pháp phòng chống chứ không chỉ phân biệt.",
      "Chưa có nhiệm vụ riêng yêu cầu HS hình thành khái niệm chính.",
      "Chưa kết luận đầy đủ khái niệm và quy trình sử dụng công cụ.",
      "Chưa có thời gian thực hiện (số phút).",
      "Số lượng thành viên nhóm lớn + nhiệm vụ đơn giản dễ xảy ra ỷ lại → nên thiết kế HĐ luyện tập cá nhân để đánh giá chính xác.",
      "Chỉ 2 nhóm đại diện báo cáo, chưa rõ cách đánh giá đầy đủ sản phẩm của cả 4 nhóm.",
      "Đây là Phiếu đánh giá, cần ghi rõ sử dụng ở hoạt động nào.",
      "Trong tiêu chí 3 và tiêu chí 4 chỉ có điểm tối đa là 2 (không khớp với thang 2,5–3đ)."
    ]
  },
  {
    doc: "Tuan8",
    docName: "Nhom1_Tuan8_Sanpham3.docx",
    author: "Na Nguyễn",
    date: "2026-11-02 → 03",
    items: [
      "Sách Kết nối tri thức có số thứ tự chủ đề riêng (với lớp 9 là Chủ đề 3, không ghi nhầm chữ cái D của CT 2018).",
      "Chưa có dòng Bộ sách.",
      "Phần Về kiến thức phải bỏ động từ, viết dưới dạng các đơn vị kiến thức.",
      "Chưa có Năng lực số.",
      "Tham chiếu đến YCCĐ trong CT 2018.",
      "Không cần bullet thừa; tách riêng các ý, không gộp vào 1.",
      "Không được đưa hoạt động vào phần Mục tiêu.",
      "Câu hỏi khởi động phải vừa có kiến thức các em giải quyết được vừa tạo ra vấn đề kết nối với bài học.",
      "Cột phải bảng sản phẩm ghi rõ “Xử lý của GV”.",
      "Phải có số phút cho từng bước (Bước 1, 2, 3, 4).",
      "Bước 1 GV phải phổ biến hướng dẫn chi tiết từng gạch đầu dòng; không đẩy sang Bước 2.",
      "Bước 3 thiếu bổ sung, nhận xét.",
      "Tên hoạt động hình thành kiến thức phải bắt đầu bằng động từ (VD: Tìm hiểu…).",
      "Công thức nội dung: HS + hoạt động (cá nhân/nhóm) + hành động + địa chỉ (SGK mục nào, trang nào, xem video gì, câu hỏi nào).",
      "Ghi rõ sản phẩm là “PHT 01 đã hoàn thành của HS”.",
      "Đối chiếu phần Kết luận với Mục tiêu: HS xác định được gì thì KL phải khẳng định cái đó.",
      "Chưa thể hiện được DH hợp tác → phải chia nhiệm vụ cho các thành viên.",
      "Không thấy Rubric trong Phụ lục, mâu thuẫn với phần Sản phẩm."
    ]
  },
  {
    doc: "Tuan4",
    docName: "Nhom1_Tuan4_Sanpham2_ThuyKP commented.docx",
    author: "Na Nguyễn & Le Hoang Huy",
    date: "2026-10-04 → 05",
    items: [
      "Thêm “sau đây” vào câu dẫn trắc nghiệm (Phương án nào sau đây..., Thông số nào sau đây...).",
      "Không viết câu dẫn trực tiếp gây hiểu nhầm đối tượng hỏi.",
      "Tránh lặp từ (như lặp từ “Đánh giá” ở cả 4 phương án).",
      "Các phương án nhiễu sai quá lộ → cần thiết kế đủ mạnh.",
      "Lưu ý từ giảng viên/TA: Không lạm dụng AI tạo câu hỏi chung chung (có thể bị trừ điểm nếu phát hiện)."
    ]
  },
  {
    doc: "Tuan1",
    docName: "Nhom1_Tuan1.docx",
    author: "Phúc Đức Anh",
    date: "2025-09-01",
    items: [
      "Tránh đáp án sai lệch pha hoặc quá dễ loại trừ.",
      "Đáp án nhiễu phải đủ hợp lý, không quá hiển nhiên.",
      "Cần nêu rõ “CT môn Tin học GDPT 2018”.",
      "Bỏ cụm “Theo bạn” để câu hỏi thảo luận hay và khách quan hơn.",
      "Chú ý lỗi soạn thảo và tránh trùng ý tưởng giữa các câu hỏi."
    ]
  }
];

const SAMPLE_KHBD = `CHỦ ĐỀ D: ĐẠO ĐỨC, PHÁP LUẬT VÀ VĂN HOÁ TRONG MÔI TRƯỜNG SỐ
BÀI 4: MỘT SỐ VẤN ĐỀ PHÁP LÍ VỀ SỬ DỤNG DỊCH VỤ INTERNET
Bộ sách: Kết nối tri thức và cuộc sống
Thời lượng: 1 tiết

I. MỤC TIÊU
1. Về kiến thức
- Hiểu được một số tác động tiêu cực của công nghệ số.
- Nắm được nội dung Luật CNTT và nghị định sử dụng dịch vụ Internet.
2. Về năng lực
- Biết được các hành vi vi phạm pháp luật trên mạng.
3. Về phẩm chất
- Trách nhiệm khi sử dụng Internet.

II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU
1. Giáo viên
- Nghiên cứu nội dung bài 4 SGK Tin học 9.
- Máy chiếu, slide bài giảng.

III. TIẾN TRÌNH DẠY HỌC
1. Hoạt động khởi động (10 phút)
HS dơ tay trả lời câu hỏi khi truy cập trang wed lạ bị bắt trên mạng thì xử lí sao?
Bước 1: Chuyển giao nhiệm vụ
GV hỏi HS.
Bước 2: Thực hiện nhiệm vụ
HS suy nghĩ.
Bước 3: Báo cáo, thảo luận
HS trả lời.
Bước 4: Kết luận, nhận định
GV chốt.

2. Hình thành kiến thức (30 phút)
HS đọc SGK và thảo luận nhóm 10 người.

3. Luyện tập (15 phút)
Câu 1: Hành vi nào là vi phạm pháp luật trên mạng?
A. Học trực tuyến.
B. Đọc báo chính thống.
C. Cố ý đăng tải, phát tán thông tin sai sự thật, xuyên tạc, vu khống và xúc phạm danh dự, nhân phẩm của cá nhân, tổ chức khác lên mạng xã hội.
D. Tìm tài liệu làm bài tập.`;

const GRADE_PROFILES = {
  "6": {
    label: "Tin học 6 (THCS)",
    level: "TC1",
    levelLabel: "TC1 – Trung cấp 1 (Lớp 6–7 · TT 02/2025 & CV 3456)",
    defaultPeriods: 1,
    defaultLesson: "gen6",
    lessons: [
      { id: "gen6", name: "Kiểm tra chung bất kì bài nào – Tin học 6", topic: "Chủ đề 1–6 (CT2018: A, B, C, D, E, F) – Tin học 6 KNTT", matchRegex: /lớp\s*[:\s]*6\b|tin\s*học\s*6\b/i, nlHint: "NLa–NLe phù hợp bài học", nlsCodes: ["1.1.TC1a", "1.3.TC1a", "2.1.TC1a", "4.1.TC1a"], yccd: [] },
      { id: "g6_a", name: "Chủ đề 1: Máy tính và cộng đồng (Bài 1–3 KNTT)", topic: "Chủ đề 1 (CT2018: A) – Thông tin, dữ liệu & biểu diễn thông tin", matchRegex: /thông\s*tin.*dữ\s*liệu|biểu\s*diễn\s*thông\s*tin|bài\s*[1-3]\b/i, nlHint: "NLa / NLc", nlsCodes: ["1.3.TC1a"], yccd: [
        { text: "Phân biệt được thông tin với vật mang tin; nhận biết sự khác nhau giữa thông tin và dữ liệu.", kw: /thông\s*tin|dữ\s*liệu|vật\s*mang\s*tin/i, short: "phân biệt thông tin, dữ liệu và vật mang tin" },
        { text: "Nêu được các bước cơ bản trong xử lí thông tin và đơn vị đo dung lượng Byte, KB, MB, GB.", kw: /xử\s*l[íy]|byte|kb|mb|gb/i, short: "các bước xử lí thông tin / đơn vị đo dung lượng" }
      ]},
      { id: "g6_b", name: "Chủ đề 2: Mạng máy tính và Internet (Bài 4–5 KNTT)", topic: "Chủ đề 2 (CT2018: B) – Mạng máy tính và Internet", matchRegex: /mạng\s*máy\s*tính|internet|bài\s*[4-5]\b/i, nlHint: "NLa / NLb", nlsCodes: ["2.1.TC1a", "2.2.TC1a"], yccd: [
        { text: "Nêu được khái niệm, lợi ích và các thành phần chủ yếu của mạng máy tính.", kw: /mạng\s*máy\s*tính|switch|access\s*point|cáp/i, short: "khái niệm, lợi ích và thành phần mạng máy tính" }
      ]},
      { id: "g6_d", name: "Chủ đề 4: Đạo đức, pháp luật và văn hoá trong môi trường số", topic: "Chủ đề 4 (CT2018: D) – Đề phòng một số tác hại khi tham gia Internet", matchRegex: /tác\s*hại|an\s*toàn.*internet|đề\s*phòng/i, nlHint: "NLb", nlsCodes: ["4.1.TC1a", "4.2.TC1a"], yccd: [
        { text: "Giới thiệu sơ lược một số tác hại, nguy cơ bị hại khi tham gia Internet và biện pháp phòng ngừa cơ bản.", kw: /tác\s*hại|nguy\s*cơ|phòng\s*ngừa/i, short: "tác hại, nguy cơ và cách phòng ngừa khi dùng Internet" }
      ]},
      { id: "g6_e", name: "Chủ đề 5: Ứng dụng tin học (Sơ đồ tư duy / Soạn thảo văn bản)", topic: "Chủ đề 5 (CT2018: E) – Soạn thảo văn bản & sơ đồ tư duy", matchRegex: /sơ\s*đồ\s*tư\s*duy|soạn\s*thảo\s*văn\s*bản/i, nlHint: "NLc", nlsCodes: ["3.1.TC1a", "3.2.TC1a"], yccd: [] },
      { id: "g6_f", name: "Chủ đề 6: Giải quyết vấn đề với sự trợ giúp của máy tính (Thuật toán)", topic: "Chủ đề 6 (CT2018: F) – Khái niệm và biểu diễn thuật toán", matchRegex: /thuật\s*toán|sơ\s*đồ\s*khối/i, nlHint: "NLc", nlsCodes: ["3.4.TC1a"], yccd: [] }
    ]
  },
  "7": {
    label: "Tin học 7 (THCS)",
    level: "TC1",
    levelLabel: "TC1 – Trung cấp 1 (Lớp 6–7 · TT 02/2025 & CV 3456)",
    defaultPeriods: 1,
    defaultLesson: "gen7",
    lessons: [
      { id: "gen7", name: "Kiểm tra chung bất kì bài nào – Tin học 7", topic: "Chủ đề 1–5 (CT2018: A, C, D, E, F) – Tin học 7 KNTT", matchRegex: /lớp\s*[:\s]*7\b|tin\s*học\s*7\b/i, nlHint: "NLa–NLe phù hợp bài học", nlsCodes: ["1.3.TC1a", "2.5.TC1a", "3.1.TC1a", "3.4.TC1a"], yccd: [] },
      { id: "g7_a", name: "Chủ đề 1: Máy tính và cộng đồng (Thiết bị vào–ra, HĐH, quản lí dữ liệu)", topic: "Chủ đề 1 (CT2018: A)", matchRegex: /thiết\s*bị\s*vào|phần\s*mềm\s*máy\s*tính|quản\s*l[íy]\s*dữ\s*liệu/i, nlHint: "NLa", nlsCodes: ["1.3.TC1a", "5.1.TC1a"], yccd: [] },
      { id: "g7_d", name: "Chủ đề 3: Ứng xử trên mạng (Bài 5 KNTT)", topic: "Chủ đề 3 (CT2018: D) – Văn hoá ứng xử qua phương tiện truyền thông số", matchRegex: /ứng\s*xử\s*trên\s*mạng|văn\s*ho[áa]\s*ứng\s*xử/i, nlHint: "NLb", nlsCodes: ["2.5.TC1a", "2.5.TC1b", "4.3.TC1a"], yccd: [
        { text: "Nêu được một số ví dụ truy cập không hợp lệ vào các nguồn thông tin và kênh thông tin.", kw: /không\s*hợp\s*lệ|truy\s*cập/i, short: "ví dụ truy cập không hợp lệ" },
        { text: "Biết cách giao tiếp an toàn, lịch sự và tìm trợ giúp khi bị bắt nạt qua mạng.", kw: /an\s*toàn|lịch\s*sự|bắt\s*nạt/i, short: "giao tiếp an toàn & xử lí bắt nạt mạng" }
      ]},
      { id: "g7_e", name: "Chủ đề 4: Bảng tính điện tử & Phần mềm trình chiếu (Bài 6–13 KNTT)", topic: "Chủ đề 4 (CT2018: E)", matchRegex: /bảng\s*tính|trình\s*chiếu/i, nlHint: "NLc", nlsCodes: ["3.1.TC1a", "3.2.TC1a"], yccd: [] },
      { id: "g7_f", name: "Chủ đề 5: Thuật toán tìm kiếm & sắp xếp cơ bản (Bài 14–16 KNTT)", topic: "Chủ đề 5 (CT2018: F)", matchRegex: /tìm\s*kiếm\s*(tuần\s*tự|nhị\s*phân)|sắp\s*xếp/i, nlHint: "NLc", nlsCodes: ["3.4.TC1a"], yccd: [] }
    ]
  },
  "8": {
    label: "Tin học 8 (THCS)",
    level: "TC2",
    levelLabel: "TC2 – Trung cấp 2 (Lớp 8–9 · TT 02/2025 & CV 3456)",
    defaultPeriods: 1,
    defaultLesson: "gen8",
    lessons: [
      { id: "gen8", name: "Kiểm tra chung bất kì bài nào – Tin học 8", topic: "Chủ đề 1–6 (CT2018: A, C, D, E, F, G) – Tin học 8 KNTT", matchRegex: /lớp\s*[:\s]*8\b|tin\s*học\s*8\b/i, nlHint: "NLa–NLe phù hợp bài học", nlsCodes: ["1.2.TC2a", "2.5.TC2a", "3.1.TC2a", "3.4.TC2a"], yccd: [] },
      { id: "g8_a", name: "Chủ đề 1: Lược sử công cụ tính toán", topic: "Chủ đề 1 (CT2018: A)", matchRegex: /lược\s*sử|lịch\s*sử\s*máy\s*tính/i, nlHint: "NLa", nlsCodes: ["1.1.TC2a"], yccd: [] },
      { id: "g8_c", name: "Chủ đề 2: Thông tin trong môi trường số", topic: "Chủ đề 2 (CT2018: C)", matchRegex: /môi\s*trường\s*số|đáng\s*tin\s*cậy/i, nlHint: "NLd / NLe", nlsCodes: ["1.2.TC2a", "1.2.TC2b"], yccd: [] },
      { id: "g8_d", name: "Chủ đề 3: Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số", topic: "Chủ đề 3 (CT2018: D)", matchRegex: /đạo\s*đức|văn\s*ho[áa]|bản\s*quyền/i, nlHint: "NLb", nlsCodes: ["2.5.TC2a", "3.3.TC2a"], yccd: [
        { text: "Nhận biết và giải thích được một số biểu hiện vi phạm đạo đức và pháp luật, biểu hiện thiếu văn hoá khi sử dụng công nghệ kĩ thuật số.", kw: /vi\s*phạm|đạo\s*đức|văn\s*ho[áa]/i, short: "biểu hiện vi phạm đạo đức, pháp luật, thiếu văn hoá số" }
      ]},
      { id: "g8_e", name: "Chủ đề 4: Bảng tính nâng cao & Soạn thảo / Trình chiếu nâng cao", topic: "Chủ đề 4 (CT2018: E)", matchRegex: /địa\s*chỉ\s*tương\s*đối|lọc\s*dữ\s*liệu|biểu\s*đồ|trình\s*chiếu|bản\s*mẫu/i, nlHint: "NLc", nlsCodes: ["3.1.TC2a", "3.2.TC2a"], yccd: [] },
      { id: "g8_f", name: "Chủ đề 5: Lập trình trực quan (Scratch)", topic: "Chủ đề 5 (CT2018: F)", matchRegex: /scratch|lập\s*trình\s*trực\s*quan|biến|cấu\s*trúc/i, nlHint: "NLc", nlsCodes: ["3.4.TC2a"], yccd: [] },
      { id: "g8_g", name: "Chủ đề 6: Hướng nghiệp với Tin học", topic: "Chủ đề 6 (CT2018: G)", matchRegex: /ngành\s*nghề|bình\s*đẳng\s*giới|hướng\s*nghiệp/i, nlHint: "NLb / NLd", nlsCodes: ["2.3.TC2a"], yccd: [] }
    ]
  },
  "9": {
    label: "Tin học 9 (THCS)",
    level: "TC2",
    levelLabel: "TC2 – Trung cấp 2 (Lớp 8–9 · TT 02/2025 & CV 3456)",
    defaultPeriods: 1,
    defaultLesson: "b4",
    lessons: [
      {
        id: "b4",
        name: "Bài 4. Một số vấn đề pháp lí về sử dụng dịch vụ Internet",
        topic: "Chủ đề 3 (CT2018: Chủ đề D) – Đạo đức, pháp luật và văn hoá trong môi trường số",
        matchRegex: /bài\s*4[\s.:–-]+một\s+số\s+vấn\s+đề\s+pháp\s+l[íi]/i,
        nlHint: "NLb (Ứng xử phù hợp trong môi trường số)",
        nlsCodes: ["2.5.TC2a", "2.5.TC2b", "3.3.TC2a"],
        yccd: [
          { text: "Trình bày được một số tác động tiêu cực của công nghệ kĩ thuật số đối với đời sống con người và xã hội, nêu được ví dụ minh hoạ.", kw: /tác\s*động\s*tiêu\s*cực/i, short: "tác động tiêu cực của công nghệ số" },
          { text: "Nêu được một số nội dung liên quan đến luật Công nghệ thông tin, nghị định về sử dụng dịch vụ Internet, các khía cạnh pháp lí của việc sở hữu, sử dụng và trao đổi thông tin.", kw: /(luật\s*công\s*nghệ\s*thông\s*tin|luật\s*cntt|nghị\s*định)/i, short: "Luật CNTT / nghị định dịch vụ Internet" },
          { text: "Nêu được một số hành vi vi phạm pháp luật, trái đạo đức, thiếu văn hoá khi hoạt động trong môi trường số thông qua một vài ví dụ.", kw: /(vi\s*phạm\s*pháp\s*luật|trái\s*đạo\s*đức|thiếu\s*văn\s*ho[áa])/i, short: "hành vi vi phạm pháp luật, trái đạo đức, thiếu văn hoá" }
        ]
      },
      { id: "b1_9", name: "Bài 1. Thế giới kĩ thuật số", topic: "Chủ đề 1 (CT2018: A) – Máy tính và cộng đồng", matchRegex: /thế\s*giới\s*k[ĩi]\s*thuật\s*số/i, nlHint: "NLa", nlsCodes: ["1.1.TC2a"], yccd: [] },
      { id: "b23_9", name: "Bài 2–3. Thông tin trong giải quyết vấn đề & Chất lượng thông tin", topic: "Chủ đề 2 (CT2018: C)", matchRegex: /chất\s*lượng\s*thông\s*tin|giải\s*quyết\s*vấn\s*đề/i, nlHint: "NLd / NLe", nlsCodes: ["1.2.TC2a", "1.2.TC2b"], yccd: [] },
      { id: "b58_9", name: "Bài 5–8. Phần mềm mô phỏng & Trình bày thông tin hợp tác", topic: "Chủ đề 4 (CT2018: E)", matchRegex: /mô\s*phỏng|hợp\s*tác/i, nlHint: "NLc / NLd", nlsCodes: ["2.4.TC2a", "3.1.TC2a"], yccd: [] },
      { id: "gen9", name: "Kiểm tra chung bất kì bài nào – Tin học 9", topic: "Tất cả chủ đề A, C, D, E, F, G – Lớp 9 (CT GDPT 2018)", matchRegex: /lớp\s*[:\s]*9\b|tin\s*học\s*9\b/i, nlHint: "NLa–NLe phù hợp bài dạy", nlsCodes: ["1.2.TC2a", "2.5.TC2a", "2.5.TC2b", "3.3.TC2a"], yccd: [] }
    ]
  },
  "10": {
    label: "Tin học 10 (THPT)",
    level: "NC1",
    levelLabel: "NC1 – Nâng cao 1 (Lớp 10–12 · TT 02/2025 & CV 3456)",
    defaultPeriods: 2,
    defaultLesson: "gen10",
    lessons: [
      { id: "gen10", name: "Kiểm tra chung bất kì bài nào – Tin học 10", topic: "Tất cả chủ đề A, B, D, E, F, G – Lớp 10 (KNTT)", matchRegex: /lớp\s*[:\s]*10\b|tin\s*học\s*10\b/i, nlHint: "NLa–NLe phù hợp mạch kiến thức (ICT/CS)", nlsCodes: ["1.1.NC1a", "2.2.NC1a", "3.4.NC1a", "4.1.NC1b", "4.2.NC1a"], yccd: [] },
      { id: "b1_10", name: "Bài 1. Thông tin và xử lí thông tin", topic: "Chủ đề 1 (CT2018: A) – Máy tính và xã hội tri thức", matchRegex: /bài\s*1[\s.:–-]+thông\s*tin\s*và\s*xử\s*l[íi]/i, nlHint: "NLa (Sử dụng và quản lí thiết bị CNTT)", nlsCodes: ["1.1.NC1a"], yccd: [
        { text: "Phân biệt được thông tin và dữ liệu, nêu được ví dụ minh hoạ.", kw: /phân\s*biệt.*thông\s*tin.*dữ\s*liệu|thông\s*tin\s*và\s*dữ\s*liệu/i, short: "phân biệt thông tin và dữ liệu" },
        { text: "Chuyển đổi được giữa các đơn vị lưu trữ thông tin: B, KB, MB, GB, TB...", kw: /chuyển\s*đổi|đơn\s*vị\s*lưu\s*trữ|kb|mb|gb/i, short: "chuyển đổi đơn vị lưu trữ dữ liệu" },
        { text: "Nêu được sự ưu việt của việc lưu trữ, xử lí và truyền thông tin bằng thiết bị số.", kw: /ưu\s*việt|thiết\s*bị\s*số/i, short: "sự ưu việt của thiết bị số" }
      ]},
      {
        id: "b9_10",
        name: "Bài 9. An toàn trên không gian mạng (2 tiết)",
        topic: "Chủ đề 2 (CT2018: Chủ đề B) – Mạng máy tính và Internet",
        matchRegex: /bài\s*9[\s.:–-]+an\s+toàn\s+trên\s+không\s+gian\s+mạng/i,
        nlHint: "NLb (Ứng xử phù hợp trong môi trường số)",
        nlsCodes: ["4.1.NC1a", "4.1.NC1b", "4.1.NC1c", "4.1.NC1d", "4.2.NC1a", "2.6.NC1b"],
        yccd: [
          { text: "Nêu được những nguy cơ và tác hại nếu tham gia các hoạt động trên Internet một cách bất cẩn và thiếu hiểu biết. Trình bày được một số cách đề phòng những tác hại đó.", kw: /nguy\s*cơ|tác\s*hại/i, short: "nguy cơ, tác hại và cách đề phòng trên Internet" },
          { text: "Nêu được một vài cách phòng vệ khi bị bắt nạt trên mạng. Biết cách tự bảo vệ dữ liệu của cá nhân.", kw: /bắt\s*nạt|dữ\s*liệu\s*(của\s*)?cá\s*nhân/i, short: "phòng vệ bắt nạt mạng & bảo vệ dữ liệu cá nhân" },
          { text: "Trình bày được sơ lược về phần mềm độc hại. Sử dụng được một số công cụ thông dụng để ngăn ngừa và diệt phần mềm độc hại.", kw: /phần\s*mềm\s*(độc\s*hại|xấu)|mã\s*độc|virus|trojan|worm/i, short: "phần mềm độc hại & công cụ phòng chống" }
        ]
      },
      {
        id: "b11_10",
        name: "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền",
        topic: "Chủ đề 3 (CT2018: Chủ đề D) – Đạo đức, pháp luật và văn hoá trong môi trường số",
        matchRegex: /bài\s*11[\s.:–-]+ứng\s+xử|nghĩa\s+vụ\s+tuân\s+thủ\s+pháp\s+l[íi]/i,
        nlHint: "NLb (Ứng xử phù hợp trong môi trường số)",
        nlsCodes: ["2.5.NC1a", "3.3.NC1a", "4.2.NC1a"],
        yccd: [
          { text: "Nêu được một số vấn đề nảy sinh về pháp luật, đạo đức, văn hoá khi giao tiếp qua mạng và ví dụ vi phạm bản quyền thông tin, sản phẩm số.", kw: /bản\s*quyền|vi\s*phạm/i, short: "vấn đề pháp luật/đạo đức/bản quyền số" },
          { text: "Trình bày và giải thích được một số nội dung cơ bản của Luật CNTT, Nghị định quản lí dịch vụ CNTT, Luật An ninh mạng.", kw: /luật\s*an\s*ninh\s*mạng|luật\s*cntt|luật\s*công\s*nghệ\s*thông\s*tin/i, short: "Luật CNTT, Nghị định & Luật An ninh mạng" }
        ]
      },
      { id: "b1215_10", name: "Bài 12–15. Phần mềm thiết kế đồ hoạ (ICT)", topic: "Chủ đề 4 (CT2018: E) – Ứng dụng tin học", matchRegex: /thiết\s*kế\s*đồ\s*ho[ạa]|inkscape/i, nlHint: "NLc", nlsCodes: ["3.1.NC1a", "3.2.NC1a"], yccd: [] },
      { id: "b1632_10", name: "Bài 16–32. Lập trình Python cơ bản", topic: "Chủ đề 5 (CT2018: F) – Giải quyết vấn đề với sự trợ giúp của máy tính", matchRegex: /python|biến|rẽ\s*nhánh|vòng\s*lặp|hàm|xâu|danh\s*sách/i, nlHint: "NLc", nlsCodes: ["3.4.NC1a"], yccd: [] },
      { id: "b3334_10", name: "Bài 33–34. Hướng nghiệp nhóm nghề Thiết kế & Lập trình", topic: "Chủ đề 6 (CT2018: G)", matchRegex: /hướng\s*nghiệp|nghề\s*thiết\s*kế|phát\s*triển\s*phần\s*mềm/i, nlHint: "NLb / NLd", nlsCodes: ["2.2.NC1a"], yccd: [] }
    ]
  },
  "11": {
    label: "Tin học 11 (THPT)",
    level: "NC1",
    levelLabel: "NC1 – Nâng cao 1 (Lớp 10–12 · TT 02/2025 & CV 3456)",
    defaultPeriods: 2,
    defaultLesson: "gen11",
    lessons: [
      { id: "gen11", name: "Kiểm tra chung bất kì bài nào – Tin học 11", topic: "Chủ đề A–G – Lớp 11 (KNTT)", matchRegex: /lớp\s*[:\s]*11\b|tin\s*học\s*11\b/i, nlHint: "NLa–NLe phù hợp định hướng (ICT/CS)", nlsCodes: ["1.3.NC1a", "2.1.NC1a", "3.1.NC1a", "3.4.NC1a", "5.2.NC1a"], yccd: [] },
      { id: "a11", name: "Chủ đề A. Hệ điều hành & phần mềm ứng dụng / nguồn mở", topic: "Chủ đề 1 (CT2018: A)", matchRegex: /hệ\s*điều\s*hành|nguồn\s*mở|bên\s*trong\s*máy\s*tính/i, nlHint: "NLa", nlsCodes: ["1.3.NC1a", "5.1.NC1a"], yccd: [] },
      { id: "c11", name: "Chủ đề C. Lưu trữ trực tuyến, máy tìm kiếm & mạng xã hội", topic: "Chủ đề 2 (CT2018: C)", matchRegex: /lưu\s*trữ\s*trực\s*tuyến|máy\s*tìm\s*kiếm|mạng\s*xã\s*hội/i, nlHint: "NLd / NLe", nlsCodes: ["1.1.NC1b", "2.1.NC1b", "2.2.NC1b"], yccd: [] },
      { id: "d11", name: "Chủ đề D. Ứng xử văn hoá và an toàn trên mạng (Lớp 11)", topic: "Chủ đề 3 (CT2018: D)", matchRegex: /ứng\s+xử\s+văn\s+ho[áa]|an\s+toàn\s+trên\s+mạng|lừa\s*đảo/i, nlHint: "NLb", nlsCodes: ["2.5.NC1a", "4.1.NC1b", "4.2.NC1a", "4.3.NC1a"], yccd: [
        { text: "Nêu được một số dạng lừa đảo phổ biến trên mạng và những biện pháp phòng tránh.", kw: /lừa\s*đảo/i, short: "các dạng lừa đảo trên mạng và cách phòng tránh" },
        { text: "Giao tiếp được trên mạng qua email, mạng xã hội, diễn đàn một cách văn hoá, tôn trọng người khác và tuân thủ pháp luật.", kw: /văn\s*ho[áa]|tôn\s*trọng|ứng\s*xử/i, short: "giao tiếp văn hoá, an toàn trên mạng" }
      ]},
      { id: "f11_db", name: "Chủ đề F. Cơ sở dữ liệu quan hệ & SQL / Access", topic: "Chủ đề 4 (CT2018: F)", matchRegex: /cơ\s*sở\s*dữ\s*liệu|csdl|sql|access|kho[áa]\s*chính|truy\s*vấn/i, nlHint: "NLc", nlsCodes: ["1.3.NC1a", "3.4.NC1a"], yccd: [] },
      { id: "e11_ict", name: "Chủ đề E (ICT). Phần mềm chỉnh sửa ảnh & làm video", topic: "Chủ đề 5 (CT2018: E – ICT)", matchRegex: /chỉnh\s*sửa\s*ảnh|gimp|video/i, nlHint: "NLc", nlsCodes: ["3.1.NC1a", "3.2.NC1a"], yccd: [] },
      { id: "f11_cs", name: "Chủ đề F (CS). Kĩ thuật lập trình & thuật toán sắp xếp/tìm kiếm", topic: "Chủ đề 5 (CT2018: F – CS)", matchRegex: /k[ĩi]\s*thuật\s*lập\s*trình|tìm\s*kiếm|sắp\s*xếp|đệ\s*quy/i, nlHint: "NLc", nlsCodes: ["3.4.NC1a"], yccd: [] }
    ]
  },
  "12": {
    label: "Tin học 12 (THPT)",
    level: "NC1",
    levelLabel: "NC1 – Nâng cao 1 (Lớp 10–12 · TT 02/2025 & CV 3456)",
    defaultPeriods: 2,
    defaultLesson: "gen12",
    lessons: [
      { id: "gen12", name: "Kiểm tra chung bất kì bài nào – Tin học 12", topic: "Chủ đề A–G – Lớp 12 (KNTT)", matchRegex: /lớp\s*[:\s]*12\b|tin\s*học\s*12\b/i, nlHint: "NLa–NLe phù hợp định hướng (ICT/CS)", nlsCodes: ["3.1.NC1a", "3.2.NC1a", "3.4.NC1a", "5.4.NC1a", "6.2.NC1c"], yccd: [] },
      { id: "ai12", name: "Chủ đề A. Giới thiệu Trí tuệ nhân tạo (AI – Lớp 12)", topic: "Chủ đề 1 (CT2018: A) – Máy tính và xã hội tri thức", matchRegex: /trí\s*tuệ\s*nhân\s*tạo|\bai\b/i, nlHint: "NLa / NLb / NLc", nlsCodes: ["6.1.NC1a", "6.2.NC1c", "4.3.NC1b"], yccd: [
        { text: "Giải thích được sơ lược về khái niệm Trí tuệ nhân tạo (AI) và nêu được ví dụ minh hoạ ứng dụng thực tế.", kw: /trí\s*tuệ\s*nhân\s*tạo|\bai\b/i, short: "khái niệm và ứng dụng Trí tuệ nhân tạo (AI)" },
        { text: "Nêu được cảnh báo về sự phát triển của AI đối với đời sống và đạo đức/pháp lí khi sử dụng AI.", kw: /cảnh\s*báo|đạo\s*đức|rủi\s*ro/i, short: "cảnh báo rủi ro, đạo đức và pháp lí của AI" }
      ]},
      { id: "b12", name: "Chủ đề B. Mạng máy tính & kết nối thiết bị số", topic: "Chủ đề 2 (CT2018: B)", matchRegex: /kết\s*nối\s*mạng|giao\s*thức|thiết\s*bị\s*mạng|phác\s*thảo/i, nlHint: "NLa", nlsCodes: ["5.1.NC1a", "5.2.NC1a"], yccd: [] },
      { id: "d12", name: "Chủ đề D. Gìn giữ tính nhân văn trong thế giới ảo (Lớp 12)", topic: "Chủ đề 3 (CT2018: D)", matchRegex: /tính\s*nhân\s*văn|thế\s*giới\s*ảo/i, nlHint: "NLb", nlsCodes: ["2.5.NC1a", "4.3.NC1a", "4.3.NC1b"], yccd: [
        { text: "Phân tích được ưu, nhược điểm của giao tiếp trong thế giới ảo và nêu được ví dụ minh hoạ.", kw: /ưu[,\s]*nhược\s*điểm|thế\s*giới\s*ảo/i, short: "ưu, nhược điểm của giao tiếp trong thế giới ảo" },
        { text: "Thể hiện được tính nhân văn khi tham gia giao tiếp trên không gian mạng.", kw: /nhân\s*văn/i, short: "giữ gìn tính nhân văn trên không gian mạng" }
      ]},
      { id: "f12_web", name: "Chủ đề F. Tạo trang web (HTML / CSS)", topic: "Chủ đề 4 (CT2018: F)", matchRegex: /html|css|trang\s*web|biểu\s*mẫu|siêu\s*liên\s*kết/i, nlHint: "NLc", nlsCodes: ["3.1.NC1a", "3.2.NC1a", "3.4.NC1a"], yccd: [] },
      { id: "f12_cs", name: "Chủ đề F (CS). Học máy, Khoa học dữ liệu & Mô phỏng", topic: "Chủ đề 5 (CT2018: F – CS)", matchRegex: /học\s*máy|khoa\s*học\s*dữ\s*liệu|mô\s*phỏng/i, nlHint: "NLc", nlsCodes: ["1.3.NC1a", "6.2.NC1c"], yccd: [] },
      { id: "g12", name: "Chủ đề G. Hướng nghiệp nhóm nghề dịch vụ & quản trị CNTT", topic: "Chủ đề 6 (CT2018: G)", matchRegex: /quản\s*trị|bảo\s*mật|dịch\s*vụ\s*cntt|hướng\s*nghiệp/i, nlHint: "NLb / NLd", nlsCodes: ["5.4.NC1a"], yccd: [] }
    ]
  }
};
