# Kiểm Duyệt KHBD Tin học 6–12 | CV 5512 & TT 02/2025

Công cụ web tĩnh (GitHub Pages) hỗ trợ kiểm duyệt, chấm điểm tự động và tra cứu chuẩn **Kế hoạch bài dạy (KHBD) môn Tin học Lớp 6–12** theo:

- **Thông tư 32/2018/TT-BGDĐT** (Chương trình GDPT 2018 môn Tin học)
- **Công văn 5512/BGDĐT-GDTrH** (Phụ lục IV khung KHBD, Ghi chú 2–3, Mục II.3)
- **Thông tư 02/2025/TT-BGDĐT** & **Công văn 3456/BGDĐT-GDPT** (Khung Năng lực số 6 miền, 24 NLTP, 5 bậc phổ thông `CB1 → NC1` & 19 thuật ngữ pháp lí Điều 2)
- Tài liệu bồi dưỡng chuyên môn ĐHSP Hà Nội & kho góp ý trợ giảng
- **Nguồn KHBD mẫu NXBGDVN:** [KHBD Tin học 9 – Kết nối tri thức với cuộc sống (update 5.5.2024).pdf](https://nxbgdco-my.sharepoint.com/personal/khodulieudungchung_nxbgd_vn/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fkhodulieudungchung%5Fnxbgd%5Fvn%2FDocuments%2FNXBGDVN%2FTai%2Dlieu%2DSGK%2F09%2ELop%2D9%2FBo%2Dsach%2DKNTT%2F09%2E%20Tin%20hoc%2FTai%20lieu%20gioi%20thieu%20sach%2FKHBD%20Tin%20hoc%209%20%28update%205%2E5%2E2024%29%2Epdf&parent=%2Fpersonal%2Fkhodulieudungchung%5Fnxbgd%5Fvn%2FDocuments%2FNXBGDVN%2FTai%2Dlieu%2DSGK%2F09%2ELop%2D9%2FBo%2Dsach%2DKNTT%2F09%2E%20Tin%20hoc%2FTai%20lieu%20gioi%20thieu%20sach&ga=1&share=cQo8LOvR5K79R5HoAA2CRIjWEgUDbayAp6eV1LVjJbfkI9zxxA)

## Cấu trúc module

- `data/lessons-6-12.js` — 191 bài học & Chuyên đề học tập Lớp 6–12 (cả 2 nhánh tự chọn 8a/8b, 9a/9b & 18 Chuyên đề 10/11/12 ICT & CS)
- `data/nls-framework.js` — 6 miền, 24 năng lực thành phần (`CB1/CB2/TC1/TC2/NC1`), 19 thuật ngữ pháp lí, 4 trụ cột triển khai
- `data/nls-scenarios.js` — Kho 24 bộ tình huống sư phạm số (Phụ lục 2 tài liệu tập huấn NLS)
- `data/checklist-and-samples.js` — Checklist 32+ tiêu chí động theo cấu hình + 3 bài mẫu lỗi đại diện 3 bậc (`TC1`, `TC2`, `NC1`)
- `engine/parsers.js` — Đọc trực tiếp trên trình duyệt `.docx` (kèm lề, khổ giấy, phông chữ, bảng, ảnh, link, comment Word), `.pdf` (ghép khoảng cách hình học + chuẩn hóa Unicode NFC), `.odt`, `.rtf`, `.html`, `.txt`, `.md` và nạp link Google Docs / OneDrive
- `engine/rules-5512.js` — Nhóm A, B, C, D & G (6 trường phần đầu, 5 phẩm chất chuẩn, 3 NL chung, tiểu mục `a/b/c/d` từng HĐ, 4 bước sâu, chống kịch bản thoại, điện thoại di động, CS Unplugged, định dạng NĐ 30/2020)
- `engine/rules-nls.js` — Nhóm E (đối chiếu 24 NLTP, đúng bậc `TC1/TC2/NC1`, động từ hành động Slide 25, chống tích hợp hình thức 3 tầng I–II–III, Bảng Phân tích NLS)
- `engine/rules-mcq.js` — Nhóm F (khớp PHT 1–1, toán học Rubric 10/100đ, 5 quy tắc kĩ thuật Trắc nghiệm, chính tả)
- `ui/app.js` — Bộ lọc cấu hình 5 trường, 6 tab động, đăng nhập Họ tên + Lớp, lưu lịch sử cục bộ & đồng bộ Cloud Firestore (`khbd-67cdd`)
- `scripts/extract_data.py` — Script trích xuất tái lập dữ liệu từ tài liệu Word chuẩn
