#!/usr/bin/env python3
"""
Trích xuất dữ liệu chuẩn từ tài liệu Bộ GD&ĐT / ĐHSP Hà Nội:
- THCS - Tai lieu phat trien NLS V6.0.docx (Phụ lục 1: Bảng mã chỉ báo 24 NLTP, Phụ lục 2: Tình huống sư phạm, KHDH Lớp 7, 8, 9)
- 14.10.2025-THPT_Tai lieu phat trien NLS (final).docx (KHDH Lớp 10, 11, 12)
Sinh ra 3 file dữ liệu sạch cho web:
- data/nls-framework.js
- data/nls-scenarios.js
- data/lessons-6-12.js
"""
import zipfile, xml.etree.ElementTree as ET, sys, re, json, os

sys.stdout.reconfigure(encoding='utf-8')
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

REPO_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_CANDIDATES = [
    os.path.join(os.path.dirname(REPO_DIR), 'Công văn 5512'),
    r'C:\Users\lenovo\OneDrive - hnue.edu.vn\1_Tài liệu bồi dưỡng chuyên môn\TEST_KHBD\Công văn 5512',
    r'C:\Users\lenovo\OneDrive - hnue.edu.vn\1_Tài liệu bồi dưỡng chuyên môn\Công văn 5512',
]
DOCS_DIR = next((d for d in DOCS_CANDIDATES if os.path.isdir(d)), None)
if not DOCS_DIR:
    raise SystemExit("Không tìm thấy thư mục Công văn 5512!")

THCS_DOC = os.path.join(DOCS_DIR, 'THCS - Tai lieu phat trien NLS V6.0.docx')
THPT_DOC = os.path.join(DOCS_DIR, '14.10.2025-THPT_Tai lieu phat trien NLS (final).docx')
DATA_DIR = os.path.join(REPO_DIR, 'data')
os.makedirs(DATA_DIR, exist_ok=True)


def cell_text(tc):
    ps = []
    for p in tc.findall('.//w:p', NS):
        t = ''.join(p.itertext()).strip()
        if t:
            ps.append(re.sub(r'\s+', ' ', t))
    return '\n'.join(ps)


def clean_inline(s):
    return re.sub(r'\s+', ' ', (s or '')).strip()


def parse_sub_indicators(cell_str):
    """Parse 'a- ... \n b- ...' or 'a. ...' into {'a': '...', 'b': '...'}."""
    if not cell_str:
        return {}
    lines = [l.strip() for l in cell_str.split('\n') if l.strip()]
    joined = '\n'.join(lines)
    # Split on markers like 'a-', 'b-', 'c-', 'd-' at line start or after punctuation
    parts = re.split(r'(?:^|\n|\s)([a-d])\s*[-.)]\s*', joined)
    out = {}
    if len(parts) >= 3:
        for i in range(1, len(parts) - 1, 2):
            letter = parts[i].lower()
            desc = clean_inline(parts[i + 1])
            if desc:
                out[letter] = desc
    elif clean_inline(joined) and clean_inline(joined) not in ('-', '–', '—', 'Không'):
        out['a'] = clean_inline(joined)
    return out


# ============================================================
# 1. EXTRACT NLS FRAMEWORK (ALL 24 COMPONENTS) & SCENARIOS
# ============================================================
with zipfile.ZipFile(THCS_DOC, 'r') as z:
    thcs_root = ET.fromstring(z.read('word/document.xml'))

thcs_tables = thcs_root.findall('.//w:tbl', NS)

DOMAINS = [
    {"id": 1, "code": "1", "name": "Khai thác dữ liệu và thông tin", "summary": "Tìm kiếm, lọc, đánh giá và quản lí dữ liệu, thông tin, nội dung số."},
    {"id": 2, "code": "2", "name": "Giao tiếp và Hợp tác trong môi trường số", "summary": "Tương tác, chia sẻ, thực hiện trách nhiệm công dân, hợp tác, nghi thức số và quản lí danh tính số."},
    {"id": 3, "code": "3", "name": "Sáng tạo nội dung số", "summary": "Phát triển, tích hợp/tạo lập lại nội dung số, thực thi bản quyền/giấy phép và lập trình."},
    {"id": 4, "code": "4", "name": "An toàn", "summary": "Bảo vệ thiết bị, dữ liệu cá nhân & quyền riêng tư, sức khỏe & an sinh số và bảo vệ môi trường."},
    {"id": 5, "code": "5", "name": "Giải quyết vấn đề", "summary": "Giải quyết sự cố kĩ thuật, xác định nhu cầu & giải pháp công nghệ, sử dụng sáng tạo công nghệ số và tự hoàn thiện NLS."},
    {"id": 6, "code": "6", "name": "Ứng dụng trí tuệ nhân tạo (AI)", "summary": "Hiểu biết, sử dụng và đánh giá hệ thống trí tuệ nhân tạo có đạo đức và trách nhiệm."}
]

COMP_NAMES = {
    "1.1": "Duyệt, tìm kiếm và lọc dữ liệu, thông tin và nội dung số",
    "1.2": "Đánh giá dữ liệu, thông tin và nội dung số",
    "1.3": "Quản lí dữ liệu, thông tin và nội dung số",
    "2.1": "Tương tác thông qua công nghệ số",
    "2.2": "Chia sẻ thông tin và nội dung thông qua công nghệ số",
    "2.3": "Sử dụng công nghệ số để thực hiện trách nhiệm công dân",
    "2.4": "Hợp tác thông qua công nghệ số",
    "2.5": "Quy tắc ứng xử trên mạng",
    "2.6": "Quản lí danh tính số",
    "3.1": "Phát triển nội dung số",
    "3.2": "Tích hợp và tạo lập lại nội dung số",
    "3.3": "Thực thi bản quyền và giấy phép",
    "3.4": "Lập trình",
    "4.1": "Bảo vệ thiết bị",
    "4.2": "Bảo vệ dữ liệu cá nhân và quyền riêng tư",
    "4.3": "Bảo vệ sức khỏe và an sinh số",
    "4.4": "Bảo vệ môi trường",
    "5.1": "Giải quyết các vấn đề kĩ thuật",
    "5.2": "Xác định nhu cầu và giải pháp công nghệ",
    "5.3": "Sử dụng sáng tạo công nghệ số",
    "5.4": "Xác định các vấn đề cần cải thiện về năng lực số",
    "6.1": "Hiểu biết về trí tuệ nhân tạo",
    "6.2": "Sử dụng trí tuệ nhân tạo",
    "6.3": "Đánh giá trí tuệ nhân tạo"
}

components = {}
scenarios = {}

# Walk tables 50..74 for indicators (handles merged multi-component tables like 55 and 58!)
for ti in range(48, len(thcs_tables)):
    tbl = thcs_tables[ti]
    rows = tbl.findall('./w:tr', NS)
    grid = [[cell_text(tc) for tc in r.findall('./w:tc', NS)] for r in rows]
    flat = ' '.join(' '.join(r) for r in grid)

    if 'Hoạt động giảng dạy và học tập' in flat:
        cm = re.search(r'\b([1-6]\.[1-6])\b', flat)
        if cm:
            code = cm.group(1)
            sc = {"code": code, "name": COMP_NAMES.get(code, ""), "goal": "", "tiers": {}}
            for r in grid:
                if len(r) == 1 and len(r[0]) > 25 and 'Lĩnh vực' not in r[0] and 'Hoạt động' not in r[0]:
                    sc["goal"] = clean_inline(r[0])
                elif len(r) >= 2 and re.match(r'^L\d', r[0]):
                    tier_key = clean_inline(r[0])
                    sc["tiers"][tier_key] = [clean_inline(x.lstrip('-• ')) for x in r[1].split('\n') if len(clean_inline(x)) > 6]
            scenarios[code] = sc
        continue

    # Indicator table: scan row-by-row for component headers followed by CB1..NC1 row (offset +1 or +2) + descriptor row
    i = 0
    while i < len(grid):
        row_str = ' '.join(grid[i])
        cm = re.search(r'\b([1-6]\.[1-6])\.?\s+[^\d]', row_str)
        if cm and cm.group(1) in COMP_NAMES:
            code = cm.group(1)
            hdr_idx = -1
            for offset in (1, 2):
                if i + offset + 1 < len(grid) and any('TC1' in c or 'CB1' in c or 'CB2' in c for c in grid[i + offset]):
                    hdr_idx = i + offset
                    break
            if hdr_idx != -1:
                hdr = grid[hdr_idx]
                vals = grid[hdr_idx + 1]
                tiers = {"CB1": {}, "CB2": {}, "TC1": {}, "TC2": {}, "NC1": {}}
                for ci, h in enumerate(hdr):
                    if ci >= len(vals):
                        continue
                    for tname in ("CB1", "CB2", "TC1", "TC2", "NC1"):
                        if tname in h:
                            tiers[tname] = parse_sub_indicators(vals[ci])
                components[code] = {
                    "code": code,
                    "domain": int(code.split('.')[0]),
                    "name": COMP_NAMES[code],
                    "note": "Bắt đầu từ CB2 (Bậc 1 TT02); không có chỉ báo ở CB1." if code == "6.1" else (
                        "Có chỉ báo CB1 riêng; CB2–NC1 tương ứng Bậc 1–4 TT02." if code == "6.3" else ""
                    ),
                    "tiers": tiers
                }
                i = hdr_idx + 2
                continue
        i += 1

# Ensure all 24 components exist (fallback for any missed table cell formatting)
for code, name in COMP_NAMES.items():
    if code not in components:
        print("WARN missing indicator from tables:", code)
        components[code] = {"code": code, "domain": int(code.split('.')[0]), "name": name, "note": "", "tiers": {"CB1": {}, "CB2": {}, "TC1": {}, "TC2": {}, "NC1": {}}}

# Add AI scenarios (6.1, 6.2, 6.3) since Phụ lục 2 THCS V6.0 stops at 5.4
AI_SCENARIOS = {
    "6.1": {
        "code": "6.1", "name": COMP_NAMES["6.1"],
        "goal": "Nhận biết khái niệm, nguyên lí cơ bản và nhận diện các hệ thống có ứng dụng AI trong đời sống.",
        "tiers": {
            "L6-L7": ["Nhận diện công cụ/ứng dụng có tích hợp AI quen thuộc (dịch tự động, gợi ý video, trợ lí giọng nói) và giải thích sơ lược cách AI hỗ trợ học tập."],
            "L8-L9": ["Phân tích sự khác nhau giữa phần mềm lập trình theo quy tắc cố định và hệ thống AI học từ dữ liệu; nhận diện rủi ro thông tin sai lệch hoặc deepfake do AI tạo ra."],
            "L10-L11-L12": ["Giải thích nguyên lí học máy (dữ liệu huấn luyện – mô hình – dự đoán), phân tích ứng dụng AI trong khoa học, y tế, giáo dục và thảo luận vấn đề đạo đức/pháp lí của AI."]
        }
    },
    "6.2": {
        "code": "6.2", "name": COMP_NAMES["6.2"],
        "goal": "Sử dụng các công cụ AI và AI tạo sinh (Gen AI) an toàn, hiệu quả, có trách nhiệm và minh bạch.",
        "tiers": {
            "L6-L7": ["Sử dụng công cụ AI đơn giản để tra cứu gợi ý học tập dưới sự hướng dẫn, luôn kiểm chứng lại thông tin bằng SGK."],
            "L8-L9": ["Viết câu lệnh (prompt) rõ ràng để hỗ trợ lập dàn ý, giải thích khái niệm; tuân thủ quy định không đưa dữ liệu cá nhân nhạy cảm vào công cụ AI và ghi rõ nguồn hỗ trợ."],
            "L10-L11-L12": ["Thiết kế quy trình kết hợp công cụ AI tạo sinh hỗ trợ lập trình/thiết kế/phân tích dữ liệu, kiểm chứng kết quả và đảm bảo minh bạch học thuật, bản quyền."]
        }
    },
    "6.3": {
        "code": "6.3", "name": COMP_NAMES["6.3"],
        "goal": "Đánh giá độ tin cậy, thiên kiến, giới hạn và tác động xã hội của hệ thống trí tuệ nhân tạo.",
        "tiers": {
            "L6-L7": ["So sánh câu trả lời của AI với SGK/nguồn chính thống để nhận ra AI vẫn có thể mắc lỗi (ảo giác thông tin)."],
            "L8-L9": ["Đánh giá độ chính xác, tính khách quan của nội dung văn bản/ảnh do AI tạo ra; đề xuất tiêu chí kiểm chứng tin giả/deepfake."],
            "L10-L11-L12": ["Đánh giá rủi ro thiên kiến dữ liệu (bias), quyền riêng tư, bản quyền và tác động nghề nghiệp của AI trong một tình huống dự án thực tế."]
        }
    }
}
for k, v in AI_SCENARIOS.items():
    if k not in scenarios:
        scenarios[k] = v

LEGAL_TERMS_19 = [
    {"id": 1, "term": "An sinh số", "def": "Là việc xem xét tác động của công nghệ và dịch vụ số đối với sức khỏe tinh thần, thể chất và cảm xúc của con người trong môi trường số với mục tiêu nâng cao và cải thiện sức khỏe của người dùng thông qua việc sử dụng phương tiện kĩ thuật số."},
    {"id": 2, "term": "Bắt nạt trên mạng", "def": "Là những hành vi có chủ đích xấu được tiến hành bởi một người hoặc một nhóm người lên một cá nhân bằng cách đe dọa, xâm hại, làm nhục, làm ảnh hưởng, xúc phạm danh dự, nhân phẩm hoặc tra tấn tinh thần thông qua tin nhắn, mạng Internet, các trang mạng xã hội và qua các thiết bị điện tử."},
    {"id": 3, "term": "Danh tính số", "def": "Là tổng hợp thông tin về một người tồn tại ở dạng kĩ thuật số để định danh và phân biệt với những người khác, có thể bao gồm: giới tính, tính cách, sở thích, tín ngưỡng, quan điểm chính trị, họ tên, ngày tháng năm sinh, số điện thoại, địa chỉ nhà, địa chỉ thư điện tử và các thông tin cá nhân khác."},
    {"id": 4, "term": "Danh tiếng trực tuyến", "def": "Là sự đánh giá hoặc nhận thức xã hội về giá trị, uy tín hoặc hình ảnh của một cá nhân, tổ chức hay thương hiệu, thường dựa trên hành động, thành tựu hoặc phẩm chất của họ trên môi trường trực tuyến."},
    {"id": 5, "term": "Dịch vụ số", "def": "Là các dịch vụ được cung cấp thông qua phương tiện giao tiếp số."},
    {"id": 6, "term": "Dữ liệu", "def": "Là những con số hoặc dữ kiện rời rạc mà quan sát hoặc đo đạc được không có ngữ cảnh hay diễn giải; được thể hiện ra ngoài bằng cách mã hóa và dễ dàng truyền tải, chuyển thành thông tin bằng cách thêm giá trị thông qua ngữ cảnh, phân loại, tính toán, hiệu chỉnh và đánh giá."},
    {"id": 7, "term": "Điều hướng", "def": "Là quá trình định hướng và di chuyển trong một không gian vật lí hoặc kĩ thuật số, nhằm xác định vị trí hiện tại và tìm ra đường đi đến đích mong muốn."},
    {"id": 8, "term": "Giải pháp công nghệ", "def": "Là tập hợp các công cụ kĩ thuật có liên quan (phần mềm, phần cứng) và/hoặc dịch vụ để giải quyết vấn đề đặt ra."},
    {"id": 9, "term": "Môi trường có cấu trúc", "def": "Là một không gian hoặc hệ thống trong đó các yếu tố, thành phần hoặc dữ liệu được tổ chức và sắp xếp theo một cách rõ ràng và có quy tắc, giúp dễ dàng tìm kiếm, truy cập và xử lí."},
    {"id": 10, "term": "Môi trường số", "def": "Là không gian ảo, nơi các hoạt động, dữ liệu, thông tin và nội dung được tạo ra, lưu trữ và trao đổi thông qua công nghệ số, như mạng Internet, phần mềm và các nền tảng trực tuyến."},
    {"id": 11, "term": "Năng lực số", "def": "Là khả năng sử dụng công nghệ số để hoàn thành nhiệm vụ cụ thể hoặc để giải quyết vấn đề trong thực tiễn."},
    {"id": 12, "term": "Nghi thức số (Digital Etiquette)", "def": "Là tập hợp các quy tắc, chuẩn mực và hành vi ứng xử phù hợp trong môi trường số, bao gồm giao tiếp qua Internet, sử dụng mạng xã hội, email, ứng dụng và các nền tảng trực tuyến."},
    {"id": 13, "term": "Nội dung số", "def": "Là nội dung tồn tại dưới dạng dữ liệu số được mã hóa ở định dạng máy có thể đọc được, và có thể được tạo, xem, phân phối, sửa đổi và lưu trữ bằng máy tính và công nghệ kĩ thuật số."},
    {"id": 14, "term": "Phương tiện giao tiếp số", "def": "Là các nền tảng, công cụ và nội dung được tạo ra, lưu trữ, phân phối và truy cập thông qua công nghệ số, bao gồm Internet, mạng xã hội, ứng dụng di động và các thiết bị điện tử."},
    {"id": 15, "term": "Thiết bị số", "def": "Là thiết bị điện tử, máy tính, viễn thông, truyền dẫn, thu phát sóng vô tuyến điện và thiết bị tích hợp khác được sử dụng để sản xuất, truyền đưa, thu thập, xử lí, lưu trữ và trao đổi thông tin số."},
    {"id": 16, "term": "Thông tin", "def": "Là dữ liệu đã được tổ chức, xử lí hoặc phân tích để trở nên có nghĩa, có thể hiểu được và sử dụng để ra quyết định, giải quyết vấn đề hoặc truyền đạt ý tưởng."},
    {"id": 17, "term": "Tri thức", "def": "Là sự hiểu biết, nhận thức và kinh nghiệm được tích lũy qua quá trình học hỏi, nghiên cứu và trải nghiệm."},
    {"id": 18, "term": "Trí tuệ nhân tạo (AI)", "def": "Là việc phát triển các hệ thống máy tính có khả năng thực hiện các nhiệm vụ đòi hỏi trí tuệ con người, như học tập, suy luận và giải quyết vấn đề."},
    {"id": 19, "term": "Trí tuệ nhân tạo tạo sinh (Gen AI)", "def": "Là một lĩnh vực con của AI tập trung vào việc tạo ra dữ liệu mới, có thể là văn bản, hình ảnh, âm thanh, video hoặc mã nguồn dựa trên dữ liệu đầu vào đã được huấn luyện trước đó."}
]

TIERS_META = [
    {"code": "CB1", "grades": "Lớp 1–3", "name": "Cơ bản 1", "tt02": "Bậc 1", "task": "Nhiệm vụ đơn giản", "autonomy": "Với sự hướng dẫn"},
    {"code": "CB2", "grades": "Lớp 4–5", "name": "Cơ bản 2", "tt02": "Bậc 2", "task": "Nhiệm vụ quen thuộc", "autonomy": "Tự chủ một phần và có hướng dẫn khi cần thiết"},
    {"code": "TC1", "grades": "Lớp 6–7", "name": "Trung cấp 1", "tt02": "Bậc 3", "task": "Nhiệm vụ xác định rõ ràng, quen thuộc và vấn đề đơn giản", "autonomy": "Tự chủ"},
    {"code": "TC2", "grades": "Lớp 8–9", "name": "Trung cấp 2", "tt02": "Bậc 4", "task": "Nhiệm vụ xác định rõ ràng và không quen thuộc", "autonomy": "Độc lập theo nhu cầu cá nhân"},
    {"code": "NC1", "grades": "Lớp 10–12", "name": "Nâng cao 1", "tt02": "Bậc 5 (AI 6.1/6.3: Bậc 4)", "task": "Các nhiệm vụ phức tạp, vấn đề mới", "autonomy": "Tự chủ hoàn toàn, hướng dẫn người khác"}
]

TT02_8_LEVELS = [
    {"level": 1, "group": "Cơ bản (Bậc 1–2)", "desc": "Nhiệm vụ đơn giản, có hướng dẫn trực tiếp"},
    {"level": 2, "group": "Cơ bản (Bậc 1–2)", "desc": "Nhiệm vụ đơn giản, tự chủ một phần với hướng dẫn khi cần"},
    {"level": 3, "group": "Trung cấp (Bậc 3–4)", "desc": "Nhiệm vụ xác định rõ ràng, quen thuộc; tự chủ thực hiện"},
    {"level": 4, "group": "Trung cấp (Bậc 3–4)", "desc": "Nhiệm vụ không quen thuộc; độc lập theo nhu cầu cá nhân"},
    {"level": 5, "group": "Nâng cao (Bậc 5–6)", "desc": "Nhiệm vụ phức tạp, vấn đề mới; tự chủ và hướng dẫn người khác"},
    {"level": 6, "group": "Nâng cao (Bậc 5–6)", "desc": "Lựa chọn giải pháp công nghệ phù hợp nhất, thích ứng linh hoạt"},
    {"level": 7, "group": "Chuyên sâu (Bậc 7–8)", "desc": "Tích hợp, đóng góp phát triển giải pháp số chuyên môn sâu"},
    {"level": 8, "group": "Chuyên sâu (Bậc 7–8)", "desc": "Giải quyết vấn đề phức hợp bằng công nghệ số mới, đề xuất ý tưởng đổi mới"}
]

FOUR_PILLARS = [
    {"id": 1, "title": "1. Trực tiếp (Môn Tin học)", "desc": "Dạy học môn Tin học theo CT GDPT 2018 – giữ vai trò chủ đạo phát triển cốt lõi năng lực số."},
    {"id": 2, "title": "2. Tích hợp (Liên môn & HĐGD)", "desc": "Lồng ghép phát triển năng lực số trong dạy học các môn học khác (Toán, KHTN, Lịch sử, Ngữ văn, Công nghệ...) và HĐTN-HN."},
    {"id": 3, "title": "3. Tăng cường & Câu lạc bộ", "desc": "Tổ chức dạy học buổi 2, CLB Tin học / STEM / Robotics / AI để bù đắp các chỉ báo NLS chưa phủ hết trong giờ chính khóa."},
    {"id": 4, "title": "4. Mở rộng (Cuộc thi & Bình dân học vụ số)", "desc": "Khuyến khích HS tham gia Tin học trẻ, WRO, AI for Good và tự học trên nền tảng bìnhdanhocvuso.gov.vn."}
]

with open(os.path.join(DATA_DIR, 'nls-framework.js'), 'w', encoding='utf-8') as f:
    f.write("// Khung Năng lực số chuẩn Thông tư 02/2025/TT-BGDĐT & Công văn 3456/BGDĐT-GDPT\n")
    f.write("window.NLS_FRAMEWORK = ")
    json.dump({
        "domains": DOMAINS,
        "tiers": TIERS_META,
        "tt02Levels": TT02_8_LEVELS,
        "pillars": FOUR_PILLARS,
        "components": components,
        "legalTerms": LEGAL_TERMS_19
    }, f, ensure_ascii=False, indent=2)
    f.write(";\n")

with open(os.path.join(DATA_DIR, 'nls-scenarios.js'), 'w', encoding='utf-8') as f:
    f.write("// Kho tình huống sư phạm gợi ý phát triển NLS (Phụ lục 2 tài liệu tập huấn THCS V6.0 + bổ sung Miền 6 AI)\n")
    f.write("window.NLS_SCENARIOS = ")
    json.dump(scenarios, f, ensure_ascii=False, indent=2)
    f.write(";\n")

print(f"Wrote data/nls-framework.js ({len(components)} components, {len(LEGAL_TERMS_19)} terms) & data/nls-scenarios.js ({len(scenarios)} scenario sets)")

# ============================================================
# 2. GENERATE COMPLETE data/lessons-6-12.js (GRADES 6–12 + 18 CHUYÊN ĐỀ)
# ============================================================
with zipfile.ZipFile(THPT_DOC, 'r') as z:
    thpt_root = ET.fromstring(z.read('word/document.xml'))
thpt_tables = thpt_root.findall('.//w:tbl', NS)

STOP_WORDS = {
    'được', 'trong', 'những', 'thông', 'người', 'trình', 'không', 'thành', 'bằng',
    'hành', 'dụng', 'chức', 'một', 'các', 'của', 'cho', 'với', 'khi', 'trên', 'đến',
    'về', 'từ', 'qua', 'theo', 'như', 'hoặc', 'phải', 'cần', 'biết', 'nêu', 'giải',
    'thích', 'bày', 'nhận', 'thực', 'hiện', 'minh', 'hoạ', 'họa', 'ví', 'dụ', 'sơ',
    'lược', 'cơ', 'bản', 'cách', 'vài', 'loại', 'phổ', 'biến'
}

def split_yccd(text):
    if not text:
        return []
    t = text.replace('\u00ad', '-').replace('˗', '-').replace('–', '-').replace('—', '-')
    parts = re.split(r'(?:^|\n|\s)-\s+', t.strip())
    out = []
    for p in parts:
        p = clean_inline(p).strip(' -.;')
        if len(p) > 10:
            out.append(p)
    return out[:6]

def extract_keywords(yccd_list):
    kws = []
    for line in yccd_list:
        for w in re.findall(r'[A-Za-zÀ-ỹ0-9]{3,}', line.lower()):
            if w not in STOP_WORDS and w not in kws:
                kws.append(w)
    return kws[:14]

def infer_tin_comp(title, topic):
    s = f"{title} {topic}".lower()
    out = []
    if re.search(r'pháp\s*l|đạo\s*đức|văn\s*ho|an\s*toàn|ứng\s*xử|nhân\s*văn|bản\s*quyền|mặt\s*trái|lừa\s*đảo', s):
        out.append("NLb")
    if re.search(r'thuật\s*toán|lập\s*trình|python|scratch|html|css|sql|csdl|cơ\s*sở\s*dữ\s*liệu|bảng\s*tính|đồ\s*ho|gimp|video|phim|văn\s*bản|trình\s*chiếu|sơ\s*đồ|robot|đệ\s*quy|cây|đồ\s*thị|học\s*máy|mô\s*phỏng|nhị\s*phân|lôgic', s):
        out.append("NLc")
    if re.search(r'máy\s*tính|thiết\s*bị|hệ\s*điều\s*hành|mạng|bảo\s*trì|sửa\s*chữa|iot|phần\s*mềm\s*nguồn\s*mở', s):
        out.append("NLa")
    if re.search(r'tìm\s*kiếm|chất\s*lượng\s*thông\s*tin|web|thư\s*điện\s*tử|mạng\s*xã\s*hội|lưu\s*trữ\s*trực\s*tuyến|hợp\s*tác|hướng\s*nghiệp', s):
        out.append("NLd")
    if re.search(r'chia\s*sẻ|hợp\s*tác|trao\s*đổi|hội\s*thảo', s):
        out.append("NLe")
    return out or ["NLa", "NLc"]

def infer_tools(title, topic):
    s = f"{title} {topic}".lower()
    if re.search(r'pháp\s*l|đạo\s*đức|ứng\s*xử|an\s*toàn|nhân\s*văn|mặt\s*trái', s):
        return ["Padlet", "Quizizz", "Canva", "Google Forms"]
    if re.search(r'bảng\s*tính|excel|countif|sumif|xác\s*thực|tài\s*chính|phân\s*tích\s*dữ\s*liệu', s):
        return ["Microsoft Excel / Google Sheets", "Quizizz"]
    if re.search(r'trình\s*chiếu|bản\s*mẫu', s):
        return ["PowerPoint / Google Slides", "Canva"]
    if re.search(r'soạn\s*thảo|văn\s*bản|sổ\s*lưu\s*niệm', s):
        return ["Microsoft Word / Google Docs"]
    if re.search(r'sơ\s*đồ\s*tư\s*duy', s):
        return ["XMind / MindMeister", "Canva"]
    if re.search(r'scratch|lập\s*trình\s*trực\s*quan|thuật\s*toán', s):
        return ["Scratch", "Flowgorithm / Draw.io"]
    if re.search(r'python|biến|rẽ\s*nhánh|vòng\s*lặp|hàm|xâu|danh\s*sách|đệ\s*quy|đồ\s*thị|cây', s):
        return ["Python (IDLE / Thonny / VS Code)", "Replit"]
    if re.search(r'đồ\s*ho|vẽ\s*trang\s*trí|poster', s):
        return ["Inkscape", "Canva", "Padlet"]
    if re.search(r'chỉnh\s*sửa\s*ảnh|ảnh\s*động', s):
        return ["GIMP", "Photopea"]
    if re.search(r'video|phim|hoạt\s*hình', s):
        return ["OpenShot / CapCut / Animiz"]
    if re.search(r'cơ\s*sở\s*dữ\s*liệu|csdl|sql|access', s):
        return ["HeidiSQL / MySQL / MS Access"]
    if re.search(r'html|css|trang\s*web|biểu\s*mẫu', s):
        return ["VS Code / Sublime Text", "Google Sites"]
    if re.search(r'trí\s*tuệ\s*nhân\s*tạo|học\s*máy|khoa\s*học\s*dữ\s*liệu', s):
        return ["Teachable Machine", "Orange Data Mining", "Padlet"]
    if re.search(r'mô\s*phỏng', s):
        return ["PhET", "GeoGebra", "Crocodile Physics / Chemistry"]
    if re.search(r'robot', s):
        return ["Bộ kit Robot giáo dục / Arduino / Micro:bit"]
    return ["Slide bài giảng", "Quizizz / Kahoot", "Phiếu học tập"]

def infer_ct2018_topic(topic_book, title):
    s = f"{topic_book} {title}".lower()
    if re.search(r'chủ\s*đề\s*a|máy\s*tính\s*và\s*(cộng\s*đồng|xã\s*hội)|trí\s*tuệ\s*nhân\s*tạo|hệ\s*điều\s*hành|bên\s*trong|lược\s*sử|thế\s*giới\s*k|thiết\s*bị\s*vào', s):
        return "Chủ đề A. Máy tính và cộng đồng / xã hội tri thức"
    if re.search(r'chủ\s*đề\s*b|mạng\s*máy\s*tính|internet|giao\s*thức|thiết\s*bị\s*mạng', s):
        return "Chủ đề B. Mạng máy tính và Internet"
    if re.search(r'chủ\s*đề\s*c|tổ\s*chức\s*lưu\s*trữ|tìm\s*kiếm|chất\s*lượng\s*thông\s*tin|thư\s*điện\s*tử|mạng\s*xã\s*hội|lưu\s*trữ\s*trực\s*tuyến', s):
        return "Chủ đề C. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin"
    if re.search(r'chủ\s*đề\s*d|đạo\s*đức|pháp\s*luật|văn\s*ho|ứng\s*xử|nhân\s*văn|bản\s*quyền', s):
        return "Chủ đề D. Đạo đức, pháp luật và văn hoá trong môi trường số"
    if re.search(r'chủ\s*đề\s*e|ứng\s*dụng\s*tin\s*học|bảng\s*tính|trình\s*chiếu|soạn\s*thảo|sơ\s*đồ|đồ\s*ho|chỉnh\s*sửa\s*ảnh|làm\s*phim|video|mô\s*phỏng|tạo\s*trang\s*web', s):
        return "Chủ đề E. Ứng dụng tin học"
    if re.search(r'chủ\s*đề\s*g|hướng\s*nghiệp|nghề|quản\s*trị|sửa\s*chữa', s):
        return "Chủ đề G. Hướng nghiệp với tin học"
    if re.search(r'chuyên\s*đề', s):
        return "Chuyên đề học tập lựa chọn (35 tiết)"
    return "Chủ đề F. Giải quyết vấn đề với sự trợ giúp của máy tính"

def parse_periods_num(p_str, default_p=1):
    m = re.search(r'(\d+)', str(p_str))
    if m:
        n = int(m.group(1))
        if 1 <= n <= 15:
            return n
    return default_p

def dump_doc_table(tbls, ti, grade, tier, default_p):
    tbl = tbls[ti]
    cur_topic = f"Chủ đề Tin học {grade}"
    out = []
    seen = set()
    for r in tbl.findall('./w:tr', NS)[1:]:
        cells = [clean_inline(''.join(tc.itertext())) for tc in r.findall('./w:tc', NS)]
        joined = ' '.join(cells)
        if re.match(r'^chủ\s*đề', joined, re.I):
            cur_topic = joined[:105]
            continue
        if len(cells) < 6:
            continue
        title = cells[2]
        if not re.match(r'^bài\s*\d+', title, re.I):
            continue
        m = re.match(r'^bài\s*(\d+)([ab])?', title, re.I)
        num_str = (m.group(1) + (m.group(2) or '').lower()) if m else str(len(out) + 1)
        if num_str in seen:
            continue
        seen.add(num_str)
        yccd_list = split_yccd(cells[4])
        nls_codes = sorted(set(re.findall(r'[1-6]\.[1-6]\.(?:CB[12]|TC[12]|NC1)[a-z]?', cells[5], re.I)))
        orient = "core"
        if grade >= 10:
            if re.search(r'đồ\s*ho|inkscape|gimp|chỉnh\s*sửa\s*ảnh|phim|google\s*sites|tạo\s*trang\s*web\s*\(ict\)', title, re.I):
                orient = "ICT"
        out.append({
            "id": f"tin{grade}-bai{num_str}",
            "grade": grade,
            "level": "THCS" if grade <= 9 else "THPT",
            "nlsTier": tier,
            "orientation": orient,
            "book": "KNTT",
            "topicCT2018": infer_ct2018_topic(cur_topic, title),
            "topicBook": cur_topic,
            "title": title,
            "periods": parse_periods_num(cells[3], default_p),
            "yccd": yccd_list,
            "yccdKeywords": extract_keywords(yccd_list),
            "tinCompetencies": infer_tin_comp(title, cur_topic),
            "nlsCodes": nls_codes,
            "suggestedTools": infer_tools(title, cur_topic)
        })
    return out

def mk_lesson(grade, code_id, topic_book, title, periods, yccd_str, nls_codes, orient="core"):
    tier = "TC1" if grade <= 7 else ("TC2" if grade <= 9 else "NC1")
    yl = split_yccd(yccd_str) if '-' in yccd_str[:3] else [clean_inline(x) for x in re.split(r'(?<=\.)\s+', yccd_str) if len(x.strip()) > 10]
    return {
        "id": f"tin{grade}-{code_id}",
        "grade": grade,
        "level": "THCS" if grade <= 9 else "THPT",
        "nlsTier": tier,
        "orientation": orient,
        "book": "KNTT",
        "topicCT2018": infer_ct2018_topic(topic_book, title),
        "topicBook": topic_book,
        "title": title,
        "periods": periods,
        "yccd": yl,
        "yccdKeywords": extract_keywords(yl),
        "tinCompetencies": infer_tin_comp(title, topic_book),
        "nlsCodes": nls_codes,
        "suggestedTools": infer_tools(title, topic_book)
    }

all_lessons = []

# --- GRADE 6 (TC1, 17 KNTT lessons) ---
g6_specs = [
    ("bai1", "Chủ đề 1. Máy tính và cộng đồng", "Bài 1. Thông tin và dữ liệu", 1, "Phân biệt được thông tin với vật mang tin. Nhận biết sự khác nhau giữa thông tin và dữ liệu. Nêu được ví dụ minh hoạ tầm quan trọng của thông tin.", ["1.1.TC1a"]),
    ("bai2", "Chủ đề 1. Máy tính và cộng đồng", "Bài 2. Xử lí thông tin", 1, "Nêu được các bước cơ bản trong xử lí thông tin (thu nhận, lưu trữ, xử lí, truyền). Giải thích được máy tính là công cụ hiệu quả để xử lí thông tin.", ["1.1.TC1a"]),
    ("bai3", "Chủ đề 1. Máy tính và cộng đồng", "Bài 3. Thông tin trong máy tính", 2, "Giải thích được biểu diễn thông tin bằng dãy bit (0 và 1). Biết bit là đơn vị nhỏ nhất; nêu tên và quy đổi gần đúng Byte, KB, MB, GB.", ["1.3.TC1a", "5.2.TC1b"]),
    ("bai4", "Chủ đề 2. Mạng máy tính và Internet", "Bài 4. Mạng máy tính", 2, "Nêu được khái niệm, lợi ích và thành phần chủ yếu của mạng máy tính. Nêu ví dụ mạng không dây tiện dụng hơn mạng có dây.", ["2.1.TC1a"]),
    ("bai5", "Chủ đề 2. Mạng máy tính và Internet", "Bài 5. Internet", 1, "Giới thiệu tóm tắt được các đặc điểm và ích lợi chính của Internet.", ["2.1.TC1a", "2.2.TC1a"]),
    ("bai6", "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "Bài 6. Mạng thông tin toàn cầu", 2, "Trình bày sơ lược khái niệm WWW, website, địa chỉ website, trình duyệt. Xem và khai thác thông tin trên trang web thông dụng.", ["1.1.TC1a", "1.1.TC1b"]),
    ("bai7", "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "Bài 7. Tìm kiếm thông tin trên Internet", 2, "Nêu được công dụng của máy tìm kiếm. Xác định được từ khoá ứng với mục đích tìm kiếm cho trước.", ["1.1.TC1a", "1.1.TC1b"]),
    ("bai8", "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "Bài 8. Thư điện tử", 2, "Nêu ưu, nhược điểm của thư điện tử. Biết cách đăng kí, đăng nhập, soạn, gửi email và thoát tài khoản.", ["2.1.TC1a", "2.2.TC1a"]),
    ("bai9", "Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số", "Bài 9. An toàn thông tin trên Internet", 2, "Giới thiệu sơ lược tác hại, nguy cơ bị hại trên Internet và biện pháp phòng ngừa. Trình bày tầm quan trọng của an toàn thông tin cá nhân; nhận diện thông điệp lừa đảo.", ["4.1.TC1a", "4.2.TC1a"]),
    ("bai10", "Chủ đề 5. Ứng dụng tin học", "Bài 10. Sơ đồ tư duy", 2, "Sắp xếp logic và trình bày ý tưởng dưới dạng sơ đồ tư duy. Nêu ưu điểm của sơ đồ tư duy và tạo được sơ đồ tư duy bằng phần mềm.", ["3.1.TC1a"]),
    ("bai11", "Chủ đề 5. Ứng dụng tin học", "Bài 11. Định dạng văn bản", 2, "Nêu được tác dụng của công cụ định dạng đoạn văn bản, căn lề, trình bày trang và in văn bản.", ["3.1.TC1a", "3.2.TC1a"]),
    ("bai12", "Chủ đề 5. Ứng dụng tin học", "Bài 12. Trình bày thông tin ở dạng bảng", 2, "Nêu ưu điểm của trình bày thông tin dạng bảng. Tạo bảng, thêm/xóa hàng cột, gộp/tách ô và định dạng bảng.", ["3.1.TC1a", "3.2.TC1a"]),
    ("bai13", "Chủ đề 5. Ứng dụng tin học", "Bài 13. Thực hành: Tìm kiếm và thay thế", 1, "Sử dụng được công cụ tìm kiếm và thay thế trong phần mềm soạn thảo văn bản.", ["3.1.TC1a"]),
    ("bai14", "Chủ đề 5. Ứng dụng tin học", "Bài 14. Thực hành tổng hợp: Hoàn thiện Sổ lưu niệm", 2, "Thực hành tổng hợp định dạng văn bản, chèn ảnh, bảng và hoàn thiện sản phẩm Sổ lưu niệm.", ["3.1.TC1a", "3.2.TC1a"]),
    ("bai15", "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính", "Bài 15. Thuật toán", 2, "Diễn tả được sơ lược khái niệm thuật toán; mô tả thuật toán đơn giản bằng liệt kê các bước hoặc sơ đồ khối.", ["3.4.TC1a"]),
    ("bai16", "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính", "Bài 16. Các cấu trúc điều khiển", 2, "Biết được chương trình là mô tả thuật toán để máy tính hiểu; nhận biết cấu trúc tuần tự, rẽ nhánh và lặp.", ["3.4.TC1a"]),
    ("bai17", "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính", "Bài 17. Chương trình máy tính", 2, "Mô tả được thuật toán đơn giản có cấu trúc tuần tự, rẽ nhánh, lặp và viết chương trình trực quan (Scratch).", ["3.4.TC1a"]),
]
for sp in g6_specs:
    all_lessons.append(mk_lesson(6, *sp))

# --- GRADE 7 (TC1, from THCS Table 4) ---
all_lessons.extend(dump_doc_table(thcs_tables, 4, 7, "TC1", 2))

# --- GRADE 8 (TC2, from THCS Table 37 + elective branch 8b–11b Chỉnh sửa ảnh) ---
all_lessons.extend(dump_doc_table(thcs_tables, 37, 8, "TC2", 2))
g8_branch_b = [
    ("bai8b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Chỉnh sửa ảnh)", "Bài 8b. Phần mềm chỉnh sửa ảnh (tự chọn)", 2, "Thực hiện được một số thao tác cơ bản trên phần mềm chỉnh sửa ảnh: mở, cắt, xoay, thay đổi kích thước và xuất ảnh.", ["3.1.TC2a", "3.2.TC2a"]),
    ("bai9b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Chỉnh sửa ảnh)", "Bài 9b. Thay đổi khung hình, kích thước ảnh (tự chọn)", 1, "Thay đổi được kích thước, độ phân giải và cắt xén khung hình ảnh phù hợp mục đích sử dụng.", ["3.1.TC2a", "3.2.TC2a"]),
    ("bai10b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Chỉnh sửa ảnh)", "Bài 10b. Thêm văn bản, tạo hiệu ứng cho ảnh (tự chọn)", 2, "Thêm được văn bản, sử dụng lớp ảnh (layer) và áp dụng bộ lọc/hiệu ứng chỉnh sửa màu sắc cho ảnh.", ["3.1.TC2b", "3.2.TC2a"]),
    ("bai11b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Chỉnh sửa ảnh)", "Bài 11b. Thực hành tổng hợp: Tạo tấm thiệp / ảnh ghép (tự chọn)", 2, "Vận dụng tổng hợp kĩ năng chỉnh sửa ảnh tạo sản phẩm số hoàn chỉnh (tấm thiệp, áp phích nhỏ).", ["3.1.TC2b", "3.2.TC2a", "5.3.TC2a"]),
]
for sp in g8_branch_b:
    all_lessons.append(mk_lesson(8, *sp))

# --- GRADE 9 (TC2, from THCS Table 39 + elective branch 9b–13b Làm video) ---
all_lessons.extend(dump_doc_table(thcs_tables, 39, 9, "TC2", 2))
g9_branch_b = [
    ("bai9b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Làm video)", "Bài 9b. Các chức năng chính của phần mềm làm video (tự chọn)", 2, "Nêu được chức năng chính của phần mềm làm video; nhập tư liệu ảnh, âm thanh, video vào dự án.", ["3.1.TC2a", "5.2.TC2b"]),
    ("bai10b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Làm video)", "Bài 10b. Chuẩn bị dữ liệu và dựng video (tự chọn)", 1, "Sắp xếp tư liệu theo kịch bản trên thanh thời gian (timeline) và cắt ghép phân cảnh hợp lí.", ["3.1.TC2a", "3.2.TC2a"]),
    ("bai11b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Làm video)", "Bài 11b. Thực hành biên tập video (tự chọn)", 2, "Thêm hiệu ứng chuyển cảnh, phụ đề, âm thanh nền và căn chỉnh thời lượng video.", ["3.1.TC2b", "3.2.TC2a"]),
    ("bai12b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Làm video)", "Bài 12b. Hoàn thiện video (tự chọn)", 1, "Kiểm thử, tinh chỉnh và xuất bản video ở định dạng phổ biến phục vụ chia sẻ.", ["3.1.TC2b", "3.2.TC2a", "5.3.TC2a"]),
    ("bai13b", "Chủ đề 4. Ứng dụng tin học (Nhánh b: Làm video)", "Bài 13b. Thực hành tổng hợp: Dự án làm video giới thiệu (tự chọn)", 2, "Tạo hoàn chỉnh sản phẩm video phục vụ học tập/truyền thông tuân thủ bản quyền tư liệu số.", ["3.2.TC2a", "3.3.TC2a", "5.3.TC2a"]),
]
for sp in g9_branch_b:
    all_lessons.append(mk_lesson(9, *sp))

# --- GRADE 10 (NC1, from THPT Table 3 + CS Bài 3–6 + 6 Chuyên đề 10) ---
all_lessons.extend(dump_doc_table(thpt_tables, 3, 10, "NC1", 2))
g10_extra = [
    ("bai3", "Chủ đề 1. Máy tính và xã hội tri thức (CS)", "Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản", 2, "Giải thích được sơ lược việc số hoá văn bản và chức năng của bảng mã chuẩn quốc tế (ASCII, Unicode).", ["1.3.NC1a"], "CS"),
    ("bai4", "Chủ đề 1. Máy tính và xã hội tri thức (CS)", "Bài 4. Hệ nhị phân và dữ liệu số nguyên", 2, "Giải thích được ứng dụng của hệ nhị phân trong tin học; chuyển đổi được giữa hệ thập phân và hệ nhị phân, thực hiện phép cộng/nhân nhị phân.", ["1.3.NC1a"], "CS"),
    ("bai5", "Chủ đề 1. Máy tính và xã hội tri thức (CS)", "Bài 5. Dữ liệu lôgic", 2, "Thực hiện được các phép toán lôgic cơ bản AND, OR, NOT và giải thích vai trò của dữ liệu lôgic.", ["1.3.NC1a"], "CS"),
    ("bai6", "Chủ đề 1. Máy tính và xã hội tri thức (CS)", "Bài 6. Dữ liệu âm thanh và hình ảnh", 2, "Giải thích được sơ lược việc số hoá âm thanh (lấy mẫu) và số hoá hình ảnh (điểm ảnh, hệ màu RGB).", ["1.3.NC1a"], "CS"),
    # 6 Chuyên đề học tập 10 (35 tiết)
    ("cd-ict-10-1", "Chuyên đề học tập 10 – ICT (35 tiết)", "Chuyên đề 10.1 (ICT). Thực hành làm việc với các tệp văn bản (10 tiết)", 10, "Sử dụng thành thạo kĩ năng nâng cao của phần mềm soạn thảo (mục lục tự động, trộn thư, trích dẫn, định dạng theo mẫu) hoàn thiện văn bản dài.", ["3.1.NC1a", "3.2.NC1a"], "CD"),
    ("cd-ict-10-2", "Chuyên đề học tập 10 – ICT (35 tiết)", "Chuyên đề 10.2 (ICT). Thực hành sử dụng phần mềm trình chiếu (10 tiết)", 10, "Thiết kế bài trình chiếu chuyên nghiệp (Slide Master, liên kết, đa phương tiện, hiệu ứng hợp lí) phục vụ thuyết trình.", ["3.1.NC1a", "3.2.NC1a", "2.2.NC1a"], "CD"),
    ("cd-ict-10-3", "Chuyên đề học tập 10 – ICT (35 tiết)", "Chuyên đề 10.3 (ICT). Thực hành sử dụng phần mềm bảng tính (15 tiết)", 15, "Vận dụng hàm điều kiện, tra cứu, lọc/tổng hợp dữ liệu và biểu đồ trên bảng tính giải quyết bài toán quản lí thực tiễn.", ["1.3.NC1a", "5.2.NC1a", "5.3.NC1a"], "CD"),
    ("cd-cs-10-1", "Chuyên đề học tập 10 – CS (35 tiết)", "Chuyên đề 10.1 (CS). Tìm hiểu các bộ phận của robot giáo dục (10 tiết)", 10, "Nhận biết cấu tạo, chức năng của bộ điều khiển, cảm biến, cơ cấu chấp hành và nguồn năng lượng của robot giáo dục.", ["5.1.NC1a", "5.2.NC1a"], "CD"),
    ("cd-cs-10-2", "Chuyên đề học tập 10 – CS (35 tiết)", "Chuyên đề 10.2 (CS). Kết nối robot giáo dục với máy tính (10 tiết)", 10, "Lắp ráp mô hình cơ bản, kết nối robot giáo dục với máy tính và kiểm tra tín hiệu cảm biến/động cơ.", ["5.1.NC1a"], "CD"),
    ("cd-cs-10-3", "Chuyên đề học tập 10 – CS (35 tiết)", "Chuyên đề 10.3 (CS). Lập trình điều khiển robot giáo dục (15 tiết)", 15, "Viết, nạp và hiệu chỉnh chương trình điều khiển robot thực hiện nhiệm vụ dò đường/tránh vật cản theo tín hiệu cảm biến.", ["3.4.NC1a", "5.3.NC1a"], "CD"),
]
for sp in g10_extra:
    all_lessons.append(mk_lesson(10, *sp))

# --- GRADE 11 (NC1, 31 KNTT lessons + CS branch + 6 Chuyên đề 11) ---
g11_specs = [
    ("bai1", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 1. Hệ điều hành", 2, "Trình bày sơ lược lịch sử phát triển hệ điều hành cho PC (thương mại và nguồn mở) và thiết bị di động; vai trò của hệ điều hành.", ["5.1.NC1a"], "core"),
    ("bai2", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 2. Thực hành sử dụng hệ điều hành", 2, "Sử dụng được một số chức năng cơ bản của hệ điều hành PC và tiện ích trên thiết bị di động.", ["5.1.NC1a"], "core"),
    ("bai3", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet", 2, "Trình bày khái niệm bản quyền phần mềm, giấy phép công cộng (GNU GPL), phần mềm miễn phí; so sánh phần mềm nguồn mở với thương mại.", ["3.3.NC1a", "5.2.NC1a"], "core"),
    ("bai4", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 4. Bên trong máy tính", 2, "Nhận biết chức năng CPU, RAM, ROM, bộ nhớ ngoài và sơ đồ mạch logic AND, OR, NOT.", ["5.1.NC1a"], "core"),
    ("bai5", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 5. Kết nối máy tính với các thiết bị số", 2, "Đọc hiểu thông số kĩ thuật cơ bản của máy tính/thiết bị ngoại vi; kết nối máy tính với thiết bị số thông dụng.", ["5.1.NC1a", "5.2.NC1a"], "core"),
    ("bai6", "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet", 2, "Sử dụng công cụ lưu trữ trực tuyến (Google Drive, OneDrive) tải lên, tổ chức và chia sẻ tệp an toàn.", ["1.3.NC1a", "2.2.NC1a"], "core"),
    ("bai7", "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "Bài 7. Thực hành tìm kiếm thông tin trên Internet", 2, "Sử dụng máy tìm kiếm nâng cao (toán tử tìm kiếm, giọng nói/hình ảnh) lọc kết quả hiệu quả.", ["1.1.NC1a", "1.1.NC1b"], "core"),
    ("bai8", "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội", 2, "Sử dụng thành thạo tính năng phân loại, đánh dấu email và thiết lập quyền riêng tư trên mạng xã hội.", ["2.1.NC1a", "2.2.NC1b", "4.2.NC1a"], "core"),
    ("bai9", "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số", "Bài 9. Giao tiếp an toàn trên Internet", 2, "Nêu một số dạng lừa đảo phổ biến trên mạng và biện pháp phòng tránh. Giao tiếp văn hoá, tôn trọng người khác và tuân thủ pháp luật.", ["2.5.NC1a", "4.1.NC1b", "4.2.NC1a", "4.3.NC1a"], "core"),
    ("bai10", "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", "Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí", 2, "Nhận biết nhu cầu lưu trữ, cập nhật và khai thác dữ liệu phục vụ bài toán quản lí thực tế.", ["1.3.NC1a"], "core"),
    ("bai11", "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", "Bài 11. Cơ sở dữ liệu", 2, "Nêu khái niệm cơ sở dữ liệu (CSDL) và các thuộc tính cơ bản của CSDL.", ["1.3.NC1a"], "core"),
    ("bai12", "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", "Bài 12. Hệ quản trị CSDL và hệ CSDL", 2, "Trình bày khái niệm hệ quản trị CSDL, hệ CSDL và chức năng cơ bản của hệ QTCSDL.", ["1.3.NC1a"], "core"),
    ("bai13", "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", "Bài 13. Cơ sở dữ liệu quan hệ", 2, "Giải thích khái niệm bảng, bản ghi, trường, khoá chính, khoá ngoài và liên kết giữa các bảng.", ["1.3.NC1a"], "core"),
    ("bai14", "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", "Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc", 2, "Trình bày nhóm câu lệnh DDL, DML, DCL và viết câu lệnh SELECT, INSERT, UPDATE, DELETE cơ bản.", ["1.3.NC1a", "3.4.NC1a"], "core"),
    ("bai15", "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu", "Bài 15. Bảo mật và an toàn cơ sở dữ liệu", 2, "Nêu tầm quan trọng và biện pháp bảo mật, phân quyền, sao lưu dữ liệu trong hệ CSDL.", ["4.1.NC1b", "4.2.NC1a"], "core"),
    ("bai16", "Chủ đề 5. Hướng nghiệp với tin học", "Bài 16. Công việc quản trị cơ sở dữ liệu", 2, "Trình bày công việc chính, yêu cầu kĩ năng và nhu cầu nhân lực nghề Quản trị cơ sở dữ liệu.", ["5.4.NC1a"], "core"),
    ("bai17", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 17. Quản trị cơ sở dữ liệu trên máy tính", 2, "Làm quen hệ QTCSDL (HeidiSQL / MySQL / Access) và khởi tạo môi trường làm việc.", ["1.3.NC1a", "5.2.NC1a"], "ICT"),
    ("bai18", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 18. Thực hành xác định cấu trúc bảng và các trường khóa", 2, "Xác định cấu trúc bảng, kiểu dữ liệu, khoá chính và khoá chống trùng lặp.", ["1.3.NC1a"], "ICT"),
    ("bai19", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 19. Thực hành tạo lập CSDL và các bảng", 2, "Tạo lập CSDL mới và các bảng dữ liệu với khoá chính bằng phần mềm quản trị CSDL.", ["1.3.NC1a"], "ICT"),
    ("bai20", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 20. Thực hành tạo lập các bảng có khóa ngoài", 2, "Thiết lập trường khoá ngoài và ràng buộc liên kết giữa các bảng.", ["1.3.NC1a"], "ICT"),
    ("bai21", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 21. Thực hành cập nhật và truy vấn các bảng dữ liệu", 2, "Thực hiện thêm, sửa, xóa bản ghi và truy vấn dữ liệu trên một bảng.", ["1.3.NC1a", "3.4.NC1a"], "ICT"),
    ("bai22", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu", 2, "Cập nhật dữ liệu trên bảng có khoá ngoài đảm bảo toàn vẹn tham chiếu.", ["1.3.NC1a"], "ICT"),
    ("bai23", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng", 2, "Thực hiện truy vấn kết nối (JOIN) nhiều bảng trích xuất thông tin tổng hợp.", ["1.3.NC1a", "3.4.NC1a"], "ICT"),
    ("bai24", "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)", "Bài 24. Thực hành sao lưu dữ liệu", 2, "Thực hiện sao lưu (backup) và phục hồi (restore) cơ sở dữ liệu an toàn.", ["4.1.NC1b"], "ICT"),
    ("bai25", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 25. Phần mềm chỉnh sửa ảnh", 2, "Sử dụng chức năng cơ bản của phần mềm chỉnh sửa ảnh (GIMP): cắt, xoay, thay đổi kích thước ảnh.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai26", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn", 2, "Sử dụng công cụ chỉnh độ sáng/tương phản/màu sắc và tạo vùng chọn đối tượng.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai27", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 27. Công cụ vẽ và một số ứng dụng", 2, "Sử dụng công cụ vẽ, tẩy, nhân bản và lớp ảnh (layer) chỉnh sửa chi tiết ảnh.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai28", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 28. Tạo ảnh động", 2, "Tạo được ảnh động (GIF) từ nhiều khung hình và lớp ảnh.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai29", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 29. Khám phá phần mềm làm phim", 2, "Làm quen giao diện, nhập tư liệu ảnh/video/âm thanh và sắp xếp trên thanh thời gian.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai30", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 30. Biên tập phim", 2, "Cắt ghép đoạn phim, thêm hiệu ứng chuyển cảnh, chữ phụ đề và lồng âm thanh.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai31", "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)", "Bài 31. Thực hành tạo phim hoạt hình", 2, "Hoàn thiện và xuất bản đoạn phim ngắn/phim hoạt hình đáp ứng yêu cầu thực tiễn.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    # CS Branch Grade 11
    ("cs-f1", "Chủ đề F (CS). Kĩ thuật lập trình & thuật toán", "Bài 17–24 (CS). Mảng 1–2 chiều, tìm kiếm & sắp xếp cơ bản", 2, "Cài đặt và phân tích thuật toán tìm kiếm tuần tự, tìm kiếm nhị phân, sắp xếp chèn/chọn/nổi bọt.", ["3.4.NC1a"], "CS"),
    ("cs-f2", "Chủ đề F (CS). Kĩ thuật lập trình & thuật toán", "Bài 25–31 (CS). Đánh giá độ phức tạp, kiểm thử & thiết kế mô-đun", 2, "Đánh giá được độ phức tạp thời gian cơ bản (O(n), O(n^2), O(log n)) và thiết kế chương trình theo mô-đun/thư viện.", ["3.4.NC1a", "5.3.NC1a"], "CS"),
    # 6 Chuyên đề học tập 11 (35 tiết)
    ("cd-ict-11-1", "Chuyên đề học tập 11 – ICT (35 tiết)", "Chuyên đề 11.1 (ICT). Thực hành sử dụng phần mềm vẽ trang trí (10 tiết)", 10, "Thiết kế họa tiết, logo, bố cục trang trí sáng tạo bằng phần mềm đồ họa vectơ.", ["3.1.NC1a", "3.2.NC1a"], "CD"),
    ("cd-ict-11-2", "Chuyên đề học tập 11 – ICT (35 tiết)", "Chuyên đề 11.2 (ICT). Thực hành sử dụng phần mềm làm phim hoạt hình (10 tiết)", 10, "Xây dựng kịch bản, nhân vật, chuyển động và lồng tiếng hoàn thiện phim hoạt hình ngắn.", ["3.1.NC1a", "3.2.NC1a"], "CD"),
    ("cd-ict-11-3", "Chuyên đề học tập 11 – ICT (35 tiết)", "Chuyên đề 11.3 (ICT). Thực hành sử dụng phần mềm chỉnh sửa ảnh (15 tiết)", 15, "Xử lí ảnh nâng cao (mặt nạ, lớp ảnh, phục chế, ghép ảnh nghệ thuật) cho sản phẩm thực tiễn.", ["3.1.NC1a", "3.2.NC1a", "5.3.NC1a"], "CD"),
    ("cd-cs-11-1", "Chuyên đề học tập 11 – CS (35 tiết)", "Chuyên đề 11.1 (CS). Thực hành thiết kế thuật toán theo kĩ thuật Đệ quy (10 tiết)", 10, "Thiết kế, cài đặt và phân tích các bài toán giải bằng đệ quy (giai thừa, Fibonacci, Tháp Hà Nội, quay lui cơ bản).", ["3.4.NC1a"], "CD"),
    ("cd-cs-11-2", "Chuyên đề học tập 11 – CS (35 tiết)", "Chuyên đề 11.2 (CS). Thực hành thiết kế thuật toán theo kĩ thuật Chia để trị (10 tiết)", 10, "Cài đặt và phân tích thuật toán chia để trị (tìm kiếm nhị phân, sắp xếp trộn Merge Sort, Quick Sort).", ["3.4.NC1a"], "CD"),
    ("cd-cs-11-3", "Chuyên đề học tập 11 – CS (35 tiết)", "Chuyên đề 11.3 (CS). Thực hành thiết kế thuật toán theo kĩ thuật Duyệt (15 tiết)", 15, "Vận dụng kĩ thuật duyệt (duyệt toàn bộ, nhánh cận cơ bản) giải bài toán tối ưu tổ hợp trên máy tính.", ["3.4.NC1a", "5.3.NC1a"], "CD"),
]
for sp in g11_specs:
    all_lessons.append(mk_lesson(11, *sp))

# --- GRADE 12 (NC1, 30 KNTT lessons ICT + CS + 6 Chuyên đề 12) ---
g12_specs = [
    ("bai1", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 1. Làm quen với Trí tuệ nhân tạo", 2, "Giải thích sơ lược khái niệm Trí tuệ nhân tạo (AI), các đặc trưng cơ bản của AI và nêu ví dụ minh hoạ.", ["6.1.NC1a"], "core"),
    ("bai2", "Chủ đề 1. Máy tính và xã hội tri thức", "Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống", 2, "Chỉ ra một số lĩnh vực ứng dụng AI và nêu cảnh báo về rủi ro, đạo đức, pháp lí của sự phát triển AI.", ["6.2.NC1c", "4.3.NC1b"], "core"),
    ("bai3", "Chủ đề 2. Mạng máy tính và Internet", "Bài 3. Một số thiết bị mạng thông dụng", 2, "Nêu chức năng chính của Hub, Switch, Router, Modem, Access Point và kết nối thiết bị vào mạng.", ["5.1.NC1a"], "core"),
    ("bai4", "Chủ đề 2. Mạng máy tính và Internet", "Bài 4. Giao thức mạng", 2, "Mô tả sơ lược vai trò và chức năng của giao thức mạng và giao thức TCP/IP.", ["5.1.NC1a"], "core"),
    ("bai5", "Chủ đề 2. Mạng máy tính và Internet", "Bài 5. Thực hành chia sẻ tài nguyên trên mạng", 2, "Thực hành kết nối thiết bị số vào mạng và chia sẻ tệp, thư mục, máy in trong mạng cục bộ an toàn.", ["2.2.NC1a", "5.1.NC1a"], "core"),
    ("bai6", "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số", "Bài 6. Giao tiếp và ứng xử trong không gian mạng", 2, "Phân tích ưu, nhược điểm của giao tiếp trong thế giới ảo và thể hiện tính nhân văn khi tham gia không gian mạng.", ["2.5.NC1a", "4.3.NC1a", "4.3.NC1b"], "core"),
    ("bai7", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 7. HTML và cấu trúc trang web", 2, "Giải thích cấu trúc cơ bản của văn bản HTML và sử dụng các thẻ cơ bản tạo trang web đơn giản.", ["3.4.NC1a"], "core"),
    ("bai8", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 8. Định dạng văn bản", 2, "Sử dụng các thẻ HTML định dạng tiêu đề, đoạn văn, in đậm, in nghiêng, chỉ số trên/dưới.", ["3.4.NC1a"], "core"),
    ("bai9", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 9. Tạo danh sách, bảng", 2, "Tạo danh sách có thứ tự, không có thứ tự và bảng dữ liệu bằng HTML.", ["3.4.NC1a"], "core"),
    ("bai10", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 10. Tạo liên kết", 2, "Tạo siêu liên kết ngoài, liên kết nội bộ và liên kết tới vị trí cụ thể trên trang web.", ["3.4.NC1a"], "core"),
    ("bai11", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web", 2, "Chèn ảnh, âm thanh, video và iframe vào trang web bằng HTML.", ["3.1.NC1a", "3.4.NC1a"], "core"),
    ("bai12", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 12. Tạo biểu mẫu", 2, "Tạo biểu mẫu (form) thu thập thông tin người dùng với input, checkbox, radio, button.", ["3.4.NC1a"], "core"),
    ("bai13", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 13. Khái niệm, vai trò của CSS", 2, "Giải thích vai trò của CSS trong định dạng trang web và các cách áp dụng inline, internal, external.", ["3.4.NC1a"], "core"),
    ("bai14", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 14. Định dạng văn bản bằng CSS", 2, "Sử dụng thuộc tính CSS định dạng phông chữ, cỡ chữ, kiểu chữ và căn lề văn bản.", ["3.4.NC1a"], "core"),
    ("bai15", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 15. Tạo màu cho chữ và nền", 2, "Thiết lập màu chữ, màu nền và hiểu quy tắc kế thừa trong CSS.", ["3.4.NC1a"], "core"),
    ("bai16", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 16. Định dạng khung", 2, "Mô tả mô hình hộp (box model) và định dạng đường viền, lề (margin), vùng đệm (padding).", ["3.4.NC1a"], "core"),
    ("bai17", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 17. Các mức ưu tiên của bộ chọn", 2, "Sử dụng bộ chọn lớp (class), định danh (id), lớp giả và xác định thứ tự ưu tiên CSS.", ["3.4.NC1a"], "core"),
    ("bai18", "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)", "Bài 18. Thực hành tổng hợp thiết kế trang web", 3, "Vận dụng HTML và CSS hoàn thiện sản phẩm trang web báo tường/giới thiệu câu lạc bộ.", ["3.1.NC1a", "3.4.NC1a", "5.3.NC1a"], "core"),
    ("bai19", "Chủ đề 5. Hướng nghiệp với tin học", "Bài 19. Dịch vụ sửa chữa và bảo trì máy tính", 2, "Trình bày công việc chính, yêu cầu kĩ năng và ngành đào tạo nghề sửa chữa, bảo trì máy tính.", ["5.4.NC1a"], "core"),
    ("bai20", "Chủ đề 5. Hướng nghiệp với tin học", "Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin", 2, "Trình bày công việc đặc thù của quản trị mạng, bảo mật hệ thống thông tin và quản trị hệ thống.", ["5.4.NC1a"], "core"),
    ("bai21", "Chủ đề 5. Hướng nghiệp với tin học", "Bài 21. Hội thảo hướng nghiệp", 2, "Tìm kiếm, trao đổi và trình bày thông tin hướng nghiệp về các ngành nghề ứng dụng Tin học.", ["2.2.NC1a", "5.4.NC1a"], "core"),
    # ICT Branch Grade 12
    ("bai22-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 22 (ICT). Thực hành kết nối các thiết bị số", 2, "Thực hành kết nối máy tính với tivi thông minh, thiết bị di động, thiết bị đeo/IoT.", ["5.1.NC1a"], "ICT"),
    ("bai23-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 23 (ICT). Chuẩn bị xây dựng trang web", 2, "Lập dàn ý cấu trúc trang web, chuẩn bị tư liệu và khởi tạo trang trên phần mềm tạo web.", ["3.1.NC1a"], "ICT"),
    ("bai24-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 24 (ICT). Xây dựng phần đầu trang web", 2, "Thiết kế phần đầu trang (header), biểu trưng, tên trang và ảnh nền phù hợp.", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai25-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 25 (ICT). Xây dựng phần thân và chân trang web", 2, "Bố cục phần thân trang (văn bản, ảnh, video) và thông tin chân trang (footer).", ["3.1.NC1a", "3.2.NC1a"], "ICT"),
    ("bai26-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 26 (ICT). Liên kết và thanh điều hướng", 2, "Tạo trang con, thanh điều hướng và liên kết giữa các trang trong website.", ["3.1.NC1a"], "ICT"),
    ("bai27-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 27 (ICT). Biểu mẫu trên trang web", 2, "Nhúng biểu mẫu khảo sát/đăng kí (Google Forms) vào trang web.", ["3.1.NC1a"], "ICT"),
    ("bai28-ict", "Chủ đề 6–7 (ICT). Kết nối thiết bị số & Tạo trang web", "Bài 28 (ICT). Thực hành tổng hợp tạo trang web", 2, "Hoàn thiện, kiểm thử và xuất bản website cá nhân/câu lạc bộ.", ["3.1.NC1a", "3.2.NC1a", "5.3.NC1a"], "ICT"),
    # CS Branch Grade 12
    ("bai22-cs", "Chủ đề 6 (CS). Mạng máy tính và Internet", "Bài 22–24 (CS). Thiết bị mạng, đường truyền & sơ bộ thiết kế mạng", 2, "Phân tích thiết bị mạng, đường truyền và phác thảo sơ đồ thiết kế mạng LAN cho trường học/tổ chức.", ["5.1.NC1a", "5.2.NC1a"], "CS"),
    ("bai25-cs", "Chủ đề 7 (CS). Học máy, Khoa học dữ liệu & Mô phỏng", "Bài 25–28 (CS). Học máy & Khoa học dữ liệu", 2, "Giải thích khái niệm Học máy (có giám sát/không giám sát), Khoa học dữ liệu và vai trò máy tính trong trích rút tri thức.", ["1.3.NC1a", "6.2.NC1c"], "CS"),
    ("bai29-cs", "Chủ đề 7 (CS). Học máy, Khoa học dữ liệu & Mô phỏng", "Bài 29–30 (CS). Mô phỏng trong giải quyết vấn đề & giáo dục", 2, "Giải thích vai trò phần mềm mô phỏng trong nghiên cứu khoa học và giáo dục, nêu ví dụ minh hoạ.", ["5.2.NC1a", "5.3.NC1a"], "CS"),
    # 6 Chuyên đề học tập 12 (35 tiết)
    ("cd-ict-12-1", "Chuyên đề học tập 12 – ICT (35 tiết)", "Chuyên đề 12.1 (ICT). Thực hành sử dụng phần mềm quản lí dự án (10 tiết)", 10, "Lập kế hoạch dự án, phân rã công việc, xác định tiến độ/tài nguyên bằng phần mềm quản lí dự án (GanttProject / Trello).", ["2.4.NC1a", "5.2.NC1a"], "CD"),
    ("cd-ict-12-2", "Chuyên đề học tập 12 – ICT (35 tiết)", "Chuyên đề 12.2 (ICT). Thực hành bảo vệ dữ liệu, cài đặt và gỡ bỏ phần mềm (10 tiết)", 10, "Thực hiện sao lưu, mã hóa/bảo vệ dữ liệu, cài đặt và gỡ bỏ phần mềm an toàn, xử lí sự cố hệ thống.", ["4.1.NC1b", "4.2.NC1a", "5.1.NC1a"], "CD"),
    ("cd-ict-12-3", "Chuyên đề học tập 12 – ICT (35 tiết)", "Chuyên đề 12.3 (ICT). Thực hành phân tích dữ liệu với phần mềm bảng tính (15 tiết)", 15, "Sử dụng PivotTable, hàm thống kê/dự báo và trực quan hóa dữ liệu trên bảng tính hỗ trợ ra quyết định.", ["1.3.NC1a", "5.2.NC1a", "5.3.NC1a"], "CD"),
    ("cd-cs-12-1", "Chuyên đề học tập 12 – CS (35 tiết)", "Chuyên đề 12.1 (CS). Thực hành thiết kế thuật toán với kiểu dữ liệu tuyến tính (10 tiết)", 10, "Cài đặt và vận dụng danh sách liên kết, ngăn xếp (Stack), hàng đợi (Queue) giải bài toán thực tiễn.", ["3.4.NC1a"], "CD"),
    ("cd-cs-12-2", "Chuyên đề học tập 12 – CS (35 tiết)", "Chuyên đề 12.2 (CS). Thực hành thiết kế thuật toán trên Cây tìm kiếm nhị phân (10 tiết)", 10, "Biểu diễn, duyệt (tiền tự, trung tự, hậu tự), tìm kiếm và chèn nút trên cây tìm kiếm nhị phân (BST).", ["3.4.NC1a"], "CD"),
    ("cd-cs-12-3", "Chuyên đề học tập 12 – CS (35 tiết)", "Chuyên đề 12.3 (CS). Thực hành thiết kế thuật toán theo kĩ thuật Duyệt đồ thị (15 tiết)", 15, "Biểu diễn đồ thị và cài đặt thuật toán BFS, DFS, tìm đường đi ngắn nhất cơ bản.", ["3.4.NC1a", "5.3.NC1a"], "CD"),
]
for sp in g12_specs:
    all_lessons.append(mk_lesson(12, *sp))

with open(os.path.join(DATA_DIR, 'lessons-6-12.js'), 'w', encoding='utf-8') as f:
    f.write("// Kho bài học chuẩn CT GDPT 2018 môn Tin học (Lớp 6–12 + nhánh tự chọn 8a/8b, 9a/9b + 18 Chuyên đề học tập 10–12)\n")
    f.write("window.LESSONS_6_12 = ")
    json.dump(all_lessons, f, ensure_ascii=False, indent=2)
    f.write(";\n")

by_g = {}
for l in all_lessons:
    by_g[l["grade"]] = by_g.get(l["grade"], 0) + 1
print(f"Wrote data/lessons-6-12.js ({len(all_lessons)} total lessons & chuyên đề): {by_g}")
