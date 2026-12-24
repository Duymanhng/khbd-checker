// Tự động trích xuất từ CT GDPT 2018 môn Tin học, SGK Kết nối tri thức với cuộc sống (6–12) & tài liệu NLS TT 02/2025 – CV 3456
const GRADE_PROFILES = {
  "6": {
    "label": "Tin học 6 (THCS)",
    "level": "TC1",
    "levelLabel": "TC1 – Trung cấp 1 (Lớp 6–7 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 1,
    "defaultLesson": "gen6",
    "lessons": [
      {
        "id": "gen6",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 6",
        "topic": "Tất cả các chủ đề – Tin học 6 (KNTT – CT GDPT 2018)",
        "periods": 1,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 6 KNTT."
      },
      {
        "id": "g6_b1",
        "num": "1",
        "name": "Bài 1. Thông tin và dữ liệu",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Phân biệt được thông tin với vật mang tin. Nhận biết sự khác nhau giữa thông tin và dữ liệu. Nêu được ví dụ minh hoạ tầm quan trọng của thông tin",
            "kws": [
              "phân",
              "biệt",
              "tin",
              "vật"
            ],
            "short": "Phân biệt được thông tin với vật mang tin. Nhận biết sự khác nhau giữa thông tin và d..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 1. Thông tin và dữ liệu trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 1. Thông tin và dữ liệu (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b2",
        "num": "2",
        "name": "Bài 2. Xử lí thông tin",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được các bước cơ bản trong xử lí thông tin (thu nhận, lưu trữ, xử lí, truyền). Giải thích được máy tính là công cụ hiệu quả để xử lí thông tin",
            "kws": [
              "bước",
              "tin",
              "thu",
              "lưu"
            ],
            "short": "Nêu được các bước cơ bản trong xử lí thông tin (thu nhận, lưu trữ, xử lí, truyền). Gi..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Xử lí thông tin trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Xử lí thông tin (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b3",
        "num": "3",
        "name": "Bài 3. Thông tin trong máy tính",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích được biểu diễn thông tin bằng dãy bit (0 và 1). Biết bit là đơn vị nhỏ nhất; nêu tên và quy đổi gần đúng Byte, KB, MB, GB",
            "kws": [
              "biểu",
              "diễn",
              "tin",
              "dãy"
            ],
            "short": "Giải thích được biểu diễn thông tin bằng dãy bit (0 và 1). Biết bit là đơn vị nhỏ nhấ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 3. Thông tin trong máy tính trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 3. Thông tin trong máy tính (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b4",
        "num": "4",
        "name": "Bài 4. Mạng máy tính",
        "topic": "Chủ đề 2. Mạng máy tính và Internet",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được khái niệm, lợi ích và thành phần chủ yếu của mạng máy tính (máy tính, thiết bị kết nối, cáp nối, Switch, Access Point). Nêu ví dụ mạng không dây tiện dụng hơn mạng có dây",
            "kws": [
              "khái",
              "niệm",
              "lợi",
              "ích"
            ],
            "short": "Nêu được khái niệm, lợi ích và thành phần chủ yếu của mạng máy tính (máy tính, thiết ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 4. Mạng máy tính trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 4. Mạng máy tính (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b5",
        "num": "5",
        "name": "Bài 5. Internet",
        "topic": "Chủ đề 2. Mạng máy tính và Internet",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.TC1a",
          "2.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Giới thiệu tóm tắt được các đặc điểm và ích lợi chính của Internet",
            "kws": [
              "giới",
              "thiệu",
              "tóm",
              "tắt"
            ],
            "short": "Giới thiệu tóm tắt được các đặc điểm và ích lợi chính của Internet"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 5. Internet trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 5. Internet (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b6",
        "num": "6",
        "name": "Bài 6. Mạng thông tin toàn cầu",
        "topic": "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC1a",
          "1.1.TC1b"
        ],
        "yccd": [
          {
            "text": "Trình bày sơ lược khái niệm WWW, website, địa chỉ website, trình duyệt. Xem và khai thác thông tin trên trang web thông dụng",
            "kws": [
              "khái",
              "niệm",
              "www",
              "website"
            ],
            "short": "Trình bày sơ lược khái niệm WWW, website, địa chỉ website, trình duyệt. Xem và khai t..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 6. Mạng thông tin toàn cầu trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 6. Mạng thông tin toàn cầu (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b7",
        "num": "7",
        "name": "Bài 7. Tìm kiếm thông tin trên Internet",
        "topic": "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC1a",
          "1.1.TC1b"
        ],
        "yccd": [
          {
            "text": "Nêu được công dụng của máy tìm kiếm. Xác định được từ khoá ứng với mục đích tìm kiếm cho trước",
            "kws": [
              "công",
              "máy",
              "tìm",
              "kiếm"
            ],
            "short": "Nêu được công dụng của máy tìm kiếm. Xác định được từ khoá ứng với mục đích tìm kiếm ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7. Tìm kiếm thông tin trên Internet trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7. Tìm kiếm thông tin trên Internet (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b8",
        "num": "8",
        "name": "Bài 8. Thư điện tử",
        "topic": "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.TC1a",
          "2.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Nêu ưu, nhược điểm của thư điện tử. Biết cách đăng kí, đăng nhập, soạn, gửi email và thoát tài khoản",
            "kws": [
              "nhược",
              "điểm",
              "thư",
              "điện"
            ],
            "short": "Nêu ưu, nhược điểm của thư điện tử. Biết cách đăng kí, đăng nhập, soạn, gửi email và ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8. Thư điện tử trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8. Thư điện tử (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b9",
        "num": "9",
        "name": "Bài 9. An toàn thông tin trên Internet",
        "topic": "Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "4.1.TC1a",
          "4.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Giới thiệu sơ lược tác hại, nguy cơ bị hại trên Internet và biện pháp phòng ngừa. Trình bày tầm quan trọng của an toàn thông tin cá nhân; nhận diện thông điệp lừa đảo",
            "kws": [
              "giới",
              "thiệu",
              "tác",
              "hại"
            ],
            "short": "Giới thiệu sơ lược tác hại, nguy cơ bị hại trên Internet và biện pháp phòng ngừa. Trì..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 9. An toàn thông tin trên Internet trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 9. An toàn thông tin trên Internet (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b10",
        "num": "10",
        "name": "Bài 10. Sơ đồ tư duy",
        "topic": "Chủ đề 5. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Sắp xếp logic và trình bày ý tưởng dưới dạng sơ đồ tư duy. Nêu ưu điểm của sơ đồ tư duy và tạo được sơ đồ tư duy bằng phần mềm",
            "kws": [
              "sắp",
              "xếp",
              "logic",
              "tưởng"
            ],
            "short": "Sắp xếp logic và trình bày ý tưởng dưới dạng sơ đồ tư duy. Nêu ưu điểm của sơ đồ tư d..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10. Sơ đồ tư duy trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10. Sơ đồ tư duy (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b11",
        "num": "11",
        "name": "Bài 11. Định dạng văn bản",
        "topic": "Chủ đề 5. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được tác dụng của công cụ định dạng đoạn văn bản, căn lề, trình bày trang và in văn bản",
            "kws": [
              "tác",
              "công",
              "định",
              "dạng"
            ],
            "short": "Nêu được tác dụng của công cụ định dạng đoạn văn bản, căn lề, trình bày trang và in v..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 11. Định dạng văn bản trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 11. Định dạng văn bản (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b12",
        "num": "12",
        "name": "Bài 12. Trình bày thông tin ở dạng bảng",
        "topic": "Chủ đề 5. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Nêu ưu điểm của trình bày thông tin dạng bảng. Tạo bảng, thêm/xóa hàng cột, gộp/tách ô và định dạng bảng",
            "kws": [
              "điểm",
              "tin",
              "dạng",
              "bảng"
            ],
            "short": "Nêu ưu điểm của trình bày thông tin dạng bảng. Tạo bảng, thêm/xóa hàng cột, gộp/tách ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12. Trình bày thông tin ở dạng bảng trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12. Trình bày thông tin ở dạng bảng (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b13",
        "num": "13",
        "name": "Bài 13. Thực hành: Tìm kiếm và thay thế",
        "topic": "Chủ đề 5. Ứng dụng tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được công cụ tìm kiếm và thay thế trong phần mềm soạn thảo văn bản",
            "kws": [
              "công",
              "tìm",
              "kiếm",
              "thay"
            ],
            "short": "Sử dụng được công cụ tìm kiếm và thay thế trong phần mềm soạn thảo văn bản"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13. Thực hành: Tìm kiếm và thay thế trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13. Thực hành: Tìm kiếm và thay thế (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b14",
        "num": "14",
        "name": "Bài 14. Thực hành tổng hợp: Hoàn thiện Sổ lưu niệm",
        "topic": "Chủ đề 5. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Thực hành tổng hợp định dạng văn bản, chèn ảnh, bảng và hoàn thiện sản phẩm Sổ lưu niệm",
            "kws": [
              "tổng",
              "hợp",
              "định",
              "dạng"
            ],
            "short": "Thực hành tổng hợp định dạng văn bản, chèn ảnh, bảng và hoàn thiện sản phẩm Sổ lưu ni..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14. Thực hành tổng hợp: Hoàn thiện Sổ lưu niệm trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14. Thực hành tổng hợp: Hoàn thiện Sổ lưu niệm (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b15",
        "num": "15",
        "name": "Bài 15. Thuật toán",
        "topic": "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC1a"
        ],
        "yccd": [
          {
            "text": "Diễn tả được sơ lược khái niệm thuật toán; mô tả thuật toán đơn giản bằng liệt kê các bước hoặc sơ đồ khối",
            "kws": [
              "diễn",
              "khái",
              "niệm",
              "thuật"
            ],
            "short": "Diễn tả được sơ lược khái niệm thuật toán; mô tả thuật toán đơn giản bằng liệt kê các..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Thuật toán trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Thuật toán (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b16",
        "num": "16",
        "name": "Bài 16. Các cấu trúc điều khiển",
        "topic": "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC1a"
        ],
        "yccd": [
          {
            "text": "Biết được chương trình là mô tả thuật toán để máy tính hiểu; nhận biết cấu trúc tuần tự, rẽ nhánh và lặp",
            "kws": [
              "chương",
              "thuật",
              "toán",
              "máy"
            ],
            "short": "Biết được chương trình là mô tả thuật toán để máy tính hiểu; nhận biết cấu trúc tuần ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Các cấu trúc điều khiển trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Các cấu trúc điều khiển (SGK Tin học 6 KNTT)."
      },
      {
        "id": "g6_b17",
        "num": "17",
        "name": "Bài 17. Chương trình máy tính",
        "topic": "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC1a"
        ],
        "yccd": [
          {
            "text": "Mô tả được thuật toán đơn giản có cấu trúc tuần tự, rẽ nhánh, lặp và viết chương trình trực quan (Scratch)",
            "kws": [
              "thuật",
              "toán",
              "đơn",
              "giản"
            ],
            "short": "Mô tả được thuật toán đơn giản có cấu trúc tuần tự, rẽ nhánh, lặp và viết chương trìn..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 17. Chương trình máy tính trong SGK Tin học 6 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 17. Chương trình máy tính (SGK Tin học 6 KNTT)."
      }
    ]
  },
  "7": {
    "label": "Tin học 7 (THCS)",
    "level": "TC1",
    "levelLabel": "TC1 – Trung cấp 1 (Lớp 6–7 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 1,
    "defaultLesson": "gen7",
    "lessons": [
      {
        "id": "gen7",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 7",
        "topic": "Tất cả các chủ đề – Tin học 7 (KNTT – CT GDPT 2018)",
        "periods": 1,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 7 KNTT."
      },
      {
        "id": "g7_b1",
        "num": "1",
        "name": "Bài 1. Thiết bị vào - ra",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "4.1.TC1a",
          "5.1.TC1a",
          "5.1.TC1b"
        ],
        "yccd": [
          {
            "text": "Biết và nhận ra được các thiết bị vào",
            "kws": [
              "thiết",
              "vào"
            ],
            "short": "Biết và nhận ra được các thiết bị vào"
          },
          {
            "text": "ra có nhiều loại, hình dạng khác nhau",
            "kws": [
              "nhiều",
              "loại",
              "hình",
              "dạng"
            ],
            "short": "ra có nhiều loại, hình dạng khác nhau"
          },
          {
            "text": "Biết được chức năng của các thiết bị vào",
            "kws": [
              "năng",
              "thiết",
              "vào"
            ],
            "short": "Biết được chức năng của các thiết bị vào"
          },
          {
            "text": "ra trong thu nhận, lưu trữ, xử lí và truyền thông tin.- Thực hiện đúng các thao tác với các thiết bị thông dụng của máy tính- Nêu được ví dụ cụ thể về những thao tác không đúng cách, gây ra lỗi cho thiết bị",
            "kws": [
              "thu",
              "lưu",
              "trữ",
              "truyền"
            ],
            "short": "ra trong thu nhận, lưu trữ, xử lí và truyền thông tin.- Thực hiện đúng các thao tác v..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 1. Thiết bị vào - ra trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 1. Thiết bị vào - ra (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b2",
        "num": "2",
        "name": "Bài 2. Phần mềm máy tính",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.2.TC1a",
          "5.2.TC1b",
          "5.2.TC1c"
        ],
        "yccd": [
          {
            "text": "Giải thích được sơ lược chức năng điều khiển và quản lí của hệ điều hành.- Phân biệt được hệ điều hành với phần mềm ứng dụng- Nêu được tên một số phần mềm ứng dụng đã sử dụng- Giải thích được phần mở rộng của tên tệp, cho biết tệp thuộc loại gì, nêu được ví dụ minh họa",
            "kws": [
              "năng",
              "điều",
              "khiển",
              "quản"
            ],
            "short": "Giải thích được sơ lược chức năng điều khiển và quản lí của hệ điều hành.- Phân biệt ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Phần mềm máy tính trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Phần mềm máy tính (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b3",
        "num": "3",
        "name": "Bài 3. Quản lý dữ liệu trong máy tính",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC1a",
          "1.3.TC1b",
          "4.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Thao tác thành thạo với tệp và thư mục: tạo, sao chép, di chuyển, đổi tên, xóa tệp và thư mục.- Biết được tệp chương trình cũng là dữ liệu, có thể được lưu trữ trong máy tính.- Nếu được ví dụ về biện pháp bảo vệ dữ liệu như sao lưu, phòng chống virus,…",
            "kws": [
              "thao",
              "tác",
              "thạo",
              "tệp"
            ],
            "short": "Thao tác thành thạo với tệp và thư mục: tạo, sao chép, di chuyển, đổi tên, xóa tệp và..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 3. Quản lý dữ liệu trong máy tính trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 3. Quản lý dữ liệu trong máy tính (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b4",
        "num": "4",
        "name": "Bài 4. Mạng xã hội và một số kênh trao đổi thông tin trên Internet",
        "topic": "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin ",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.TC1a",
          "2.1.TC1b",
          "2.2.TC1a",
          "2.2.TC1b"
        ],
        "yccd": [
          {
            "text": "Nêu được tên một kênh trao đổi thông tin thông dụng trên Internet và loại thông tin trao đổi trên kênh đó.- Nêu được một số chức năng cơ bản của mạng xã hội. Nhận biết được một số website là mạng xã hội.- Sử dụng được một số chức năng cơ bản của một mạng xã hội để giao lưu và chia sẻ thông tin.- Nêu được ví dụ cụ thể về hậu quả của việc sử dụng thông tin vào mục đích sai trái",
            "kws": [
              "tên",
              "kênh",
              "trao",
              "đổi"
            ],
            "short": "Nêu được tên một kênh trao đổi thông tin thông dụng trên Internet và loại thông tin t..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 4. Mạng xã hội và một số kênh trao đổi thông tin trên Internet trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 4. Mạng xã hội và một số kênh trao đổi thông tin trên Internet (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b5",
        "num": "5",
        "name": "Bài 5. Ứng xử trên mạng",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 1,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "2.5.TC1a",
          "2.5.TC1b",
          "2.5.TC1c",
          "4.3.TC1b"
        ],
        "yccd": [
          {
            "text": "Thực hiện được giao tiếp qua mạng theo đúng quy tắc và bằng ngôn ngữ lịch sự, thể hiện ứng xử có văn hoá.- Nêu được ví dụ truy cập không hợp lệ vào các nguồn thông tin; biết cách ứng xử hợp lí khi gặp những thông tin trên mạng có nội dung xấu, không phù hợp với lứa tuổi.- Biết được tác hại của bệnh nghiện Internet, từ đó có ý thức phòng tránh.- Biết nhờ người lớn giúp đỡ, tư vấn khi cần thiết trong quá trình ứng xử trên mạng",
            "kws": [
              "giao",
              "tiếp",
              "mạng",
              "đúng"
            ],
            "short": "Thực hiện được giao tiếp qua mạng theo đúng quy tắc và bằng ngôn ngữ lịch sự, thể hiệ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 5. Ứng xử trên mạng trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 5. Ứng xử trên mạng (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b6",
        "num": "6",
        "name": "Bài 6. Làm quen với phần mềm bảng tính",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.1.TC1b"
        ],
        "yccd": [
          {
            "text": "Nhận biết được một số khái niệm và chức năng cơ bản của phần mềm máy tính- Thực hiện được việc nhập và điều chỉnh dữ liệu trên bảng tính (mức đơn giản)- Thực hiện được một số thao tác đơn giản: thay đổi phông chữ, màu nền, căn chỉnh dữ liệu trong ô tính, thay đổi độ rộng cột",
            "kws": [
              "khái",
              "niệm",
              "năng",
              "phần"
            ],
            "short": "Nhận biết được một số khái niệm và chức năng cơ bản của phần mềm máy tính- Thực hiện ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 6. Làm quen với phần mềm bảng tính trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 6. Làm quen với phần mềm bảng tính (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b7",
        "num": "7",
        "name": "Bài 7. Tính toán tự động trên bảng tính",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Nhận biết được một số kiểu dữ liệu trên bảng tính.- Sử dụng được công thức và dùng được địa chỉ trong công thức, tạo được bảng tính đơn giản có số liệu tính toán bằng công thức.- Giải thích được việc đưa các công thức vào bảng tính là một cách điểu khiển tính toán tự động trên dữ liệu",
            "kws": [
              "kiểu",
              "liệu",
              "bảng",
              "tính"
            ],
            "short": "Nhận biết được một số kiểu dữ liệu trên bảng tính.- Sử dụng được công thức và dùng đư..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7. Tính toán tự động trên bảng tính trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7. Tính toán tự động trên bảng tính (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b8",
        "num": "8",
        "name": "Bài 8. Công cụ hỗ trợ tính toán",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a"
        ],
        "yccd": [
          {
            "text": "Thực hiện được một số phép toán thông dụng, sử dụng được một số hàm đơn giản: MAX, MIN, AVERAGE, COUNT,…",
            "kws": [
              "phép",
              "toán",
              "hàm",
              "đơn"
            ],
            "short": "Thực hiện được một số phép toán thông dụng, sử dụng được một số hàm đơn giản: MAX, MI..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8. Công cụ hỗ trợ tính toán trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8. Công cụ hỗ trợ tính toán (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b9",
        "num": "9",
        "name": "Bài 9. Trình bày bảng tính",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.2.TC1a"
        ],
        "yccd": [
          {
            "text": "Biết và thực hiện được một số chức năng định dạng dữ liệu số và trình bày bảng tính.- Áp dụng được một số hàm tính toán dữ liệu như MAX, MIN, SUM, AVERAGE, COUNT,.. vào dự án Trường học xanh",
            "kws": [
              "năng",
              "định",
              "dạng",
              "liệu"
            ],
            "short": "Biết và thực hiện được một số chức năng định dạng dữ liệu số và trình bày bảng tính.-..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 9. Trình bày bảng tính trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 9. Trình bày bảng tính (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b10",
        "num": "10",
        "name": "Bài 10. Hoàn thiện bảng tính",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.2.TC1a",
          "5.3.TC1a"
        ],
        "yccd": [
          {
            "text": "Thực hiện được các thao tác hoàn thiện và in một bảng tính.- Thực hành hoàn thiện dự án.- Sử dụng được bảng tính điện tử để giải quyết một vài công việc cụ thể đơn giản",
            "kws": [
              "thao",
              "tác",
              "hoàn",
              "thiện"
            ],
            "short": "Thực hiện được các thao tác hoàn thiện và in một bảng tính.- Thực hành hoàn thiện dự ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10. Hoàn thiện bảng tính trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10. Hoàn thiện bảng tính (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b11",
        "num": "11",
        "name": "Bài 11. Tạo bài trình chiếu",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.1.TC1b"
        ],
        "yccd": [
          {
            "text": "Nêu được một số chức năng cơ bản của phần mềm trình chiếu- Tạo được một số bài trình chiếu có tiêu đề, cấu trúc phân cấp",
            "kws": [
              "năng",
              "phần",
              "mềm",
              "chiếu"
            ],
            "short": "Nêu được một số chức năng cơ bản của phần mềm trình chiếu- Tạo được một số bài trình ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 11. Tạo bài trình chiếu trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 11. Tạo bài trình chiếu (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b12",
        "num": "12",
        "name": "Bài 12. Định dạng đối tượng trên trang chiếu",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.2.TC1a",
          "3.3.TC1a"
        ],
        "yccd": [
          {
            "text": "Sao chép được dữ liệu từ tệp văn bản sang trang trình chiếu",
            "kws": [
              "sao",
              "chép",
              "liệu",
              "tệp"
            ],
            "short": "Sao chép được dữ liệu từ tệp văn bản sang trang trình chiếu"
          },
          {
            "text": "Đưa được hình ảnh minh hoạ vào bài trình chiếu.- Biết sử dụng các định dạng cho văn bản, ảnh minh hoạ một cách hợp lí",
            "kws": [
              "đưa",
              "hình",
              "ảnh",
              "vào"
            ],
            "short": "Đưa được hình ảnh minh hoạ vào bài trình chiếu.- Biết sử dụng các định dạng cho văn b..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12. Định dạng đối tượng trên trang chiếu trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12. Định dạng đối tượng trên trang chiếu (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b13",
        "num": "13",
        "name": "Bài 13. Thực hành tổng hợp: Hoàn thiện bài trình chiếu",
        "topic": "Chủ đề 4. Ứng dụng tin học",
        "periods": 3,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC1a",
          "3.2.TC1a",
          "5.3.TC1a"
        ],
        "yccd": [
          {
            "text": "Biết đưa hiệu ứng động vào bài trình chiếu và sử dụng hiệu ứng một cách hợp lí.- Biết cách tổng hợp, sắp xếp các nội dung đã có thành một bài trình chiếu hoàn chỉnh",
            "kws": [
              "đưa",
              "hiệu",
              "ứng",
              "động"
            ],
            "short": "Biết đưa hiệu ứng động vào bài trình chiếu và sử dụng hiệu ứng một cách hợp lí.- Biết..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13. Thực hành tổng hợp: Hoàn thiện bài trình chiếu trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13. Thực hành tổng hợp: Hoàn thiện bài trình chiếu (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b14",
        "num": "14",
        "name": "Bài 14.Thuật toán tìm kiếm tuần tự",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC1a",
          "5.3.TC1b"
        ],
        "yccd": [
          {
            "text": "Giải thích được thuật toán tìm kiếm tuần tự.- Biểu diễn và mô phỏng được hoạt động của thuật toán tìm kiếm tuần tự trên một bộ dữ liệu vào có kích thước nhỏ",
            "kws": [
              "thuật",
              "toán",
              "tìm",
              "kiếm"
            ],
            "short": "Giải thích được thuật toán tìm kiếm tuần tự.- Biểu diễn và mô phỏng được hoạt động củ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14.Thuật toán tìm kiếm tuần tự trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14.Thuật toán tìm kiếm tuần tự (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b15",
        "num": "15",
        "name": "Bài 15. Thuật toán tìm kiếm nhị phân",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC1a",
          "5.3.TC1b"
        ],
        "yccd": [
          {
            "text": "Giải thích được thuật toán tìm kiếm nhị phân",
            "kws": [
              "thuật",
              "toán",
              "tìm",
              "kiếm"
            ],
            "short": "Giải thích được thuật toán tìm kiếm nhị phân"
          },
          {
            "text": "Biểu diễn và mô phỏng được hoạt động của thuật toán tìm kiếm nhị phân trên một bộ dữ liệu vào có kích thước nhỏ",
            "kws": [
              "biểu",
              "diễn",
              "phỏng",
              "hoạt"
            ],
            "short": "Biểu diễn và mô phỏng được hoạt động của thuật toán tìm kiếm nhị phân trên một bộ dữ ..."
          },
          {
            "text": "Giải thích được mối liên quan giữa sắp xếp và tìm kiếm, nêu được ví dụ minh hoạ",
            "kws": [
              "mối",
              "liên",
              "quan",
              "giữa"
            ],
            "short": "Giải thích được mối liên quan giữa sắp xếp và tìm kiếm, nêu được ví dụ minh hoạ"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Thuật toán tìm kiếm nhị phân trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Thuật toán tìm kiếm nhị phân (SGK Tin học 7 KNTT)."
      },
      {
        "id": "g7_b16",
        "num": "16",
        "name": "Bài 16. Thuật toán sắp xếp",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC1a",
          "5.3.TC1b"
        ],
        "yccd": [
          {
            "text": "Giải thích được một vài thuật toán sắp xếp cơ bản.- Biểu diễn và mô phỏng được hoạt động của thuật toán sắp xếp với bộ dữ liệu đầu vào có kích thước nhỏ.- Nêu được ý nghĩa của việc chia một bài toán thành những bài toán nhỏ hơn",
            "kws": [
              "vài",
              "thuật",
              "toán",
              "sắp"
            ],
            "short": "Giải thích được một vài thuật toán sắp xếp cơ bản.- Biểu diễn và mô phỏng được hoạt đ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Thuật toán sắp xếp trong SGK Tin học 7 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Thuật toán sắp xếp (SGK Tin học 7 KNTT)."
      }
    ]
  },
  "8": {
    "label": "Tin học 8 (THCS)",
    "level": "TC2",
    "levelLabel": "TC2 – Trung cấp 2 (Lớp 8–9 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 1,
    "defaultLesson": "gen8",
    "lessons": [
      {
        "id": "gen8",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 8",
        "topic": "Tất cả các chủ đề – Tin học 8 (KNTT – CT GDPT 2018)",
        "periods": 1,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 8 KNTT."
      },
      {
        "id": "g8_b1",
        "num": "1",
        "name": "Bài 1. Lược sử công cụ tính toán",
        "topic": "Chủ đề 1. Máy tính và cộng đồng",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.TC2a"
        ],
        "yccd": [
          {
            "text": "Trình bày được sơ lược lịch sử phát triển máy tính.-Nêu được ví dụ cho thấy sự phát triển máy tính đã đem đến những thay đổi lớn lao cho xã hội loài người",
            "kws": [
              "lịch",
              "phát",
              "triển",
              "máy"
            ],
            "short": "Trình bày được sơ lược lịch sử phát triển máy tính.-Nêu được ví dụ cho thấy sự phát t..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 1. Lược sử công cụ tính toán trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 1. Lược sử công cụ tính toán (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b2",
        "num": "2",
        "name": "Bài 2. Thông tin trong môi trường số",
        "topic": "Chủ đề 2. Tổ chức, lưu trữ và kìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC2b",
          "1.2.TC2a",
          "1.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Nêu được các đặc điểm của thông tin số: đa dạng, được thu thập ngày càng nhanh và nhiều, được lưu trữ với dung lượng khổng lồ bởi nhiều tổ chức và cá nhân, có tính bản quyền, có độ tin cậy rất khác nhau, có các công cụ tìm kiếm, chuyển đổi, truyền và xử lí hiệu quả. Trình bày được tầm quan trọng của việc khai thác các nguồn thông tin đáng tin cậy, nêu được ví dụ minh hoạ",
            "kws": [
              "đặc",
              "điểm",
              "tin",
              "dạng"
            ],
            "short": "Nêu được các đặc điểm của thông tin số: đa dạng, được thu thập ngày càng nhanh và nhi..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Thông tin trong môi trường số trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Thông tin trong môi trường số (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b3",
        "num": "3",
        "name": "Bài 3. Thực hành khai thác thông tin số",
        "topic": "Chủ đề 2. Tổ chức, lưu trữ và kìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC2a",
          "1.1.TC2b",
          "1.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được công cụ tìm kiếm, xử lí và trao đổi thông tin trong môi trường số. Nêu được ví dụ minh hoạ",
            "kws": [
              "công",
              "tìm",
              "kiếm",
              "trao"
            ],
            "short": "Sử dụng được công cụ tìm kiếm, xử lí và trao đổi thông tin trong môi trường số. Nêu đ..."
          },
          {
            "text": "Chủ động tìm kiếm được thông tin để thực hiện nhiệm vụ (thông qua bài tập cụ thể).- Đánh giá được lợi ích của thông tin tìm được trong giải quyết vấn đề, nêu được ví dụ minh hoạ",
            "kws": [
              "chủ",
              "động",
              "tìm",
              "kiếm"
            ],
            "short": "Chủ động tìm kiếm được thông tin để thực hiện nhiệm vụ (thông qua bài tập cụ thể).- Đ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 3. Thực hành khai thác thông tin số trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 3. Thực hành khai thác thông tin số (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b4",
        "num": "4",
        "name": "Bài 4: Đạo đức và văn hóa trong sử dụng công nghệ số",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 1,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "2.5.TC2a",
          "2.5.TC2b",
          "3.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Nhận biết và giải thích được một số biểu hiện vi phạm đạo đức và pháp luật, biểu hiện thiếu văn hóa khi sử dụng công nghệ kĩ thuật số.- Bảo đảm được các sản phẩm số do bản thân tạo ra thể hiện được đạo đức, tính văn hóa và không vi phạm pháp luật",
            "kws": [
              "biểu",
              "phạm",
              "đạo",
              "đức"
            ],
            "short": "Nhận biết và giải thích được một số biểu hiện vi phạm đạo đức và pháp luật, biểu hiện..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 4: Đạo đức và văn hóa trong sử dụng công nghệ số trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 4: Đạo đức và văn hóa trong sử dụng công nghệ số (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b5",
        "num": "5",
        "name": "Bài 5. Sử dụng bảng tính giải quyết bài toán thực tế",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC2a",
          "5.2.TC2b",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Giải thích được sự thay đổi địa chỉ tương đối trong công thức khi sao chép công thức.- Giải thích được sự khác nhau giữa địa chỉ tương đối và địa chỉ tuyệt đối của một ô tính- Sử dụng được phần mềm bảng tính trợ giúp giải quyết bài toán thực tế- Sao chép được dữ liệu từ các tệp văn bản, trang trình chiếu sang trang tính",
            "kws": [
              "thay",
              "đổi",
              "địa",
              "chỉ"
            ],
            "short": "Giải thích được sự thay đổi địa chỉ tương đối trong công thức khi sao chép công thức...."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 5. Sử dụng bảng tính giải quyết bài toán thực tế trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 5. Sử dụng bảng tính giải quyết bài toán thực tế (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b6",
        "num": "6",
        "name": "Bài 6. Sắp xếp và lọc dữ liệu",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC2a",
          "1.3.TC2b",
          "5.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Sử dụng được phần mềm bảng tính trợ giúp giải quyết bài toán thực tế.-Nêu được một số tình huống thực tế cần sử dụng các chức năng sắp xếp và lọc dữ liệu.-Thực hiện được các thao tác lọc, sắp xếp dữ liệu của phần mềm bảng tính",
            "kws": [
              "phần",
              "mềm",
              "bảng",
              "tính"
            ],
            "short": "Sử dụng được phần mềm bảng tính trợ giúp giải quyết bài toán thực tế.-Nêu được một số..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 6. Sắp xếp và lọc dữ liệu trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 6. Sắp xếp và lọc dữ liệu (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b7",
        "num": "7",
        "name": "Bài 7: Trình bày dữ liệu bằng biểu đồ",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC2a",
          "3.2.TC2a",
          "5.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Nêu được một số tình huống thực tế cần sử dụng các chức năng tạo biểu đồ.- Thực hiện được các thao tác tạo biểu đồ của phần mềm bảng tính",
            "kws": [
              "tình",
              "huống",
              "năng",
              "tạo"
            ],
            "short": "Nêu được một số tình huống thực tế cần sử dụng các chức năng tạo biểu đồ.- Thực hiện ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7: Trình bày dữ liệu bằng biểu đồ trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7: Trình bày dữ liệu bằng biểu đồ (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b8a",
        "num": "8a",
        "name": "Bài 8a: Làm việc với danh sách dạng liệt kê và hình ảnh trong văn bản",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC2a",
          "3.2.TC2a",
          "5.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Thực hiện được các thao tác: tạo danh sách dạng liệt kê, chèn thêm, xóa bỏ, co dãn hình ảnh, vẽ hình đồ họa trong văn bản.- Tạo được sản phẩm là văn bản có tính thẩm mĩ phục vụ nhu cầu thực tế",
            "kws": [
              "thao",
              "tác",
              "tạo",
              "danh"
            ],
            "short": "Thực hiện được các thao tác: tạo danh sách dạng liệt kê, chèn thêm, xóa bỏ, co dãn hì..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8a: Làm việc với danh sách dạng liệt kê và hình ảnh trong văn bản trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8a: Làm việc với danh sách dạng liệt kê và hình ảnh trong văn bản (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b9a",
        "num": "9a",
        "name": "Bài 9a. Tạo đầu trang, chân trang cho văn bản",
        "topic": "CHỦ ĐỀ 4a. SOẠN THẢO VĂN BẢN VÀ TRÌNH CHIẾU NÂNG CAO (TT)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC2a",
          "5.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Thực hiện được thao tác đánh số trang, thêm đầu trang và chân trang cho văn bản.- Tạo được sản phẩm là văn bản có tính thẩm mĩ phục vụ nhu cầu thực tế",
            "kws": [
              "thao",
              "tác",
              "đánh",
              "trang"
            ],
            "short": "Thực hiện được thao tác đánh số trang, thêm đầu trang và chân trang cho văn bản.- Tạo..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 9a. Tạo đầu trang, chân trang cho văn bản trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 9a. Tạo đầu trang, chân trang cho văn bản (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b10a",
        "num": "10a",
        "name": "Bài 10a. Định dạng nâng cao cho trang chiếu",
        "topic": "CHỦ ĐỀ 4a. SOẠN THẢO VĂN BẢN VÀ TRÌNH CHIẾU NÂNG CAO (TT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.TC2b",
          "3.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Chọn đặt được màu sắc, cỡ chữ hài hoà và hợp lí với nội dung.- Thực hiện được thao tác đánh số trang, thêm đầu trang và chân trang",
            "kws": [
              "chọn",
              "đặt",
              "màu",
              "sắc"
            ],
            "short": "Chọn đặt được màu sắc, cỡ chữ hài hoà và hợp lí với nội dung.- Thực hiện được thao tá..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10a. Định dạng nâng cao cho trang chiếu trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10a. Định dạng nâng cao cho trang chiếu (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b11a",
        "num": "11a",
        "name": "Bài 11a. Sử dụng bản mẫu cho bài trình chiếu",
        "topic": "CHỦ ĐỀ 4a. SOẠN THẢO VĂN BẢN VÀ TRÌNH CHIẾU NÂNG CAO (TT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.4.TC2a",
          "3.1.TC2a",
          "3.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được các bản mẫu (template) tạo bài trình chiếu.- Nhúng được vào trang chiếu đường dẫn đến video hay tài liệu khác.- Tạo được một số sản phẩm là văn bản có tính thẩm mĩ phục vụ nhu cầu thực tế",
            "kws": [
              "mẫu",
              "template",
              "tạo",
              "bài"
            ],
            "short": "Sử dụng được các bản mẫu (template) tạo bài trình chiếu.- Nhúng được vào trang chiếu ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 11a. Sử dụng bản mẫu cho bài trình chiếu trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 11a. Sử dụng bản mẫu cho bài trình chiếu (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b12",
        "num": "12",
        "name": "Bài 12. Từ thuật toán đến chương trình",
        "topic": "CHỦ ĐỀ 4a. SOẠN THẢO VĂN BẢN VÀ TRÌNH CHIẾU NÂNG CAO (TT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC2a",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Mô tả được kịch bản đơn giản dưới dạng thuật toán và tạo được một chương trình đơn giản.- Hiểu được chương trình là dãy các lệnh điều khiển máy tính thực hiện một thuật toán",
            "kws": [
              "kịch",
              "đơn",
              "giản",
              "dưới"
            ],
            "short": "Mô tả được kịch bản đơn giản dưới dạng thuật toán và tạo được một chương trình đơn gi..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12. Từ thuật toán đến chương trình trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12. Từ thuật toán đến chương trình (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b13",
        "num": "13",
        "name": "Bài 13. Biểu diễn dữ liệu",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC2a"
        ],
        "yccd": [
          {
            "text": "Nêu được khái niệm hằng, biến, kiểu dữ liệu, biểu thức và sử dụng được các khái niệm này ở các chương trình đơn giản trong môi trường lập trình trực quan",
            "kws": [
              "khái",
              "niệm",
              "hằng",
              "biến"
            ],
            "short": "Nêu được khái niệm hằng, biến, kiểu dữ liệu, biểu thức và sử dụng được các khái niệm ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13. Biểu diễn dữ liệu trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13. Biểu diễn dữ liệu (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b14",
        "num": "14",
        "name": "Bài 14. Cấu trúc điều khiển",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC2a",
          "5.1.TC2a"
        ],
        "yccd": [
          {
            "text": "Thể hiện được cấu trúc tuần tự, rẽ nhánh và lặp ở chương trình trong môi trường lập trình trực quan",
            "kws": [
              "thể",
              "cấu",
              "trúc",
              "tuần"
            ],
            "short": "Thể hiện được cấu trúc tuần tự, rẽ nhánh và lặp ở chương trình trong môi trường lập t..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14. Cấu trúc điều khiển trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14. Cấu trúc điều khiển (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b15",
        "num": "15",
        "name": "Bài 15. Gỡ lỗi",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.TC2a",
          "5.1.TC2b",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Chạy thử, tìm lỗi và sửa được lỗi cho chương trình",
            "kws": [
              "chạy",
              "thử",
              "tìm",
              "lỗi"
            ],
            "short": "Chạy thử, tìm lỗi và sửa được lỗi cho chương trình"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Gỡ lỗi trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Gỡ lỗi (SGK Tin học 8 KNTT)."
      },
      {
        "id": "g8_b16",
        "num": "16",
        "name": "Bài 16. Tin học với nghề nghiệp",
        "topic": "Chủ đề 6. Hướng nghiệp với tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.3.TC2b",
          "5.4.TC2a"
        ],
        "yccd": [
          {
            "text": "Nêu được một số nghề nghiệp mà ứng dụng tin học sẽ làm tăng hiệu quả công việc.- Nêu được tên một số nghề thuộc lĩnh vực tin học và một số nghề liên quan đến ứng dụng tin học.- Nhận thức và trình bày được vấn đề bình đẳng giới trong việc sử dụng máy tính và trong ứng dụng tin học, nêu được ví dụ minh hoạ",
            "kws": [
              "nghề",
              "nghiệp",
              "ứng",
              "tin"
            ],
            "short": "Nêu được một số nghề nghiệp mà ứng dụng tin học sẽ làm tăng hiệu quả công việc.- Nêu ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Tin học với nghề nghiệp trong SGK Tin học 8 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Tin học với nghề nghiệp (SGK Tin học 8 KNTT)."
      }
    ]
  },
  "9": {
    "label": "Tin học 9 (THCS)",
    "level": "TC2",
    "levelLabel": "TC2 – Trung cấp 2 (Lớp 8–9 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 1,
    "defaultLesson": "g9_b4",
    "lessons": [
      {
        "id": "gen9",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 9",
        "topic": "Tất cả các chủ đề – Tin học 9 (KNTT – CT GDPT 2018)",
        "periods": 1,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 9 KNTT."
      },
      {
        "id": "g9_b1",
        "num": "1",
        "name": "Bài 1. Thế giới kỹ thuật số",
        "topic": "Chủ đề 1: máy tính và cộng đồng",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.3.TC2a",
          "5.3.TC2b",
          "5.4.TC2a"
        ],
        "yccd": [
          {
            "text": "Nhận biết được sự có mặt của các thiết bị có gắn bộ xử lý thông tin ở khắp nơi và nêu được ví dụ minh họa.- Hiểu được khả năng của máy tính và chỉ ra được một số ứng dụng thực tế của nó trong khoa học kỹ thuật và đời sống.- Giải thích được tác động của công nghệ thông tin lên giáo dục và xã hội thông qua các vấn đề cụ thể",
            "kws": [
              "mặt",
              "thiết",
              "gắn",
              "tin"
            ],
            "short": "Nhận biết được sự có mặt của các thiết bị có gắn bộ xử lý thông tin ở khắp nơi và nêu..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 1. Thế giới kỹ thuật số trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 1. Thế giới kỹ thuật số (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b2",
        "num": "2",
        "name": "Bài 2. Thông tin trong giải quyết vấn đề",
        "topic": "Chủ đề 2: tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC2b",
          "1.2.TC2a",
          "1.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Giải thích được sự cần thiết phải quan tâm đến chất lượng thông tin khi tìm kiếm, tiếp nhận và trao đổi thông tin. Nêu được ví dụ minh hoạ.- Giải thích được tính mới, tính chính xác, tính đầy đủ, tính sử dụng được của thông tin. Nêu được ví dụ minh hoạ",
            "kws": [
              "thiết",
              "quan",
              "tâm",
              "chất"
            ],
            "short": "Giải thích được sự cần thiết phải quan tâm đến chất lượng thông tin khi tìm kiếm, tiế..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Thông tin trong giải quyết vấn đề trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Thông tin trong giải quyết vấn đề (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b3",
        "num": "3",
        "name": "Bài 3. Thực hành: Đánh giá chất lượng thông tin",
        "topic": "Chủ đề 2: tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.TC2b",
          "1.2.TC2a",
          "1.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Tìm kiếm được thông tin để giải quyết vấn đề- Đánh giá được chất lượng thông tin trong giải quyết vấn đề",
            "kws": [
              "tìm",
              "kiếm",
              "tin",
              "quyết"
            ],
            "short": "Tìm kiếm được thông tin để giải quyết vấn đề- Đánh giá được chất lượng thông tin tron..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 3. Thực hành: Đánh giá chất lượng thông tin trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 3. Thực hành: Đánh giá chất lượng thông tin (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b4",
        "num": "4",
        "name": "Bài 4. Một số vấn đề pháp lý về sử dụng dịch vụ Internet",
        "topic": "Chủ đề 3: đạo đức, pháp luật và văn hóa trong môi trường số",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "2.5.TC2a",
          "2.5.TC2b",
          "3.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Trình bày được một số tác động tiêu cực của công nghệ kỹ thuật số đối với đời sống con người và xã hội, nêu được ví dụ minh họa.- Nêu được một số nội dung liên quan đến luật công nghệ thông tin, nghị định về sử dụng dịch vụ internet, các khía cạnh pháp lý của việc sở hữu, sử dụng và trao đổi thông tin.- Nêu được một số hành vi vi phạm pháp luật, trái đạo đức, thiếu văn hóa khi hoạt động trong môi trường số thông qua một vài ví dụ",
            "kws": [
              "tác",
              "động",
              "tiêu",
              "cực"
            ],
            "short": "Trình bày được một số tác động tiêu cực của công nghệ kỹ thuật số đối với đời sống co..."
          }
        ],
        "sgkExample": "SGK Tin học 9 KNTT (tr. 15–19): Tác hại nghiện Internet/trò chơi trực tuyến, rác thải điện tử, tin giả; tình huống chia sẻ thông tin sai sự thật, bình luận xúc phạm, tải phần mềm bẻ khóa vi phạm Luật CNTT & Nghị định 72/2013 (cập nhật NĐ 147/2024/NĐ-CP).",
        "sgkQuestion": "Câu hỏi SGK (tr. 16, 19): (1) Phương án nào KHÔNG phải tác động tiêu cực của công nghệ số? (2) Phân loại hành vi vi phạm pháp luật / trái đạo đức / thiếu văn hoá trên mạng xã hội; (3) Đề xuất biện pháp tự bảo vệ khi dùng dịch vụ Internet."
      },
      {
        "id": "g9_b5",
        "num": "5",
        "name": "Bài 5. Tìm hiểu phần mềm mô phỏng",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.2.TC2b",
          "5.3.TC2a",
          "5.3.TC2b"
        ],
        "yccd": [
          {
            "text": "Nêu được ví dụ phần mềm mô phỏng. Nhận ra được ích lợi của phần mềm mô phỏng",
            "kws": [
              "phần",
              "mềm",
              "phỏng",
              "ích"
            ],
            "short": "Nêu được ví dụ phần mềm mô phỏng. Nhận ra được ích lợi của phần mềm mô phỏng"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 5. Tìm hiểu phần mềm mô phỏng trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 5. Tìm hiểu phần mềm mô phỏng (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b6",
        "num": "6",
        "name": "Bài 6. Thực hành: Khai thác phần mềm mô phỏng",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.TC2a",
          "5.3.TC2a",
          "5.3.TC2b"
        ],
        "yccd": [
          {
            "text": "Nêu được những kiến thức đã thu nhận từ việc khai thác một vài phần mềm mô phỏng.- Nhận biết được sự mô phỏng thế giới thực nhờ máy tính có thể giúp con người khám phá tri thức và giải quyết vấn đề",
            "kws": [
              "kiến",
              "thức",
              "thu",
              "việc"
            ],
            "short": "Nêu được những kiến thức đã thu nhận từ việc khai thác một vài phần mềm mô phỏng.- Nh..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 6. Thực hành: Khai thác phần mềm mô phỏng trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 6. Thực hành: Khai thác phần mềm mô phỏng (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b7",
        "num": "7",
        "name": "Bài 7. Trình bày thông tin trong trao đổi và hợp tác",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.4.TC2a",
          "3.1.TC2a",
          "3.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được bài trình chiếu và sơ đồ tư duy trong trao đổi thông tin và hợp tác",
            "kws": [
              "bài",
              "chiếu",
              "duy",
              "trao"
            ],
            "short": "Sử dụng được bài trình chiếu và sơ đồ tư duy trong trao đổi thông tin và hợp tác"
          },
          {
            "text": "Biết được khả năng đính kèm văn bản, ảnh, video, trang tính vào sơ đồ tư duy",
            "kws": [
              "khả",
              "năng",
              "đính",
              "kèm"
            ],
            "short": "Biết được khả năng đính kèm văn bản, ảnh, video, trang tính vào sơ đồ tư duy"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7. Trình bày thông tin trong trao đổi và hợp tác trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7. Trình bày thông tin trong trao đổi và hợp tác (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b8",
        "num": "8",
        "name": "Bài 8. Thực hành: Sử dụng công cụ trực quan trình bày thông tin trong trao đổi và hợp tác",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.2.TC2a",
          "2.4.TC2a",
          "3.1.TC2a",
          "3.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được hình ảnh, biểu đồ, video một cách hợp lý.- Tạo được sơ đồ tư duy có đính kèm văn bản, hình ảnh, video và trang tính.- Tạo được bài trình chiếu có sử dụng hình ảnh, biểu đồ và video hợp lý",
            "kws": [
              "hình",
              "ảnh",
              "biểu",
              "video"
            ],
            "short": "Sử dụng được hình ảnh, biểu đồ, video một cách hợp lý.- Tạo được sơ đồ tư duy có đính..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8. Thực hành: Sử dụng công cụ trực quan trình bày thông tin trong trao đổi và hợp tác trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8. Thực hành: Sử dụng công cụ trực quan trình bày thông tin trong trao đổi và hợp tác (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b9a",
        "num": "9a",
        "name": "Bài 9a. Sử dụng công cụ xác thực dữ liệu",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC2a",
          "1.3.TC2b",
          "5.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Sử dụng được công cụ xác thực dữ liệu (Data Validation) của phần mềm bảng tính để giải quyết bài toán quản lí tài chính",
            "kws": [
              "công",
              "xác",
              "liệu",
              "data"
            ],
            "short": "Sử dụng được công cụ xác thực dữ liệu (Data Validation) của phần mềm bảng tính để giả..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 9a. Sử dụng công cụ xác thực dữ liệu trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 9a. Sử dụng công cụ xác thực dữ liệu (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b10a",
        "num": "10a",
        "name": "Bài 10a. Sử dụng hàm Countif",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.2.TC2b",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được hàm đếm theo điều kiện COUNTIF trong giải quyết bài toán thực tế về quản lý tài chính",
            "kws": [
              "hàm",
              "đếm",
              "điều",
              "kiện"
            ],
            "short": "Sử dụng được hàm đếm theo điều kiện COUNTIF trong giải quyết bài toán thực tế về quản..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10a. Sử dụng hàm Countif trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10a. Sử dụng hàm Countif (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b11a",
        "num": "11a",
        "name": "Bài 11a. Sử dụng hàm Sumif",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC2a",
          "5.2.TC2b"
        ],
        "yccd": [
          {
            "text": "Biết sử dụng được hàm tính tổng theo điều kiện SUMTIF trong giải quyết bài toán quản lý tài chính gia đình",
            "kws": [
              "hàm",
              "tính",
              "tổng",
              "điều"
            ],
            "short": "Biết sử dụng được hàm tính tổng theo điều kiện SUMTIF trong giải quyết bài toán quản ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 11a. Sử dụng hàm Sumif trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 11a. Sử dụng hàm Sumif (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b12a",
        "num": "12a",
        "name": "Bài 12a. Sử dụng hàm If",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.2.TC2b",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được hàm điều kiện IF trong giải quyết bài toán thực tiễn về quản lý tài chính",
            "kws": [
              "hàm",
              "điều",
              "kiện",
              "quyết"
            ],
            "short": "Sử dụng được hàm điều kiện IF trong giải quyết bài toán thực tiễn về quản lý tài chín..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12a. Sử dụng hàm If trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12a. Sử dụng hàm If (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b13a",
        "num": "13a",
        "name": "Bài 13a. Hoàn thiện bảng tính quản lí tài chính gia đình",
        "topic": "Chủ đề 4: ứng dụng tin học",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.TC2a",
          "1.3.TC2b",
          "5.2.TC2b",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Tạo được trong tính tổng hợp thông tin thu, chi gia đình- Hoàn thiện bảng tính quản lý tài chính gia đình",
            "kws": [
              "tạo",
              "tính",
              "tổng",
              "hợp"
            ],
            "short": "Tạo được trong tính tổng hợp thông tin thu, chi gia đình- Hoàn thiện bảng tính quản l..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13a. Hoàn thiện bảng tính quản lí tài chính gia đình trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13a. Hoàn thiện bảng tính quản lí tài chính gia đình (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b14",
        "num": "14",
        "name": "Bài 14. Giải quyết vấn đề",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.TC2a",
          "5.1.TC2b",
          "5.2.TC2a"
        ],
        "yccd": [
          {
            "text": "Trình bày được quá trình giải quyết vấn đề và mô tả được giải pháp dưới dạng thuật toán (hoặc bằng phương pháp liệt kê các bước hoặc bằng sơ đồ khối)",
            "kws": [
              "quá",
              "quyết",
              "vấn",
              "pháp"
            ],
            "short": "Trình bày được quá trình giải quyết vấn đề và mô tả được giải pháp dưới dạng thuật to..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14. Giải quyết vấn đề trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14. Giải quyết vấn đề (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b15",
        "num": "15",
        "name": "Bài 15. Bài toán tin học",
        "topic": "Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC2a",
          "5.2.TC2b",
          "5.3.TC2a"
        ],
        "yccd": [
          {
            "text": "Giải thích được trong quy trình giải quyết vấn đề có những bước (những vấn đề nhỏ hơn) có thể chuyển giao cho máy tính thực hiện, nêu được ví dụ minh họa- Giải thích được khái niệm bài toán trong tin học là một nhiệm vụ có thể giao cho máy tính thực hiện, nêu được ví dụ minh họa.- Nêu được quy trình con người giao bài toán cho máy tính giải quyết",
            "kws": [
              "quy",
              "quyết",
              "vấn",
              "bước"
            ],
            "short": "Giải thích được trong quy trình giải quyết vấn đề có những bước (những vấn đề nhỏ hơn..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Bài toán tin học trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Bài toán tin học (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b16",
        "num": "16",
        "name": "Bài 16. Thực hành: Lập chương trình máy tính",
        "topic": "Chủ đề 6. Tin học và định hướng nghề nghiệp",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.TC2a",
          "5.1.TC2a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được cấu trúc tuần tự, rẽ nhánh, lặp trong mô tả thuật toán.- Giải thích được chương trình là bản mô tả thuật toán= ngôn ngữ mà máy tính có thể “hiểu” và thực hiện",
            "kws": [
              "cấu",
              "trúc",
              "tuần",
              "nhánh"
            ],
            "short": "Sử dụng được cấu trúc tuần tự, rẽ nhánh, lặp trong mô tả thuật toán.- Giải thích được..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Thực hành: Lập chương trình máy tính trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Thực hành: Lập chương trình máy tính (SGK Tin học 9 KNTT)."
      },
      {
        "id": "g9_b17",
        "num": "17",
        "name": "Bài 17. Tin học và thế giới nghề nghiệp",
        "topic": "Chủ đề 6. Tin học và định hướng nghề nghiệp",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.3.TC2b",
          "2.6.TC2b",
          "5.4.TC2a"
        ],
        "yccd": [
          {
            "text": "Trình bày được công việc đặc thù và sản phẩm chính của người làm tin học trong ít nhất 3 nhóm nghề.- Nêu và giải thích được ý kiến cá nhân (thích hay không thích,…) về một nhóm nghề nào đó.- Nhận biết được đặc trưng cơ bản của nhóm nghệ thuộc hướng Tin học ứng dụng và nhóm nghề thuộc hướng Khoa học máy tính- Tìm hiểu được (thông qua internet và những kênh thông tin khác) công việc ở một số doanh nghiệp, công ty có sử dụng nhân lực thuộc các nhóm ngành đã được giới thiệu.- Giải thích được cả nam và nữ đều có thể thích hợp với các ngành nghề trong lĩnh vực tin học",
            "kws": [
              "công",
              "việc",
              "đặc",
              "thù"
            ],
            "short": "Trình bày được công việc đặc thù và sản phẩm chính của người làm tin học trong ít nhấ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 17. Tin học và thế giới nghề nghiệp trong SGK Tin học 9 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 17. Tin học và thế giới nghề nghiệp (SGK Tin học 9 KNTT)."
      }
    ]
  },
  "10": {
    "label": "Tin học 10 (THPT)",
    "level": "NC1",
    "levelLabel": "NC1 – Nâng cao 1 (Lớp 10–12 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 2,
    "defaultLesson": "gen10",
    "lessons": [
      {
        "id": "gen10",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 10",
        "topic": "Tất cả các chủ đề – Tin học 10 (KNTT – CT GDPT 2018)",
        "periods": 2,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 10 KNTT."
      },
      {
        "id": "g10_b1",
        "num": "1",
        "name": "Bài 1. Thông tin và xử lí thông tin",
        "topic": "CHỦ ĐỀ 1. MÁY TÍNH VÀ XÃ HỘI TRI THỨC6 tiết (4LT+2TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Phân biệt được thông tin và dữ liệu, nêu được ví dụ minh hoạ.- Chuyển đổi được giữa các đơn vị lưu trữ thông tin: B, KB, MB,...- Nêu được sự ưu việt của việc lưu trữ, xử lí và truyền thông tin bằng thiết bị số",
            "kws": [
              "phân",
              "biệt",
              "tin",
              "liệu"
            ],
            "short": "Phân biệt được thông tin và dữ liệu, nêu được ví dụ minh hoạ.- Chuyển đổi được giữa c..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (tr. 6–10): Bảng lịch trực nhật / thẻ căn cước công dân gắn chip & mã QR; phân biệt vật mang tin – dữ liệu – thông tin; bài toán tính dung lượng lưu trữ ảnh/nhạc theo B, KB, MB, GB, TB.",
        "sgkQuestion": "Câu hỏi SGK (tr. 8–10): (1) Phân biệt thông tin và dữ liệu qua ví dụ thực tế; (2) Một thẻ nhớ 16 GB lưu được khoảng bao nhiêu ảnh dung lượng 4 MB? (3) Nêu sự ưu việt của việc lưu trữ và xử lí thông tin bằng thiết bị số."
      },
      {
        "id": "g10_b2",
        "num": "2",
        "name": "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội",
        "topic": "CHỦ ĐỀ 1. MÁY TÍNH VÀ XÃ HỘI TRI THỨC6 tiết (4LT+2TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.NC1a",
          "2.1.NC1b"
        ],
        "yccd": [
          {
            "text": "Biết được vai trò của thiết bị thông minh đối với xã hội và sự phát triển của tin học.- Nêu được ví dụ cụ thể về thiết bị thông minh. Giải thích được vai trò của những thiết bị thông minh đối với sự phát triển của xã hội và cuộc cách mạng công nghiệp 4.0.- Nhận biết được một vài thiết bị số thông dụng khác ngoài máy tính để bàn và laptop, giải thích được các thiết bị đó cũng là những hệ thống xử lí thông tin.- Giới thiệu được các thành tựu nổi bật ở một số mốc thời gian để minh hoạ sự phát triển của ngành tin học",
            "kws": [
              "vai",
              "trò",
              "thiết",
              "đối"
            ],
            "short": "Biết được vai trò của thiết bị thông minh đối với xã hội và sự phát triển của tin học..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b3",
        "num": "3",
        "name": "Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản (CS)",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức (CS)",
        "periods": 2,
        "nlHint": "NLa / NLc",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích được sơ lược việc số hoá văn bản và chức năng của bảng mã chuẩn quốc tế (ASCII, Unicode).",
            "kws": [
              "việc",
              "hoá",
              "văn",
              "năng"
            ],
            "short": "Giải thích được sơ lược việc số hoá văn bản và chức năng của bảng mã chuẩn quốc tế (A..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (Bài 3): Bảng mã ASCII và bảng mã Unicode biểu diễn tiếng Việt.",
        "sgkQuestion": "Câu hỏi SGK Bài 3: Vì sao cần bảng mã Unicode để biểu diễn văn bản tiếng Việt?"
      },
      {
        "id": "g10_b4",
        "num": "4",
        "name": "Bài 4. Hệ nhị phân và dữ liệu số nguyên (CS)",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức (CS)",
        "periods": 2,
        "nlHint": "NLc",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích được ứng dụng của hệ nhị phân trong tin học; chuyển đổi được giữa hệ thập phân và hệ nhị phân, cộng/nhân nhị phân.",
            "kws": [
              "ứng",
              "nhị",
              "phân",
              "tin"
            ],
            "short": "Giải thích được ứng dụng của hệ nhị phân trong tin học; chuyển đổi được giữa hệ thập ..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (Bài 4): Đổi số nguyên dương sang hệ nhị phân, thực hiện phép cộng nhị phân.",
        "sgkQuestion": "Câu hỏi SGK Bài 4: Đổi các số thập phân 19, 45 sang hệ nhị phân và ngược lại."
      },
      {
        "id": "g10_b5",
        "num": "5",
        "name": "Bài 5. Dữ liệu lôgic (CS)",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức (CS)",
        "periods": 2,
        "nlHint": "NLc",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Thực hiện được các phép toán lôgic cơ bản AND, OR, NOT và giải thích vai trò của dữ liệu lôgic.",
            "kws": [
              "phép",
              "toán",
              "lôgic",
              "and"
            ],
            "short": "Thực hiện được các phép toán lôgic cơ bản AND, OR, NOT và giải thích vai trò của dữ l..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (Bài 5): Bảng chân lí của phép AND, OR, NOT.",
        "sgkQuestion": "Câu hỏi SGK Bài 5: Tính giá trị biểu thức lôgic kết hợp AND, OR, NOT."
      },
      {
        "id": "g10_b6",
        "num": "6",
        "name": "Bài 6. Dữ liệu âm thanh và hình ảnh (CS)",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức (CS)",
        "periods": 2,
        "nlHint": "NLc",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích được sơ lược việc số hoá âm thanh (lấy mẫu theo chu kì) và số hoá hình ảnh (điểm ảnh, hệ màu RGB).",
            "kws": [
              "việc",
              "hoá",
              "thanh",
              "lấy"
            ],
            "short": "Giải thích được sơ lược việc số hoá âm thanh (lấy mẫu theo chu kì) và số hoá hình ảnh..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (Bài 6): Điểm ảnh (pixel), độ sâu màu RGB và tần số lấy mẫu âm thanh.",
        "sgkQuestion": "Câu hỏi SGK Bài 6: Tính kích thước tệp ảnh bitmap theo độ phân giải và độ sâu màu."
      },
      {
        "id": "g10_b7",
        "num": "7",
        "name": "Bài 7. Thực hành sử dụng thiết bị số thông dụng",
        "topic": "CHỦ ĐỀ 1. MÁY TÍNH VÀ XÃ HỘI TRI THỨC6 tiết (4LT+2TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.NC1a",
          "2.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Khởi động được một số thiết bị số thông dụng, sử dụng được các tệp dữ liệu, các chức năng và phần mềm ứng dụng cơ bản cài sẵn trên các thiết bị đó",
            "kws": [
              "khởi",
              "động",
              "thiết",
              "tệp"
            ],
            "short": "Khởi động được một số thiết bị số thông dụng, sử dụng được các tệp dữ liệu, các chức ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7. Thực hành sử dụng thiết bị số thông dụng trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7. Thực hành sử dụng thiết bị số thông dụng (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b8",
        "num": "8",
        "name": "Bài 8. Mạng máy tính trong cuộc sống hiện đại",
        "topic": "CHỦ ĐỀ 2. MẠNG MÁY TÍNH VÀ INTERNET6 tiết (4LT+2TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "2.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày được những thay đổi về chất lượng cuộc sống, phương thức học tập và làm việc trong xã hội mà ở đó mạng máy tính được sử dụng phổ biến.- So sánh được mạng LAN và Internet.- Nêu được một số dịch vụ cụ thể mà Điện toán đám mây cung cấp cho người dùng.- Nêu được khái niệm Internet vạn vật (IoT).- Nêu được ví dụ cụ thể về thay đổi trong cuộc sống mà IoT đem lại. Phát biểu ý kiến cá nhân về ích lợi của IoT",
            "kws": [
              "thay",
              "đổi",
              "chất",
              "lượng"
            ],
            "short": "Trình bày được những thay đổi về chất lượng cuộc sống, phương thức học tập và làm việ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8. Mạng máy tính trong cuộc sống hiện đại trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8. Mạng máy tính trong cuộc sống hiện đại (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b9",
        "num": "9",
        "name": "Bài 9. An toàn trên không gian mạng",
        "topic": "CHỦ ĐỀ 2. MẠNG MÁY TÍNH VÀ INTERNET6 tiết (4LT+2TH)",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "2.6.NC1b",
          "4.1.NC1a",
          "4.1.NC1b",
          "4.1.NC1c",
          "4.1.NC1d",
          "4.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được những nguy cơ và tác hại nếu tham gia các hoạt động trên Internet một cách bất cẩn và thiếu hiểu biết. Trình bày được một số cách đề phòng những tác hại đó.- Nêu được một vài cách phòng vệ khi bị bắt nạt trên mạng.- Biết cách tự bảo vệ dữ liệu của cá nhân.- Trình bày được sơ lược về phần mềm độc hại. Sử dụng được một số công cụ thông dụng để ngăn ngừa và diệt phần mềm độc hại",
            "kws": [
              "nguy",
              "tác",
              "hại",
              "nếu"
            ],
            "short": "Nêu được những nguy cơ và tác hại nếu tham gia các hoạt động trên Internet một cách b..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (tr. 44–49): Thư lừa đảo trúng thưởng đòi nộp phí, tin giả phòng bệnh không nguồn, bắt nạt trong nhóm chat; phân biệt Virus, Worm (WannaCry/Melissa), Trojan; thực hành quét nhanh bằng Windows Security (Microsoft Defender).",
        "sgkQuestion": "Câu hỏi SGK (tr. 49): (1) Kể ra các nguy cơ mất an toàn trên mạng xã hội và cách phòng vệ; (2) Các trường hợp dễ nhiễm phần mềm độc hại và biện pháp phòng chống; (3) Tìm hiểu tấn công từ chối dịch vụ (DoS/DDoS) và sâu máy tính."
      },
      {
        "id": "g10_b10",
        "num": "10",
        "name": "Bài 10. Thực hành khai thác tài nguyên trên Internet",
        "topic": "CHỦ ĐỀ 2. MẠNG MÁY TÍNH VÀ INTERNET6 tiết (4LT+2TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "2.2.NC1a",
          "2.3.NC1b",
          "2.6.NC1c"
        ],
        "yccd": [
          {
            "text": "Sử dụng được một số chức năng xử lí thông tin trên máy PC và thiết bị số, ví dụ dịch tự động văn bản hay tiếng nói.- Khai thác được một số dịch vụ và tài nguyên trên Internet phục vụ học tập gồm: phần mềm dịch, nguồn học liệu mở trên Internet",
            "kws": [
              "năng",
              "tin",
              "máy",
              "thiết"
            ],
            "short": "Sử dụng được một số chức năng xử lí thông tin trên máy PC và thiết bị số, ví dụ dịch ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10. Thực hành khai thác tài nguyên trên Internet trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10. Thực hành khai thác tài nguyên trên Internet (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b11",
        "num": "11",
        "name": "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền",
        "topic": "CHỦ ĐỀ 3. ĐẠO ĐỨC, PHÁP LUẬT VÀ VĂN HOÁ TRONG MÔI TRƯỜNG SỐ(2 LT)",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "4.1.NC1b",
          "4.3.NC1a",
          "4.3.NC1b"
        ],
        "yccd": [
          {
            "text": "Nêu được một số vấn đề nảy sinh về pháp luật, đạo đức, văn hoá khi việc giao tiếp qua mạng trở nên phổ biến.- Nêu được ví dụ minh hoạ sự vi phạm bản quyền thông tin và sản phẩm số, qua ví dụ đó giải thích được sự vi phạm đã diễn ra thế nào và có thể dẫn tới hậu quả gì.- Trình bày và giải thích được một số nội dung cơ bản của Luật Công nghệ thông tin, Nghị định về quản lí, cung cấp, sử dụng các sản phẩm và dịch vụ Công nghệ thông tin, Luật An ninh mạng. Nêu được ví dụ minh hoạ.- Giải thích được một số khía cạnh pháp lí của vấn đề bản quyền, của việc sở hữu, sử dụng và trao đổi thông tin trong môi trường số. Nêu được ví dụ minh hoạ.- Vận dụng được Luật và Nghị định nêu trên để xác định được tính hợp pháp của một hành vi nào đó trong lĩnh vực quản lí, cung cấp, sử dụng các sản phẩm và dịch vụ Công nghệ thông tin.- Nêu được ví dụ về những tác hại của việc chia sẻ và phổ biến thông tin một cách bất cẩn.- Nêu được một vài biện pháp đơn giản và thông dụng để nâng cao tính an toàn và hợp pháp của việc chia sẻ thông tin trong môi trường số",
            "kws": [
              "vấn",
              "nảy",
              "sinh",
              "pháp"
            ],
            "short": "Nêu được một số vấn đề nảy sinh về pháp luật, đạo đức, văn hoá khi việc giao tiếp qua..."
          }
        ],
        "sgkExample": "SGK Tin học 10 KNTT (tr. 55–62): Đăng ảnh người khác không xin phép, sao chép bài viết/nhạc/phần mềm không bản quyền; nội dung Luật CNTT, Luật An ninh mạng và Bộ quy tắc ứng xử trên mạng xã hội.",
        "sgkQuestion": "Câu hỏi SGK (tr. 62): (1) Phân tích tình huống vi phạm bản quyền sản phẩm số và hậu quả; (2) Vận dụng Luật CNTT / Luật An ninh mạng xác định tính hợp pháp của một hành vi chia sẻ thông tin trên mạng."
      },
      {
        "id": "g10_b12",
        "num": "12",
        "name": "Bài 12. Phần mềm thiết kế đồ họa",
        "topic": "CHỦ ĐỀ 4. ỨNG DỤNG TIN HỌC8 tiết (3LT+5TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "5.2.NC1a",
          "5.2.NC1b"
        ],
        "yccd": [
          {
            "text": "Sử dụng được một số chức năng cơ bản của phần mềm thiết kế đồ hoạ.- Biết được khái niệm về thiết kế đồ họa.- Phân biệt được đồ họa vectơ và đồ họa điểm",
            "kws": [
              "năng",
              "phần",
              "mềm",
              "thiết"
            ],
            "short": "Sử dụng được một số chức năng cơ bản của phần mềm thiết kế đồ hoạ.- Biết được khái ni..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12. Phần mềm thiết kế đồ họa trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12. Phần mềm thiết kế đồ họa (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b13",
        "num": "13",
        "name": "Bài 13. Bổ sung các đối tượng đồ họa",
        "topic": "CHỦ ĐỀ 4. ỨNG DỤNG TIN HỌC8 tiết (3LT+5TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a",
          "5.2.NC1a",
          "5.2.NC1b"
        ],
        "yccd": [
          {
            "text": "Biết được một số chức năng của các lệnh tạo, điều chỉnh các đối tượng đồ họa đơn giản.- Phân biệt được các thành phần và kiểu tô màu cho mỗi đối tượng đồ họa.- Biết các phép ghép trên hai hay nhiều đối tượng đồ họa.- Thành thạo thao tác vẽ hình khối và điều chỉnh hình khối.- Thực hiện được các phép ghép hình để tạo hình phức tạp từ những hình đơn giản.- Tạo được sản phẩm số đơn giản, hữu ích và thực tế như thiết kế logo, tạo banner, topic quảng cáo, băng-rôn, áp phích, poster và thiệp chúc mừng,…",
            "kws": [
              "năng",
              "lệnh",
              "tạo",
              "điều"
            ],
            "short": "Biết được một số chức năng của các lệnh tạo, điều chỉnh các đối tượng đồ họa đơn giản..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13. Bổ sung các đối tượng đồ họa trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13. Bổ sung các đối tượng đồ họa (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b14",
        "num": "14",
        "name": "Bài 14. Làm việc với đối tượng đường và văn bản",
        "topic": "CHỦ ĐỀ 4. ỨNG DỤNG TIN HỌC8 tiết (3LT+5TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a",
          "5.2.NC1a",
          "5.2.NC1b"
        ],
        "yccd": [
          {
            "text": "Biết các thao tác chỉnh sửa hình.- Biết tạo và định dạng văn bản",
            "kws": [
              "thao",
              "tác",
              "chỉnh",
              "sửa"
            ],
            "short": "Biết các thao tác chỉnh sửa hình.- Biết tạo và định dạng văn bản"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14. Làm việc với đối tượng đường và văn bản trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14. Làm việc với đối tượng đường và văn bản (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b15",
        "num": "15",
        "name": "Bài 15. Hoàn thiện hình ảnh đồ họa",
        "topic": "CHỦ ĐỀ 4. ỨNG DỤNG TIN HỌC8 tiết (3LT+5TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a",
          "5.2.NC1a",
          "5.2.NC1b"
        ],
        "yccd": [
          {
            "text": "Phân tích và triển khai một yêu cầu thiết kế cụ thể.- Tạo được sản phẩm số đơn giản, hữu ích và thực tế như thiết kế logo, tạo banner, topic quảng cáo, băng-rôn, áp phích, poster và thiệp chúc mừng,…",
            "kws": [
              "phân",
              "tích",
              "triển",
              "khai"
            ],
            "short": "Phân tích và triển khai một yêu cầu thiết kế cụ thể.- Tạo được sản phẩm số đơn giản, ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Hoàn thiện hình ảnh đồ họa trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Hoàn thiện hình ảnh đồ họa (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b16",
        "num": "16",
        "name": "Bài 16. Ngôn ngữ lập trình bậc cao và Python",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Viết và thực hiện được một vài chương trình có sử dụng: hằng, biến, các cấu trúc điều khiển, các toán tử, các kiểu dữ liệu chuẩn, các câu lệnh vào",
            "kws": [
              "viết",
              "vài",
              "chương",
              "hằng"
            ],
            "short": "Viết và thực hiện được một vài chương trình có sử dụng: hằng, biến, các cấu trúc điều..."
          },
          {
            "text": "ra. Qua đó phát triển được năng lực giải quyết vấn đề và sáng tạo, rèn luyện được phẩm chất chăm chỉ, kiên trì và cẩn thận trong học và tự học",
            "kws": [
              "phát",
              "triển",
              "năng",
              "lực"
            ],
            "short": "ra. Qua đó phát triển được năng lực giải quyết vấn đề và sáng tạo, rèn luyện được phẩ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Ngôn ngữ lập trình bậc cao và Python trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Ngôn ngữ lập trình bậc cao và Python (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b17",
        "num": "17",
        "name": "Bài 17. Biến và lệnh gán",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 17. Biến và lệnh gán trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 17. Biến và lệnh gán (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b18",
        "num": "18",
        "name": "Bài 18. Các lệnh vào ra đơn giản",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 18. Các lệnh vào ra đơn giản trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 18. Các lệnh vào ra đơn giản (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b19",
        "num": "19",
        "name": "Bài 19. Câu lệnh rẽ nhánh if",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 19. Câu lệnh rẽ nhánh if trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 19. Câu lệnh rẽ nhánh if (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b20",
        "num": "20",
        "name": "Bài 20. Câu lệnh lặp For",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 20. Câu lệnh lặp For trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 20. Câu lệnh lặp For (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b21",
        "num": "21",
        "name": "Bài 21. Câu lệnh lặp While",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Viết và thực hiện được một vài chương trình có sử dụng: hằng, biến, các cấu trúc điều khiển, các toán tử, các kiểu dữ liệu chuẩn và mảng, các câu lệnh vào",
            "kws": [
              "viết",
              "vài",
              "chương",
              "hằng"
            ],
            "short": "Viết và thực hiện được một vài chương trình có sử dụng: hằng, biến, các cấu trúc điều..."
          },
          {
            "text": "ra, . Qua đó phát triển được năng lực giải quyết vấn đề và sáng tạo, rèn luyện được phẩm chất chăm chỉ, kiên trì và cẩn thận trong học và tự học",
            "kws": [
              "phát",
              "triển",
              "năng",
              "lực"
            ],
            "short": "ra, . Qua đó phát triển được năng lực giải quyết vấn đề và sáng tạo, rèn luyện được p..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 21. Câu lệnh lặp While trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 21. Câu lệnh lặp While (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b22",
        "num": "22",
        "name": "Bài 22. Kiểu dữ liệu danh sách",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 22. Kiểu dữ liệu danh sách trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 22. Kiểu dữ liệu danh sách (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b23",
        "num": "23",
        "name": "Bài 23. Một số lệnh làm việc với dữ liệu danh sách",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 23. Một số lệnh làm việc với dữ liệu danh sách trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 23. Một số lệnh làm việc với dữ liệu danh sách (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b24",
        "num": "24",
        "name": "Bài 24. Xâu kí tự",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 24. Xâu kí tự trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 24. Xâu kí tự (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b25",
        "num": "25",
        "name": "Bài 25. Một số lệnh làm việc với xâu kí tự",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 25. Một số lệnh làm việc với xâu kí tự trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 25. Một số lệnh làm việc với xâu kí tự (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b26",
        "num": "26",
        "name": "Bài 26. Hàm trong Python",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Viết được chương trình có sử dụng chương trình con trong thư viện chuẩn.- Viết được chương trình con biểu diễn một thuật toán đơn giản và viết được chương trình có sử dụng chương trình con",
            "kws": [
              "viết",
              "chương",
              "con",
              "thư"
            ],
            "short": "Viết được chương trình có sử dụng chương trình con trong thư viện chuẩn.- Viết được c..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 26. Hàm trong Python trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 26. Hàm trong Python (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b27",
        "num": "27",
        "name": "Bài 27. Tham số của hàm",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 27. Tham số của hàm trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 27. Tham số của hàm (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b28",
        "num": "28",
        "name": "Bài 28. Phạm vi của biến",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Viết được chương trình con biểu diễn một thuật toán đơn giản và viết được chương trình có sử dụng chương trình con này",
            "kws": [
              "viết",
              "chương",
              "con",
              "biểu"
            ],
            "short": "Viết được chương trình con biểu diễn một thuật toán đơn giản và viết được chương trìn..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 28. Phạm vi của biến trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 28. Phạm vi của biến (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b29",
        "num": "29",
        "name": "Bài 29. Nhận biết lỗi chương trình",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Kiểm thử và gỡ lỗi được chương trình.- Biết và phân loại được một số loại lỗi chương trình.- Biết được một vài lỗi ngoại lệ thường gặp",
            "kws": [
              "kiểm",
              "thử",
              "lỗi",
              "chương"
            ],
            "short": "Kiểm thử và gỡ lỗi được chương trình.- Biết và phân loại được một số loại lỗi chương ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 29. Nhận biết lỗi chương trình trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 29. Nhận biết lỗi chương trình (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b30",
        "num": "30",
        "name": "Bài 30. Kiểm thử và gỡ lỗi chương trình",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 1,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 30. Kiểm thử và gỡ lỗi chương trình trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 30. Kiểm thử và gỡ lỗi chương trình (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b31",
        "num": "31",
        "name": "Bài 31. Thực hành viết chương trình đơn giản",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Đọc hiểu được chương trình đơn giản",
            "kws": [
              "đọc",
              "hiểu",
              "chương",
              "đơn"
            ],
            "short": "Đọc hiểu được chương trình đơn giản"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 31. Thực hành viết chương trình đơn giản trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 31. Thực hành viết chương trình đơn giản (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b32",
        "num": "32",
        "name": "Bài 32. Ôn tập lập trình Python",
        "topic": "CHỦ ĐỀ 5. GIẢI QUYẾT VẤN ĐỀ VỚI SỰ TRỢ GIÚP CỦA MÁY TÍNH36 tiết (15LT + 21TH)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Viết và thực hiện được chương trình giải quyết bài toán đơn giản có vận dụng kiến thức liên môn",
            "kws": [
              "viết",
              "chương",
              "quyết",
              "bài"
            ],
            "short": "Viết và thực hiện được chương trình giải quyết bài toán đơn giản có vận dụng kiến thứ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 32. Ôn tập lập trình Python trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 32. Ôn tập lập trình Python (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b33",
        "num": "33",
        "name": "Bài 33. Nghề thiết kế đồ họa máy tính",
        "topic": "CHỦ ĐỀ 6. HƯỚNG NGHIỆP VỚI TIN HỌC4 tiết LT",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.NC1a",
          "1.1.NC1b",
          "1.2.NC1a",
          "5.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Tự tìm kiếm và khai thác được thông tin hướng nghiệp (qua các chương trình đào tạo, thông báo tuyển dụng nhân lực,...) về một vài ngành nghề khác trong lĩnh vực tin học.- Giao lưu được với bạn bè qua các kênh truyền thông tin số để tham khảo và trao đổi ý kiến về những thông tin trên",
            "kws": [
              "tìm",
              "kiếm",
              "khai",
              "thác"
            ],
            "short": "Tự tìm kiếm và khai thác được thông tin hướng nghiệp (qua các chương trình đào tạo, t..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 33. Nghề thiết kế đồ họa máy tính trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 33. Nghề thiết kế đồ họa máy tính (SGK Tin học 10 KNTT)."
      },
      {
        "id": "g10_b34",
        "num": "34",
        "name": "Bài 34. Nghề phát triển phần mềm",
        "topic": "CHỦ ĐỀ 6. HƯỚNG NGHIỆP VỚI TIN HỌC4 tiết LT",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.2.NC1a",
          "2.2.NC1c",
          "5.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày được thông tin hướng nghiệp về nhóm nghề Thiết kế và Lập trình thông qua phân tích nghiệp vụ của một số nghề điển hình (Ví dụ: Thiết kế đồ hoạ, Thiết kế trò chơi máy tính, Lập trình viên, Phân tích thiết kế hệ thống,...):- Những nét sơ lược về công việc chính mà người làm nghề phải thực hiện.- Yêu cầu thiết yếu về kiến thức và kĩ năng cần có để làm nghề.- Ngành học có liên quan ở các bậc học tiếp theo.- Nhu cầu nhân lực hiện tại và tương lai của nhóm nghề đó",
            "kws": [
              "tin",
              "hướng",
              "nghiệp",
              "nhóm"
            ],
            "short": "Trình bày được thông tin hướng nghiệp về nhóm nghề Thiết kế và Lập trình thông qua ph..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 34. Nghề phát triển phần mềm trong SGK Tin học 10 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 34. Nghề phát triển phần mềm (SGK Tin học 10 KNTT)."
      }
    ]
  },
  "11": {
    "label": "Tin học 11 (THPT)",
    "level": "NC1",
    "levelLabel": "NC1 – Nâng cao 1 (Lớp 10–12 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 2,
    "defaultLesson": "gen11",
    "lessons": [
      {
        "id": "gen11",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 11",
        "topic": "Tất cả các chủ đề – Tin học 11 (KNTT – CT GDPT 2018)",
        "periods": 2,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 11 KNTT."
      },
      {
        "id": "g11_b1",
        "num": "1",
        "name": "Bài 1. Hệ điều hành",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày sơ lược lịch sử phát triển hệ điều hành cho PC (thương mại và nguồn mở) và thiết bị di động; vai trò của hệ điều hành",
            "kws": [
              "lịch",
              "phát",
              "triển",
              "điều"
            ],
            "short": "Trình bày sơ lược lịch sử phát triển hệ điều hành cho PC (thương mại và nguồn mở) và ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 1. Hệ điều hành trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 1. Hệ điều hành (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b2",
        "num": "2",
        "name": "Bài 2. Thực hành sử dụng hệ điều hành",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được một số chức năng cơ bản của hệ điều hành PC và tiện ích trên thiết bị di động",
            "kws": [
              "năng",
              "điều",
              "tiện",
              "ích"
            ],
            "short": "Sử dụng được một số chức năng cơ bản của hệ điều hành PC và tiện ích trên thiết bị di..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Thực hành sử dụng hệ điều hành trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Thực hành sử dụng hệ điều hành (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b3",
        "num": "3",
        "name": "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.3.NC1a",
          "5.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày khái niệm bản quyền phần mềm, giấy phép công cộng (GNU GPL), phần mềm miễn phí; so sánh phần mềm nguồn mở với phần mềm thương mại",
            "kws": [
              "khái",
              "niệm",
              "quyền",
              "phần"
            ],
            "short": "Trình bày khái niệm bản quyền phần mềm, giấy phép công cộng (GNU GPL), phần mềm miễn ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b4",
        "num": "4",
        "name": "Bài 4. Bên trong máy tính",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Nhận biết chức năng các bộ phận bên trong máy tính (CPU, RAM, ROM, bộ nhớ ngoài) và mạch logic AND, OR, NOT",
            "kws": [
              "năng",
              "phận",
              "bên",
              "máy"
            ],
            "short": "Nhận biết chức năng các bộ phận bên trong máy tính (CPU, RAM, ROM, bộ nhớ ngoài) và m..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 4. Bên trong máy tính trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 4. Bên trong máy tính (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b5",
        "num": "5",
        "name": "Bài 5. Kết nối máy tính với các thiết bị số",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a",
          "5.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Đọc hiểu thông số kĩ thuật cơ bản của máy tính/thiết bị ngoại vi; kết nối máy tính với các thiết bị số thông dụng",
            "kws": [
              "đọc",
              "hiểu",
              "thuật",
              "máy"
            ],
            "short": "Đọc hiểu thông số kĩ thuật cơ bản của máy tính/thiết bị ngoại vi; kết nối máy tính vớ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 5. Kết nối máy tính với các thiết bị số trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 5. Kết nối máy tính với các thiết bị số (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b6",
        "num": "6",
        "name": "Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet",
        "topic": "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "2.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng được công cụ lưu trữ trực tuyến (Google Drive, OneDrive...) để tải lên, tổ chức và chia sẻ tệp an toàn",
            "kws": [
              "công",
              "lưu",
              "trữ",
              "trực"
            ],
            "short": "Sử dụng được công cụ lưu trữ trực tuyến (Google Drive, OneDrive...) để tải lên, tổ ch..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b7",
        "num": "7",
        "name": "Bài 7. Thực hành tìm kiếm thông tin trên Internet",
        "topic": "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.1.NC1a",
          "1.1.NC1b"
        ],
        "yccd": [
          {
            "text": "Sử dụng được máy tìm kiếm nâng cao (toán tử tìm kiếm, tìm kiếm bằng giọng nói/hình ảnh) để lọc kết quả hiệu quả",
            "kws": [
              "máy",
              "tìm",
              "kiếm",
              "nâng"
            ],
            "short": "Sử dụng được máy tìm kiếm nâng cao (toán tử tìm kiếm, tìm kiếm bằng giọng nói/hình ản..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7. Thực hành tìm kiếm thông tin trên Internet trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7. Thực hành tìm kiếm thông tin trên Internet (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b8",
        "num": "8",
        "name": "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội",
        "topic": "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.1.NC1a",
          "2.2.NC1b",
          "4.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng thành thạo tính năng phân loại, đánh dấu email và thiết lập quyền riêng tư trên mạng xã hội",
            "kws": [
              "thạo",
              "tính",
              "năng",
              "phân"
            ],
            "short": "Sử dụng thành thạo tính năng phân loại, đánh dấu email và thiết lập quyền riêng tư tr..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b9",
        "num": "9",
        "name": "Bài 9. Giao tiếp an toàn trên Internet",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "2.5.NC1a",
          "4.1.NC1b",
          "4.2.NC1a",
          "4.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được một số dạng lừa đảo phổ biến trên mạng và biện pháp phòng tránh. Giao tiếp văn hoá, tôn trọng người khác và tuân thủ pháp luật",
            "kws": [
              "dạng",
              "lừa",
              "đảo",
              "phổ"
            ],
            "short": "Nêu được một số dạng lừa đảo phổ biến trên mạng và biện pháp phòng tránh. Giao tiếp v..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 9. Giao tiếp an toàn trên Internet trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 9. Giao tiếp an toàn trên Internet (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b10",
        "num": "10",
        "name": "Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí",
        "topic": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Nhận biết nhu cầu lưu trữ, cập nhật và khai thác dữ liệu phục vụ bài toán quản lí thực tế",
            "kws": [
              "nhu",
              "cầu",
              "lưu",
              "trữ"
            ],
            "short": "Nhận biết nhu cầu lưu trữ, cập nhật và khai thác dữ liệu phục vụ bài toán quản lí thự..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b11",
        "num": "11",
        "name": "Bài 11. Cơ sở dữ liệu",
        "topic": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được khái niệm cơ sở dữ liệu (CSDL) và các thuộc tính cơ bản của CSDL",
            "kws": [
              "khái",
              "niệm",
              "liệu",
              "csdl"
            ],
            "short": "Nêu được khái niệm cơ sở dữ liệu (CSDL) và các thuộc tính cơ bản của CSDL"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 11. Cơ sở dữ liệu trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 11. Cơ sở dữ liệu (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b12",
        "num": "12",
        "name": "Bài 12. Hệ quản trị CSDL và hệ CSDL",
        "topic": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày khái niệm hệ quản trị CSDL, hệ CSDL và các chức năng cơ bản của hệ QTCSDL",
            "kws": [
              "khái",
              "niệm",
              "quản",
              "trị"
            ],
            "short": "Trình bày khái niệm hệ quản trị CSDL, hệ CSDL và các chức năng cơ bản của hệ QTCSDL"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12. Hệ quản trị CSDL và hệ CSDL trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12. Hệ quản trị CSDL và hệ CSDL (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b13",
        "num": "13",
        "name": "Bài 13. Cơ sở dữ liệu quan hệ",
        "topic": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích được khái niệm bảng, bản ghi, trường, khoá chính, khoá ngoài và liên kết giữa các bảng",
            "kws": [
              "khái",
              "niệm",
              "bảng",
              "ghi"
            ],
            "short": "Giải thích được khái niệm bảng, bản ghi, trường, khoá chính, khoá ngoài và liên kết g..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13. Cơ sở dữ liệu quan hệ trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13. Cơ sở dữ liệu quan hệ (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b14",
        "num": "14",
        "name": "Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc",
        "topic": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày được các nhóm câu lệnh DDL, DML, DCL và viết được câu lệnh SELECT, INSERT, UPDATE, DELETE cơ bản",
            "kws": [
              "nhóm",
              "câu",
              "lệnh",
              "ddl"
            ],
            "short": "Trình bày được các nhóm câu lệnh DDL, DML, DCL và viết được câu lệnh SELECT, INSERT, ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b15",
        "num": "15",
        "name": "Bài 15. Bảo mật và an toàn cơ sở dữ liệu",
        "topic": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "4.1.NC1b",
          "4.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Nêu được tầm quan trọng và một số biện pháp bảo mật, phân quyền, sao lưu dữ liệu trong hệ CSDL",
            "kws": [
              "tầm",
              "quan",
              "trọng",
              "biện"
            ],
            "short": "Nêu được tầm quan trọng và một số biện pháp bảo mật, phân quyền, sao lưu dữ liệu tron..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Bảo mật và an toàn cơ sở dữ liệu trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Bảo mật và an toàn cơ sở dữ liệu (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b16",
        "num": "16",
        "name": "Bài 16. Công việc quản trị cơ sở dữ liệu",
        "topic": "Chủ đề 5. Hướng nghiệp với tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày công việc chính, yêu cầu kiến thức kĩ năng và nhu cầu nhân lực của nghề Quản trị cơ sở dữ liệu",
            "kws": [
              "công",
              "việc",
              "chính",
              "yêu"
            ],
            "short": "Trình bày công việc chính, yêu cầu kiến thức kĩ năng và nhu cầu nhân lực của nghề Quả..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Công việc quản trị cơ sở dữ liệu trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Công việc quản trị cơ sở dữ liệu (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b17",
        "num": "17",
        "name": "Bài 17. Quản trị cơ sở dữ liệu trên máy tính",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "5.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Giới thiệu phần mềm hệ QTCSDL (HeidiSQL / MySQL / Access) và thao tác khởi tạo môi trường làm việc",
            "kws": [
              "giới",
              "thiệu",
              "phần",
              "mềm"
            ],
            "short": "Giới thiệu phần mềm hệ QTCSDL (HeidiSQL / MySQL / Access) và thao tác khởi tạo môi tr..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 17. Quản trị cơ sở dữ liệu trên máy tính trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 17. Quản trị cơ sở dữ liệu trên máy tính (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b18",
        "num": "18",
        "name": "Bài 18. Thực hành xác định cấu trúc bảng và các trường khóa",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Xác định cấu trúc bảng, kiểu dữ liệu, khoá chính và khoá chống trùng lặp cho bài toán quản lí âm nhạc/học tập",
            "kws": [
              "xác",
              "định",
              "cấu",
              "trúc"
            ],
            "short": "Xác định cấu trúc bảng, kiểu dữ liệu, khoá chính và khoá chống trùng lặp cho bài toán..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 18. Thực hành xác định cấu trúc bảng và các trường khóa trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 18. Thực hành xác định cấu trúc bảng và các trường khóa (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b19",
        "num": "19",
        "name": "Bài 19. Thực hành tạo lập CSDL và các bảng",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Tạo lập được CSDL mới và các bảng dữ liệu với khoá chính bằng phần mềm quản trị CSDL",
            "kws": [
              "tạo",
              "lập",
              "csdl",
              "mới"
            ],
            "short": "Tạo lập được CSDL mới và các bảng dữ liệu với khoá chính bằng phần mềm quản trị CSDL"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 19. Thực hành tạo lập CSDL và các bảng trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 19. Thực hành tạo lập CSDL và các bảng (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b20",
        "num": "20",
        "name": "Bài 20. Thực hành tạo lập các bảng có khóa ngoài",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Thiết lập được trường khoá ngoài và ràng buộc liên kết giữa các bảng",
            "kws": [
              "thiết",
              "lập",
              "trường",
              "khoá"
            ],
            "short": "Thiết lập được trường khoá ngoài và ràng buộc liên kết giữa các bảng"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 20. Thực hành tạo lập các bảng có khóa ngoài trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 20. Thực hành tạo lập các bảng có khóa ngoài (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b21",
        "num": "21",
        "name": "Bài 21. Thực hành cập nhật và truy vấn các bảng dữ liệu",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Thực hiện thêm, sửa, xóa bản ghi và truy vấn dữ liệu trên một bảng",
            "kws": [
              "thêm",
              "sửa",
              "xóa",
              "ghi"
            ],
            "short": "Thực hiện thêm, sửa, xóa bản ghi và truy vấn dữ liệu trên một bảng"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 21. Thực hành cập nhật và truy vấn các bảng dữ liệu trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 21. Thực hành cập nhật và truy vấn các bảng dữ liệu (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b22",
        "num": "22",
        "name": "Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Cập nhật dữ liệu trên bảng có khoá ngoài đảm bảo toàn vẹn tham chiếu",
            "kws": [
              "cập",
              "nhật",
              "liệu",
              "bảng"
            ],
            "short": "Cập nhật dữ liệu trên bảng có khoá ngoài đảm bảo toàn vẹn tham chiếu"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b23",
        "num": "23",
        "name": "Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "1.3.NC1a",
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Thực hiện truy vấn kết nối (JOIN) nhiều bảng để trích xuất thông tin tổng hợp",
            "kws": [
              "truy",
              "vấn",
              "kết",
              "nối"
            ],
            "short": "Thực hiện truy vấn kết nối (JOIN) nhiều bảng để trích xuất thông tin tổng hợp"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b24",
        "num": "24",
        "name": "Bài 24. Thực hành sao lưu dữ liệu",
        "topic": "Chủ đề 6. Thực hành tạo và khai thác CSDL (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "4.1.NC1b"
        ],
        "yccd": [
          {
            "text": "Thực hiện sao lưu (backup) và phục hồi (restore) cơ sở dữ liệu an toàn",
            "kws": [
              "sao",
              "lưu",
              "backup",
              "phục"
            ],
            "short": "Thực hiện sao lưu (backup) và phục hồi (restore) cơ sở dữ liệu an toàn"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 24. Thực hành sao lưu dữ liệu trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 24. Thực hành sao lưu dữ liệu (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b25",
        "num": "25",
        "name": "Bài 25. Phần mềm chỉnh sửa ảnh",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng chức năng cơ bản của phần mềm chỉnh sửa ảnh (GIMP): cắt, xoay, thay đổi kích thước ảnh",
            "kws": [
              "năng",
              "phần",
              "mềm",
              "chỉnh"
            ],
            "short": "Sử dụng chức năng cơ bản của phần mềm chỉnh sửa ảnh (GIMP): cắt, xoay, thay đổi kích ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 25. Phần mềm chỉnh sửa ảnh trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 25. Phần mềm chỉnh sửa ảnh (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b26",
        "num": "26",
        "name": "Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng công cụ chỉnh độ sáng/tương phản/màu sắc và tạo vùng chọn đối tượng trong ảnh",
            "kws": [
              "công",
              "chỉnh",
              "sáng",
              "tương"
            ],
            "short": "Sử dụng công cụ chỉnh độ sáng/tương phản/màu sắc và tạo vùng chọn đối tượng trong ảnh"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b27",
        "num": "27",
        "name": "Bài 27. Công cụ vẽ và một số ứng dụng",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng công cụ vẽ, tẩy, nhân bản và lớp ảnh (layer) để tẩy xóa/chỉnh sửa chi tiết ảnh",
            "kws": [
              "công",
              "tẩy",
              "nhân",
              "lớp"
            ],
            "short": "Sử dụng công cụ vẽ, tẩy, nhân bản và lớp ảnh (layer) để tẩy xóa/chỉnh sửa chi tiết ản..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 27. Công cụ vẽ và một số ứng dụng trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 27. Công cụ vẽ và một số ứng dụng (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b28",
        "num": "28",
        "name": "Bài 28. Tạo ảnh động",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Tạo được ảnh động (GIF) từ nhiều khung hình và lớp ảnh",
            "kws": [
              "tạo",
              "ảnh",
              "động",
              "gif"
            ],
            "short": "Tạo được ảnh động (GIF) từ nhiều khung hình và lớp ảnh"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 28. Tạo ảnh động trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 28. Tạo ảnh động (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b29",
        "num": "29",
        "name": "Bài 29. Khám phá phần mềm làm phim",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Làm quen giao diện, nhập tư liệu ảnh/video/âm thanh và sắp xếp trên thanh thời gian (timeline)",
            "kws": [
              "làm",
              "quen",
              "giao",
              "diện"
            ],
            "short": "Làm quen giao diện, nhập tư liệu ảnh/video/âm thanh và sắp xếp trên thanh thời gian (..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 29. Khám phá phần mềm làm phim trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 29. Khám phá phần mềm làm phim (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b30",
        "num": "30",
        "name": "Bài 30. Biên tập phim",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Cắt ghép đoạn phim, thêm hiệu ứng chuyển cảnh, chữ phụ đề và lồng âm thanh",
            "kws": [
              "cắt",
              "ghép",
              "đoạn",
              "phim"
            ],
            "short": "Cắt ghép đoạn phim, thêm hiệu ứng chuyển cảnh, chữ phụ đề và lồng âm thanh"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 30. Biên tập phim trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 30. Biên tập phim (SGK Tin học 11 KNTT)."
      },
      {
        "id": "g11_b31",
        "num": "31",
        "name": "Bài 31. Thực hành tạo phim hoạt hình",
        "topic": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Hoàn thiện và xuất bản được đoạn phim ngắn/phim hoạt hình đáp ứng yêu cầu thực tiễn",
            "kws": [
              "hoàn",
              "thiện",
              "xuất",
              "đoạn"
            ],
            "short": "Hoàn thiện và xuất bản được đoạn phim ngắn/phim hoạt hình đáp ứng yêu cầu thực tiễn"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 31. Thực hành tạo phim hoạt hình trong SGK Tin học 11 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 31. Thực hành tạo phim hoạt hình (SGK Tin học 11 KNTT)."
      }
    ]
  },
  "12": {
    "label": "Tin học 12 (THPT)",
    "level": "NC1",
    "levelLabel": "NC1 – Nâng cao 1 (Lớp 10–12 · TT 02/2025 & CV 3456)",
    "defaultPeriods": 2,
    "defaultLesson": "gen12",
    "lessons": [
      {
        "id": "gen12",
        "num": 0,
        "name": "Kiểm tra chung bất kì bài nào – Tin học 12",
        "topic": "Tất cả các chủ đề – Tin học 12 (KNTT – CT GDPT 2018)",
        "periods": 2,
        "nlHint": "NLa–NLe phù hợp bài học",
        "nlsCodes": [],
        "yccd": [],
        "sgkExample": "Tham khảo trực tiếp mục Hoạt động / Kiến thức mới trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Tham khảo hệ thống Câu hỏi giữa bài, Luyện tập và Vận dụng cuối bài trong SGK Tin học 12 KNTT."
      },
      {
        "id": "g12_b1",
        "num": "1",
        "name": "Bài 1. Làm quen với Trí tuệ nhân tạo",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "6.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích sơ lược khái niệm Trí tuệ nhân tạo (AI), các đặc trưng cơ bản của AI và nêu ví dụ minh hoạ",
            "kws": [
              "khái",
              "niệm",
              "trí",
              "tuệ"
            ],
            "short": "Giải thích sơ lược khái niệm Trí tuệ nhân tạo (AI), các đặc trưng cơ bản của AI và nê..."
          }
        ],
        "sgkExample": "SGK Tin học 12 KNTT (Bài 1): Trợ lí ảo (Siri, Google Assistant), nhận dạng khuôn mặt/vân tay, dịch máy tự động, xe tự lái, ChatGPT; phân biệt AI hẹp (ANI) và AI tổng quát (AGI).",
        "sgkQuestion": "Câu hỏi SGK: (1) Nêu các đặc trưng cơ bản của Trí tuệ nhân tạo (khả năng học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề); (2) Nêu ví dụ ứng dụng AI trong học tập và đời sống."
      },
      {
        "id": "g12_b2",
        "num": "2",
        "name": "Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống",
        "topic": "Chủ đề 1. Máy tính và xã hội tri thức",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "6.2.NC1c",
          "4.3.NC1b"
        ],
        "yccd": [
          {
            "text": "Chỉ ra một số lĩnh vực ứng dụng AI và nêu cảnh báo về rủi ro, đạo đức, pháp lí của sự phát triển AI",
            "kws": [
              "chỉ",
              "lĩnh",
              "vực",
              "ứng"
            ],
            "short": "Chỉ ra một số lĩnh vực ứng dụng AI và nêu cảnh báo về rủi ro, đạo đức, pháp lí của sự..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b3",
        "num": "3",
        "name": "Bài 3. Một số thiết bị mạng thông dụng",
        "topic": "Chủ đề 2. Mạng máy tính và Internet",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Nêu chức năng chính của thiết bị mạng thông dụng (Hub, Switch, Router, Modem, Access Point) và kết nối thiết bị vào mạng",
            "kws": [
              "năng",
              "chính",
              "thiết",
              "mạng"
            ],
            "short": "Nêu chức năng chính của thiết bị mạng thông dụng (Hub, Switch, Router, Modem, Access ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 3. Một số thiết bị mạng thông dụng trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 3. Một số thiết bị mạng thông dụng (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b4",
        "num": "4",
        "name": "Bài 4. Giao thức mạng",
        "topic": "Chủ đề 2. Mạng máy tính và Internet",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Mô tả sơ lược vai trò và chức năng của giao thức mạng nói chung và giao thức TCP/IP",
            "kws": [
              "vai",
              "trò",
              "năng",
              "giao"
            ],
            "short": "Mô tả sơ lược vai trò và chức năng của giao thức mạng nói chung và giao thức TCP/IP"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 4. Giao thức mạng trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 4. Giao thức mạng (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b5",
        "num": "5",
        "name": "Bài 5. Thực hành chia sẻ tài nguyên trên mạng",
        "topic": "Chủ đề 2. Mạng máy tính và Internet",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.2.NC1a",
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Thực hành kết nối thiết bị số vào mạng và chia sẻ tệp, thư mục, máy in trong mạng cục bộ an toàn",
            "kws": [
              "kết",
              "nối",
              "thiết",
              "vào"
            ],
            "short": "Thực hành kết nối thiết bị số vào mạng và chia sẻ tệp, thư mục, máy in trong mạng cục..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 5. Thực hành chia sẻ tài nguyên trên mạng trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 5. Thực hành chia sẻ tài nguyên trên mạng (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b6",
        "num": "6",
        "name": "Bài 6. Giao tiếp và ứng xử trong không gian mạng",
        "topic": "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số",
        "periods": 2,
        "nlHint": "NLb (Ứng xử số)",
        "nlsCodes": [
          "2.5.NC1a",
          "4.3.NC1a",
          "4.3.NC1b"
        ],
        "yccd": [
          {
            "text": "Phân tích ưu, nhược điểm của giao tiếp trong thế giới ảo và thể hiện tính nhân văn khi tham gia không gian mạng",
            "kws": [
              "phân",
              "tích",
              "nhược",
              "điểm"
            ],
            "short": "Phân tích ưu, nhược điểm của giao tiếp trong thế giới ảo và thể hiện tính nhân văn kh..."
          }
        ],
        "sgkExample": "SGK Tin học 12 KNTT (Bài 6): Giao tiếp qua mạng xã hội, diễn đàn, lớp học trực tuyến; giữ gìn tính nhân văn, lịch sự, đồng cảm và tránh mạt sát/bắt nạt trong thế giới ảo.",
        "sgkQuestion": "Câu hỏi SGK: (1) Phân tích ưu, nhược điểm của giao tiếp trong không gian mạng; (2) Nêu cách ứng xử nhân văn khi thấy bạn bị công kích trên mạng."
      },
      {
        "id": "g12_b7",
        "num": "7",
        "name": "Bài 7. HTML và cấu trúc trang web",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích cấu trúc cơ bản của văn bản HTML và sử dụng các thẻ cơ bản tạo trang web đơn giản",
            "kws": [
              "cấu",
              "trúc",
              "văn",
              "html"
            ],
            "short": "Giải thích cấu trúc cơ bản của văn bản HTML và sử dụng các thẻ cơ bản tạo trang web đ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 7. HTML và cấu trúc trang web trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 7. HTML và cấu trúc trang web (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b8",
        "num": "8",
        "name": "Bài 8. Định dạng văn bản",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng các thẻ HTML định dạng tiêu đề, đoạn văn, in đậm, in nghiêng, chỉ số trên/dưới",
            "kws": [
              "thẻ",
              "html",
              "định",
              "dạng"
            ],
            "short": "Sử dụng các thẻ HTML định dạng tiêu đề, đoạn văn, in đậm, in nghiêng, chỉ số trên/dướ..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 8. Định dạng văn bản trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 8. Định dạng văn bản (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b9",
        "num": "9",
        "name": "Bài 9. Tạo danh sách, bảng",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Tạo được danh sách có thứ tự, không có thứ tự và bảng dữ liệu bằng HTML",
            "kws": [
              "tạo",
              "danh",
              "sách",
              "thứ"
            ],
            "short": "Tạo được danh sách có thứ tự, không có thứ tự và bảng dữ liệu bằng HTML"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 9. Tạo danh sách, bảng trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 9. Tạo danh sách, bảng (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b10",
        "num": "10",
        "name": "Bài 10. Tạo liên kết",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Tạo siêu liên kết ngoài, liên kết nội bộ và liên kết tới vị trí cụ thể trên trang web",
            "kws": [
              "tạo",
              "siêu",
              "liên",
              "kết"
            ],
            "short": "Tạo siêu liên kết ngoài, liên kết nội bộ và liên kết tới vị trí cụ thể trên trang web"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 10. Tạo liên kết trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 10. Tạo liên kết (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b11",
        "num": "11",
        "name": "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Chèn ảnh, âm thanh, video và iframe vào trang web bằng HTML",
            "kws": [
              "chèn",
              "ảnh",
              "thanh",
              "video"
            ],
            "short": "Chèn ảnh, âm thanh, video và iframe vào trang web bằng HTML"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b12",
        "num": "12",
        "name": "Bài 12. Tạo biểu mẫu",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Tạo được biểu mẫu (form) thu thập thông tin người dùng với các điều khiển input, checkbox, radio, button",
            "kws": [
              "tạo",
              "biểu",
              "mẫu",
              "form"
            ],
            "short": "Tạo được biểu mẫu (form) thu thập thông tin người dùng với các điều khiển input, chec..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 12. Tạo biểu mẫu trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 12. Tạo biểu mẫu (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b13",
        "num": "13",
        "name": "Bài 13. Khái niệm, vai trò của CSS",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích vai trò của CSS trong định dạng trang web và các cách áp dụng CSS (inline, internal, external)",
            "kws": [
              "vai",
              "trò",
              "css",
              "định"
            ],
            "short": "Giải thích vai trò của CSS trong định dạng trang web và các cách áp dụng CSS (inline,..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 13. Khái niệm, vai trò của CSS trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 13. Khái niệm, vai trò của CSS (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b14",
        "num": "14",
        "name": "Bài 14. Định dạng văn bản bằng CSS",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng thuộc tính CSS định dạng phông chữ, cỡ chữ, kiểu chữ và căn lề văn bản",
            "kws": [
              "thuộc",
              "tính",
              "css",
              "định"
            ],
            "short": "Sử dụng thuộc tính CSS định dạng phông chữ, cỡ chữ, kiểu chữ và căn lề văn bản"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 14. Định dạng văn bản bằng CSS trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 14. Định dạng văn bản bằng CSS (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b15",
        "num": "15",
        "name": "Bài 15. Tạo màu cho chữ và nền",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Thiết lập màu chữ, màu nền và hiểu quy tắc kế thừa trong CSS",
            "kws": [
              "thiết",
              "lập",
              "màu",
              "chữ"
            ],
            "short": "Thiết lập màu chữ, màu nền và hiểu quy tắc kế thừa trong CSS"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 15. Tạo màu cho chữ và nền trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 15. Tạo màu cho chữ và nền (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b16",
        "num": "16",
        "name": "Bài 16. Định dạng khung",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Mô tả mô hình hộp (box model) và định dạng đường viền, lề (margin), vùng đệm (padding)",
            "kws": [
              "hình",
              "hộp",
              "box",
              "model"
            ],
            "short": "Mô tả mô hình hộp (box model) và định dạng đường viền, lề (margin), vùng đệm (padding..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 16. Định dạng khung trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 16. Định dạng khung (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b17",
        "num": "17",
        "name": "Bài 17. Các mức ưu tiên của bộ chọn",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Sử dụng bộ chọn lớp (class), định danh (id), lớp giả và xác định thứ tự ưu tiên CSS",
            "kws": [
              "chọn",
              "lớp",
              "class",
              "định"
            ],
            "short": "Sử dụng bộ chọn lớp (class), định danh (id), lớp giả và xác định thứ tự ưu tiên CSS"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 17. Các mức ưu tiên của bộ chọn trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 17. Các mức ưu tiên của bộ chọn (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b18",
        "num": "18",
        "name": "Bài 18. Thực hành tổng hợp thiết kế trang web",
        "topic": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính (HTML & CSS)",
        "periods": 3,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Vận dụng HTML và CSS hoàn thiện sản phẩm trang web báo tường/giới thiệu câu lạc bộ",
            "kws": [
              "vận",
              "html",
              "css",
              "hoàn"
            ],
            "short": "Vận dụng HTML và CSS hoàn thiện sản phẩm trang web báo tường/giới thiệu câu lạc bộ"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 18. Thực hành tổng hợp thiết kế trang web trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 18. Thực hành tổng hợp thiết kế trang web (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b19",
        "num": "19",
        "name": "Bài 19. Dịch vụ sửa chữa và bảo trì máy tính",
        "topic": "Chủ đề 5. Hướng nghiệp với tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày công việc chính, yêu cầu kĩ năng và ngành đào tạo nghề sửa chữa, bảo trì máy tính",
            "kws": [
              "công",
              "việc",
              "chính",
              "yêu"
            ],
            "short": "Trình bày công việc chính, yêu cầu kĩ năng và ngành đào tạo nghề sửa chữa, bảo trì má..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 19. Dịch vụ sửa chữa và bảo trì máy tính trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 19. Dịch vụ sửa chữa và bảo trì máy tính (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b20",
        "num": "20",
        "name": "Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin",
        "topic": "Chủ đề 5. Hướng nghiệp với tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Trình bày công việc đặc thù của nhóm nghề quản trị mạng, bảo mật hệ thống thông tin và quản trị hệ thống",
            "kws": [
              "công",
              "việc",
              "đặc",
              "thù"
            ],
            "short": "Trình bày công việc đặc thù của nhóm nghề quản trị mạng, bảo mật hệ thống thông tin v..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b21",
        "num": "21",
        "name": "Bài 21. Hội thảo hướng nghiệp",
        "topic": "Chủ đề 5. Hướng nghiệp với tin học",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "2.2.NC1a",
          "5.4.NC1a"
        ],
        "yccd": [
          {
            "text": "Tìm kiếm, trao đổi và trình bày thông tin hướng nghiệp về các ngành nghề ứng dụng Tin học",
            "kws": [
              "tìm",
              "kiếm",
              "trao",
              "đổi"
            ],
            "short": "Tìm kiếm, trao đổi và trình bày thông tin hướng nghiệp về các ngành nghề ứng dụng Tin..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 21. Hội thảo hướng nghiệp trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 21. Hội thảo hướng nghiệp (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b22",
        "num": "22",
        "name": "Bài 22. Thực hành kết nối các thiết bị số (ICT)",
        "topic": "Chủ đề 6. Máy tính và xã hội tri thức (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Thực hành kết nối máy tính với tivi thông minh, thiết bị di động, thiết bị đeo/IoT",
            "kws": [
              "kết",
              "nối",
              "máy",
              "tính"
            ],
            "short": "Thực hành kết nối máy tính với tivi thông minh, thiết bị di động, thiết bị đeo/IoT"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 22. Thực hành kết nối các thiết bị số (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 22. Thực hành kết nối các thiết bị số (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b23",
        "num": "23",
        "name": "Bài 23. Chuẩn bị xây dựng trang web (ICT)",
        "topic": "Chủ đề 7. Ứng dụng tin học – Tạo trang web (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Lập dàn ý cấu trúc trang web, chuẩn bị tư liệu và khởi tạo trang trên phần mềm tạo web (Google Sites)",
            "kws": [
              "lập",
              "dàn",
              "cấu",
              "trúc"
            ],
            "short": "Lập dàn ý cấu trúc trang web, chuẩn bị tư liệu và khởi tạo trang trên phần mềm tạo we..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 23. Chuẩn bị xây dựng trang web (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 23. Chuẩn bị xây dựng trang web (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b24",
        "num": "24",
        "name": "Bài 24. Xây dựng phần đầu trang web (ICT)",
        "topic": "Chủ đề 7. Ứng dụng tin học – Tạo trang web (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Thiết kế phần đầu trang (header), biểu trưng, tên trang và ảnh nền phù hợp",
            "kws": [
              "thiết",
              "phần",
              "đầu",
              "trang"
            ],
            "short": "Thiết kế phần đầu trang (header), biểu trưng, tên trang và ảnh nền phù hợp"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 24. Xây dựng phần đầu trang web (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 24. Xây dựng phần đầu trang web (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b25",
        "num": "25",
        "name": "Bài 25. Xây dựng phần thân và chân trang web (ICT)",
        "topic": "Chủ đề 7. Ứng dụng tin học – Tạo trang web (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Bố cục phần thân trang (văn bản, hình ảnh, video) và thông tin chân trang (footer)",
            "kws": [
              "cục",
              "phần",
              "thân",
              "trang"
            ],
            "short": "Bố cục phần thân trang (văn bản, hình ảnh, video) và thông tin chân trang (footer)"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 25. Xây dựng phần thân và chân trang web (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 25. Xây dựng phần thân và chân trang web (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b26",
        "num": "26",
        "name": "Bài 26. Liên kết và thanh điều hướng (ICT)",
        "topic": "Chủ đề 7. Ứng dụng tin học – Tạo trang web (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Tạo trang con, thanh điều hướng và liên kết giữa các trang trong website",
            "kws": [
              "tạo",
              "trang",
              "con",
              "thanh"
            ],
            "short": "Tạo trang con, thanh điều hướng và liên kết giữa các trang trong website"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 26. Liên kết và thanh điều hướng (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 26. Liên kết và thanh điều hướng (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b27",
        "num": "27",
        "name": "Bài 27. Biểu mẫu trên trang web (ICT)",
        "topic": "Chủ đề 7. Ứng dụng tin học – Tạo trang web (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a"
        ],
        "yccd": [
          {
            "text": "Nhúng biểu mẫu khảo sát/đăng kí (Google Forms) vào trang web",
            "kws": [
              "nhúng",
              "biểu",
              "mẫu",
              "khảo"
            ],
            "short": "Nhúng biểu mẫu khảo sát/đăng kí (Google Forms) vào trang web"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 27. Biểu mẫu trên trang web (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 27. Biểu mẫu trên trang web (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b28",
        "num": "28",
        "name": "Bài 28. Thực hành tổng hợp tạo trang web (ICT)",
        "topic": "Chủ đề 7. Ứng dụng tin học – Tạo trang web (ICT)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "3.1.NC1a",
          "3.2.NC1a"
        ],
        "yccd": [
          {
            "text": "Hoàn thiện, kiểm thử và xuất bản website cá nhân/câu lạc bộ",
            "kws": [
              "hoàn",
              "thiện",
              "kiểm",
              "thử"
            ],
            "short": "Hoàn thiện, kiểm thử và xuất bản website cá nhân/câu lạc bộ"
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 28. Thực hành tổng hợp tạo trang web (ICT) trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 28. Thực hành tổng hợp tạo trang web (ICT) (SGK Tin học 12 KNTT)."
      },
      {
        "id": "g12_b29",
        "num": "29",
        "name": "Bài 29–30 (CS). Mô phỏng trong giải quyết vấn đề & giáo dục",
        "topic": "Chủ đề 7. Khoa học máy tính (CS)",
        "periods": 2,
        "nlHint": "NLa / NLc / NLd phù hợp mạch kiến thức",
        "nlsCodes": [
          "5.2.NC1a",
          "5.3.NC1a"
        ],
        "yccd": [
          {
            "text": "Giải thích vai trò của phần mềm mô phỏng trong nghiên cứu khoa học và giáo dục, nêu ví dụ minh hoạ",
            "kws": [
              "vai",
              "trò",
              "phần",
              "mềm"
            ],
            "short": "Giải thích vai trò của phần mềm mô phỏng trong nghiên cứu khoa học và giáo dục, nêu v..."
          }
        ],
        "sgkExample": "Lấy ví dụ/tình huống thực tiễn gắn với Bài 29–30 (CS). Mô phỏng trong giải quyết vấn đề & giáo dục trong SGK Tin học 12 – Kết nối tri thức với cuộc sống.",
        "sgkQuestion": "Kết hợp câu hỏi khởi động, hoạt động khám phá và bài tập Luyện tập – Vận dụng của Bài 29–30 (CS). Mô phỏng trong giải quyết vấn đề & giáo dục (SGK Tin học 12 KNTT)."
      }
    ]
  }
};
