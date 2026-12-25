// Bộ dữ liệu động cho Checklist 34 tiêu chí (CV 5512 + TT 02/2025 + CV 3456), 3 bài mẫu lỗi (TC1/TC2/NC1), Thông tư & Comment trợ giảng
window.BOOK_OPTIONS = {
  KNTT: { id: "KNTT", name: "Kết nối tri thức với cuộc sống", regex: /kết\s+nối\s+tri\s+thức\s+với\s+cuộc\s+sống/i, wrongRegex: /kết\s+nối\s+tri\s+thức\s+và\s+cuộc\s+sống/i, wrongHint: "Sai tên bộ sách: phát hiện “Kết nối tri thức VÀ cuộc sống” → phải là “Kết nối tri thức VỚI cuộc sống”." },
  CD: { id: "CD", name: "Cánh diều", regex: /cánh\s+diều/i },
  CTST: { id: "CTST", name: "Chân trời sáng tạo", regex: /chân\s+trời\s+sáng\s+tạo/i },
  FREE: { id: "FREE", name: "Theo CT GDPT 2018 (tự do)", regex: null }
};

window.buildChecklistSections = function (ctx) {
  const { grade, bookName, lessonTitle, periods, mins, nlsTier, nlsCodes, tinComps } = ctx;
  const nlsSample = nlsCodes && nlsCodes.length ? nlsCodes.join(", ") : `mã bậc ${nlsTier}`;
  const tinSample = tinComps && tinComps.length ? tinComps.join(", ") : "NLa–NLe";

  return [
    {
      id: "A",
      title: "A. Phần đầu – Thông tin chung KHBD (Phụ lục IV CV 5512)",
      items: [
        { id: "a1", title: "Đủ 6 trường bắt buộc: Trường, Tổ, Họ tên GV, Tên bài dạy, Môn/Lớp, Thời gian thực hiện", detail: "Đúng khung tiêu đề Phụ lục IV Công văn 5512/BGDĐT-GDTrH.", sources: ["CV5512"] },
        { id: "a2", title: `Ghi đúng tên bộ SGK đang chọn: “${bookName}”`, detail: "Nếu dùng KNTT chú ý chính xác là “Kết nối tri thức với cuộc sống” (không viết “và cuộc sống”).", sources: ["TA", "FORMAT"] },
        { id: "a3", title: `Khớp Khối lớp (Lớp ${grade}), Chủ đề, Bài học (${lessonTitle}) và Thời lượng (${periods} tiết = ${mins} phút)`, detail: "Nếu trích 1 tiết trong bài nhiều tiết cần ghi rõ tiết mấy (VD: Tiết 1/2 – 45 phút).", sources: ["CV5512", "TA"] }
      ]
    },
    {
      id: "B",
      title: "B. Mục I – Mục tiêu (Kiến thức, Năng lực, Phẩm chất – TT 32/2018)",
      items: [
        { id: "b1", title: "Tách bạch 3 mục: 1. Về kiến thức (bỏ động từ đo lường), 2. Về năng lực, 3. Về phẩm chất", detail: "Không gộp bullet lộn xộn và không đưa mô tả hoạt động học vào phần Mục tiêu.", sources: ["CV5512", "TA"] },
        { id: "b2", title: "Không dùng động từ mơ hồ (“nắm được, hiểu được, biết được, cảm nhận được”)", detail: "Mục năng lực dùng động từ đo đếm được (trình bày được, nêu được, phân biệt được, tạo được...).", sources: ["TA", "CT2018"] },
        { id: "b3", title: `Bao phủ đủ YCCĐ trọng tâm của ${lessonTitle} theo CT GDPT 2018`, detail: "Đối chiếu nguyên văn Thông tư 32/2018 ở tab Khung Gợi Ý.", sources: ["CT2018"] },
        { id: "b4", title: `Khai báo đúng 5 thành phần Năng lực Tin học (gợi ý: ${tinSample})`, detail: "NLa, NLb, NLc, NLd, NLe gắn với biểu hiện cụ thể của bài.", sources: ["CT2018"] },
        { id: "b5", title: "Dùng đúng 3 Năng lực chung chuẩn CT 2018 & gắn đuôi cụ thể vào bài học", detail: "Tự chủ và tự học; Giao tiếp và hợp tác; Giải quyết vấn đề và sáng tạo (chuyển sang bài khác không hợp mới đạt).", sources: ["CT2018", "TA"] },
        { id: "b6", title: "Dùng đúng 5 Phẩm chất chuẩn CT 2018 & có biểu hiện hành vi cụ thể", detail: "Chỉ chọn trong: Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm; không để trống sau dấu hai chấm.", sources: ["CT2018", "TA"] }
      ]
    },
    {
      id: "C",
      title: "C. Mục II – Thiết bị dạy học và học liệu (CV 5512 + Slide 25 NLS)",
      items: [
        { id: "c1", title: "Đúng tiêu đề “II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU” & khớp 1–1 với Mục III", detail: "Mục III có dùng giấy A0/A4, bút dạ, PHT, video, phần mềm gì thì Mục II phải khai báo đủ.", sources: ["CV5512", "TA"] },
        { id: "c2", title: "Không dùng cụm động từ (“Nghiên cứu nội dung...”, “Đọc trước...”) trong Học liệu", detail: "Chỉ liệt kê danh từ thiết bị, học liệu, ghi rõ trang SGK và số Phụ lục.", sources: ["TA"] },
        { id: "c3", title: "Liệt kê rõ thiết bị số, phần mềm/nền tảng số & đính kèm link slide/học liệu trực quan", detail: "Theo Slide 25 NLS: ghi rõ máy tính, máy chiếu, phần mềm (Canva, Padlet, Python, Inkscape, Quizizz...) và ưu tiên ảnh chụp màn hình mô phỏng.", sources: ["NLS", "TA"] }
      ]
    },
    {
      id: "D",
      title: `D. Mục III – Tiến trình dạy học (4 hoạt động – ${mins} phút – CV 5512)`,
      items: [
        { id: "d1", title: "Đủ 4 hoạt động: (1) Mở đầu, (2) Hình thành kiến thức, (3) Luyện tập, (4) Vận dụng", detail: `Tổng thời lượng các hoạt động khớp ${mins} phút (±3 phút) và có ghi số phút từng bước.`, sources: ["CV5512", "TA"] },
        { id: "d2", title: "Mỗi hoạt động có đủ 4 tiểu mục đúng thứ tự: a) Mục tiêu, b) Nội dung, c) Sản phẩm, d) Tổ chức thực hiện", detail: "Không thiếu mục nhỏ, không nhảy cóc chữ cái (VD: nhảy từ b sang d).", sources: ["CV5512"] },
        { id: "d3", title: "Bước 1–4 trong d) Tổ chức thực hiện đủ chiều sâu (Ghi chú 3, Phụ lục IV CV 5512)", detail: "B1 nêu nhiệm vụ + học liệu; B2 dự kiến khó khăn & hỗ trợ của GV; B3 ý đồ chọn nhóm báo cáo + thảo luận; B4 chốt kiến thức/sản phẩm.", sources: ["CV5512", "TA"] },
        { id: "d4", title: "Không viết kịch bản thoại GV–HS (“GV nói:”, “GV hỏi:”, “HS trả lời:”)", detail: "Theo Ghi chú 2 Phụ lục IV CV 5512: mô tả hành động tổ chức của GV và hoạt động học của HS.", sources: ["CV5512"] },
        { id: "d5", title: "Mục b) Nội dung đủ công thức: HS + hình thức + hành động + địa chỉ học liệu", detail: "Mục c) Sản phẩm có bảng Dự kiến câu trả lời (đúng/sai) & Xử lí của GV; dùng PHT thay giấy nháp.", sources: ["TA", "CV5512"] },
        { id: "d6", title: "HĐ 3 (Luyện tập) có câu hỏi/bài tập phân mức & quy mô nhóm hợp lí", detail: "Tránh chia nhóm quá đông (8–12 HS) cho bài tập đơn giản; ưu tiên cá nhân/cặp đôi để đánh giá chính xác.", sources: ["CV5512", "TA"] },
        { id: "d7", title: "HĐ 4 (Vận dụng) giao làm ngoài giờ/ở nhà & có hướng dẫn nộp, chia sẻ, đánh giá", detail: "Không ghi cụt lủn “Về nhà làm bài tập SGK”.", sources: ["CV5512"] },
        { id: "d8", title: "Tuân thủ Mục II.3 CV 5512 về điện thoại di động & đánh giá bằng nhận xét", detail: "Nếu dùng smartphone không bắt buộc mọi HS đều phải có (phương án nhóm/thay thế); công khai tiêu chí đánh giá.", sources: ["CV5512"] },
        { id: "d9", title: "Có phương án dự phòng phòng máy / CS Unplugged (nếu bài thực hành hoặc mạch CS)", detail: "Sẵn sàng phương án phiếu giấy/luân phiên nhóm khi thiếu máy tính hoặc mất điện.", sources: ["CT2018"] }
      ]
    },
    {
      id: "E",
      title: `E. Năng lực số thực chất – Bậc ${nlsTier} (TT 02/2025 & CV 3456)`,
      items: [
        { id: "e1", title: `Mã chỉ báo NLS đúng chuẩn 24 NLTP và đúng bậc ${nlsTier} của Lớp ${grade}`, detail: `Gợi ý chuẩn cho bài đang chọn: ${nlsSample}. Lớp 6–7: TC1; Lớp 8–9: TC2; Lớp 10–12: NC1.`, sources: ["NLS", "TA"] },
        { id: "e2", title: "Mục tiêu NLS ở Mục I viết kèm động từ hành động cụ thể (không liệt kê mã trống)", detail: "Theo Slide 25 TS. Kiều Phương Thuỳ: mô tả hành vi số cụ thể gắn với bài học.", sources: ["NLS"] },
        { id: "e3", title: "Chống tích hợp NLS hình thức (khớp 3 tầng Mục I – Mục II – Mục III)", detail: "Mã NLS khai báo ở Mục I phải có công cụ số ở Mục II và nhiệm vụ/sản phẩm số cụ thể ở Mục III.", sources: ["NLS"] },
        { id: "e4", title: "Bổ sung Bảng “Phân tích phát triển NLS cho học sinh” cuối KHBD (khuyến khích)", detail: "Gồm 4 cột: TT | Tên hoạt động | Tổ chức dạy học | Năng lực số (theo mẫu Bộ GDĐT).", sources: ["NLS"] }
      ]
    },
    {
      id: "F",
      title: "F. Phụ lục, Rubric, Kỹ thuật Trắc nghiệm & Chính tả",
      items: [
        { id: "f1", title: "Đủ tất cả Phiếu học tập gọi ở Mục III xuất hiện tại Mục IV. Phụ lục", detail: "Trùng khớp số hiệu PHT giữa Mục II, III và IV.", sources: ["TA"] },
        { id: "f2", title: "Rubric / Phiếu đánh giá ghi rõ dùng ở HĐ nào, tổng đúng 10đ (hoặc 100đ) & không lệch thang cột", detail: "Kiểm tra cộng tổng trọng số và so sánh max từng tiêu chí với tiêu đề mức cột.", sources: ["TA"] },
        { id: "f3", title: "Câu hỏi trắc nghiệm chuẩn kĩ thuật (cân bằng độ dài, không “Tất cả đều đúng”, in đậm phủ định)", detail: "Tránh từ tuyệt đối hóa (“luôn luôn, tuyệt đối, duy nhất”), câu dẫn có dấu ?, phương án có dấu chấm kết thúc.", sources: ["FORMAT", "TA"] },
        { id: "f4", title: "Không còn lỗi chính tả, đánh máy phổ biến", detail: "Kiểm tra: web (không wed), giơ tay (không dơ tay), phần mềm (không phần mền), bắt nạt trên mạng...", sources: ["FORMAT"] }
      ]
    },
    {
      id: "G",
      title: "G. Định dạng, Căn lề, Phông chữ & Thể thức văn bản",
      items: [
        { id: "g1", title: "Khổ giấy A4 & căn lề chuẩn NĐ 30/2020 (Trên/Dưới 2–2.5cm, Trái 3–3.5cm, Phải 1.5–2cm)", detail: "Áp dụng kiểm tra tự động với tệp .docx.", sources: ["FORMAT"] },
        { id: "g2", title: "Thống nhất phông chữ Times New Roman (cỡ 13–14pt) & căn đều hai bên (Justify)", detail: "Không trộn nhiều phông chữ (Arial/Calibri/Times New Roman) trong cùng giáo án.", sources: ["FORMAT"] },
        { id: "g3", title: "Sạch lỗi khoảng trắng, dấu câu & thống nhất hệ thống đánh số (I–IV → 1–3 → a–d)", detail: "Không thừa ≥2 dấu cách, không đặt dấu cách trước dấu phẩy/chấm, có dấu cách sau dấu phẩy/chấm.", sources: ["FORMAT"] }
      ]
    }
  ];
};

window.SAMPLE_KHBD_SET = {
  TC1: {
    label: "Bài mẫu Lớp 6 (TC1 – Sơ đồ tư duy)",
    grade: "6",
    book: "KNTT",
    orient: "core",
    lessonId: "tin6-bai10",
    periods: 2,
    fileName: "mau-loi-lop6-TC1-so-do-tu-duy.txt",
    text: `CHỦ ĐỀ 5. ỨNG DỤNG TIN HỌC
BÀI 10. SƠ ĐỒ TƯ DUY
Môn học: Tin học; Lớp 6
Bộ sách: Kết nối tri thức và cuộc sống
Thời gian thực hiện: 2 tiết

I. MỤC TIÊU
1. Về kiến thức
- Hiểu được khái niệm và ưu điểm của sơ đồ tư duy.
2. Về năng lực
- Nắm được cách tạo sơ đồ tư duy bằng phần mềm.
- Năng lực số: 3.1.TC2a
3. Về phẩm chất
- Kỷ luật, khiêm tốn và chăm chỉ trong giờ học.

II. THIẾT BỊ DẠY HỌC
- Nghiên cứu nội dung bài 10 SGK Tin học 6.
- Bảng phấn, giấy nháp.

III. TIẾN TRÌNH DẠY HỌC
1. Hoạt động 1: Mở đầu (10 phút)
a) Mục tiêu: Tạo hứng thú cho học sinh.
b) Nội dung: HS dơ tay trả lời câu hỏi.
d) Tổ chức thực hiện:
GV nói: "Các em hãy nhìn lên bảng".
GV hỏi: "Sơ đồ tư duy là gì?"
HS trả lời: "Là sơ đồ vẽ nhánh ạ".
GV giảng: "Đúng rồi, hôm nay ta học bài 10".

2. Hoạt động 2: Hình thành kiến thức (35 phút)
a) Mục tiêu: Tìm hiểu sơ đồ tư duy.
b) Nội dung: HS đọc SGK rồi vẽ trên giấy A0 bằng bút dạ, chia nhóm 10 bạn.
c) Sản phẩm: Bài vẽ trên giấy nháp.
d) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ. GV giao nhiệm vụ cho HS.
Bước 3: Báo cáo, thảo luận. Đại diện 1 nhóm lên đọc.

3. Hoạt động 3: Luyện tập (20 phút)
a) Mục tiêu: Củng cố kiến thức.
b) Nội dung: Trả lời trắc nghiệm trên điện thoại di động cá nhân bằng Kahoot.
Câu 1: Phương án nào không phải là ưu điểm của sơ đồ tư duy
A. Giúp ghi nhớ nhanh
B. Dễ bổ sung ý tưởng mới
C. Trình bày dài dòng, rối mắt và luôn luôn gây khó khăn tuyệt đối cho người đọc khi ôn tập
D. Tất cả đều sai

4. Hoạt động 4: Vận dụng (10 phút)
a) Mục tiêu: Vận dụng tạo sơ đồ tư duy.
b) Nội dung: Về nhà làm bài tập SGK.`
  },
  TC2: {
    label: "Bài mẫu Lớp 9 (TC2 – Bài 4 Pháp lí Internet)",
    grade: "9",
    book: "KNTT",
    orient: "core",
    lessonId: "tin9-bai4",
    periods: 2,
    fileName: "mau-loi-lop9-TC2-bai4-phap-li.txt",
    text: `Trường: THCS Chu Văn An
Tổ: Khoa học tự nhiên
Họ và tên giáo viên: Nguyễn Văn A
CHỦ ĐỀ D: ĐẠO ĐỨC, PHÁP LUẬT VÀ VĂN HOÁ TRONG MÔI TRƯỜNG SỐ
TÊN BÀI DẠY: BÀI 4. MỘT SỐ VẤN ĐỀ PHÁP LÍ VỀ SỬ DỤNG DỊCH VỤ INTERNET
Môn học: Tin học; Lớp 9
Bộ sách: Kết nối tri thức và cuộc sống
Thời lượng: 2 tiết

I. MỤC TIÊU
1. Về kiến thức
- Hiểu được một số tác động tiêu cực của công nghệ số.
- Nắm được nội dung Luật CNTT và nghị định sử dụng dịch vụ Internet.
2. Về năng lực
- Biết được các hành vi vi phạm pháp luật trên mạng.
- Năng lực số: 2.5.NC1a, 3.3.TC2a
3. Về phẩm chất
- Trách nhiệm:
- Đoàn kết, thật thà khi dùng Internet.

II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU
1. Giáo viên
- Nghiên cứu nội dung bài 4 SGK Tin học 9.
- Máy chiếu, slide bài giảng.

III. TIẾN TRÌNH DẠY HỌC
1. Hoạt động 1: Khởi động (10 phút)
a) Mục tiêu: HS có hứng thú.
b) Nội dung: HS dơ tay trả lời khi truy cập trang wed lạ bị bắt trên mạng thì xử lí sao?
c) Sản phẩm: Câu trả lời của HS.
d) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ. GV hỏi: "Các em có hay dùng mạng xã hội không?"
HS trả lời: "Có ạ".
GV nói: "Vậy hôm nay ta vào bài 4".
Bước 2: Thực hiện nhiệm vụ. HS suy nghĩ.
Bước 3: Báo cáo, thảo luận. HS trả lời.
Bước 4: Kết luận, nhận định. GV chốt.

2. Hoạt động 2: Hình thành kiến thức (25 phút)
a) Mục tiêu: Tìm hiểu tác hại và pháp luật.
b) Nội dung: HS đọc SGK và thảo luận nhóm 10 người hoàn thành Phiếu học tập số 1 trên giấy A4.
d) Sản phẩm: PHT số 1.
e) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ. GV phát phiếu.
Bước 2: Thực hiện nhiệm vụ. HS làm bài.
Bước 3: Báo cáo, thảo luận. 2 nhóm đại diện báo cáo.
Bước 4: Kết luận, nhận định. GV chốt kiến thức.

3. Hoạt động 3: Luyện tập (15 phút)
a) Mục tiêu: Luyện tập kiến thức.
b) Nội dung: HS trả lời câu hỏi trắc nghiệm.
Câu 1: Hành vi nào là đúng nhất về vi phạm pháp luật trên mạng
A. Học trực tuyến
B. Đọc báo chính thống
C. Cố ý đăng tải, phát tán thông tin sai sự thật, xuyên tạc, vu khống và xúc phạm danh dự, nhân phẩm của cá nhân, tổ chức khác lên mạng xã hội
D. Cả A và B

4. Hoạt động 4: Vận dụng (5 phút)
a) Mục tiêu: Vận dụng thực tế.
b) Nội dung: Về nhà đọc lại bài.`
  },
  NC1: {
    label: "Bài mẫu Lớp 12 (NC1 – Trí tuệ nhân tạo AI)",
    grade: "12",
    book: "KNTT",
    orient: "core",
    lessonId: "tin12-bai1",
    periods: 2,
    fileName: "mau-loi-lop12-NC1-tri-tue-nhan-tao.txt",
    text: `Trường: THPT Yên Hòa
Tổ: Tin học
Họ và tên giáo viên: Trần Thị B
CHỦ ĐỀ 1. MÁY TÍNH VÀ XÃ HỘI TRI THỨC
TÊN BÀI DẠY: BÀI 1. LÀM QUEN VỚI TRÍ TUỆ NHÂN TẠO
Môn học: Tin học; Lớp 12
Bộ sách: Kết nối tri thức với cuộc sống
Thời gian thực hiện: 2 tiết

I. MỤC TIÊU
1. Về kiến thức
- Khái niệm và đặc trưng cơ bản của Trí tuệ nhân tạo (AI).
- Một số ví dụ ứng dụng AI trong đời sống.
2. Về năng lực
a) Năng lực chung
- Giao tiếp và hợp tác: HS thảo luận nhóm hiệu quả khi tìm hiểu các ứng dụng của AI.
- Giải quyết vấn đề và sáng tạo: HS phân tích tình huống ứng dụng AI trong học tập.
b) Năng lực Tin học
- NLa, NLb: Giải thích được sơ lược về khái niệm Trí tuệ nhân tạo (AI) và nêu được ví dụ minh hoạ.
c) Năng lực số
- 6.1.TC2a
- 6.2.NC1c: HS sử dụng công cụ AI tạo sinh có trách nhiệm để tóm tắt ví dụ ứng dụng AI.
3. Về phẩm chất
- Trung thực: Trung thực khi trích dẫn nguồn nội dung có sự hỗ trợ của công cụ AI.
- Trách nhiệm: Có ý thức kiểm chứng thông tin do AI tạo ra.

II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU
- Máy tính, máy chiếu, phấn, bảng.
- SGK Tin học 12 Kết nối tri thức với cuộc sống (tr. 5–10), Phiếu học tập số 1 (Phụ lục 1).

III. TIẾN TRÌNH DẠY HỌC
1. Hoạt động 1: Mở đầu (10 phút)
a) Mục tiêu: Tạo nhu cầu nhận thức về Trí tuệ nhân tạo.
b) Nội dung: HS quan sát 3 hình ảnh (trợ lí ảo, nhận diện khuôn mặt, xe tự lái) và dự đoán điểm chung.
c) Sản phẩm: Dự kiến câu trả lời của HS và xử lí của GV.
d) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ (2 phút). GV chiếu ảnh minh họa, giao câu hỏi cho HS.
Bước 2: Thực hiện nhiệm vụ (3 phút). HS suy nghĩ cá nhân; GV quan sát và hỗ trợ HS gặp khó khăn khi phân biệt máy tự động thường với AI.
Bước 3: Báo cáo, thảo luận (3 phút). GV gọi 2 HS có ý kiến đối lập trả lời, các bạn khác nhận xét bổ sung.
Bước 4: Kết luận, nhận định (2 phút). GV chốt vấn đề dẫn vào Bài 1.

2. Hoạt động 2: Hình thành kiến thức mới (45 phút)
a) Mục tiêu: Giải thích được khái niệm và 5 đặc trưng của AI.
b) Nội dung: HS làm việc nhóm 4 hoàn thành Phiếu học tập số 1 (Phụ lục 1) dựa trên SGK.
c) Sản phẩm: PHT số 1 đã hoàn thành.
d) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ (5 phút). GV chia nhóm 4, phát PHT số 1, nêu rõ yêu cầu.
Bước 2: Thực hiện nhiệm vụ (18 phút). HS thảo luận ghi PHT; GV hỗ trợ nhóm lúng túng về phân biệt AI hẹp và AI tổng quát.
Bước 3: Báo cáo, thảo luận (14 phút). GV chọn nhóm có đáp án còn tranh luận lên báo cáo trước để cả lớp phản biện.
Bước 4: Kết luận, nhận định (8 phút). GV chốt kiến thức về khái niệm AI và các đặc trưng.

3. Hoạt động 3: Luyện tập (25 phút)
a) Mục tiêu: Củng cố phân biệt hệ thống có AI và không có AI.
b) Nội dung: HS làm việc cá nhân trả lời bộ câu hỏi trắc nghiệm trên điện thoại di động.
c) Sản phẩm: Câu trả lời cá nhân của HS.
d) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ (3 phút). GV giao 4 câu hỏi trắc nghiệm.
Bước 2: Thực hiện nhiệm vụ (10 phút). HS làm cá nhân; GV hỗ trợ kỹ thuật nếu cần.
Bước 3: Báo cáo, thảo luận (7 phút). GV gọi ngẫu nhiên 3 HS giải thích đáp án.
Bước 4: Kết luận, nhận định (5 phút). GV tổng hợp lỗi sai thường gặp.
Câu 1: Đặc trưng nào sau đây không thuộc năng lực của hệ thống AI?
A. Khả năng học từ dữ liệu.
B. Khả năng suy luận và giải quyết vấn đề.
C. Khả năng luôn luôn thay thế hoàn toàn mọi cảm xúc đạo đức của con người.
D. Tất cả đều đúng.

4. Hoạt động 4: Vận dụng (10 phút)
a) Mục tiêu: Vận dụng kiến thức tìm hiểu 1 ứng dụng AI thực tế.
b) Nội dung: Giao nhiệm vụ về nhà: mỗi cặp đôi sưu tầm 1 ứng dụng AI trong y tế hoặc giáo dục, trình bày thành 1 trang poster gửi lên Padlet lớp trước tiết sau để nhận xét theo Rubric (Phụ lục 2).
c) Sản phẩm: Poster nộp trên Padlet lớp.
d) Tổ chức thực hiện:
Bước 1: Chuyển giao nhiệm vụ (4 phút). GV phổ biến yêu cầu và công khai tiêu chí Rubric đánh giá bằng nhận xét.
Bước 2: Thực hiện nhiệm vụ (ở nhà). HS hợp tác tìm hiểu và thiết kế poster.
Bước 3: Báo cáo, thảo luận (3 phút đầu tiết sau). Chia sẻ trên Padlet, đánh giá đồng đẳng.
Bước 4: Kết luận, nhận định (3 phút). GV nhận xét và tổng kết.

IV. PHỤ LỤC
1. Phiếu học tập số 1 (dùng ở Hoạt động 2).
2. Rubric đánh giá sản phẩm poster (sử dụng ở Hoạt động 4): Nội dung (4 điểm), Hình ảnh (3 điểm), Trình bày (3 điểm).`
  }
};

window.CIRCULARS_DATA = [
  { badge: "Thông tư 32/2018/TT-BGDĐT", status: "Hiện hành (Gốc)", tagClass: "tag-CT2018", date: "Ban hành: 26/12/2018", desc: "Khung pháp lí gốc của Chương trình GDPT 2018 môn Tin học (Lớp 3–12). Toàn bộ YCCĐ cốt lõi và phân hóa ICT/CS lấy nguyên văn từ văn bản này." },
  { badge: "Công văn 5512/BGDĐT-GDTrH", status: "Hiện hành", tagClass: "tag-CV5512", date: "Ban hành: 18/12/2020", desc: "Phụ lục IV quy định khung KHBD gồm 4 phần (I–IV), 4 hoạt động (a/b/c/d), 4 bước sâu (Ghi chú 3), không viết thoại GV–HS (Ghi chú 2), lưu ý ĐT di động & đánh giá bằng nhận xét (Mục II.3)." },
  { badge: "Thông tư 02/2025/TT-BGDĐT", status: "Mới – Hiện hành", tagClass: "tag-NLS", date: "Ban hành: 24/01/2025", desc: "Quy định Khung Năng lực số cho người học gồm 6 miền năng lực, 24 năng lực thành phần, 4 trình độ / 8 bậc và 19 thuật ngữ pháp lí tại Điều 2." },
  { badge: "Công văn 3456/BGDĐT-GDPT", status: "Mới – Hiện hành", tagClass: "tag-NLS", date: "Ban hành: 27/06/2025", desc: "Hướng dẫn triển khai Khung NLS cho HS phổ thông theo 5 bậc: CB1 (L1–3), CB2 (L4–5), TC1 (L6–7), TC2 (L8–9), NC1 (L10–12) không gây quá tải CT 2018." },
  { badge: "Thông tư 17/2025/TT-BGDĐT", status: "Mới – Hiện hành", tagClass: "tag-CV5512", date: "Ban hành: 12/09/2025", desc: "Sửa đổi, bổ sung một số nội dung trong CT GDPT 2018 (địa giới hành chính, Lịch sử, Địa lí, GDCD)." },
  { badge: "Quyết định 2422/QĐ-BGDĐT", status: "Mới – 2026", tagClass: "tag-NLS", date: "Ban hành: 18/08/2026", desc: "Ban hành Khung nội dung giáo dục Trí tuệ nhân tạo (AI) cho học sinh phổ thông, định hướng lồng ghép AI & an toàn AI (deepfake, tin giả AI) vào môn Tin học." },
  { badge: "Dự thảo sửa đổi CT môn Tin học", status: "Dự thảo lấy ý kiến", tagClass: "tag-FORMAT", date: "Cuối 2026 (CV 9156/BGDĐT-GDPT)", desc: "Định hướng đưa Tin học thành môn bắt buộc ở cả 3 cấp (gồm THPT), tách Tin học & Công nghệ ở Tiểu học, 1 chương trình chung ở THPT, thống nhất 52 tiết/năm và tăng cường an toàn mạng, dữ liệu cá nhân, AI." }
];

window.REFERENCE_SOURCES = [
  {
    id: "nxbgd-khbd-tin9-2024",
    title: "KHBD Tin học 9 – Bộ sách Kết nối tri thức với cuộc sống (update 5.5.2024)",
    badge: "KHBD mẫu NXBGDVN · Lớp 9",
    tagClass: "tag-CT2018",
    date: "Cập nhật: 05/05/2024",
    grades: [9],
    books: ["KNTT", "FREE"],
    lessonIds: ["tin9-bai4"],
    desc: "Tài liệu Kế hoạch bài dạy chính thức của Nhà xuất bản Giáo dục Việt Nam (NXBGDVN) dành cho Tin học 9 – Kết nối tri thức với cuộc sống. Hỗ trợ đối chiếu mục tiêu, học liệu và tiến trình dạy học cho Bài 4. Một số vấn đề pháp lí về sử dụng dịch vụ Internet (Chủ đề 3 – phân phối chuẩn 2 tiết / 90 phút: Tiết 1 tác động tiêu cực của công nghệ kĩ thuật số, Tiết 2 sử dụng dịch vụ Internet đúng luật & hành vi vi phạm).",
    url: "https://nxbgdco-my.sharepoint.com/personal/khodulieudungchung_nxbgd_vn/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fkhodulieudungchung%5Fnxbgd%5Fvn%2FDocuments%2FNXBGDVN%2FTai%2Dlieu%2DSGK%2F09%2ELop%2D9%2FBo%2Dsach%2DKNTT%2F09%2E%20Tin%20hoc%2FTai%20lieu%20gioi%20thieu%20sach%2FKHBD%20Tin%20hoc%209%20%28update%205%2E5%2E2024%29%2Epdf&parent=%2Fpersonal%2Fkhodulieudungchung%5Fnxbgd%5Fvn%2FDocuments%2FNXBGDVN%2FTai%2Dlieu%2DSGK%2F09%2ELop%2D9%2FBo%2Dsach%2DKNTT%2F09%2E%20Tin%20hoc%2FTai%20lieu%20gioi%20thieu%20sach&ga=1&share=cQo8LOvR5K79R5HoAA2CRIjWEgUDbayAp6eV1LVjJbfkI9zxxA",
    linkLabel: "Mở tài liệu PDF trên NXBGDVN ↗"
  },
  {
    id: "cv5512-pl4",
    title: "Công văn 5512/BGDĐT-GDTrH – Phụ lục IV (Khung Kế hoạch bài dạy)",
    badge: "Chuẩn khung KHBD · 6–12",
    tagClass: "tag-CV5512",
    date: "Ban hành: 18/12/2020",
    grades: [6, 7, 8, 9, 10, 11, 12],
    books: ["KNTT", "CD", "CTST", "FREE"],
    lessonIds: [],
    desc: "Căn cứ kiểm tra cấu trúc 4 phần (I–IV), 4 hoạt động học, đủ 4 tiểu mục a/b/c/d, 4 bước tổ chức thực hiện có chiều sâu (Ghi chú 3), không viết thoại GV–HS (Ghi chú 2) và quy định sử dụng điện thoại di động (Mục II.3)."
  },
  {
    id: "tt32-ct2018-tin",
    title: "Thông tư 32/2018/TT-BGDĐT – Chương trình GDPT 2018 môn Tin học",
    badge: "YCCĐ gốc · 6–12",
    tagClass: "tag-CT2018",
    date: "Ban hành: 26/12/2018",
    grades: [6, 7, 8, 9, 10, 11, 12],
    books: ["KNTT", "CD", "CTST", "FREE"],
    lessonIds: [],
    desc: "Nguồn chuẩn nguyên văn Yêu cầu cần đạt (YCCĐ), 5 thành phần Năng lực Tin học (NLa–NLe), 3 Năng lực chung và 5 Phẩm chất cốt lõi dùng để đối chiếu phần I. Mục tiêu."
  },
  {
    id: "tt02-cv3456-nls",
    title: "Thông tư 02/2025/TT-BGDĐT, CV 3456/BGDĐT-GDPT & Tài liệu tập huấn NLS (ĐHSP Hà Nội)",
    badge: "Khung Năng lực số · 6–12",
    tagClass: "tag-NLS",
    date: "Cập nhật: 2025",
    grades: [6, 7, 8, 9, 10, 11, 12],
    books: ["KNTT", "CD", "CTST", "FREE"],
    lessonIds: [],
    desc: "Hệ thống 6 miền, 24 năng lực thành phần, 5 bậc phổ thông (CB1–NC1), 19 thuật ngữ pháp lí Điều 2 và nguyên tắc tích hợp NLS thực chất (Slide 25–26 TS. Kiều Phương Thuỳ)."
  }
];

window.TA_COMMENTS = [
  {
    doc: "Tuan13", docName: "Nhom1_Tuan13_KHBD.docx", author: "Na Nguyễn", date: "2026-12-06 → 08",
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
    doc: "Tuan8", docName: "Nhom1_Tuan8_Sanpham3.docx", author: "Na Nguyễn", date: "2026-11-02 → 03",
    items: [
      "Sách Kết nối tri thức có số thứ tự chủ đề riêng (không ghi nhầm chữ cái chủ đề của CT 2018).",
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
    doc: "Tuan4", docName: "Nhom1_Tuan4_Sanpham2_ThuyKP commented.docx", author: "Na Nguyễn & Le Hoang Huy", date: "2026-10-04 → 05",
    items: [
      "Thêm “sau đây” vào câu dẫn trắc nghiệm (Phương án nào sau đây..., Thông số nào sau đây...).",
      "Không viết câu dẫn trực tiếp gây hiểu nhầm đối tượng hỏi.",
      "Tránh lặp từ (như lặp từ “Đánh giá” ở cả 4 phương án).",
      "Các phương án nhiễu sai quá lộ → cần thiết kế đủ mạnh.",
      "Không lạm dụng AI tạo câu hỏi chung chung (có thể bị trừ điểm nếu phát hiện)."
    ]
  },
  {
    doc: "Tuan1", docName: "Nhom1_Tuan1.docx", author: "Phúc Đức Anh", date: "2025-09-01",
    items: [
      "Tránh đáp án sai lệch pha hoặc quá dễ loại trừ.",
      "Đáp án nhiễu phải đủ hợp lý, không quá hiển nhiên.",
      "Cần nêu rõ “CT môn Tin học GDPT 2018”.",
      "Bỏ cụm “Theo bạn” để câu hỏi thảo luận hay và khách quan hơn.",
      "Chú ý lỗi soạn thảo và tránh trùng ý tưởng giữa các câu hỏi."
    ]
  }
];
