import { TocflExam } from "../types/tocfl";

export const tocflMockExams: TocflExam[] = [
  {
    id: "tocfl-a1-mini-001",
    title: "TOCFL Band A Level 1 - Đề luyện nhanh 01 (Chào hỏi & Đời sống)",
    band: "A",
    level: 1,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 10,  // reduced for demo
    sections: ["vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a1_001",
        type: "vocabulary",
        level: 1,
        questionText: "「你好」的意思是什麼？",
        passage: "",
        audioScript: "",
        options: [
          { key: "A", text: "Tạm biệt" },
          { key: "B", text: "Xin chào" },
          { key: "C", text: "Cảm ơn" },
          { key: "D", text: "Xin lỗi" }
        ],
        correctAnswer: "B",
        explanation: "「你好」(nǐ hǎo) nghĩa là xin chào, dùng khi gặp mặt người khác.",
        vocabularyNote: "你 = bạn, 好 = tốt/khỏe.",
        difficulty: "easy",
        tags: ["chào hỏi", "từ vựng cơ bản"]
      },
      {
        id: "q_a1_002",
        type: "vocabulary",
        level: 1,
        questionText: "甲：請問，火車站怎麼走？\n乙：一直_______走就到了。",
        options: [
          { key: "A", text: "往" },
          { key: "B", text: "前" },
          { key: "C", text: "去" },
          { key: "D", text: "向" }
        ],
        correctAnswer: "B",
        explanation: "「一直往前走」(yīzhí wǎng qián zǒu) là cụm từ cố định nghĩa là 'cứ đi thẳng về phía trước'.",
        grammarNote: "一直 (cứ, liên tục) + 往 (hướng về) + 前 (trước) + 走 (đi).",
        difficulty: "medium",
        tags: ["hỏi đường", "phương hướng"]
      },
      {
        id: "q_a1_003",
        type: "grammar",
        level: 1,
        questionText: "我明天想_______去圖書館看書。",
        options: [
          { key: "A", text: "跟朋友" },
          { key: "B", text: "朋友跟" },
          { key: "C", text: "和朋友" },
          { key: "D", text: "A và C đều đúng" }
        ],
        correctAnswer: "D",
        explanation: "「跟」(gēn) và 「和」(hé) đều có nghĩa là 'và, cùng với' trong trường hợp này. Cấu trúc A 跟/和 B + Động từ.",
        grammarNote: "跟/和 + Danh từ + Động từ (cùng ai đó làm gì đó).",
        difficulty: "medium",
        tags: ["ngữ pháp", "liên từ"]
      },
      {
        id: "q_a1_004",
        type: "reading",
        level: 1,
        questionText: "這張字條的意思是什麼？",
        passage: "媽媽：\n我今天下午和同學去打籃球，晚上七點回家吃晚飯。\n小明",
        options: [
          { key: "A", text: "小明不想吃晚飯。" },
          { key: "B", text: "小明下午去圖書館。" },
          { key: "C", text: "小明晚上七點前不在家。" },
          { key: "D", text: "媽媽今天去打籃球。" }
        ],
        correctAnswer: "C",
        explanation: "Nội dung mẩu giấy: 'Mẹ: Chiều nay con đi đánh bóng rổ với bạn, tối 7 giờ con về nhà ăn cơm tối. Tiểu Minh'. Do đó trước 7 giờ tối Tiểu Minh không ở nhà.",
        vocabularyNote: "字條 (zìtiáo) = mẩu giấy nhắn; 晚飯 (wǎnfàn) = bữa tối.",
        difficulty: "medium",
        tags: ["đọc hiểu", "tin nhắn"]
      },
      {
        id: "q_a1_005",
        type: "vocabulary",
        level: 1,
        questionText: "這杯珍珠奶茶很_______，我要半糖就好。",
        options: [
          { key: "A", text: "酸" },
          { key: "B", text: "苦" },
          { key: "C", text: "甜" },
          { key: "D", text: "辣" }
        ],
        correctAnswer: "C",
        explanation: "「甜」(tián) là ngọt. 'Ly trà sữa trân châu này rất ngọt, tôi muốn nửa đường thôi'.",
        vocabularyNote: "酸 (suān) chua, 苦 (kǔ) đắng, 甜 (tián) ngọt, 辣 (là) cay. 半糖 (bàntáng) nửa đường (chỉ lượng đường khi order đồ uống ĐL).",
        difficulty: "easy",
        tags: ["ăn uống", "hương vị", "đài loan"]
      },
      {
        id: "q_a1_006",
        type: "grammar",
        level: 1,
        questionText: "你昨天晚上幾點_______？",
        options: [
          { key: "A", text: "睡覺" },
          { key: "B", text: "睡覺了" },
          { key: "C", text: "了睡覺" },
          { key: "D", text: "睡了覺" }
        ],
        correctAnswer: "A",
        explanation: "Khi hỏi về thời gian của một hành động đã xảy ra trong quá khứ với câu hỏi Wh- (như 幾點), ta KHÔNG dùng 了 ở cuối câu.",
        grammarNote: "Câu hỏi thời gian trong quá khứ không đi dùng trợ từ ngữ khí 了.",
        difficulty: "hard",
        tags: ["ngữ pháp", "trợ từ"]
      }
    ]
  },
  {
    id: "tocfl-a2-mini-001",
    title: "TOCFL Band A Level 2 - Đề luyện nhanh 01 (Trường học & Mua sắm)",
    band: "A",
    level: 2,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 4, 
    sections: ["vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a2_001",
        type: "vocabulary",
        level: 2,
        questionText: "老闆，這件外套有沒有比較_______的顏色？",
        options: [
          { key: "A", text: "深" },
          { key: "B", text: "遠" },
          { key: "C", text: "短" },
          { key: "D", text: "晚" }
        ],
        correctAnswer: "A",
        explanation: "「深」(shēn): đậm, sâu. Dùng cho màu sắc thì mang nghĩa 'màu đậm'. 'Ông chủ, cái áo khoác này có màu nào đậm hơn không?'.",
        vocabularyNote: "顏色 (yánsè): màu sắc.",
        difficulty: "easy",
        tags: ["mua sắm", "màu sắc"]
      },
      {
        id: "q_a2_002",
        type: "grammar",
        level: 2,
        questionText: "雨下得這麼大，我們等一下_______走吧。",
        options: [
          { key: "A", text: "又" },
          { key: "B", text: "才" },
          { key: "C", text: "再" },
          { key: "D", text: "就" }
        ],
        correctAnswer: "C",
        explanation: "「再」(zài) biểu thị một hành động sẽ xảy ra trong tương lai sau một khoảng thời gian chờ đợi hoặc sau khi hành động khác kết thúc. 'Đợi lát nữa hẵng đi'.",
        grammarNote: "再 + V: làm gì đó sau.",
        difficulty: "medium",
        tags: ["ngữ pháp", "phó từ"]
      },
      {
        id: "q_a2_003",
        type: "reading",
        level: 2,
        questionText: "根據下面這段短文，哪一個是對的？",
        passage: "雖然台北的捷運很方便，但是到了上下班時間，常常擠滿了人。所以我寧願早一點起床，騎腳踏車去學校，這樣不但可以運動，還能呼吸新鮮空氣。",
        options: [
          { key: "A", text: "作者覺得騎車比捷運快。" },
          { key: "B", text: "作者喜歡在上下班時間坐捷運。" },
          { key: "C", text: "作者騎腳踏車去學校是為了省錢。" },
          { key: "D", text: "作者為了避開人潮，選擇騎腳踏車上學。" }
        ],
        correctAnswer: "D",
        explanation: "Bài đọc nói: Tàu điện ngầm rất tiện nhưng giờ cao điểm rất đông người(擠滿了人). Nên tôi thà dậy sớm đạp xe (寧願早一點起床，騎腳踏車...). Chọn D: Tác giả muốn tránh đám đông nên đạp xe đi học.",
        vocabularyNote: "擠滿 (jǐ mǎn): chật ních.",
        difficulty: "hard",
        tags: ["đọc hiểu", "giao thông"]
      },
      {
        id: "q_a2_004",
        type: "vocabulary",
        level: 2,
        questionText: "我現在住在學校的_______裡，每個月的租金很便宜。",
        options: [
          { key: "A", text: "教室" },
          { key: "B", text: "宿舍" },
          { key: "C", text: "圖書館" },
          { key: "D", text: "辦公室" }
        ],
        correctAnswer: "B",
        explanation: "「宿舍」(sùshè) là ký túc xá. 'Tôi hiện sống trong ký túc xá trường, tiền thuê mỗi tháng rất rẻ'.",
        vocabularyNote: "租金 (zūjīn): tiền thuê mướn.",
        difficulty: "medium",
        tags: ["ký túc xá", "trường học"]
      }
    ]
  },
  {
    id: "tocfl-b1-mini-001",
    title: "TOCFL Band B Level 3 - Đề luyện nhanh 01 (Làm thêm & Đời sống)",
    band: "B",
    level: 3,
    examType: "mini",
    durationMinutes: 30,
    totalQuestions: 3,
    sections: ["vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_b1_001",
        type: "vocabulary",
        level: 3,
        questionText: "為了賺取生活費，許多大學生會利用課餘時間去_______。",
        options: [
          { key: "A", text: "打工" },
          { key: "B", text: "打球" },
          { key: "C", text: "打針" },
          { key: "D", text: "打網球" }
        ],
        correctAnswer: "A",
        explanation: "「打工」(dǎgōng) là làm thêm. 'Để kiếm sinh hoạt phí, nhiều sv đại học tranh thủ thời gian rảnh đi làm thêm'.",
        vocabularyNote: "賺取 (zhuànqǔ): kiếm được, 生活費 (shēnghuófèi): phí sinh hoạt, 課餘 (kèyú): thời gian rảnh ngoài giờ học.",
        difficulty: "easy",
        tags: ["làm thêm", "đời sống đài loan"]
      },
      {
        id: "q_b1_002",
        type: "grammar",
        level: 3,
        questionText: "儘快把這份工作做完，_______大家就能早點休息。",
        options: [
          { key: "A", text: "否則" },
          { key: "B", text: "於是" },
          { key: "C", text: "以便" },
          { key: "D", text: "如此一來" }
        ],
        correctAnswer: "D",
        explanation: "「如此一來」(rúcǐ yī lái) có nghĩa là 'như vậy thì... / nhờ vậy mà...'. 'Cố gắng làm xong công việc này càng sớm càng tốt, như vậy thì mọi người có thể nghỉ ngơi sớm'.",
        grammarNote: "如此一來 thường đứng ở đầu vế sau để đúc kết kết quả tích cực từ hành động vế trước.",
        difficulty: "hard",
        tags: ["ngữ pháp", "liên từ từ xa"]
      },
      {
        id: "q_b1_003",
        type: "reading",
        level: 3,
        questionText: "看完這則招生廣告，如果要報名，應該怎麼做？",
        passage: "【春季華語班招生】\n本校華語中心將於下個月開辦春季密集班，歡迎有興趣的外籍人士報名參加。報名期限至本月底止。報名方式：請至本中心網站下載報名表，填妥後連同護照影本，以電子郵件寄至本中心信箱。",
        options: [
          { key: "A", text: "親自到華語中心交報名表。" },
          { key: "B", text: "打電話給華語中心報名。" },
          { key: "C", text: "寄 Email 連同報名表與護照影本給華語中心。" },
          { key: "D", text: "在網路上填寫報名表送出即可。" }
        ],
        correctAnswer: "C",
        explanation: "Đoạn văn ghi rõ: 以電子郵件寄至本中心信箱 (gửi email tới hộp thư của trung tâm). Các giấy tờ kèm theo: 報名表 (đơn đăng ký đã điền), 護照影本 (bản sao hộ chiếu).",
        vocabularyNote: "招生 (zhāoshēng): tuyển sinh, 開辦 (kāibàn): mở (lớp), 填妥 (tiántuǒ): điền xong/hoàn chỉnh.",
        difficulty: "medium",
        tags: ["đọc hiểu", "đăng ký học"]
      }
    ]
  }
];
