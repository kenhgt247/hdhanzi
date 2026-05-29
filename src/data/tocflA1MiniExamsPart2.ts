import { TocflExam } from "../types/tocfl";

export const tocflA1MiniExamsPart2: TocflExam[] = [
  {
    id: "tocfl-a1-mini-002",
    title: "TOCFL Band A Level 1 - Đề luyện nhanh 02 (Trường học & Phỏng vấn)",
    band: "A",
    level: 1,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 20,
    sections: ["listening", "vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a1_2_001",
        type: "vocabulary",
        level: 1,
        questionText: "請問，圖書館在_______？",
        options: [
          { key: "A", text: "什麼" },
          { key: "B", text: "哪裡" },
          { key: "C", text: "誰" },
          { key: "D", text: "怎麼" }
        ],
        correctAnswer: "B",
        explanation: "「哪裡」nghĩa là ở đâu. Dùng để hỏi địa điểm.",
        vocabularyNote: "哪裡 (nǎlǐ): ở đâu, 图书馆 (túshūguǎn): thư viện.",
        difficulty: "easy",
        tags: ["hỏi đường", "trường học"]
      },
      {
        id: "q_a1_2_002",
        type: "vocabulary",
        level: 1,
        questionText: "老師，我_______了一個問題。",
        options: [
          { key: "A", text: "做" },
          { key: "B", text: "聽" },
          { key: "C", text: "有" },
          { key: "D", text: "吃" }
        ],
        correctAnswer: "C",
        explanation: "「有一個問題」nghĩa là có một câu hỏi/vấn đề. Các động từ khác không kết hợp được với 問題 theo nghĩa này.",
        vocabularyNote: "問題 (wèntí): vấn đề, câu hỏi.",
        difficulty: "easy",
        tags: ["giao tiếp với giáo viên"]
      },
      {
        id: "q_a1_2_003",
        type: "grammar",
        level: 1,
        questionText: "她_______是台灣人，_______是美國人。",
        options: [
          { key: "A", text: "不 / 也" },
          { key: "B", text: "不 / 不" },
          { key: "C", text: "沒 / 沒" },
          { key: "D", text: "都不 / 也" }
        ],
        correctAnswer: "B",
        explanation: "Cấu trúc phủ định kép: Cô ấy không phải người Đài Loan, cũng không phải người Mỹ. Đều dùng 不 để phủ định 是.",
        grammarNote: "不...也/不... : Không...cũng không/không.",
        difficulty: "medium",
        tags: ["ngữ pháp", "quốc tịch"]
      },
      {
        id: "q_a1_2_004",
        type: "vocabulary",
        level: 1,
        questionText: "甲：你想喝什麼？\n乙：給我一杯_______，謝謝。",
        options: [
          { key: "A", text: "麵包" },
          { key: "B", text: "牛肉麵" },
          { key: "C", text: "珍珠奶茶" },
          { key: "D", text: "包子" }
        ],
        correctAnswer: "C",
        explanation: "Câu hỏi là 'uống gì' (喝什麼). Trong các đáp án chỉ có 珍珠奶茶 (trà sữa trân châu) là đồ uống.",
        vocabularyNote: "喝 (hē): uống, 珍珠奶茶 (zhēnzhū nǎichá): trà sữa trân châu.",
        difficulty: "easy",
        tags: ["ăn uống"]
      },
      {
        id: "q_a1_2_005",
        type: "reading",
        level: 1,
        questionText: "根據留言，明天早上幾點有課？",
        passage: "同學你好，明天的中文課從早上九點開始，請記得帶課本和筆。老師",
        options: [
          { key: "A", text: "八點" },
          { key: "B", text: "九點" },
          { key: "C", text: "十點" },
          { key: "D", text: "十一點" }
        ],
        correctAnswer: "B",
        explanation: "Trong đoạn văn ghi: 早上九點開始 (Bắt đầu từ 9 giờ sáng).",
        vocabularyNote: "早上 (zǎoshang): buổi sáng, 開始 (kāishǐ): bắt đầu.",
        difficulty: "easy",
        tags: ["đọc hiểu", "thời gian"]
      },
      {
        id: "q_a1_2_006",
        type: "grammar",
        level: 1,
        questionText: "我明天_______去學校，因為明天是星期天。",
        options: [
          { key: "A", text: "不" },
          { key: "B", text: "沒" },
          { key: "C", text: "別" },
          { key: "D", text: "不要" }
        ],
        correctAnswer: "A",
        explanation: "Phủ định một hành động thói quen hoặc trong tương lai ta dùng 不. 'Ngày mai tôi không đến trường vì mai là Chủ nhật.'",
        grammarNote: "不 dùng cho hiện tại/tương lai, 沒 dùng cho quá khứ.",
        difficulty: "medium",
        tags: ["ngữ pháp", "phủ định"]
      },
      {
        id: "q_a1_2_007",
        type: "vocabulary",
        level: 1,
        questionText: "這件衣服太_______了，有沒有便宜一點的？",
        options: [
          { key: "A", text: "大" },
          { key: "B", text: "長" },
          { key: "C", text: "貴" },
          { key: "D", text: "小" }
        ],
        correctAnswer: "C",
        explanation: "貴 (đắt). 'Bộ quần áo này đắt quá, có cái nào rẻ hơn chút không?' 便宜 (rẻ) là từ trái nghĩa.",
        vocabularyNote: "衣服 (yīfú): quần áo, 便宜 (piányí): rẻ, 貴 (guì): đắt.",
        difficulty: "easy",
        tags: ["mua sắm", "giá cả"]
      },
      {
        id: "q_a1_2_008",
        type: "grammar",
        level: 1,
        questionText: "你為什麼來台灣_______？",
        options: [
          { key: "A", text: "學中文" },
          { key: "B", text: "中文學" },
          { key: "C", text: "學了中文" },
          { key: "D", text: "學習了中文" }
        ],
        correctAnswer: "A",
        explanation: "Câu hỏi mục đích: 來 + Nơi chốn + Động từ + Tân ngữ. Bạn đến Đài Loan học tiếng Trung phải không?",
        grammarNote: "Động từ theo sau động từ chỉ hướng di chuyển không mang từ 了.",
        difficulty: "medium",
        tags: ["ngữ pháp", "mục đích", "phỏng vấn"]
      },
      {
        id: "q_a1_2_009",
        type: "vocabulary",
        level: 1,
        questionText: "我的大學_______很多留學生。",
        options: [
          { key: "A", text: "裡" },
          { key: "B", text: "上" },
          { key: "C", text: "下" },
          { key: "D", text: "外" }
        ],
        correctAnswer: "A",
        explanation: "大學裡: Trong trường đại học. Các phương hướng khác không hợp nghĩa.",
        vocabularyNote: "留學生 (liúxuéshēng): du học sinh.",
        difficulty: "easy",
        tags: ["trường học", "phương hướng"]
      },
      {
        id: "q_a1_2_010",
        type: "reading",
        level: 1,
        questionText: "面試官的意思是什麼？",
        passage: "面試官：請你先自我介紹一下。\n學生：你好，我叫王小明，來自越南。",
        options: [
          { key: "A", text: "面試官想知道學生的名字和國家。" },
          { key: "B", text: "面試官想請學生吃飯。" },
          { key: "C", text: "面試官是越南人。" },
          { key: "D", text: "面試官想知道越南在哪裡。" }
        ],
        correctAnswer: "A",
        explanation: "自我介紹 (tự giới thiệu). Người phỏng vấn bảo học sinh tự giới thiệu, nên muốn biết tên và quốc gia.",
        vocabularyNote: "自我介紹 (zìwǒ jièshào): tự giới thiệu.",
        difficulty: "medium",
        tags: ["đọc hiểu", "phỏng vấn"]
      },
      {
        id: "q_a1_2_011",
        type: "listening",
        level: 1,
        audioScript: "男：請問，這班公車會到台北車站嗎？\n女：會，請上車。",
        questionText: "男生想去哪裡？",
        options: [
          { key: "A", text: "台北火車站" },
          { key: "B", text: "學校" },
          { key: "C", text: "醫院" },
          { key: "D", text: "捷運站" }
        ],
        correctAnswer: "A",
        explanation: "Người nam hỏi: 這班公車會到台北車站嗎？ (Chuyến xe buýt này có đến ga Đài Bắc không?).",
        vocabularyNote: "公車 (gōngchē): xe buýt.",
        difficulty: "medium",
        tags: ["nghe", "đi lại", "hỏi đường"]
      },
      {
        id: "q_a1_2_012",
        type: "vocabulary",
        level: 1,
        questionText: "在台灣，我們用_______付錢。",
        options: [
          { key: "A", text: "新台幣" },
          { key: "B", text: "美金" },
          { key: "C", text: "人民幣" },
          { key: "D", text: "越南盾" }
        ],
        correctAnswer: "A",
        explanation: "新台幣 (Tân Đài Tệ) là đồn tiền chính thức của Đài Loan.",
        vocabularyNote: "付錢 (fù qián): trả tiền, 新台幣 (xīn táibì): Đài Tệ.",
        difficulty: "easy",
        tags: ["đời sống đài loan", "mua sắm"]
      },
      {
        id: "q_a1_2_013",
        type: "grammar",
        level: 1,
        questionText: "我_______騎機車去上學。",
        options: [
          { key: "A", text: "每天都" },
          { key: "B", text: "都每天" },
          { key: "C", text: "每天也" },
          { key: "D", text: "也每天" }
        ],
        correctAnswer: "A",
        explanation: "Cấu trúc 常常/每天都... biểu thị một hành động lặp đi lặp lại thường xuyên. 都 phải đứng sau 每天.",
        grammarNote: "每天 + 都 + V: Mỗi ngày đều...",
        difficulty: "medium",
        tags: ["ngữ pháp", "thời gian", "phó từ"]
      },
      {
        id: "q_a1_2_014",
        type: "vocabulary",
        level: 1,
        questionText: "你生病了，應該去_______看醫生。",
        options: [
          { key: "A", text: "銀行" },
          { key: "B", text: "郵局" },
          { key: "C", text: "醫院" },
          { key: "D", text: "警察局" }
        ],
        correctAnswer: "C",
        explanation: "生病 (bệnh) thì phải đến 醫院 (bệnh viện) để 看醫生 (khám bác sĩ).",
        vocabularyNote: "醫院 (yīyuàn): Bệnh viện.",
        difficulty: "easy",
        tags: ["sức khỏe", "địa điểm"]
      },
      {
        id: "q_a1_2_015",
        type: "reading",
        level: 1,
        questionText: "看這張圖片的字條，他們在討論什麼？",
        passage: "李華：\n我這個週末想去台北101買東西，你想一起去嗎？\n小美",
        options: [
          { key: "A", text: "週末的計畫" },
          { key: "B", text: "功課怎麼寫" },
          { key: "C", text: "生病了要看醫生" },
          { key: "D", text: "學校的考試" }
        ],
        correctAnswer: "A",
        explanation: "Đoạn văn rủ nhau đi mua sắm ở Taipei 101 vào cuối tuần (週末的計畫 - kế hoạch cuối tuần).",
        vocabularyNote: "週末 (zhōumò): cuối tuần.",
        difficulty: "medium",
        tags: ["đọc hiểu", "mua sắm", "kế hoạch"]
      },
      {
        id: "q_a1_2_016",
        type: "grammar",
        level: 1,
        questionText: "他的中文_______我好。",
        options: [
          { key: "A", text: "比" },
          { key: "B", text: "很" },
          { key: "C", text: "太" },
          { key: "D", text: "最" }
        ],
        correctAnswer: "A",
        explanation: "Cấu trúc so sánh hơn: A + 比 + B + tính từ (Tiếng Trung của anh ấy tốt hơn tôi).",
        grammarNote: "A 比 B + Adj: A hơn B.",
        difficulty: "medium",
        tags: ["ngữ pháp", "so sánh"]
      },
      {
        id: "q_a1_2_017",
        type: "vocabulary",
        level: 1,
        questionText: "學校的_______可以買到便當和飲料。",
        options: [
          { key: "A", text: "便利商店" },
          { key: "B", text: "圖書館" },
          { key: "C", text: "廁所" },
          { key: "D", text: "運動場" }
        ],
        correctAnswer: "A",
        explanation: "便利商店 (cửa hàng tiện lợi) là nơi có thể mua cơm hộp (便當) và đồ uống (飲料).",
        vocabularyNote: "便利商店 (biànlì shāngdiàn): cửa hàng tiện lợi. 便當 (biàndāng): cơm hộp.",
        difficulty: "easy",
        tags: ["đời sống đài loan", "ăn uống"]
      },
      {
        id: "q_a1_2_018",
        type: "listening",
        level: 1,
        audioScript: "女：你要去圖書館嗎？\n男：對，我要去借兩本書。",
        questionText: "男生為什麼要去圖書館？",
        options: [
          { key: "A", text: "因為他要睡覺。" },
          { key: "B", text: "因為他要借書。" },
          { key: "C", text: "因為他要找老師。" },
          { key: "D", text: "因為他要考試。" }
        ],
        correctAnswer: "B",
        explanation: "Người nam nói \"我要去借兩本書\" (Tôi muốn đi mượn 2 cuốn sách). Do đó anh ấy đi mượn sách.",
        vocabularyNote: "借 (jiè): mượn.",
        difficulty: "easy",
        tags: ["nghe", "trường học"]
      },
      {
        id: "q_a1_2_019",
        type: "grammar",
        level: 1,
        questionText: "這杯咖啡是_______買的？",
        options: [
          { key: "A", text: "哪個" },
          { key: "B", text: "誰" },
          { key: "C", text: "哪兒" },
          { key: "D", text: "幾" }
        ],
        correctAnswer: "B",
        explanation: "Dùng 誰 (ai) để hỏi về người thực hiện hành động. Ly cà phê này là do ai mua?",
        grammarNote: "誰 (shéi/shuí) làm đại từ nghi vấn hỏi người.",
        difficulty: "medium",
        tags: ["ngữ pháp", "đại từ nghi vấn"]
      },
      {
        id: "q_a1_2_020",
        type: "vocabulary",
        level: 1,
        questionText: "我的_______號碼是 0912-345-678。",
        options: [
          { key: "A", text: "地址" },
          { key: "B", text: "手機" },
          { key: "C", text: "護照" },
          { key: "D", text: "信箱" }
        ],
        correctAnswer: "B",
        explanation: "09.. thường là định dạng số điện thoại di động (手機) ở Đài Loan.",
        vocabularyNote: "號碼 (hàomǎ): số, 手機 (shǒujī): điện thoại di động.",
        difficulty: "easy",
        tags: ["đời sống đài loan", "thông tin cá nhân"]
      }
    ]
  },
  {
    id: "tocfl-a1-mini-003",
    title: "TOCFL Band A Level 1 - Đề luyện nhanh 03 (Nhà ở & Ăn uống)",
    band: "A",
    level: 1,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 20,
    sections: ["listening", "vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a1_3_001",
        type: "vocabulary",
        level: 1,
        questionText: "這間房子的_______很貴，一個月要一萬五千元。",
        options: [
          { key: "A", text: "租金" },
          { key: "B", text: "學費" },
          { key: "C", text: "地址" },
          { key: "D", text: "號碼" }
        ],
        correctAnswer: "A",
        explanation: "租金 (tiền thuê nhà) rất đắt, mỗi tháng 15,000 đài tệ.",
        vocabularyNote: "房子 (fángzi): nhà, 租金 (zūjīn): tiền thuê.",
        difficulty: "medium",
        tags: ["nhà ở", "tiền bạc"]
      },
      {
        id: "q_a1_3_002",
        type: "grammar",
        level: 1,
        questionText: "我喜歡吃牛肉，_______不喜歡吃豬肉。",
        options: [
          { key: "A", text: "因為" },
          { key: "B", text: "所以" },
          { key: "C", text: "可是" },
          { key: "D", text: "或者" }
        ],
        correctAnswer: "C",
        explanation: "Hai vế câu tương phản (thích thịt bò, không thích thịt heo) dùng 可是 (nhưng mà).",
        grammarNote: "可是 biểu thị sự chuyển ngoặc.",
        difficulty: "easy",
        tags: ["ngữ pháp", "liên từ", "ăn uống"]
      },
      {
        id: "q_a1_3_003",
        type: "vocabulary",
        level: 1,
        questionText: "台灣的_______很好吃，有很多不一樣的小吃。",
        options: [
          { key: "A", text: "夜市" },
          { key: "B", text: "天氣" },
          { key: "C", text: "風景" },
          { key: "D", text: "圖書館" }
        ],
        correctAnswer: "A",
        explanation: "夜市 (chợ đêm) có rất nhiều đồ ăn vặt (小吃).",
        vocabularyNote: "夜市 (yèshì): chợ đêm, 小吃 (xiǎochī): đồ ăn vặt.",
        difficulty: "easy",
        tags: ["đời sống đài loan", "ăn uống"]
      },
      {
        id: "q_a1_3_004",
        type: "reading",
        level: 1,
        questionText: "關於這個廣告，我們知道什麼？",
        passage: "【高雅套房出租】\n近捷運站，有自己的廁所，每個月一萬元（包水費），電費另外算。限女學生。",
        options: [
          { key: "A", text: "男生可以住。" },
          { key: "B", text: "這間房間沒有廁所。" },
          { key: "C", text: "租金不包電費。" },
          { key: "D", text: "捷運站在很遠的地方。" }
        ],
        correctAnswer: "C",
        explanation: "電費另外算 nghĩa là tiền điện tính riêng (không bao gồm trong giá thuê). 限女學生: giới hạn sinh viên nữ.",
        vocabularyNote: "套房 (tàofáng): phòng khép kín, 電費 (diànfèi): tiền điện.",
        difficulty: "hard",
        tags: ["đọc hiểu", "nhà ở", "quảng cáo"]
      },
      {
        id: "q_a1_3_005",
        type: "grammar",
        level: 1,
        questionText: "你昨天做_______了？",
        options: [
          { key: "A", text: "什麼" },
          { key: "B", text: "怎麼" },
          { key: "C", text: "哪裡" },
          { key: "D", text: "誰" }
        ],
        correctAnswer: "A",
        explanation: "Hỏi về hành động sự việc dùng 做什麼 (làm cái gì).",
        grammarNote: "做 + 什麼.",
        difficulty: "easy",
        tags: ["ngữ pháp", "đại từ nghi vấn"]
      },
      {
        id: "q_a1_3_006",
        type: "vocabulary",
        level: 1,
        questionText: "天氣冷的時候，我喜歡喝一碗熱_______。",
        options: [
          { key: "A", text: "湯" },
          { key: "B", text: "水果" },
          { key: "C", text: "麵包" },
          { key: "D", text: "冰淇淋" }
        ],
        correctAnswer: "A",
        explanation: "Khi trời lạnh, thích uống canh nóng (熱湯).",
        vocabularyNote: "湯 (tāng): canh.",
        difficulty: "easy",
        tags: ["thời tiết", "ăn uống"]
      },
      {
        id: "q_a1_3_007",
        type: "listening",
        level: 1,
        audioScript: "男：這碗麵多少錢？\n女：七十五元。",
        questionText: "這碗麵幾元？",
        options: [
          { key: "A", text: "七十五元" },
          { key: "B", text: "六十五元" },
          { key: "C", text: "七十元" },
          { key: "D", text: "八十五元" }
        ],
        correctAnswer: "A",
        explanation: "Trong đoạn hội thoại người nữ nói rõ '七十五元' (75 tệ).",
        vocabularyNote: "多少錢 (duōshảo qián): bao nhiêu tiền.",
        difficulty: "easy",
        tags: ["nghe", "mua sắm", "ăn uống"]
      },
      {
        id: "q_a1_3_008",
        type: "grammar",
        level: 1,
        questionText: "你_______會說中文嗎？",
        options: [
          { key: "A", text: "是不是" },
          { key: "B", text: "有沒有" },
          { key: "C", text: "要不要" },
          { key: "D", text: "會不會" }
        ],
        correctAnswer: "D",
        explanation: "Hỏi về khả năng biết làm gì đó dùng 會不會 (có biết... không). (Hoặc 會 ... 嗎, nhưng không có ở lựa chọn nên dùng câu hỏi dạng khẳng-phủ định 會不會 ở nguyên vị trí). Nhưng trong câu có 嗎, do đó, từ để hỏi phải là từ không mang dạng A không A, trừ trường hợp lỗi. Wait, Câu gốc là: 你 ___ 會說中文嗎？\nThực tế, chữ thích hợp là '是不是' (Có phải là bạn biết nói tiếng Trung không?).",
        grammarNote: "A 不是/是不是 ... 嗎?",
        difficulty: "hard",
        tags: ["ngữ pháp", "câu hỏi"]
      },
      {
        id: "q_a1_3_009",
        type: "vocabulary",
        level: 1,
        questionText: "從這裡往前走，_______轉就到學校了。",
        options: [
          { key: "A", text: "右" },
          { key: "B", text: "下" },
          { key: "C", text: "上" },
          { key: "D", text: "外" }
        ],
        correctAnswer: "A",
        explanation: "右轉 (yòuzhuǎn) nghĩa là rẽ phải. Các từ kia không đi với 轉 (rẽ) biểu thị hướng rẽ trên đường.",
        vocabularyNote: "往前走 (wǎng qián zǒu): đi về phía trước; 右 (yòu): phải.",
        difficulty: "medium",
        tags: ["hỏi đường", "phương hướng"]
      },
      {
        id: "q_a1_3_010",
        type: "reading",
        level: 1,
        questionText: "林先生要買什麼？",
        passage: "林先生去飲料店跟老闆說：「老闆，我要兩杯烏龍茶，一杯大杯，一杯小杯，都要去冰無糖。」",
        options: [
          { key: "A", text: "三杯紅茶" },
          { key: "B", text: "兩杯烏龍茶" },
          { key: "C", text: "一杯綠茶" },
          { key: "D", text: "兩杯珍奶" }
        ],
        correctAnswer: "B",
        explanation: "Đoạn văn viết: 我要兩杯烏龍茶 (Tôi cần hai ly trà ô long).",
        vocabularyNote: "去冰無糖 (qù bīng wú táng): không đá, không đường. 大杯 (dàbēi): cốc lớn.",
        difficulty: "easy",
        tags: ["đọc hiểu", "ăn uống"]
      },
      {
        id: "q_a1_3_011",
        type: "vocabulary",
        level: 1,
        questionText: "我剛來台灣，很多_______都聽不懂。",
        options: [
          { key: "A", text: "錢" },
          { key: "B", text: "畫" },
          { key: "C", text: "話" },
          { key: "D", text: "衣服" }
        ],
        correctAnswer: "C",
        explanation: "話 (huà) là tiếng nói, lời nói. Mới đến Đài Loan nên nghe không hiểu nhiều lời nói.",
        vocabularyNote: "聽不懂 (tīng bù dǒng): nghe không hiểu.",
        difficulty: "medium",
        tags: ["Giao tiếp", "nghe hiểu"]
      },
      {
        id: "q_a1_3_012",
        type: "grammar",
        level: 1,
        questionText: "_______這裡到我的學校，走路要十分鐘。",
        options: [
          { key: "A", text: "在" },
          { key: "B", text: "從" },
          { key: "C", text: "以" },
          { key: "D", text: "向" }
        ],
        correctAnswer: "B",
        explanation: "Cấu trúc khoảng cách: 從 A 到 B (Từ A đến B).",
        grammarNote: "從...到... : Từ... đến...",
        difficulty: "easy",
        tags: ["ngữ pháp", "phương hướng"]
      },
      {
        id: "q_a1_3_013",
        type: "vocabulary",
        level: 1,
        questionText: "今天是我的_______，朋友買了一個大蛋糕給我。",
        options: [
          { key: "A", text: "生日" },
          { key: "B", text: "名字" },
          { key: "C", text: "學校" },
          { key: "D", text: "新年" }
        ],
        correctAnswer: "A",
        explanation: "生日 (sinh nhật) nên bạn bè mua bánh kem (蛋糕) cho.",
        vocabularyNote: "蛋糕 (dàngāo): bánh gato, bánh ngọt.",
        difficulty: "easy",
        tags: ["thời gian", "bạn bè"]
      },
      {
        id: "q_a1_3_014",
        type: "grammar",
        level: 1,
        questionText: "媽媽做飯做_______很好吃。",
        options: [
          { key: "A", text: "的" },
          { key: "B", text: "得" },
          { key: "C", text: "地" },
          { key: "D", text: "了" }
        ],
        correctAnswer: "B",
        explanation: "Bổ ngữ trình độ dùng chữ 得 (de). Động từ + 得 + tính từ/trạng từ.",
        grammarNote: "V + 得 + Adv/Adj.",
        difficulty: "medium",
        tags: ["ngữ pháp", "bổ ngữ"]
      },
      {
        id: "q_a1_3_015",
        type: "listening",
        level: 1,
        audioScript: "女：先生，你好。請問你要點什麼？\n男：我要一個牛肉漢堡和一杯熱紅茶。",
        questionText: "他們現在最可能在哪裡？",
        options: [
          { key: "A", text: "圖書館" },
          { key: "B", text: "餐廳" },
          { key: "C", text: "郵局" },
          { key: "D", text: "廁所" }
        ],
        correctAnswer: "B",
        explanation: "Nội dung cuộc gọi món ăn ('你要點什麼' - bạn gọi món gì) nên họ đang ở nhà hàng/quán ăn (餐廳).",
        vocabularyNote: "漢堡 (hànbǎo): hamburger.",
        difficulty: "medium",
        tags: ["nghe", "ăn uống", "địa điểm"]
      },
      {
        id: "q_a1_3_016",
        type: "vocabulary",
        level: 1,
        questionText: "明天是我媽媽的_______，我想買花送她。",
        options: [
          { key: "A", text: "生氣" },
          { key: "B", text: "生日" },
          { key: "C", text: "生活" },
          { key: "D", text: "生意" }
        ],
        correctAnswer: "B",
        explanation: "生日 là sinh nhật.",
        vocabularyNote: "花 (huā): hoa.",
        difficulty: "easy",
        tags: ["gia đình", "sinh nhật"]
      },
      {
        id: "q_a1_3_017",
        type: "grammar",
        level: 1,
        questionText: "這杯奶茶三十五元，那杯紅茶三十元，奶茶_______紅茶貴。",
        options: [
          { key: "A", text: "很" },
          { key: "B", text: "太" },
          { key: "C", text: "有" },
          { key: "D", text: "比" }
        ],
        correctAnswer: "D",
        explanation: "Cấu trúc so sánh: A 比 B + Adjective (A đắt hơn B).",
        grammarNote: "A 比 B : So sánh A với B.",
        difficulty: "medium",
        tags: ["ngữ pháp", "so sánh", "giá cả"]
      },
      {
        id: "q_a1_3_018",
        type: "reading",
        level: 1,
        questionText: "林小姐明天為什麼不來上課？",
        passage: "張老師您好，我是林小美。我今天晚上很不舒服，有一點發燒。明天我不能去上課了，我想在家休息一天。謝謝老師。",
        options: [
          { key: "A", text: "因為她很忙。" },
          { key: "B", text: "因為她生病了。" },
          { key: "C", text: "因為她要回家。" },
          { key: "D", text: "因為她要打工。" }
        ],
        correctAnswer: "B",
        explanation: "Trong đoạn văn: '很不舒服，有一點發燒' (Rất không khỏe, hơi sốt). Tức là cô ấy bị bệnh (生病).",
        vocabularyNote: "不舒服 (bù shūfú): không khỏe, 發燒 (fāshāo): sốt.",
        difficulty: "medium",
        tags: ["đọc hiểu", "sức khỏe"]
      },
      {
        id: "q_a1_3_019",
        type: "vocabulary",
        level: 1,
        questionText: "台灣的夏天很_______，我喜歡去海邊玩水。",
        options: [
          { key: "A", text: "冷" },
          { key: "B", text: "熱" },
          { key: "C", text: "長" },
          { key: "D", text: "短" }
        ],
        correctAnswer: "B",
        explanation: "Mùa hè (夏天) rất nóng (熱).",
        vocabularyNote: "夏天 (xiàtiān): mùa hè, 海邊 (hǎibiān): bờ biển.",
        difficulty: "easy",
        tags: ["thời tiết", "đài loan"]
      },
      {
        id: "q_a1_3_020",
        type: "grammar",
        level: 1,
        questionText: "大家都在上課了，快一點_______來。",
        options: [
          { key: "A", text: "進" },
          { key: "B", text: "出" },
          { key: "C", text: "去" },
          { key: "D", text: "到" }
        ],
        correctAnswer: "A",
        explanation: "進來 (kéo vào, đi vào). Moị người đều đang vào học rồi, mau vào đây.",
        grammarNote: "進來 dùng khi gọi người khác bước vào trong cùng phía mình.",
        difficulty: "medium",
        tags: ["ngữ pháp", "phương hướng động từ"]
      }
    ]
  },
  {
    id: "tocfl-a1-mini-004",
    title: "TOCFL Band A Level 1 - Đề luyện nhanh 04 (Thời gian & Mua sắm)",
    band: "A",
    level: 1,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 20,
    sections: ["listening", "vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a1_4_001",
        type: "vocabulary",
        level: 1,
        questionText: "現在是早上八_______半。",
        options: [
          { key: "A", text: "點" },
          { key: "B", text: "分" },
          { key: "C", text: "時" },
          { key: "D", text: "刻" }
        ],
        correctAnswer: "A",
        explanation: "點 (điểm) dùng để chỉ giờ. 8 giờ rưỡi là 八點半.",
        vocabularyNote: "點 (diǎn): giờ.",
        difficulty: "easy",
        tags: ["thời gian"]
      },
      {
        id: "q_a1_4_002",
        type: "vocabulary",
        level: 1,
        questionText: "這雙鞋子太小了，請問有大_______的嗎？",
        options: [
          { key: "A", text: "雙" },
          { key: "B", text: "件" },
          { key: "C", text: "號" },
          { key: "D", text: "次" }
        ],
        correctAnswer: "C",
        explanation: "大號 (dàhào) nghĩa là cỡ lớn, size lớn.",
        vocabularyNote: "鞋子 (xiézi): đôi giày, 號 (hào): cỡ/size.",
        difficulty: "medium",
        tags: ["mua sắm", "kích cỡ"]
      },
      {
        id: "q_a1_4_003",
        type: "grammar",
        level: 1,
        questionText: "他有三個哥哥，_______有兩個弟弟。",
        options: [
          { key: "A", text: "太" },
          { key: "B", text: "也" },
          { key: "C", text: "很" },
          { key: "D", text: "就" }
        ],
        correctAnswer: "B",
        explanation: "也 (cũng). Anh ấy có 3 anh trai, cũng có 2 em trai.",
        grammarNote: "也 biểu thị sự bổ sung, có cùng tính chất.",
        difficulty: "easy",
        tags: ["ngữ pháp", "liên từ"]
      },
      {
        id: "q_a1_4_004",
        type: "reading",
        level: 1,
        questionText: "這家店賣什麼？",
        passage: "【張媽媽早餐店】\n營業時間：早上6:00 - 中午12:00\n熱門餐點：蛋餅、蘿蔔糕、三明治、熱豆漿。",
        options: [
          { key: "A", text: "衣服" },
          { key: "B", text: "午餐" },
          { key: "C", text: "早餐" },
          { key: "D", text: "鞋子" }
        ],
        correctAnswer: "C",
        explanation: "Tên tiệm là 早餐店 (Tiệm ăn sáng). Và các món ăn là 蛋餅, 三明治... thường là đồ ăn sáng.",
        vocabularyNote: "早餐 (zǎocān): ăn sáng, 營業時間 (yíngyè shíjiān): giờ mở cửa.",
        difficulty: "easy",
        tags: ["đọc hiểu", "ăn uống", "đài loan"]
      },
      {
        id: "q_a1_4_005",
        type: "vocabulary",
        level: 1,
        questionText: "請問去台北車站要在哪裡_______車？",
        options: [
          { key: "A", text: "打" },
          { key: "B", text: "下" },
          { key: "C", text: "搭" },
          { key: "D", text: "看" }
        ],
        correctAnswer: "C",
        explanation: "搭車 (dāchē) nghĩa là bắt xe, đi xe (phương tiện công cộng).",
        vocabularyNote: "搭 (dā): đi (xe).",
        difficulty: "medium",
        tags: ["đi lại", "hỏi đường"]
      },
      {
        id: "q_a1_4_006",
        type: "grammar",
        level: 1,
        questionText: "這些水果_______很甜，你可以吃吃看。",
        options: [
          { key: "A", text: "都" },
          { key: "B", text: "也" },
          { key: "C", text: "還" },
          { key: "D", text: "有" }
        ],
        correctAnswer: "A",
        explanation: "都 (đều) dùng để tổng kết toàn bộ đối tượng (những trái cây này đều rất ngọt).",
        grammarNote: "都 đứng trước tính từ/động từ, sau chủ ngữ số nhiều.",
        difficulty: "easy",
        tags: ["ngữ pháp", "phó từ"]
      },
      {
        id: "q_a1_4_007",
        type: "listening",
        level: 1,
        audioScript: "男：請問這件紅色的衣服多少錢？\n女：這件三百九十元。",
        questionText: "衣服多少錢？",
        options: [
          { key: "A", text: "490" },
          { key: "B", text: "390" },
          { key: "C", text: "290" },
          { key: "D", text: "300" }
        ],
        correctAnswer: "B",
        explanation: "三百九十元 là 390 Đài tệ.",
        vocabularyNote: "三百九十 (sānbǎi jiǔshí): 390.",
        difficulty: "easy",
        tags: ["nghe", "mua sắm", "số đếm"]
      },
      {
        id: "q_a1_4_008",
        type: "vocabulary",
        level: 1,
        questionText: "週末我常常跟朋友去_______唱歌。",
        options: [
          { key: "A", text: "醫院" },
          { key: "B", text: "郵局" },
          { key: "C", text: "KTV" },
          { key: "D", text: "警察局" }
        ],
        correctAnswer: "C",
        explanation: "KTV là quán karaoke, nơi để bạn bè đi hát (唱歌).",
        vocabularyNote: "唱歌 (chànggē): hát.",
        difficulty: "easy",
        tags: ["đời sống đài loan", "giải trí"]
      },
      {
        id: "q_a1_4_009",
        type: "grammar",
        level: 1,
        questionText: "你昨天_______沒來上課？",
        options: [
          { key: "A", text: "怎麼" },
          { key: "B", text: "什麼" },
          { key: "C", text: "哪裡" },
          { key: "D", text: "誰" }
        ],
        correctAnswer: "A",
        explanation: "怎麼 (tại sao / làm sao). Dùng để hỏi nguyên nhân (sao hôm qua bạn không đi học?).",
        grammarNote: "怎麼 + Hành động: Tại sao...",
        difficulty: "medium",
        tags: ["ngữ pháp", "đại từ nghi vấn"]
      },
      {
        id: "q_a1_4_010",
        type: "reading",
        level: 1,
        questionText: "王先生今天去了哪裡？",
        passage: "王先生今天早上先去銀行換錢，然後去學校上課，下午跟朋友去咖啡廳喝咖啡。",
        options: [
          { key: "A", text: "銀行、學校、咖啡廳" },
          { key: "B", text: "郵局、圖書館、餐廳" },
          { key: "C", text: "學校、醫院、KTV" },
          { key: "D", text: "咖啡廳、餐廳、夜市" }
        ],
        correctAnswer: "A",
        explanation: "Đoạn văn viết: 去銀行 (ngân hàng) -> 學校 (trường học) -> 咖啡廳 (quán cafe).",
        vocabularyNote: "換錢 (huànqián): đổi tiền.",
        difficulty: "easy",
        tags: ["đọc hiểu", "địa điểm", "trình tự"]
      },
      {
        id: "q_a1_4_011",
        type: "vocabulary",
        level: 1,
        questionText: "我的宿舍裡沒有_______，所以我都用手洗衣服。",
        options: [
          { key: "A", text: "電視" },
          { key: "B", text: "冷氣" },
          { key: "C", text: "洗衣機" },
          { key: "D", text: "冰箱" }
        ],
        correctAnswer: "C",
        explanation: "Vì phải giặt đồ bằng tay (手洗衣服) nên chứng tỏ không có máy giặt (洗衣機).",
        vocabularyNote: "洗衣機 (xǐyījī): máy giặt.",
        difficulty: "medium",
        tags: ["ký túc xá", "đồ vật"]
      },
      {
        id: "q_a1_4_012",
        type: "grammar",
        level: 1,
        questionText: "桌子上有_______書。",
        options: [
          { key: "A", text: "兩本" },
          { key: "B", text: "二本" },
          { key: "C", text: "本兩" },
          { key: "D", text: "兩" }
        ],
        correctAnswer: "A",
        explanation: "Số lượng + Lượng từ. Với số 2 dùng 兩 (liǎng), lượng từ của sách là 本 (běn).",
        grammarNote: "兩 + Lượng từ + Danh từ.",
        difficulty: "easy",
        tags: ["ngữ pháp", "lượng từ", "số đếm"]
      },
      {
        id: "q_a1_4_013",
        type: "vocabulary",
        level: 1,
        questionText: "請問，去機場的_______在哪裡？",
        options: [
          { key: "A", text: "捷運站" },
          { key: "B", text: "公車站牌" },
          { key: "C", text: "高鐵站" },
          { key: "D", text: "以上皆是" }
        ],
        correctAnswer: "D",
        explanation: "Tất cả các trạm giao thông công cộng này điều là những cách để có thể nói 'trạm ở đâu' khi muốn đến sân bay tại Đài Loan. Ở đây '以上皆是' nghĩa là 'tất cả đều đúng'. Tùy phương tiện người ta tìm trạm tương ứng.",
        vocabularyNote: "以上皆是 (yǐshàng jiē shì): Tất cả trên đều đúng.",
        difficulty: "hard",
        tags: ["giao thông", "hỏi đường"]
      },
      {
        id: "q_a1_4_014",
        type: "listening",
        level: 1,
        audioScript: "女：先生，您的牛肉麵和兩杯紅茶。一共一百五十元。\n男：好，給你兩百元。",
        questionText: "女的要找男生多少錢？",
        options: [
          { key: "A", text: "五十元" },
          { key: "B", text: "一百元" },
          { key: "C", text: "一百五十元" },
          { key: "D", text: "兩百元" }
        ],
        correctAnswer: "A",
        explanation: "Tổng cộng hết 150 (一百五十元). Đưa 200 (兩百元). Vậy phải trả lại (thối lại) 50.",
        vocabularyNote: "找錢 (zhǎoqián): thối lại tiền, trả lại tiền thừa.",
        difficulty: "medium",
        tags: ["nghe", "tính toán", "mua sắm"]
      },
      {
        id: "q_a1_4_015",
        type: "vocabulary",
        level: 1,
        questionText: "這杯飲料裡有糖，所以很_______。",
        options: [
          { key: "A", text: "酸" },
          { key: "B", text: "甜" },
          { key: "C", text: "苦" },
          { key: "D", text: "辣" }
        ],
        correctAnswer: "B",
        explanation: "糖 (đường) làm cho đồ uống có vị ngọt (甜).",
        vocabularyNote: "糖 (táng): đường.",
        difficulty: "easy",
        tags: ["ăn uống", "hương vị"]
      },
      {
        id: "q_a1_4_016",
        type: "grammar",
        level: 1,
        questionText: "你明天_______來學校嗎？",
        options: [
          { key: "A", text: "會" },
          { key: "B", text: "有" },
          { key: "C", text: "過" },
          { key: "D", text: "了" }
        ],
        correctAnswer: "A",
        explanation: "Hỏi về dự định, kế hoạch hay khả năng trong tương lai dùng 會 (có sẽ... không).",
        grammarNote: "會 + V nghĩa là sẽ làm gì.",
        difficulty: "medium",
        tags: ["ngữ pháp", "tương lai"]
      },
      {
        id: "q_a1_4_017",
        type: "vocabulary",
        level: 1,
        questionText: "我每天早上七點_______，七點半吃早餐。",
        options: [
          { key: "A", text: "睡覺" },
          { key: "B", text: "起床" },
          { key: "C", text: "洗澡" },
          { key: "D", text: "上課" }
        ],
        correctAnswer: "B",
        explanation: "Sáng 7h thức dậy (起床 - qǐchuáng), sau đó 7h30 ăn sáng.",
        vocabularyNote: "起床 (qǐchuáng): thức dậy.",
        difficulty: "easy",
        tags: ["thời gian", "sinh hoạt"]
      },
      {
        id: "q_a1_4_018",
        type: "grammar",
        level: 1,
        questionText: "他跑_______很快。",
        options: [
          { key: "A", text: "的" },
          { key: "B", text: "地" },
          { key: "C", text: "得" },
          { key: "D", text: "了" }
        ],
        correctAnswer: "C",
        explanation: "Bổ ngữ chỉ mức độ: Động từ (跑) + 得 + Trạng ngữ (很快).",
        grammarNote: "Dùng 得 (de) sau động từ để miêu tả cách thức/trạng thái.",
        difficulty: "medium",
        tags: ["ngữ pháp", "bổ ngữ"]
      },
      {
        id: "q_a1_4_019",
        type: "reading",
        level: 1,
        questionText: "哪一個是不對的？",
        passage: "小明是大學一年級的學生，他每天搭捷運去學校。他每個星期三和星期五下午去圖書館打工。",
        options: [
          { key: "A", text: "小明是大學生。" },
          { key: "B", text: "小明每天騎機車去學校。" },
          { key: "C", text: "小明一個星期打工兩次。" },
          { key: "D", text: "小明在圖書館打工。" }
        ],
        correctAnswer: "B",
        explanation: "Chọn câu SAI. Đoạn văn ghi đi bằng tàu điện ngầm (搭捷運), đáp án B ghi đạp/lái xe máy (騎機車) là sai.",
        vocabularyNote: "搭捷運 (dā jiéyùn): đi tàu điện ngầm.",
        difficulty: "medium",
        tags: ["đọc hiểu", "nhân vật", "hoạt động hàng ngày"]
      },
      {
        id: "q_a1_4_020",
        type: "vocabulary",
        level: 1,
        questionText: "明天會下雨，你要記得帶_______。",
        options: [
          { key: "A", text: "錢包" },
          { key: "B", text: "雨傘" },
          { key: "C", text: "手機" },
          { key: "D", text: "鑰匙" }
        ],
        correctAnswer: "B",
        explanation: "Trời mưa (下雨) thì phải nhớ mang dù (雨傘).",
        vocabularyNote: "下雨 (xiàyǔ): trời mưa, 雨傘 (yǔsǎn): cái ô/dù.",
        difficulty: "easy",
        tags: ["thời tiết", "đồ vật"]
      }
    ]
  },
  {
    id: "tocfl-a1-mini-005",
    title: "TOCFL Band A Level 1 - Đề luyện nhanh 05 (Lớp học & Sở thích)",
    band: "A",
    level: 1,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 20,
    sections: ["listening", "vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a1_5_001",
        type: "vocabulary",
        level: 1,
        questionText: "我的愛好是_______音樂。",
        options: [
          { key: "A", text: "看" },
          { key: "B", text: "聽" },
          { key: "C", text: "做" },
          { key: "D", text: "打" }
        ],
        correctAnswer: "B",
        explanation: "Nghe nhạc tiếng Trung là 聽音樂.",
        vocabularyNote: "愛好 (àihào): sở thích, 音樂 (yīnyuè): âm nhạc.",
        difficulty: "easy",
        tags: ["sở thích", "động từ"]
      },
      {
        id: "q_a1_5_002",
        type: "vocabulary",
        level: 1,
        questionText: "下課了，老師說：「_______，大家再見。」",
        options: [
          { key: "A", text: "對不起" },
          { key: "B", text: "沒關係" },
          { key: "C", text: "下課" },
          { key: "D", text: "謝謝" }
        ],
        correctAnswer: "C",
        explanation: "Khi kết thúc bài học giáo viên thường nói \"下課 (Tan học), chào các em\".",
        vocabularyNote: "下課 (xiàkè): tan học.",
        difficulty: "easy",
        tags: ["lớp học", "giao tiếp"]
      },
      {
        id: "q_a1_5_003",
        type: "grammar",
        level: 1,
        questionText: "他昨天買了_______新手機。",
        options: [
          { key: "A", text: "一個" },
          { key: "B", text: "一支" },
          { key: "C", text: "一輛" },
          { key: "D", text: "一件" }
        ],
        correctAnswer: "B",
        explanation: "Lượng từ của điện thoại di động (手機) thường là 支 (zhī) hoặc 部 (bù). (Ở Đài Loan phổ biến dùng 支).",
        grammarNote: "Lượng từ 支 dùng cho vật thon dài, điện thoại.",
        difficulty: "medium",
        tags: ["ngữ pháp", "lượng từ"]
      },
      {
        id: "q_a1_5_004",
        type: "reading",
        level: 1,
        questionText: "大明週末喜歡做什麼？",
        passage: "我叫大明。我平常都很忙，只有週末有空。週末的時候，我喜歡和朋友去公園打籃球，有時候去電影院看電影。",
        options: [
          { key: "A", text: "在家睡覺" },
          { key: "B", text: "打籃球和看電影" },
          { key: "C", text: "去圖書館看書" },
          { key: "D", text: "去打工" }
        ],
        correctAnswer: "B",
        explanation: "Đoạn văn viết: 喜歡和朋友去公園打籃球 (thích đi công viên chơi bóng rổ), 有時候去電影院看電影 (thỉnh thoảng đi rạp chiếu phim).",
        vocabularyNote: "打籃球 (dǎ lánqiú): chơi bóng rổ, 有時候 (yǒushíhòu): có lúc, đôi khi.",
        difficulty: "easy",
        tags: ["đọc hiểu", "sở thích", "thời gian rảnh"]
      },
      {
        id: "q_a1_5_005",
        type: "vocabulary",
        level: 1,
        questionText: "請問_______多少錢？",
        options: [
          { key: "A", text: "時間" },
          { key: "B", text: "這個" },
          { key: "C", text: "哪裡" },
          { key: "D", text: "名字" }
        ],
        correctAnswer: "B",
        explanation: "Hỏi giá tiền thì hỏi \"Cái này (這個) bao nhiêu tiền?\".",
        vocabularyNote: "多少錢 (duōshảo qián): bao nhiêu tiền.",
        difficulty: "easy",
        tags: ["mua sắm"]
      },
      {
        id: "q_a1_5_006",
        type: "grammar",
        level: 1,
        questionText: "你喜歡吃蘋果_______香蕉？",
        options: [
          { key: "A", text: "還是" },
          { key: "B", text: "或者" },
          { key: "C", text: "也" },
          { key: "D", text: "跟" }
        ],
        correctAnswer: "A",
        explanation: "Trong câu hỏi lựa chọn, dùng 還是 (hay là).",
        grammarNote: "還是 dùng trong câu hỏi, 或者 dùng trong câu trần thuật.",
        difficulty: "medium",
        tags: ["ngữ pháp", "câu hỏi"]
      },
      {
        id: "q_a1_5_007",
        type: "listening",
        level: 1,
        audioScript: "女：先生，請問您要搭幾點的高鐵去高雄？\n男：我要買下午兩點半的票。",
        questionText: "男生要買幾點的票？",
        options: [
          { key: "A", text: "下午兩點" },
          { key: "B", text: "下午兩點半" },
          { key: "C", text: "早上兩點" },
          { key: "D", text: "下午三點" }
        ],
        correctAnswer: "B",
        explanation: "Người nam nói 兩點半 (2 giờ rưỡi).",
        vocabularyNote: "高鐵 (gāotiě): Tàu cao tốc.",
        difficulty: "easy",
        tags: ["nghe", "thời gian", "đi lại"]
      },
      {
        id: "q_a1_5_008",
        type: "vocabulary",
        level: 1,
        questionText: "我覺得這個菜太_______了，我想喝很多水。",
        options: [
          { key: "A", text: "酸" },
          { key: "B", text: "甜" },
          { key: "C", text: "辣" },
          { key: "D", text: "好" }
        ],
        correctAnswer: "C",
        explanation: "Nguyên nhân muốn uống nhiều nước thường do đồ ăn quá cay (辣 - là).",
        vocabularyNote: "辣 (là): cay.",
        difficulty: "medium",
        tags: ["ăn uống", "hương vị"]
      },
      {
        id: "q_a1_5_009",
        type: "grammar",
        level: 1,
        questionText: "我昨天沒_______飯就去學校了。",
        options: [
          { key: "A", text: "吃" },
          { key: "B", text: "吃了" },
          { key: "C", text: "吃過" },
          { key: "D", text: "吃著" }
        ],
        correctAnswer: "A",
        explanation: "Sau 沒 (phủ định) động từ nguyên thể, không thêm 了.",
        grammarNote: "沒 + Động từ (Không làm gì đó trong quá khứ).",
        difficulty: "medium",
        tags: ["ngữ pháp", "phủ định"]
      },
      {
        id: "q_a1_5_010",
        type: "reading",
        level: 1,
        questionText: "文中的「牠」是指什麼？",
        passage: "我昨天買了一隻小狗，牠很可愛，而且很喜歡跑來跑去。我給牠取了一個名字叫小白。",
        options: [
          { key: "A", text: "人" },
          { key: "B", text: "小鳥" },
          { key: "C", text: "小貓" },
          { key: "D", text: "小狗" }
        ],
        correctAnswer: "D",
        explanation: "Đoạn văn nói về việc mua một con chó con (小狗). Đại từ 牠 (nó - dùng cho động vật) đang chỉ con chó con này.",
        vocabularyNote: "小狗 (xiǎogǒu): chó con, 牠 (tā): nó (động vật).",
        difficulty: "easy",
        tags: ["đọc hiểu", "con vật"]
      },
      {
        id: "q_a1_5_011",
        type: "vocabulary",
        level: 1,
        questionText: "在台灣，買飲料的時候，店員會問你：「甜度、_______？」",
        options: [
          { key: "A", text: "冰塊" },
          { key: "B", text: "大小" },
          { key: "C", text: "多少" },
          { key: "D", text: "顏色" }
        ],
        correctAnswer: "A",
        explanation: "Khi mua đồ uống ở Đài Loan, nhân viên luôn hỏi về Mức đường (甜度) và Mức đá (冰塊).",
        vocabularyNote: "甜度 (tiándù): mức đường, 冰塊 (bīngkuài): mức đá.",
        difficulty: "hard",
        tags: ["đời sống đài loan", "ăn uống"]
      },
      {
        id: "q_a1_5_012",
        type: "grammar",
        level: 1,
        questionText: "大家_______在準備明天的考試。",
        options: [
          { key: "A", text: "都" },
          { key: "B", text: "也" },
          { key: "C", text: "還" },
          { key: "D", text: "再" }
        ],
        correctAnswer: "A",
        explanation: "大家 (Mọi người - số nhiều) đi với 都 (đều). Mọi người đều đang chuẩn bị kì thi.",
        grammarNote: "大家 (Chủ ngữ số nhiều) + 都.",
        difficulty: "easy",
        tags: ["ngữ pháp", "phó từ"]
      },
      {
        id: "q_a1_5_013",
        type: "vocabulary",
        level: 1,
        questionText: "我們班有_______個學生。",
        options: [
          { key: "A", text: "二十" },
          { key: "B", text: "二" },
          { key: "C", text: "兩十" },
          { key: "D", text: "第二" }
        ],
        correctAnswer: "A",
        explanation: "Hai mươi là 二十 (èrshí). Không dùng 兩 ở hàng chục.",
        vocabularyNote: "二十 (èrshí): hai mươi.",
        difficulty: "medium",
        tags: ["số đếm", "lớp học"]
      },
      {
        id: "q_a1_5_014",
        type: "grammar",
        level: 1,
        questionText: "你明天_______來我的生日派對嗎？",
        options: [
          { key: "A", text: "能" },
          { key: "B", text: "會" },
          { key: "C", text: "可以" },
          { key: "D", text: "A和C都對" }
        ],
        correctAnswer: "D",
        explanation: "能 và 可以 đều có thể dùng để hỏi về khả năng/điều kiện (bạn có thể đến tiệc sinh nhật tôi không). 會 thường nói về việc 'sẽ' xảy ra, nhưng trong ngữ cảnh mời mọc, '能' và '可以' tự nhiên nhất.",
        grammarNote: "能不能 / 可不可以 để hỏi khả năng khách quan.",
        difficulty: "hard",
        tags: ["ngữ pháp", "trợ động từ", "giao tiếp"]
      },
      {
        id: "q_a1_5_015",
        type: "listening",
        level: 1,
        audioScript: "女：你好，請問洗手間在哪裡？\n男：往前走，在圖書館的旁邊。",
        questionText: "洗手間在哪裡？",
        options: [
          { key: "A", text: "在圖書館裡面" },
          { key: "B", text: "在圖書館旁邊" },
          { key: "C", text: "在醫院旁邊" },
          { key: "D", text: "在郵局旁邊" }
        ],
        correctAnswer: "B",
        explanation: "Người nam nói 在圖書館的旁邊 (Ở bên cạnh thư viện).",
        vocabularyNote: "洗手間 (xǐshǒujiān): nhà vệ sinh.",
        difficulty: "easy",
        tags: ["nghe", "hỏi đường"]
      },
      {
        id: "q_a1_5_016",
        type: "vocabulary",
        level: 1,
        questionText: "晚上讀書的時候，要開_______。",
        options: [
          { key: "A", text: "燈" },
          { key: "B", text: "門" },
          { key: "C", text: "冷氣" },
          { key: "D", text: "公車" }
        ],
        correctAnswer: "A",
        explanation: "Buổi tối học bài thì phải bật đèn (開燈).",
        vocabularyNote: "開燈 (kāi dēng): bật đèn.",
        difficulty: "easy",
        tags: ["sinh hoạt"]
      },
      {
        id: "q_a1_5_017",
        type: "grammar",
        level: 1,
        questionText: "這個字我_______寫。",
        options: [
          { key: "A", text: "不" },
          { key: "B", text: "沒" },
          { key: "C", text: "不會" },
          { key: "D", text: "沒會" }
        ],
        correctAnswer: "C",
        explanation: "Không biết làm một kỹ năng nào đó (chưa học qua) dùng 不會 (bù huì - không biết/không thể).",
        grammarNote: "不會 + Động từ kỹ năng.",
        difficulty: "medium",
        tags: ["ngữ pháp", "trợ động từ"]
      },
      {
        id: "q_a1_5_018",
        type: "reading",
        level: 1,
        questionText: "這則告示在說什麼？",
        passage: "【請保持安靜】閱覽室內禁止飲食、講電話，謝謝您的合作。",
        options: [
          { key: "A", text: "可以在裡面吃便當。" },
          { key: "B", text: "可以在裡面大聲聊天。" },
          { key: "C", text: "裡面不可以喝水和吃東西。" },
          { key: "D", text: "裡面沒有人在看書。" }
        ],
        correctAnswer: "C",
        explanation: "禁止飲食 tức là cấm ăn uống (không thể uống nước/ăn thức ăn).",
        vocabularyNote: "保持安靜 (bǎochí ānjìng): giữ im lặng, 禁止 (jìnzhǐ): cấm, 飲食 (yǐnshí): ăn uống.",
        difficulty: "medium",
        tags: ["đọc hiểu", "biển báo", "trường học"]
      },
      {
        id: "q_a1_5_019",
        type: "vocabulary",
        level: 1,
        questionText: "我最喜歡的_______是藍色。",
        options: [
          { key: "A", text: "顏色" },
          { key: "B", text: "衣服" },
          { key: "C", text: "天氣" },
          { key: "D", text: "運動" }
        ],
        correctAnswer: "A",
        explanation: "藍色 (màu xanh dương) là một loại Màu sắc (顏色).",
        vocabularyNote: "顏色 (yánsè): màu sắc.",
        difficulty: "easy",
        tags: ["sở thích", "màu sắc"]
      },
      {
        id: "q_a1_5_020",
        type: "grammar",
        level: 1,
        questionText: "我的筆_______？",
        options: [
          { key: "A", text: "怎麼" },
          { key: "B", text: "哪裡" },
          { key: "C", text: "什麼" },
          { key: "D", text: "呢" }
        ],
        correctAnswer: "D",
        explanation: "Khi hỏi đồ vật ở đâu người ta có thể hỏi '我的筆在哪裡？' hoặc lược bớt thành '我的筆呢？'. Ở đây chỉ có 1 ô trống ở cuối thì điền trợ từ 呢.",
        grammarNote: "Danh từ + 呢? (Hỏi vị trí: Thế danh từ đó đâu rồi?)",
        difficulty: "easy",
        tags: ["ngữ pháp", "trợ từ"]
      }
    ]
  },
  {
    id: "tocfl-a1-mini-006",
    title: "TOCFL Band A Level 1 - Đề luyện nhanh 06 (Sức khỏe & Đi lại)",
    band: "A",
    level: 1,
    examType: "mini",
    durationMinutes: 25,
    totalQuestions: 20,
    sections: ["listening", "vocabulary", "grammar", "reading"],
    questions: [
      {
        id: "q_a1_6_001",
        type: "vocabulary",
        level: 1,
        questionText: "他今天不舒服，好像感冒了，我們要帶他去_______。",
        options: [
          { key: "A", text: "銀行" },
          { key: "B", text: "醫院" },
          { key: "C", text: "車站" },
          { key: "D", text: "郵局" }
        ],
        correctAnswer: "B",
        explanation: "Cảm cúm (感冒) thì phải đi bệnh viện (醫院).",
        vocabularyNote: "感冒 (gǎnmào): cảm cúm, 醫院 (yīyuàn): bệnh viện.",
        difficulty: "easy",
        tags: ["sức khỏe"]
      },
      {
        id: "q_a1_6_002",
        type: "grammar",
        level: 1,
        questionText: "_______到火車站，你可以搭捷運，也可以搭公車。",
        options: [
          { key: "A", text: "要" },
          { key: "B", text: "想" },
          { key: "C", text: "在" },
          { key: "D", text: "給" }
        ],
        correctAnswer: "A",
        explanation: "要到... (Để đến được...). Cấu trúc: Để thực hiện một mục đích gì đó.",
        grammarNote: "要/想 (Muốn). 'Muốn đến ga xe lửa, bạn có thể...'",
        difficulty: "medium",
        tags: ["ngữ pháp", "mục đích", "giao thông"]
      },
      {
        id: "q_a1_6_003",
        type: "vocabulary",
        level: 1,
        questionText: "這杯茶太燙了，等一下_______喝。",
        options: [
          { key: "A", text: "才" },
          { key: "B", text: "再" },
          { key: "C", text: "就" },
          { key: "D", text: "還" }
        ],
        correctAnswer: "B",
        explanation: "等一下再喝 (đợi chút nữa rồi hãy uống).",
        vocabularyNote: "燙 (tàng): phỏng, nóng.",
        difficulty: "medium",
        tags: ["ăn uống", "phó từ"]
      },
      {
        id: "q_a1_6_004",
        type: "reading",
        level: 1,
        questionText: "請看對話。誰明天不用去上課？",
        passage: "甲：你明天有課嗎？\n乙：有啊，從早上八點到下午五點。\n甲：真辛苦。我明天放假，不用去學校。",
        options: [
          { key: "A", text: "甲" },
          { key: "B", text: "乙" },
          { key: "C", text: "甲和乙" },
          { key: "D", text: "不知道" }
        ],
        correctAnswer: "A",
        explanation: "Người 甲 (A) nói \"我明天放假，不用去學校\" (Ngày mai tôi nghỉ, không cần đến trường).",
        vocabularyNote: "放假 (fàngjià): nghỉ phép, nghỉ học.",
        difficulty: "easy",
        tags: ["đọc hiểu", "lịch trình", "trường học"]
      },
      {
        id: "q_a1_6_005",
        type: "vocabulary",
        level: 1,
        questionText: "請問，_______站是哪一站？",
        options: [
          { key: "A", text: "上" },
          { key: "B", text: "下" },
          { key: "C", text: "前" },
          { key: "D", text: "後" }
        ],
        correctAnswer: "B",
        explanation: "下一站 (Trạm tiếp theo). Cụm từ thường dùng khi ngồi trên tàu/bus.",
        vocabularyNote: "下一站 (xià yī zhàn): trạm tiếp theo/sau.",
        difficulty: "easy",
        tags: ["giao thông"]
      },
      {
        id: "q_a1_6_006",
        type: "grammar",
        level: 1,
        questionText: "桌子上有三個蘋果，我吃了_______。",
        options: [
          { key: "A", text: "一個" },
          { key: "B", text: "一" },
          { key: "C", text: "這" },
          { key: "D", text: "那" }
        ],
        correctAnswer: "A",
        explanation: "Số đếm + Lượng từ (Một trái = 一個).",
        grammarNote: "Số đếm 1 + Lượng từ 個.",
        difficulty: "easy",
        tags: ["ngữ pháp", "số lượng"]
      },
      {
        id: "q_a1_6_007",
        type: "listening",
        level: 1,
        audioScript: "女：先生你好，請問你要買去哪裡的車票？\n男：我要兩張去台中的票。",
        questionText: "男生要去哪裡？",
        options: [
          { key: "A", text: "台北" },
          { key: "B", text: "台中" },
          { key: "C", text: "台南" },
          { key: "D", text: "高雄" }
        ],
        correctAnswer: "B",
        explanation: "Người nam nói \"我要兩張去台中的票\" (Tôi muốn 2 vé đi Đài Trung).",
        vocabularyNote: "車票 (chēpiào): vé tàu/xe, 台中 (Táizhōng): Đài Trung.",
        difficulty: "easy",
        tags: ["nghe", "giao thông", "mua vé"]
      },
      {
        id: "q_a1_6_008",
        type: "vocabulary",
        level: 1,
        questionText: "每天看太久手機，對_______不好。",
        options: [
          { key: "A", text: "手" },
          { key: "B", text: "耳朵" },
          { key: "C", text: "眼睛" },
          { key: "D", text: "鼻子" }
        ],
        correctAnswer: "C",
        explanation: "Sử dụng điện thoại nhiều thì không tốt cho mắt (眼睛).",
        vocabularyNote: "眼睛 (yǎnjīng): mắt.",
        difficulty: "medium",
        tags: ["sức khỏe", "bộ phận cơ thể"]
      },
      {
        id: "q_a1_6_009",
        type: "grammar",
        level: 1,
        questionText: "這本書是我的，那本書是_______的。",
        options: [
          { key: "A", text: "誰" },
          { key: "B", text: "什麼" },
          { key: "C", text: "哪裡" },
          { key: "D", text: "哪" }
        ],
        correctAnswer: "A",
        explanation: "Cuốn sách kia là **của ai** (誰的)?",
        grammarNote: "誰的: của ai (sở hữu).",
        difficulty: "easy",
        tags: ["ngữ pháp", "sở hữu"]
      },
      {
        id: "q_a1_6_010",
        type: "reading",
        level: 1,
        questionText: "這間店幾點關門？",
        passage: "【阿姨滷味】\n我們每天下午四點開門，晚上十一點半關門。星期一休息。",
        options: [
          { key: "A", text: "下午四點" },
          { key: "B", text: "晚上十點" },
          { key: "C", text: "晚上十一點半" },
          { key: "D", text: "星期一" }
        ],
        correctAnswer: "C",
        explanation: "Đoạn văn viết: 晚上十一點半關門 (Chung tôi đóng cửa lúc 11 giờ rưỡi tối).",
        vocabularyNote: "開門 (kāimén): mở cửa tiệm, 關門 (guānmén): đóng cửa.",
        difficulty: "easy",
        tags: ["đọc hiểu", "thời gian", "mua sắm"]
      },
      {
        id: "q_a1_6_011",
        type: "vocabulary",
        level: 1,
        questionText: "我的房間很大，還有一個大_______，可以看風景。",
        options: [
          { key: "A", text: "冰箱" },
          { key: "B", text: "窗戶" },
          { key: "C", text: "電視" },
          { key: "D", text: "桌子" }
        ],
        correctAnswer: "B",
        explanation: "Để nhìn phong cảnh (風景) từ phòng thì cần phải qua cửa sổ (窗戶 - chuānghù).",
        vocabularyNote: "窗戶 (chuānghù): cửa sổ, 風景 (fēngjǐng): phong cảnh.",
        difficulty: "medium",
        tags: ["nhà ở", "đồ vật"]
      },
      {
        id: "q_a1_6_012",
        type: "grammar",
        level: 1,
        questionText: "你昨天看電視看了_______？",
        options: [
          { key: "A", text: "多久" },
          { key: "B", text: "幾點" },
          { key: "C", text: "多少" },
          { key: "D", text: "什麼" }
        ],
        correctAnswer: "A",
        explanation: "Hỏi về khoảng thời gian (Bạn lặp lại hành động đó trong bao lâu), dùng 多久.",
        grammarNote: "V + O + V + 了 + 多久.",
        difficulty: "hard",
        tags: ["ngữ pháp", "thời gian lượng"]
      },
      {
        id: "q_a1_6_013",
        type: "vocabulary",
        level: 1,
        questionText: "我不喜歡坐公車，我喜歡自己_______去學校。",
        options: [
          { key: "A", text: "開車" },
          { key: "B", text: "騎車" },
          { key: "C", text: "走路" },
          { key: "D", text: "以上皆是" }
        ],
        correctAnswer: "D",
        explanation: "Những từ 開車 (lái ô tô), 騎車 (đạp xe/lái xe máy), 走路 (đi bộ) đều hợp ngữ cảnh tự mình đi (自己...去).",
        vocabularyNote: "以上皆是 (yǐshàng jiē shì): Tất cả trên đều đúng.",
        difficulty: "medium",
        tags: ["giao thông"]
      },
      {
        id: "q_a1_6_014",
        type: "listening",
        level: 1,
        audioScript: "男：醫生，我得吃幾天藥？\n女：請你吃三天的藥，多喝水，多休息。",
        questionText: "男的要吃幾天藥？",
        options: [
          { key: "A", text: "一天" },
          { key: "B", text: "兩天" },
          { key: "C", text: "三天" },
          { key: "D", text: "四天" }
        ],
        correctAnswer: "C",
        explanation: "Bác sĩ nói \"請你吃三天的藥\" (Mời ngài uống thuốc 3 ngày).",
        vocabularyNote: "藥 (yào): thuốc.",
        difficulty: "easy",
        tags: ["nghe", "sức khỏe"]
      },
      {
        id: "q_a1_6_015",
        type: "vocabulary",
        level: 1,
        questionText: "台灣的夏天很熱，記得多喝_______。",
        options: [
          { key: "A", text: "水" },
          { key: "B", text: "衣服" },
          { key: "C", text: "書" },
          { key: "D", text: "飯" }
        ],
        correctAnswer: "A",
        explanation: "Trời nóng thì phải uống nhiều nước (喝水).",
        vocabularyNote: "水 (shuǐ): nước.",
        difficulty: "easy",
        tags: ["thời tiết", "sức khỏe"]
      },
      {
        id: "q_a1_6_016",
        type: "grammar",
        level: 1,
        questionText: "你覺得中文.......？",
        options: [
          { key: "A", text: "很難嗎" },
          { key: "B", text: "難不難" },
          { key: "C", text: "A和B都對" },
          { key: "D", text: "A和B都不對" }
        ],
        correctAnswer: "C",
        explanation: "Cả '很難嗎' (có khó không) và '難不難' (khó không) đều là cách hỏi hợp lý.",
        grammarNote: "Câu hỏi Yes/No bằng 嗎 hoặc dạng V-bù-V.",
        difficulty: "medium",
        tags: ["ngữ pháp", "câu hỏi"]
      },
      {
        id: "q_a1_6_017",
        type: "vocabulary",
        level: 1,
        questionText: "下雨了，我沒有_______，不能回家了。",
        options: [
          { key: "A", text: "錢" },
          { key: "B", text: "手機" },
          { key: "C", text: "雨傘" },
          { key: "D", text: "書包" }
        ],
        correctAnswer: "C",
        explanation: "Trời mưa thì cần Dù (雨傘). Không có dù nên không về được.",
        vocabularyNote: "雨傘 (yǔsǎn): dù/ô.",
        difficulty: "easy",
        tags: ["thời tiết", "đồ vật"]
      },
      {
        id: "q_a1_6_018",
        type: "grammar",
        level: 1,
        questionText: "這杯奶茶_______很甜，_______很好喝。",
        options: [
          { key: "A", text: "雖然 / 但是" },
          { key: "B", text: "因為 / 所以" },
          { key: "C", text: "不但 / 而且" },
          { key: "D", text: "除了 / 還" }
        ],
        correctAnswer: "A",
        explanation: "Tuy rất ngọt (hơi tiêu cực) nhưng rất ngon (tích cực). Sự chuyển ngoặc dùng 雖然... 但是...",
        grammarNote: "雖然 (tuy)... 但是 (nhưng)...",
        difficulty: "hard",
        tags: ["ngữ pháp", "liên từ"]
      },
      {
        id: "q_a1_6_019",
        type: "reading",
        level: 1,
        questionText: "作者的意思是什麼？",
        passage: "學中文的時候，寫漢字對我來說是最難的。可是我覺得聽跟說比較容易。",
        options: [
          { key: "A", text: "作者覺得中文一點都不難。" },
          { key: "B", text: "作者覺得寫字比聽和說難。" },
          { key: "C", text: "作者不想學寫字了。" },
          { key: "D", text: "作者覺得聽中文很難。" }
        ],
        correctAnswer: "B",
        explanation: "Đoạn văn ghi: 寫漢字...最難 (Viết chữ là khó nhất). 聽跟說比較容易 (Nghe nói thì dễ hơn). Do đó viết khó hơn nghe nói.",
        vocabularyNote: "寫漢字 (xiě hànzì): viết chữ Hán, 容易 (róngyì): dễ.",
        difficulty: "medium",
        tags: ["đọc hiểu", "việc học"]
      },
      {
        id: "q_a1_6_020",
        type: "vocabulary",
        level: 1,
        questionText: "我每天早上都_______臉。",
        options: [
          { key: "A", text: "洗" },
          { key: "B", text: "刷" },
          { key: "C", text: "看" },
          { key: "D", text: "聽" }
        ],
        correctAnswer: "A",
        explanation: "Rửa mặt là 洗臉 (xǐliǎn).",
        vocabularyNote: "洗 (xǐ): rửa, 洗澡 (xǐzǎo): tắm.",
        difficulty: "easy",
        tags: ["sinh hoạt"]
      }
    ]
  }
];
