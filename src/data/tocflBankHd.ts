import { TocflQuestion } from "../types/tocfl-dynamic";

// Ngân hàng câu hỏi thi thử TOCFL do HD Hanzi tự soạn (Band A, cấp 1 và 2).
// Đề thi thử lấy câu từ đây cùng với câu trong Firestore, không cần nhập tay.
export const hdTocflQuestions: TocflQuestion[] = [
 {
  "id": "hd-a1-list-001",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Giới thiệu",
  "questionText": "男生是哪國人？",
  "audioScript": "女：你好，我姓林，叫林美華。你呢？\n男：我叫陳家明，我是越南人。",
  "options": [
   {
    "key": "A",
    "text": "日本人"
   },
   {
    "key": "B",
    "text": "臺灣人"
   },
   {
    "key": "C",
    "text": "美國人"
   },
   {
    "key": "D",
    "text": "越南人"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Nam nói 我是越南人 (wǒ shì Yuènán rén): tôi là người Việt Nam.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-002",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Giới thiệu",
  "questionText": "女生姓什麼？",
  "audioScript": "男：請問你姓什麼？\n女：我姓王，叫王小玉。",
  "options": [
   {
    "key": "A",
    "text": "林"
   },
   {
    "key": "B",
    "text": "李"
   },
   {
    "key": "C",
    "text": "陳"
   },
   {
    "key": "D",
    "text": "王"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Cô ấy nói 我姓王: tôi họ Vương. 姓 (xìng): họ.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-003",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Số đếm",
  "questionText": "男生有幾個姐姐？",
  "audioScript": "女：你家有幾個人？\n男：我家有五個人：爸爸、媽媽、兩個姐姐和我。",
  "options": [
   {
    "key": "A",
    "text": "三個"
   },
   {
    "key": "B",
    "text": "兩個"
   },
   {
    "key": "C",
    "text": "一個"
   },
   {
    "key": "D",
    "text": "五個"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Nhà có 5 người, trong đó 兩個姐姐: hai chị gái.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-004",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Thời gian",
  "questionText": "他們幾點上課？",
  "audioScript": "男：現在幾點？\n女：現在八點半，我們九點上課。",
  "options": [
   {
    "key": "A",
    "text": "九點半"
   },
   {
    "key": "B",
    "text": "八點"
   },
   {
    "key": "C",
    "text": "八點半"
   },
   {
    "key": "D",
    "text": "九點"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Bây giờ 8 giờ rưỡi, 九點上課: 9 giờ vào học.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-005",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Mua sắm",
  "questionText": "女生要付多少錢？",
  "audioScript": "女：老闆，這個麵包多少錢？\n男：一個三十五塊。\n女：我要兩個。",
  "options": [
   {
    "key": "A",
    "text": "三十五塊"
   },
   {
    "key": "B",
    "text": "五十塊"
   },
   {
    "key": "C",
    "text": "六十五塊"
   },
   {
    "key": "D",
    "text": "七十塊"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Một cái 35 đồng, cô ấy mua 兩個 (hai cái) nên trả 70 đồng.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-006",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Thời tiết",
  "questionText": "明天天氣怎麼樣？",
  "audioScript": "男：今天天氣怎麼樣？\n女：今天很熱，可是明天會下雨。",
  "options": [
   {
    "key": "A",
    "text": "很冷"
   },
   {
    "key": "B",
    "text": "很熱"
   },
   {
    "key": "C",
    "text": "天氣很好"
   },
   {
    "key": "D",
    "text": "會下雨"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Hôm nay nóng, nhưng 明天會下雨: ngày mai sẽ mưa.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-007",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Giao thông",
  "questionText": "男生怎麼去學校？",
  "audioScript": "女：你每天怎麼去學校？\n男：我騎腳踏車去，不坐公車。",
  "options": [
   {
    "key": "A",
    "text": "坐捷運"
   },
   {
    "key": "B",
    "text": "走路"
   },
   {
    "key": "C",
    "text": "騎腳踏車"
   },
   {
    "key": "D",
    "text": "坐公車"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "騎腳踏車 (qí jiǎotàchē): đạp xe đạp. Anh ấy nói không đi xe buýt.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-008",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Ăn uống",
  "questionText": "女生想喝什麼？",
  "audioScript": "男：你想喝什麼？咖啡還是茶？\n女：我不喝咖啡，給我一杯紅茶吧。",
  "options": [
   {
    "key": "A",
    "text": "紅茶"
   },
   {
    "key": "B",
    "text": "咖啡"
   },
   {
    "key": "C",
    "text": "牛奶"
   },
   {
    "key": "D",
    "text": "果汁"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Cô ấy không uống cà phê, gọi 一杯紅茶: một ly hồng trà.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-009",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Hỏi đường",
  "questionText": "洗手間在哪裡？",
  "audioScript": "女：請問，洗手間在哪裡？\n男：在二樓，電梯的旁邊。",
  "options": [
   {
    "key": "A",
    "text": "二樓電梯旁邊"
   },
   {
    "key": "B",
    "text": "三樓"
   },
   {
    "key": "C",
    "text": "二樓門口"
   },
   {
    "key": "D",
    "text": "一樓電梯旁邊"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "在二樓，電梯的旁邊: ở tầng 2, cạnh thang máy.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-010",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Ngày tháng",
  "questionText": "女生的生日是哪一天？",
  "audioScript": "男：你的生日是幾月幾號？\n女：我的生日是十月十二號。",
  "options": [
   {
    "key": "A",
    "text": "二月十二號"
   },
   {
    "key": "B",
    "text": "十二月十號"
   },
   {
    "key": "C",
    "text": "十月二號"
   },
   {
    "key": "D",
    "text": "十月十二號"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "十月十二號: ngày 12 tháng 10.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-011",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Gia đình",
  "questionText": "照片裡的人是男生的誰？",
  "audioScript": "女：這是你哥哥嗎？\n男：不是，他是我弟弟。我沒有哥哥。",
  "options": [
   {
    "key": "A",
    "text": "爸爸"
   },
   {
    "key": "B",
    "text": "弟弟"
   },
   {
    "key": "C",
    "text": "朋友"
   },
   {
    "key": "D",
    "text": "哥哥"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Anh ấy nói 他是我弟弟: đó là em trai tôi.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-012",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Sở thích",
  "questionText": "女生週末常做什麼？",
  "audioScript": "男：週末你常做什麼？\n女：我常跟朋友去看電影，有時候去游泳。",
  "options": [
   {
    "key": "A",
    "text": "看書"
   },
   {
    "key": "B",
    "text": "打球"
   },
   {
    "key": "C",
    "text": "看電影"
   },
   {
    "key": "D",
    "text": "睡覺"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "常跟朋友去看電影: thường đi xem phim với bạn. Bơi chỉ là 有時候 (thỉnh thoảng).",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-013",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Mua sắm",
  "questionText": "女生要什麼？",
  "audioScript": "女：這件衣服有沒有大一點的？\n男：有，這件是大的，你試試看。",
  "options": [
   {
    "key": "A",
    "text": "小一點的衣服"
   },
   {
    "key": "B",
    "text": "大一點的衣服"
   },
   {
    "key": "C",
    "text": "別的顏色"
   },
   {
    "key": "D",
    "text": "便宜的衣服"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "有沒有大一點的: có cái lớn hơn một chút không.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-014",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Trường học",
  "questionText": "女生今天一共有幾堂課？",
  "audioScript": "男：你今天有幾堂課？\n女：上午兩堂，下午一堂。",
  "options": [
   {
    "key": "A",
    "text": "三堂"
   },
   {
    "key": "B",
    "text": "兩堂"
   },
   {
    "key": "C",
    "text": "一堂"
   },
   {
    "key": "D",
    "text": "四堂"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Sáng 2 tiết, chiều 1 tiết, tổng cộng 3 tiết. 堂 (táng): lượng từ cho tiết học.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-015",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Điện thoại",
  "questionText": "小明現在在哪裡？",
  "audioScript": "女：喂，請問小明在家嗎？\n男：他不在，他去圖書館了。",
  "options": [
   {
    "key": "A",
    "text": "家裡"
   },
   {
    "key": "B",
    "text": "圖書館"
   },
   {
    "key": "C",
    "text": "公園"
   },
   {
    "key": "D",
    "text": "學校餐廳"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "他去圖書館了: cậu ấy đi thư viện rồi.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-016",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Thời gian",
  "questionText": "女生為什麼九點起床？",
  "audioScript": "男：你明天早上幾點起床？\n女：明天是星期六，我九點才起床。",
  "options": [
   {
    "key": "A",
    "text": "因為她很忙"
   },
   {
    "key": "B",
    "text": "因為她生病了"
   },
   {
    "key": "C",
    "text": "因為她要上課"
   },
   {
    "key": "D",
    "text": "因為明天是星期六"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Ngày mai là thứ Bảy nên cô ấy dậy muộn. 才 (cái): mới (muộn).",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-017",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Ăn uống",
  "questionText": "男生覺得牛肉麵怎麼樣？",
  "audioScript": "女：你吃過臺灣的牛肉麵嗎？\n男：吃過，很好吃，可是有一點辣。",
  "options": [
   {
    "key": "A",
    "text": "不好吃"
   },
   {
    "key": "B",
    "text": "沒吃過"
   },
   {
    "key": "C",
    "text": "太甜了"
   },
   {
    "key": "D",
    "text": "好吃，有一點辣"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "很好吃，可是有一點辣: rất ngon nhưng hơi cay.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-018",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Giao thông",
  "questionText": "坐計程車到火車站要多久？",
  "audioScript": "男：從這裡到火車站要多久？\n女：坐計程車大概十分鐘。",
  "options": [
   {
    "key": "A",
    "text": "十分鐘"
   },
   {
    "key": "B",
    "text": "五分鐘"
   },
   {
    "key": "C",
    "text": "一個小時"
   },
   {
    "key": "D",
    "text": "二十分鐘"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "大概十分鐘: khoảng 10 phút.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-019",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Sức khỏe",
  "questionText": "男生怎麼了？",
  "audioScript": "女：你怎麼了？\n男：我頭很痛，今天不去上班了。",
  "options": [
   {
    "key": "A",
    "text": "肚子痛"
   },
   {
    "key": "B",
    "text": "太累了"
   },
   {
    "key": "C",
    "text": "頭痛"
   },
   {
    "key": "D",
    "text": "很餓"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "我頭很痛: tôi đau đầu lắm.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-020",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Mua sắm",
  "questionText": "女生要買什麼顏色的？",
  "audioScript": "男：你要買什麼顏色的？\n女：我不喜歡黑色，我要白色的。",
  "options": [
   {
    "key": "A",
    "text": "白色"
   },
   {
    "key": "B",
    "text": "紅色"
   },
   {
    "key": "C",
    "text": "黑色"
   },
   {
    "key": "D",
    "text": "藍色"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Cô ấy không thích màu đen, 我要白色的: tôi lấy màu trắng.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-021",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Nhà ở",
  "questionText": "男生住在哪裡？",
  "audioScript": "女：你住在哪裡？\n男：我住在學校附近，走路五分鐘就到了。",
  "options": [
   {
    "key": "A",
    "text": "朋友家"
   },
   {
    "key": "B",
    "text": "學校附近"
   },
   {
    "key": "C",
    "text": "火車站附近"
   },
   {
    "key": "D",
    "text": "很遠的地方"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "住在學校附近: sống gần trường.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-022",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Hẹn gặp",
  "questionText": "他們哪一天見面？",
  "audioScript": "男：我們星期幾見面？\n女：星期三我很忙，星期四下午可以嗎？\n男：好啊。",
  "options": [
   {
    "key": "A",
    "text": "星期四"
   },
   {
    "key": "B",
    "text": "星期三"
   },
   {
    "key": "C",
    "text": "星期二"
   },
   {
    "key": "D",
    "text": "星期五"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Thứ Tư cô ấy bận, hẹn 星期四下午 (chiều thứ Năm), nam đồng ý.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-023",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Công việc",
  "questionText": "男生的哥哥做什麼工作？",
  "audioScript": "女：你哥哥做什麼工作？\n男：他是老師，在小學教書。",
  "options": [
   {
    "key": "A",
    "text": "司機"
   },
   {
    "key": "B",
    "text": "學生"
   },
   {
    "key": "C",
    "text": "醫生"
   },
   {
    "key": "D",
    "text": "老師"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "他是老師，在小學教書: anh ấy là giáo viên, dạy ở trường tiểu học.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-024",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Ăn uống",
  "questionText": "男生點了什麼？",
  "audioScript": "男：服務生，我們要兩碗飯和一盤青菜。\n女：好的，還要別的嗎？\n男：不用了，謝謝。",
  "options": [
   {
    "key": "A",
    "text": "兩碗麵"
   },
   {
    "key": "B",
    "text": "兩碗飯和一盤青菜"
   },
   {
    "key": "C",
    "text": "一碗飯和兩盤青菜"
   },
   {
    "key": "D",
    "text": "一盤魚"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "兩碗飯和一盤青菜: hai bát cơm và một đĩa rau xanh.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-list-025",
  "band": "A",
  "level": 1,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "easy",
  "topic": "Thời tiết",
  "questionText": "男生想做什麼？",
  "audioScript": "女：外面下雨了，你有沒有帶傘？\n男：沒有，你可以借我嗎？",
  "options": [
   {
    "key": "A",
    "text": "買傘"
   },
   {
    "key": "B",
    "text": "坐計程車"
   },
   {
    "key": "C",
    "text": "在家休息"
   },
   {
    "key": "D",
    "text": "跟女生借傘"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "你可以借我嗎: bạn cho tôi mượn được không — anh ấy muốn mượn ô.",
  "tags": [
   "hdhanzi",
   "level1",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-001",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Giới thiệu",
  "questionText": "阮文安現在在哪裡？",
  "passage": "我叫阮文安，今年二十歲，是越南人。我現在在臺北學中文。我很喜歡臺灣的天氣和食物。",
  "options": [
   {
    "key": "A",
    "text": "臺中"
   },
   {
    "key": "B",
    "text": "臺北"
   },
   {
    "key": "C",
    "text": "日本"
   },
   {
    "key": "D",
    "text": "越南"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我現在在臺北學中文: hiện tôi học tiếng Trung ở Đài Bắc.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-002",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Giới thiệu",
  "questionText": "阮文安今年幾歲？",
  "passage": "我叫阮文安，今年二十歲，是越南人。我現在在臺北學中文。我很喜歡臺灣的天氣和食物。",
  "options": [
   {
    "key": "A",
    "text": "十歲"
   },
   {
    "key": "B",
    "text": "十二歲"
   },
   {
    "key": "C",
    "text": "二十二歲"
   },
   {
    "key": "D",
    "text": "二十歲"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "今年二十歲: năm nay 20 tuổi.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-003",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Thông báo",
  "questionText": "星期六可以去圖書館嗎？",
  "passage": "圖書館開放時間：星期一到星期五，早上八點到晚上十點。星期六、星期日休息。",
  "options": [
   {
    "key": "A",
    "text": "可以，早上八點開門"
   },
   {
    "key": "B",
    "text": "不可以"
   },
   {
    "key": "C",
    "text": "只有下午可以"
   },
   {
    "key": "D",
    "text": "可以，晚上十點關門"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Thứ Bảy, Chủ nhật 休息 (nghỉ), thư viện không mở.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-004",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Thông báo",
  "questionText": "圖書館晚上幾點關門？",
  "passage": "圖書館開放時間：星期一到星期五，早上八點到晚上十點。星期六、星期日休息。",
  "options": [
   {
    "key": "A",
    "text": "十一點"
   },
   {
    "key": "B",
    "text": "八點"
   },
   {
    "key": "C",
    "text": "十點"
   },
   {
    "key": "D",
    "text": "九點"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "早上八點到晚上十點: từ 8 giờ sáng đến 10 giờ tối.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-005",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Thực đơn",
  "questionText": "一碗雞肉飯和一杯紅茶要多少錢？",
  "passage": "小吃店菜單：牛肉麵 120元、雞肉飯 50元、水餃 (十個) 70元、紅茶 25元。",
  "options": [
   {
    "key": "A",
    "text": "95元"
   },
   {
    "key": "B",
    "text": "70元"
   },
   {
    "key": "C",
    "text": "145元"
   },
   {
    "key": "D",
    "text": "75元"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "雞肉飯 50 + 紅茶 25 = 75 đồng.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-006",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Thực đơn",
  "questionText": "哪一個最貴？",
  "passage": "小吃店菜單：牛肉麵 120元、雞肉飯 50元、水餃 (十個) 70元、紅茶 25元。",
  "options": [
   {
    "key": "A",
    "text": "紅茶"
   },
   {
    "key": "B",
    "text": "牛肉麵"
   },
   {
    "key": "C",
    "text": "雞肉飯"
   },
   {
    "key": "D",
    "text": "水餃"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "牛肉麵 120元 là món đắt nhất.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-007",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Tin nhắn",
  "questionText": "媽媽今天晚上為什麼晚回家？",
  "passage": "媽媽：小華，我今天晚上要加班，七點半才回家。冰箱裡有菜，你自己先吃飯吧。",
  "options": [
   {
    "key": "A",
    "text": "生病了"
   },
   {
    "key": "B",
    "text": "要加班"
   },
   {
    "key": "C",
    "text": "要去買菜"
   },
   {
    "key": "D",
    "text": "要去看朋友"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我今天晚上要加班: tối nay mẹ phải tăng ca.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-008",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Tin nhắn",
  "questionText": "媽媽要小華做什麼？",
  "passage": "媽媽：小華，我今天晚上要加班，七點半才回家。冰箱裡有菜，你自己先吃飯吧。",
  "options": [
   {
    "key": "A",
    "text": "去買菜"
   },
   {
    "key": "B",
    "text": "等媽媽回家"
   },
   {
    "key": "C",
    "text": "自己先吃飯"
   },
   {
    "key": "D",
    "text": "去餐廳吃飯"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "你自己先吃飯吧: con tự ăn cơm trước đi.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-009",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Nhật ký",
  "questionText": "他怎麼去公司？",
  "passage": "我每天早上七點起床，七點半吃早餐，八點坐捷運去公司。中午我常跟同事一起吃午餐。",
  "options": [
   {
    "key": "A",
    "text": "開車"
   },
   {
    "key": "B",
    "text": "坐捷運"
   },
   {
    "key": "C",
    "text": "坐公車"
   },
   {
    "key": "D",
    "text": "騎機車"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "八點坐捷運去公司: 8 giờ đi tàu điện ngầm (MRT) đến công ty.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-010",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Nhật ký",
  "questionText": "他中午常跟誰吃飯？",
  "passage": "我每天早上七點起床，七點半吃早餐，八點坐捷運去公司。中午我常跟同事一起吃午餐。",
  "options": [
   {
    "key": "A",
    "text": "家人"
   },
   {
    "key": "B",
    "text": "同事"
   },
   {
    "key": "C",
    "text": "朋友"
   },
   {
    "key": "D",
    "text": "老師"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "跟同事一起吃午餐: ăn trưa với đồng nghiệp.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-011",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Gia đình",
  "questionText": "爸爸做什麼工作？",
  "passage": "我家有四個人：爸爸、媽媽、妹妹和我。爸爸是醫生，媽媽是老師。妹妹今年十五歲，是高中生。",
  "options": [
   {
    "key": "A",
    "text": "學生"
   },
   {
    "key": "B",
    "text": "司機"
   },
   {
    "key": "C",
    "text": "醫生"
   },
   {
    "key": "D",
    "text": "老師"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "爸爸是醫生: bố là bác sĩ.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-012",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Gia đình",
  "questionText": "下面哪一個是對的？",
  "passage": "我家有四個人：爸爸、媽媽、妹妹和我。爸爸是醫生，媽媽是老師。妹妹今年十五歲，是高中生。",
  "options": [
   {
    "key": "A",
    "text": "我家有五個人"
   },
   {
    "key": "B",
    "text": "媽媽是醫生"
   },
   {
    "key": "C",
    "text": "妹妹二十五歲"
   },
   {
    "key": "D",
    "text": "妹妹是高中生"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "妹妹今年十五歲，是高中生: em gái 15 tuổi, là học sinh cấp 3.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-013",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Biển báo",
  "questionText": "這個牌子的意思是什麼？",
  "passage": "請勿吸菸",
  "options": [
   {
    "key": "A",
    "text": "這裡不可以拍照"
   },
   {
    "key": "B",
    "text": "這裡不可以吃東西"
   },
   {
    "key": "C",
    "text": "這裡不可以抽菸"
   },
   {
    "key": "D",
    "text": "這裡可以抽菸"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "請勿吸菸 (qǐng wù xīyān): xin đừng hút thuốc.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-014",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Biển báo",
  "questionText": "這家店星期幾不開門？",
  "passage": "營業時間 10:00－21:00　週一公休",
  "options": [
   {
    "key": "A",
    "text": "星期日"
   },
   {
    "key": "B",
    "text": "星期一"
   },
   {
    "key": "C",
    "text": "星期三"
   },
   {
    "key": "D",
    "text": "星期六"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "週一公休: nghỉ vào thứ Hai.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-015",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Mua sắm",
  "questionText": "外套打折以後多少錢？",
  "passage": "今天百貨公司打八折。我買了一件外套，本來一千塊，打折以後八百塊。",
  "options": [
   {
    "key": "A",
    "text": "一千塊"
   },
   {
    "key": "B",
    "text": "八百塊"
   },
   {
    "key": "C",
    "text": "八十塊"
   },
   {
    "key": "D",
    "text": "二百塊"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "打八折 = giảm còn 80%, 1000 thành 800 đồng.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-016",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Thời tiết",
  "questionText": "明天下午天氣怎麼樣？",
  "passage": "明天臺北天氣：早上晴天，下午有雨，氣溫二十二度到二十八度。",
  "options": [
   {
    "key": "A",
    "text": "會下雨"
   },
   {
    "key": "B",
    "text": "下雪"
   },
   {
    "key": "C",
    "text": "很冷"
   },
   {
    "key": "D",
    "text": "晴天"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "下午有雨: buổi chiều có mưa.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-017",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Thời tiết",
  "questionText": "明天最高氣溫是幾度？",
  "passage": "明天臺北天氣：早上晴天，下午有雨，氣溫二十二度到二十八度。",
  "options": [
   {
    "key": "A",
    "text": "二十二度"
   },
   {
    "key": "B",
    "text": "二十度"
   },
   {
    "key": "C",
    "text": "二十八度"
   },
   {
    "key": "D",
    "text": "三十度"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "Nhiệt độ từ 22 đến 28 độ, cao nhất 28 độ.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-018",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Lời mời",
  "questionText": "生日會在哪裡？",
  "passage": "小林：這個星期六是我的生日，晚上六點我家有生日會。歡迎你來！我家在大安路十五號。",
  "options": [
   {
    "key": "A",
    "text": "學校"
   },
   {
    "key": "B",
    "text": "小林家"
   },
   {
    "key": "C",
    "text": "餐廳"
   },
   {
    "key": "D",
    "text": "公園"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "晚上六點我家有生日會: 6 giờ tối có tiệc sinh nhật ở nhà tôi.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-019",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Lời mời",
  "questionText": "生日會幾點開始？",
  "passage": "小林：這個星期六是我的生日，晚上六點我家有生日會。歡迎你來！我家在大安路十五號。",
  "options": [
   {
    "key": "A",
    "text": "晚上六點"
   },
   {
    "key": "B",
    "text": "晚上八點"
   },
   {
    "key": "C",
    "text": "下午六點半"
   },
   {
    "key": "D",
    "text": "中午十二點"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "晚上六點: 6 giờ tối.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-020",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Trường học",
  "questionText": "他們一個星期上幾天中文課？",
  "passage": "我們的中文課從星期一到星期五都有，每天上三個小時。老師很好，同學都很努力。",
  "options": [
   {
    "key": "A",
    "text": "七天"
   },
   {
    "key": "B",
    "text": "三天"
   },
   {
    "key": "C",
    "text": "兩天"
   },
   {
    "key": "D",
    "text": "五天"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Từ thứ Hai đến thứ Sáu là 5 ngày.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-021",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Nhà ở",
  "questionText": "房間裡有幾把椅子？",
  "passage": "我的房間不大，可是很乾淨。房間裡有一張床、一張桌子和兩把椅子。窗戶外面有一棵大樹。",
  "options": [
   {
    "key": "A",
    "text": "兩把"
   },
   {
    "key": "B",
    "text": "一把"
   },
   {
    "key": "C",
    "text": "沒有"
   },
   {
    "key": "D",
    "text": "三把"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "兩把椅子: hai cái ghế. 把 là lượng từ cho ghế.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-022",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Nhà ở",
  "questionText": "他的房間怎麼樣？",
  "passage": "我的房間不大，可是很乾淨。房間裡有一張床、一張桌子和兩把椅子。窗戶外面有一棵大樹。",
  "options": [
   {
    "key": "A",
    "text": "不大，很亂"
   },
   {
    "key": "B",
    "text": "很大，很乾淨"
   },
   {
    "key": "C",
    "text": "很大，很亂"
   },
   {
    "key": "D",
    "text": "不大，很乾淨"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "不大，可是很乾淨: không lớn nhưng rất sạch.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-023",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Phiếu",
  "questionText": "電影幾點開始？",
  "passage": "電影票　片名：我的老師　時間：12月20日 19:30　第5廳　座位：F排8號",
  "options": [
   {
    "key": "A",
    "text": "下午五點"
   },
   {
    "key": "B",
    "text": "晚上九點半"
   },
   {
    "key": "C",
    "text": "晚上七點半"
   },
   {
    "key": "D",
    "text": "晚上八點"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "19:30 là 7 giờ rưỡi tối.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-read-024",
  "band": "A",
  "level": 1,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "easy",
  "topic": "Phiếu",
  "questionText": "這張票的座位是哪一個？",
  "passage": "電影票　片名：我的老師　時間：12月20日 19:30　第5廳　座位：F排8號",
  "options": [
   {
    "key": "A",
    "text": "5排8號"
   },
   {
    "key": "B",
    "text": "F排8號"
   },
   {
    "key": "C",
    "text": "8排F號"
   },
   {
    "key": "D",
    "text": "F排5號"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "座位：F排8號: ghế số 8 hàng F.",
  "tags": [
   "hdhanzi",
   "level1",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-001",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Gia đình",
  "questionText": "我爸爸的爸爸是我的___。",
  "options": [
   {
    "key": "A",
    "text": "哥哥"
   },
   {
    "key": "B",
    "text": "弟弟"
   },
   {
    "key": "C",
    "text": "爺爺"
   },
   {
    "key": "D",
    "text": "叔叔"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "爺爺 (yéye): ông nội, là bố của bố.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-002",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Ăn uống",
  "questionText": "我很渴，想喝一杯___。",
  "options": [
   {
    "key": "A",
    "text": "麵包"
   },
   {
    "key": "B",
    "text": "水"
   },
   {
    "key": "C",
    "text": "飯"
   },
   {
    "key": "D",
    "text": "菜"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "渴 (kě): khát, nên muốn uống 水: nước.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-003",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Mua sắm",
  "questionText": "這件衣服太___了，我買不起。",
  "options": [
   {
    "key": "A",
    "text": "便宜"
   },
   {
    "key": "B",
    "text": "新"
   },
   {
    "key": "C",
    "text": "好"
   },
   {
    "key": "D",
    "text": "貴"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "買不起: không đủ tiền mua, vì quá 貴 (guì): đắt.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-004",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Thời gian",
  "questionText": "今天是星期五，明天是星期___。",
  "options": [
   {
    "key": "A",
    "text": "六"
   },
   {
    "key": "B",
    "text": "一"
   },
   {
    "key": "C",
    "text": "四"
   },
   {
    "key": "D",
    "text": "日"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Sau thứ Sáu là 星期六: thứ Bảy.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-005",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Địa điểm",
  "questionText": "我生病了，要去___看醫生。",
  "options": [
   {
    "key": "A",
    "text": "醫院"
   },
   {
    "key": "B",
    "text": "郵局"
   },
   {
    "key": "C",
    "text": "超市"
   },
   {
    "key": "D",
    "text": "銀行"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "看醫生 (khám bác sĩ) thì đến 醫院: bệnh viện.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-006",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Lượng từ",
  "questionText": "桌子上有三___書。",
  "options": [
   {
    "key": "A",
    "text": "個"
   },
   {
    "key": "B",
    "text": "張"
   },
   {
    "key": "C",
    "text": "本"
   },
   {
    "key": "D",
    "text": "件"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "本 (běn): lượng từ cho sách.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-007",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Lượng từ",
  "questionText": "我想買一___紙。",
  "options": [
   {
    "key": "A",
    "text": "本"
   },
   {
    "key": "B",
    "text": "條"
   },
   {
    "key": "C",
    "text": "件"
   },
   {
    "key": "D",
    "text": "張"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "張 (zhāng): lượng từ cho vật mỏng phẳng như giấy.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-008",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Hoạt động",
  "questionText": "晚上十一點了，我很累，想去___。",
  "options": [
   {
    "key": "A",
    "text": "上班"
   },
   {
    "key": "B",
    "text": "運動"
   },
   {
    "key": "C",
    "text": "吃早餐"
   },
   {
    "key": "D",
    "text": "睡覺"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "累 (lèi): mệt, nên muốn đi 睡覺: ngủ.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-009",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Thời tiết",
  "questionText": "冬天很___，要多穿衣服。",
  "options": [
   {
    "key": "A",
    "text": "冷"
   },
   {
    "key": "B",
    "text": "熱"
   },
   {
    "key": "C",
    "text": "忙"
   },
   {
    "key": "D",
    "text": "快"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "冬天 (mùa đông) rất 冷 (lěng): lạnh.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-voca-010",
  "band": "A",
  "level": 1,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Giao thông",
  "questionText": "我要去機場，請幫我叫一輛___。",
  "options": [
   {
    "key": "A",
    "text": "捷運"
   },
   {
    "key": "B",
    "text": "腳踏車"
   },
   {
    "key": "C",
    "text": "火車"
   },
   {
    "key": "D",
    "text": "計程車"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "叫一輛計程車: gọi một chiếc taxi. 輛 là lượng từ xe.",
  "tags": [
   "hdhanzi",
   "level1",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-001",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Câu hỏi",
  "questionText": "你是學生___？",
  "options": [
   {
    "key": "A",
    "text": "嗎"
   },
   {
    "key": "B",
    "text": "的"
   },
   {
    "key": "C",
    "text": "吧"
   },
   {
    "key": "D",
    "text": "呢"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Câu hỏi có/không dùng 嗎 ở cuối câu.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-002",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Câu hỏi",
  "questionText": "我是越南人，你___？",
  "options": [
   {
    "key": "A",
    "text": "了"
   },
   {
    "key": "B",
    "text": "呢"
   },
   {
    "key": "C",
    "text": "嗎"
   },
   {
    "key": "D",
    "text": "的"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "呢 dùng để hỏi lại 'còn bạn thì sao?'.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-003",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Phủ định",
  "questionText": "我昨天___去學校。",
  "options": [
   {
    "key": "A",
    "text": "不"
   },
   {
    "key": "B",
    "text": "別"
   },
   {
    "key": "C",
    "text": "沒"
   },
   {
    "key": "D",
    "text": "很"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "Phủ định việc đã xảy ra (昨天) dùng 沒.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-004",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Phủ định",
  "questionText": "我___喜歡吃辣的東西。",
  "options": [
   {
    "key": "A",
    "text": "都"
   },
   {
    "key": "B",
    "text": "不"
   },
   {
    "key": "C",
    "text": "別"
   },
   {
    "key": "D",
    "text": "沒"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Phủ định sở thích/thói quen dùng 不.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-005",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Sở hữu",
  "questionText": "這是我___書。",
  "options": [
   {
    "key": "A",
    "text": "地"
   },
   {
    "key": "B",
    "text": "的"
   },
   {
    "key": "C",
    "text": "得"
   },
   {
    "key": "D",
    "text": "了"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "的 nối người sở hữu với vật: 我的書 (sách của tôi).",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-006",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Hoàn thành",
  "questionText": "我已經吃飯___。",
  "options": [
   {
    "key": "A",
    "text": "著"
   },
   {
    "key": "B",
    "text": "的"
   },
   {
    "key": "C",
    "text": "過"
   },
   {
    "key": "D",
    "text": "了"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "已經……了: đã… rồi.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-007",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Trải nghiệm",
  "questionText": "我去___日本，可是沒去過韓國。",
  "options": [
   {
    "key": "A",
    "text": "在"
   },
   {
    "key": "B",
    "text": "過"
   },
   {
    "key": "C",
    "text": "了"
   },
   {
    "key": "D",
    "text": "著"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Động từ + 過 diễn tả trải nghiệm đã từng.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-008",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Giới từ",
  "questionText": "我___圖書館看書。",
  "options": [
   {
    "key": "A",
    "text": "在"
   },
   {
    "key": "B",
    "text": "從"
   },
   {
    "key": "C",
    "text": "給"
   },
   {
    "key": "D",
    "text": "到"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "在 + nơi chốn + động từ: làm gì ở đâu.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-009",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Liên từ",
  "questionText": "你要喝咖啡___喝茶？",
  "options": [
   {
    "key": "A",
    "text": "和"
   },
   {
    "key": "B",
    "text": "還是"
   },
   {
    "key": "C",
    "text": "或是"
   },
   {
    "key": "D",
    "text": "跟"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Câu hỏi lựa chọn dùng 還是.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-010",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Phó từ",
  "questionText": "我們___是越南人。",
  "options": [
   {
    "key": "A",
    "text": "太"
   },
   {
    "key": "B",
    "text": "都"
   },
   {
    "key": "C",
    "text": "很"
   },
   {
    "key": "D",
    "text": "最"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "都 (dōu): đều, đặt trước động từ.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-011",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "So sánh",
  "questionText": "哥哥___我高。",
  "options": [
   {
    "key": "A",
    "text": "和"
   },
   {
    "key": "B",
    "text": "跟"
   },
   {
    "key": "C",
    "text": "對"
   },
   {
    "key": "D",
    "text": "比"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "A 比 B + tính từ: A hơn B.",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a1-gram-012",
  "band": "A",
  "level": 1,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "easy",
  "topic": "Năng nguyện",
  "questionText": "你___游泳嗎？我會，我小時候學過。",
  "options": [
   {
    "key": "A",
    "text": "會"
   },
   {
    "key": "B",
    "text": "在"
   },
   {
    "key": "C",
    "text": "想"
   },
   {
    "key": "D",
    "text": "要"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Câu trả lời 我會 cho thấy câu hỏi dùng 會: biết (kỹ năng học được).",
  "tags": [
   "hdhanzi",
   "level1",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-001",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "女生寒假要去哪裡？",
  "audioScript": "男：你寒假打算去哪裡玩？\n女：本來想去日本，可是機票太貴了，所以我決定去花蓮。",
  "options": [
   {
    "key": "A",
    "text": "越南"
   },
   {
    "key": "B",
    "text": "日本"
   },
   {
    "key": "C",
    "text": "花蓮"
   },
   {
    "key": "D",
    "text": "臺北"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "本來想去日本 nhưng vé đắt, 所以我決定去花蓮: nên quyết định đi Hoa Liên.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-002",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "女生為什麼不去日本？",
  "audioScript": "男：你寒假打算去哪裡玩？\n女：本來想去日本，可是機票太貴了，所以我決定去花蓮。",
  "options": [
   {
    "key": "A",
    "text": "天氣不好"
   },
   {
    "key": "B",
    "text": "她不喜歡日本"
   },
   {
    "key": "C",
    "text": "機票太貴"
   },
   {
    "key": "D",
    "text": "沒有時間"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "可是機票太貴了: nhưng vé máy bay đắt quá.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-003",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thuê nhà",
  "questionText": "女生覺得房子怎麼樣？",
  "audioScript": "女：這間房子一個月房租多少？\n男：一萬二，水電費另外算。\n女：有點貴，有沒有便宜一點的？",
  "options": [
   {
    "key": "A",
    "text": "太小了"
   },
   {
    "key": "B",
    "text": "離學校太遠"
   },
   {
    "key": "C",
    "text": "有點貴"
   },
   {
    "key": "D",
    "text": "很便宜"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "有點貴: hơi đắt, nên hỏi có căn rẻ hơn không.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-004",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thuê nhà",
  "questionText": "水電費怎麼算？",
  "audioScript": "女：這間房子一個月房租多少？\n男：一萬二，水電費另外算。\n女：有點貴，有沒有便宜一點的？",
  "options": [
   {
    "key": "A",
    "text": "包括在房租裡"
   },
   {
    "key": "B",
    "text": "不包括在房租裡"
   },
   {
    "key": "C",
    "text": "每年付一次"
   },
   {
    "key": "D",
    "text": "不用付"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "水電費另外算: tiền điện nước tính riêng, không gồm trong tiền thuê.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-005",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "這個藥什麼時候吃？",
  "audioScript": "男：醫生，我這兩天一直咳嗽，晚上也睡不好。\n女：你有點感冒，這是三天的藥，一天吃三次，飯後吃。",
  "options": [
   {
    "key": "A",
    "text": "早上起床以後"
   },
   {
    "key": "B",
    "text": "吃飯以後"
   },
   {
    "key": "C",
    "text": "吃飯以前"
   },
   {
    "key": "D",
    "text": "睡覺以前"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "飯後吃: uống sau bữa ăn.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-006",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "男生怎麼了？",
  "audioScript": "男：醫生，我這兩天一直咳嗽，晚上也睡不好。\n女：你有點感冒，這是三天的藥，一天吃三次，飯後吃。",
  "options": [
   {
    "key": "A",
    "text": "感冒了"
   },
   {
    "key": "B",
    "text": "肚子痛"
   },
   {
    "key": "C",
    "text": "太胖了"
   },
   {
    "key": "D",
    "text": "腳受傷了"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "你有點感冒: anh bị cảm nhẹ.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-007",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "男生在哪裡打工？",
  "audioScript": "女：聽說你找到打工了？\n男：對，在便利商店，每個星期六、日上班，一個小時一百九十塊。",
  "options": [
   {
    "key": "A",
    "text": "書店"
   },
   {
    "key": "B",
    "text": "便利商店"
   },
   {
    "key": "C",
    "text": "咖啡店"
   },
   {
    "key": "D",
    "text": "餐廳"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "在便利商店: ở cửa hàng tiện lợi.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-008",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "男生什麼時候上班？",
  "audioScript": "女：聽說你找到打工了？\n男：對，在便利商店，每個星期六、日上班，一個小時一百九十塊。",
  "options": [
   {
    "key": "A",
    "text": "週末"
   },
   {
    "key": "B",
    "text": "每天晚上"
   },
   {
    "key": "C",
    "text": "只有星期六"
   },
   {
    "key": "D",
    "text": "星期一到星期五"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "每個星期六、日: thứ Bảy và Chủ nhật, tức cuối tuần.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-009",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Hẹn gặp",
  "questionText": "他們幾點見面？",
  "audioScript": "男：我們約七點在電影院門口見面，好嗎？\n女：七點我可能還沒下班，七點半吧。\n男：沒問題。",
  "options": [
   {
    "key": "A",
    "text": "六點半"
   },
   {
    "key": "B",
    "text": "七點半"
   },
   {
    "key": "C",
    "text": "八點"
   },
   {
    "key": "D",
    "text": "七點"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Cô ấy đề nghị 七點半, nam đồng ý 沒問題.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-010",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "女生為什麼沒買鞋子？",
  "audioScript": "女：這雙鞋子很好看，可是有點小，有大一號的嗎？\n男：不好意思，大一號的賣完了。",
  "options": [
   {
    "key": "A",
    "text": "鞋子太貴"
   },
   {
    "key": "B",
    "text": "鞋子太大"
   },
   {
    "key": "C",
    "text": "她不喜歡顏色"
   },
   {
    "key": "D",
    "text": "沒有大一號的"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "大一號的賣完了: cỡ lớn hơn đã bán hết.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-011",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Giao thông",
  "questionText": "要坐哪一條線？",
  "audioScript": "女：請問到臺北一零一要坐哪一條捷運線？\n男：坐紅線，在臺北一零一／世貿站下車就到了。",
  "options": [
   {
    "key": "A",
    "text": "藍線"
   },
   {
    "key": "B",
    "text": "黃線"
   },
   {
    "key": "C",
    "text": "紅線"
   },
   {
    "key": "D",
    "text": "綠線"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "坐紅線: đi tuyến đỏ.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-012",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Học tập",
  "questionText": "女生今天晚上要做什麼？",
  "audioScript": "男：明天的考試你準備好了沒有？\n女：還沒，生詞太多了，我今天晚上要在圖書館唸書。",
  "options": [
   {
    "key": "A",
    "text": "去看電影"
   },
   {
    "key": "B",
    "text": "去打工"
   },
   {
    "key": "C",
    "text": "在家休息"
   },
   {
    "key": "D",
    "text": "在圖書館唸書"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "我今天晚上要在圖書館唸書: tối nay tôi học ở thư viện.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-013",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ăn uống",
  "questionText": "他們打算幾點到？",
  "audioScript": "女：這家店的小籠包很有名，每天都有很多人排隊。\n男：真的嗎？那我們早一點來吧，十一點開門，我們十點半到。",
  "options": [
   {
    "key": "A",
    "text": "十二點"
   },
   {
    "key": "B",
    "text": "十一點"
   },
   {
    "key": "C",
    "text": "十點半"
   },
   {
    "key": "D",
    "text": "十點"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "我們十點半到: chúng ta đến lúc 10 rưỡi, trước giờ mở cửa.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-014",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Điện thoại",
  "questionText": "男生在做什麼？",
  "audioScript": "男：喂，你好，我想預約明天晚上的位子。\n女：好的，請問幾位？\n男：四位，七點。",
  "options": [
   {
    "key": "A",
    "text": "訂餐廳的位子"
   },
   {
    "key": "B",
    "text": "買電影票"
   },
   {
    "key": "C",
    "text": "訂火車票"
   },
   {
    "key": "D",
    "text": "叫計程車"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "預約……位子: đặt chỗ (ở nhà hàng) cho 4 người lúc 7 giờ.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-015",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thời tiết",
  "questionText": "他們在說什麼事？",
  "audioScript": "女：氣象報告說颱風明天會來。\n男：那明天學校會不會停課？\n女：還不知道，晚上才會宣布。",
  "options": [
   {
    "key": "A",
    "text": "颱風"
   },
   {
    "key": "B",
    "text": "考試"
   },
   {
    "key": "C",
    "text": "地震"
   },
   {
    "key": "D",
    "text": "生日"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "颱風 (táifēng): bão. Họ nói về cơn bão ngày mai.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-016",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Gia đình",
  "questionText": "女生的姐姐住在哪裡？",
  "audioScript": "男：你姐姐結婚了嗎？\n女：結婚了，她去年結婚的，現在住在高雄，我很想她。",
  "options": [
   {
    "key": "A",
    "text": "花蓮"
   },
   {
    "key": "B",
    "text": "高雄"
   },
   {
    "key": "C",
    "text": "臺北"
   },
   {
    "key": "D",
    "text": "臺中"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "現在住在高雄: bây giờ sống ở Cao Hùng.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-017",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ngân hàng",
  "questionText": "開帳戶不需要什麼？",
  "audioScript": "女：我想開一個帳戶，需要什麼東西？\n男：請給我您的護照和居留證，還要填這張表。",
  "options": [
   {
    "key": "A",
    "text": "照片"
   },
   {
    "key": "B",
    "text": "居留證"
   },
   {
    "key": "C",
    "text": "填表"
   },
   {
    "key": "D",
    "text": "護照"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Cần 護照 (hộ chiếu), 居留證 (thẻ cư trú) và điền đơn; không nhắc đến ảnh.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-018",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Trường học",
  "questionText": "老師要男生做什麼？",
  "audioScript": "男：老師，我明天要去醫院，可以請假嗎？\n女：可以，可是要記得把功課交給班長。",
  "options": [
   {
    "key": "A",
    "text": "把功課交給班長"
   },
   {
    "key": "B",
    "text": "去醫院拿證明"
   },
   {
    "key": "C",
    "text": "後天早一點來"
   },
   {
    "key": "D",
    "text": "打電話給老師"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "記得把功課交給班長: nhớ nộp bài tập cho lớp trưởng.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-019",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "女生要付多少錢？",
  "audioScript": "女：這個背包怎麼賣？\n男：原價一千五，現在打七折。\n女：好，我要一個。",
  "options": [
   {
    "key": "A",
    "text": "一千零五十塊"
   },
   {
    "key": "B",
    "text": "一千五百塊"
   },
   {
    "key": "C",
    "text": "七百塊"
   },
   {
    "key": "D",
    "text": "四百五十塊"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "1500 × 70% = 1050 đồng (一千零五十塊).",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-020",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "女生覺得九份怎麼樣？",
  "audioScript": "男：你去過九份嗎？\n女：去過兩次了。那裡的風景很漂亮，可是週末人太多了。",
  "options": [
   {
    "key": "A",
    "text": "太遠了"
   },
   {
    "key": "B",
    "text": "人很少"
   },
   {
    "key": "C",
    "text": "風景漂亮，週末人多"
   },
   {
    "key": "D",
    "text": "風景不漂亮"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "風景很漂亮，可是週末人太多了.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-021",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sở thích",
  "questionText": "男生為什麼常去健身房？",
  "audioScript": "女：你最近怎麼常去健身房？\n男：因為我想減肥，醫生說我太胖了。",
  "options": [
   {
    "key": "A",
    "text": "想交朋友"
   },
   {
    "key": "B",
    "text": "想減肥"
   },
   {
    "key": "C",
    "text": "想當老師"
   },
   {
    "key": "D",
    "text": "在那裡打工"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "因為我想減肥: vì muốn giảm cân.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-022",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Nhà ở",
  "questionText": "新家有什麼問題？",
  "audioScript": "男：你的新家怎麼樣？\n女：比以前的大，也比較安靜，只是離捷運站遠了一點。",
  "options": [
   {
    "key": "A",
    "text": "離捷運站有點遠"
   },
   {
    "key": "B",
    "text": "太小"
   },
   {
    "key": "C",
    "text": "太吵"
   },
   {
    "key": "D",
    "text": "房租太貴"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "只是離捷運站遠了一點: chỉ là hơi xa ga MRT.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-023",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Bưu điện",
  "questionText": "寄航空大概多久會到？",
  "audioScript": "女：我要寄這個包裹到越南，大概多久會到？\n男：寄航空的話，一個星期左右；寄海運的話，要一個月。",
  "options": [
   {
    "key": "A",
    "text": "一個星期左右"
   },
   {
    "key": "B",
    "text": "一個月"
   },
   {
    "key": "C",
    "text": "三天"
   },
   {
    "key": "D",
    "text": "兩個星期"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "寄航空……一個星期左右: gửi đường hàng không khoảng một tuần.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-list-024",
  "band": "A",
  "level": 2,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ăn uống",
  "questionText": "男生可以吃什麼？",
  "audioScript": "男：我吃素，這道菜裡有沒有肉？\n女：這道菜有放豬肉，你可以點這個豆腐，是素的。",
  "options": [
   {
    "key": "A",
    "text": "豬肉"
   },
   {
    "key": "B",
    "text": "雞肉"
   },
   {
    "key": "C",
    "text": "牛肉"
   },
   {
    "key": "D",
    "text": "豆腐"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "吃素: ăn chay. Món 豆腐 (đậu phụ) là đồ chay.",
  "tags": [
   "hdhanzi",
   "level2",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-001",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "什麼時候停水？",
  "passage": "【停水通知】因為水管工程，本大樓十二月十八日（星期三）上午九點到下午四點停水。請住戶先準備好需要的水。",
  "options": [
   {
    "key": "A",
    "text": "星期三白天"
   },
   {
    "key": "B",
    "text": "星期四上午"
   },
   {
    "key": "C",
    "text": "星期三晚上"
   },
   {
    "key": "D",
    "text": "整個星期"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "上午九點到下午四點: từ 9 giờ sáng đến 4 giờ chiều ngày thứ Tư.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-002",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "為什麼要停水？",
  "passage": "【停水通知】因為水管工程，本大樓十二月十八日（星期三）上午九點到下午四點停水。請住戶先準備好需要的水。",
  "options": [
   {
    "key": "A",
    "text": "天氣太熱"
   },
   {
    "key": "B",
    "text": "要做水管工程"
   },
   {
    "key": "C",
    "text": "颱風要來"
   },
   {
    "key": "D",
    "text": "住戶沒繳錢"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "因為水管工程: vì thi công đường ống nước.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-003",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Email",
  "questionText": "阮氏梅為什麼寫這封信？",
  "passage": "王老師您好：我是一年級的阮氏梅。我今天發燒，不能去上課，想請一天假。明天我會把作業交給您。謝謝老師！",
  "options": [
   {
    "key": "A",
    "text": "要問考試"
   },
   {
    "key": "B",
    "text": "要謝謝老師幫忙"
   },
   {
    "key": "C",
    "text": "要交作業"
   },
   {
    "key": "D",
    "text": "要請假"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "想請一天假: muốn xin nghỉ một ngày vì sốt.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-004",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Email",
  "questionText": "她什麼時候交作業？",
  "passage": "王老師您好：我是一年級的阮氏梅。我今天發燒，不能去上課，想請一天假。明天我會把作業交給您。謝謝老師！",
  "options": [
   {
    "key": "A",
    "text": "下個星期"
   },
   {
    "key": "B",
    "text": "後天"
   },
   {
    "key": "C",
    "text": "今天"
   },
   {
    "key": "D",
    "text": "明天"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "明天我會把作業交給您: ngày mai em sẽ nộp bài.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-005",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Quảng cáo",
  "questionText": "春季班什麼時候開始上課？",
  "passage": "【語言中心招生】春季班三月三日開課，每班十二人以下。上課時間：週一到週五早上九點到十二點。報名請在二月二十日以前。",
  "options": [
   {
    "key": "A",
    "text": "二月二十日"
   },
   {
    "key": "B",
    "text": "二月三日"
   },
   {
    "key": "C",
    "text": "三月二十日"
   },
   {
    "key": "D",
    "text": "三月三日"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "春季班三月三日開課: lớp mùa xuân khai giảng ngày 3/3.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-006",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Quảng cáo",
  "questionText": "下面哪一個是對的？",
  "passage": "【語言中心招生】春季班三月三日開課，每班十二人以下。上課時間：週一到週五早上九點到十二點。報名請在二月二十日以前。",
  "options": [
   {
    "key": "A",
    "text": "週末也上課"
   },
   {
    "key": "B",
    "text": "三月才可以報名"
   },
   {
    "key": "C",
    "text": "一班最多十二個學生"
   },
   {
    "key": "D",
    "text": "下午上課"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "每班十二人以下: mỗi lớp không quá 12 người.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-007",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Nhật ký",
  "questionText": "他們在山上遇到了什麼？",
  "passage": "上個週末我和室友去陽明山爬山。早上的天氣很好，可是到了山上就開始下大雨。我們沒帶傘，衣服都濕了。雖然有點累，但是我們玩得很開心。",
  "options": [
   {
    "key": "A",
    "text": "下雪"
   },
   {
    "key": "B",
    "text": "迷路"
   },
   {
    "key": "C",
    "text": "遇到朋友"
   },
   {
    "key": "D",
    "text": "下大雨"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "到了山上就開始下大雨: lên núi thì bắt đầu mưa to.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-008",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Nhật ký",
  "questionText": "作者覺得這次爬山怎麼樣？",
  "passage": "上個週末我和室友去陽明山爬山。早上的天氣很好，可是到了山上就開始下大雨。我們沒帶傘，衣服都濕了。雖然有點累，但是我們玩得很開心。",
  "options": [
   {
    "key": "A",
    "text": "很無聊"
   },
   {
    "key": "B",
    "text": "很害怕"
   },
   {
    "key": "C",
    "text": "很生氣"
   },
   {
    "key": "D",
    "text": "很開心"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "雖然有點累，但是我們玩得很開心: tuy hơi mệt nhưng chơi rất vui.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-009",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thực đơn",
  "questionText": "一份加起司的蛋餅和一杯小冰奶要多少錢？",
  "passage": "【早餐店價目表】蛋餅 35元　加起司 +10元　蘿蔔糕 40元　大冰奶 30元　飲料小杯減5元",
  "options": [
   {
    "key": "A",
    "text": "80元"
   },
   {
    "key": "B",
    "text": "70元"
   },
   {
    "key": "C",
    "text": "75元"
   },
   {
    "key": "D",
    "text": "65元"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "蛋餅 35 + 起司 10 = 45; 冰奶 nhỏ 30 − 5 = 25; tổng 70 đồng.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-010",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Biển báo",
  "questionText": "博愛座是給誰坐的？",
  "passage": "博愛座　請讓座給老人、孕婦、身體不方便和抱小孩的乘客",
  "options": [
   {
    "key": "A",
    "text": "學生"
   },
   {
    "key": "B",
    "text": "需要幫助的乘客"
   },
   {
    "key": "C",
    "text": "司機"
   },
   {
    "key": "D",
    "text": "所有乘客"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "博愛座 (bó'ài zuò): ghế ưu tiên cho người già, phụ nữ có thai, người khuyết tật, người bế con nhỏ.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-011",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Tin nhắn",
  "questionText": "明天的聚餐有什麼改變？",
  "passage": "小美：明天的聚餐改到晚上七點了，地點不變，還是在學校對面的那家火鍋店。如果你不能來，請今天告訴我。",
  "options": [
   {
    "key": "A",
    "text": "取消了"
   },
   {
    "key": "B",
    "text": "地點改了"
   },
   {
    "key": "C",
    "text": "時間改了"
   },
   {
    "key": "D",
    "text": "不吃火鍋了"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "聚餐改到晚上七點了，地點不變: đổi giờ, địa điểm giữ nguyên.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-012",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Tin nhắn",
  "questionText": "不能參加的人要怎麼做？",
  "passage": "小美：明天的聚餐改到晚上七點了，地點不變，還是在學校對面的那家火鍋店。如果你不能來，請今天告訴我。",
  "options": [
   {
    "key": "A",
    "text": "直接不去"
   },
   {
    "key": "B",
    "text": "明天打電話"
   },
   {
    "key": "C",
    "text": "今天告訴小美"
   },
   {
    "key": "D",
    "text": "去火鍋店說"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "如果你不能來，請今天告訴我: nếu không đến được, hãy báo hôm nay.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-013",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "一個人最多可以借幾本書？",
  "passage": "【圖書館借書規定】每人最多可以借十本書，借期三十天。過期一天罰五元。",
  "options": [
   {
    "key": "A",
    "text": "三本"
   },
   {
    "key": "B",
    "text": "十本"
   },
   {
    "key": "C",
    "text": "三十本"
   },
   {
    "key": "D",
    "text": "五本"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "每人最多可以借十本書: mỗi người mượn tối đa 10 cuốn.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-014",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "一本書晚還四天要罰多少錢？",
  "passage": "【圖書館借書規定】每人最多可以借十本書，借期三十天。過期一天罰五元。",
  "options": [
   {
    "key": "A",
    "text": "二十元"
   },
   {
    "key": "B",
    "text": "五元"
   },
   {
    "key": "C",
    "text": "十元"
   },
   {
    "key": "D",
    "text": "四十元"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Mỗi ngày quá hạn phạt 5 đồng, 4 ngày = 20 đồng.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-015",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài viết",
  "questionText": "這篇文章主要在說什麼？",
  "passage": "臺灣的便利商店很方便，二十四小時都開。除了買東西以外，還可以繳費、寄包裹、買車票。很多外國人覺得這是臺灣最方便的地方。",
  "options": [
   {
    "key": "A",
    "text": "臺灣的車票很便宜"
   },
   {
    "key": "B",
    "text": "臺灣便利商店很方便"
   },
   {
    "key": "C",
    "text": "外國人不喜歡臺灣"
   },
   {
    "key": "D",
    "text": "便利商店晚上不開"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Bài viết nói cửa hàng tiện lợi ở Đài Loan rất tiện, mở 24 giờ.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-016",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài viết",
  "questionText": "文章沒有提到在便利商店可以做什麼？",
  "passage": "臺灣的便利商店很方便，二十四小時都開。除了買東西以外，還可以繳費、寄包裹、買車票。很多外國人覺得這是臺灣最方便的地方。",
  "options": [
   {
    "key": "A",
    "text": "繳費"
   },
   {
    "key": "B",
    "text": "買車票"
   },
   {
    "key": "C",
    "text": "看醫生"
   },
   {
    "key": "D",
    "text": "寄包裹"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "Bài viết nhắc: nộp tiền, gửi bưu kiện, mua vé xe; không nói đến khám bệnh.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-017",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Lịch trình",
  "questionText": "哪一班車最快？",
  "passage": "【臺北—左營（高雄） 高鐵時刻】 0630 → 0814　0700 → 0835　0730 → 0920　0800 → 0945",
  "options": [
   {
    "key": "A",
    "text": "07:00的車"
   },
   {
    "key": "B",
    "text": "08:00的車"
   },
   {
    "key": "C",
    "text": "06:30的車"
   },
   {
    "key": "D",
    "text": "07:30的車"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "06:30→08:14 mất 1 giờ 44 phút, nhanh nhất.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-018",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Lịch trình",
  "questionText": "如果九點前要到左營，最晚要坐幾點的車？",
  "passage": "【臺北—左營（高雄） 高鐵時刻】 0630 → 0814　0700 → 0835　0730 → 0920　0800 → 0945",
  "options": [
   {
    "key": "A",
    "text": "07:30"
   },
   {
    "key": "B",
    "text": "06:30"
   },
   {
    "key": "C",
    "text": "08:00"
   },
   {
    "key": "D",
    "text": "07:00"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Chuyến 07:00 đến 08:35, trước 9 giờ; chuyến 07:30 đến 09:20 là muộn.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-019",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thư",
  "questionText": "作者寒假要做什麼？",
  "passage": "親愛的媽媽：我在臺灣一切都好。學校的老師很親切，我也交了很多朋友。這裡的食物很好吃，可是我還是最想吃媽媽做的菜。寒假我會回家。",
  "options": [
   {
    "key": "A",
    "text": "留在臺灣"
   },
   {
    "key": "B",
    "text": "去旅行"
   },
   {
    "key": "C",
    "text": "去打工"
   },
   {
    "key": "D",
    "text": "回家"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "寒假我會回家: kỳ nghỉ đông con sẽ về nhà.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-020",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thư",
  "questionText": "作者最想吃什麼？",
  "passage": "親愛的媽媽：我在臺灣一切都好。學校的老師很親切，我也交了很多朋友。這裡的食物很好吃，可是我還是最想吃媽媽做的菜。寒假我會回家。",
  "options": [
   {
    "key": "A",
    "text": "朋友做的菜"
   },
   {
    "key": "B",
    "text": "學校餐廳的菜"
   },
   {
    "key": "C",
    "text": "媽媽做的菜"
   },
   {
    "key": "D",
    "text": "臺灣小吃"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "我還是最想吃媽媽做的菜: con vẫn thèm nhất là món mẹ nấu.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-021",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Hướng dẫn",
  "questionText": "投錢以前要先做什麼？",
  "passage": "【洗衣機使用方法】1. 放入衣服和洗衣精。2. 關上門。3. 投入三十元。4. 按「開始」。洗衣時間約四十分鐘。",
  "options": [
   {
    "key": "A",
    "text": "放衣服、關門"
   },
   {
    "key": "B",
    "text": "拿出衣服"
   },
   {
    "key": "C",
    "text": "按開始"
   },
   {
    "key": "D",
    "text": "等四十分鐘"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Bước 1–2: cho quần áo, đóng cửa; bước 3 mới bỏ tiền.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-022",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Hướng dẫn",
  "questionText": "洗一次衣服要多少錢？",
  "passage": "【洗衣機使用方法】1. 放入衣服和洗衣精。2. 關上門。3. 投入三十元。4. 按「開始」。洗衣時間約四十分鐘。",
  "options": [
   {
    "key": "A",
    "text": "二十元"
   },
   {
    "key": "B",
    "text": "十元"
   },
   {
    "key": "C",
    "text": "三十元"
   },
   {
    "key": "D",
    "text": "四十元"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "投入三十元: bỏ vào 30 đồng.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-023",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài viết",
  "questionText": "作者認為怎麼樣才能學好聲調？",
  "passage": "很多學生覺得學中文最難的是聲調。其實只要每天聽、每天說，慢慢就會進步。不要怕說錯，說錯了老師會幫你改。",
  "options": [
   {
    "key": "A",
    "text": "不要說話"
   },
   {
    "key": "B",
    "text": "多寫漢字"
   },
   {
    "key": "C",
    "text": "每天聽、每天說"
   },
   {
    "key": "D",
    "text": "只看書"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "只要每天聽、每天說，慢慢就會進步: chỉ cần nghe và nói mỗi ngày là sẽ tiến bộ.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-read-024",
  "band": "A",
  "level": 2,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài viết",
  "questionText": "作者說說錯了怎麼辦？",
  "passage": "很多學生覺得學中文最難的是聲調。其實只要每天聽、每天說，慢慢就會進步。不要怕說錯，說錯了老師會幫你改。",
  "options": [
   {
    "key": "A",
    "text": "老師會幫你改"
   },
   {
    "key": "B",
    "text": "換一個老師"
   },
   {
    "key": "C",
    "text": "自己查字典"
   },
   {
    "key": "D",
    "text": "不要再說"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "說錯了老師會幫你改: nói sai thì thầy cô sẽ sửa cho.",
  "tags": [
   "hdhanzi",
   "level2",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-001",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Học tập",
  "questionText": "考試以前要好好___，才能考好。",
  "options": [
   {
    "key": "A",
    "text": "休息"
   },
   {
    "key": "B",
    "text": "複習"
   },
   {
    "key": "C",
    "text": "搬家"
   },
   {
    "key": "D",
    "text": "旅行"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "複習 (fùxí): ôn tập.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-002",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "他每天工作十二個小時，所以常覺得很___。",
  "options": [
   {
    "key": "A",
    "text": "便宜"
   },
   {
    "key": "B",
    "text": "帥"
   },
   {
    "key": "C",
    "text": "餓"
   },
   {
    "key": "D",
    "text": "累"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Làm 12 tiếng mỗi ngày nên thấy 累: mệt.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-003",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Giao thông",
  "questionText": "下雨天路很滑，開車要特別___。",
  "options": [
   {
    "key": "A",
    "text": "方便"
   },
   {
    "key": "B",
    "text": "熱鬧"
   },
   {
    "key": "C",
    "text": "高興"
   },
   {
    "key": "D",
    "text": "小心"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "小心 (xiǎoxīn): cẩn thận.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-004",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "這家店的東西又好又便宜，所以客人很___。",
  "options": [
   {
    "key": "A",
    "text": "少"
   },
   {
    "key": "B",
    "text": "多"
   },
   {
    "key": "C",
    "text": "慢"
   },
   {
    "key": "D",
    "text": "短"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Đồ tốt và rẻ nên khách 多: đông.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-005",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Cảm xúc",
  "questionText": "我的錢包不見了，我很___。",
  "options": [
   {
    "key": "A",
    "text": "滿意"
   },
   {
    "key": "B",
    "text": "舒服"
   },
   {
    "key": "C",
    "text": "輕鬆"
   },
   {
    "key": "D",
    "text": "著急"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "著急 (zhāojí): sốt ruột, lo lắng.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-006",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "你發燒了，應該在家好好___。",
  "options": [
   {
    "key": "A",
    "text": "聊天"
   },
   {
    "key": "B",
    "text": "上班"
   },
   {
    "key": "C",
    "text": "運動"
   },
   {
    "key": "D",
    "text": "休息"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Bị sốt thì nên 休息: nghỉ ngơi.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-007",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Đời sống",
  "questionText": "請把垃圾___，不要丟在地上。",
  "options": [
   {
    "key": "A",
    "text": "放在桌上"
   },
   {
    "key": "B",
    "text": "送給朋友"
   },
   {
    "key": "C",
    "text": "丟進垃圾桶"
   },
   {
    "key": "D",
    "text": "帶去學校"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "丟進垃圾桶: bỏ vào thùng rác.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-008",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Thời gian",
  "questionText": "我已經等了你一個多小時，你怎麼這麼___才來？",
  "options": [
   {
    "key": "A",
    "text": "晚"
   },
   {
    "key": "B",
    "text": "快"
   },
   {
    "key": "C",
    "text": "早"
   },
   {
    "key": "D",
    "text": "近"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Chờ hơn một tiếng nên trách đến 晚: muộn.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-009",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "出國以前要先辦好___。",
  "options": [
   {
    "key": "A",
    "text": "手機"
   },
   {
    "key": "B",
    "text": "課本"
   },
   {
    "key": "C",
    "text": "護照"
   },
   {
    "key": "D",
    "text": "雨傘"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "護照 (hùzhào): hộ chiếu, cần làm trước khi ra nước ngoài.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-voca-010",
  "band": "A",
  "level": 2,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ăn uống",
  "questionText": "這碗湯太___了，請再加一點水。",
  "options": [
   {
    "key": "A",
    "text": "新"
   },
   {
    "key": "B",
    "text": "鹹"
   },
   {
    "key": "C",
    "text": "大"
   },
   {
    "key": "D",
    "text": "甜"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Thêm nước vì canh quá 鹹 (xián): mặn.",
  "tags": [
   "hdhanzi",
   "level2",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-001",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Kết quả",
  "questionText": "這本書我已經看___了。",
  "options": [
   {
    "key": "A",
    "text": "完"
   },
   {
    "key": "B",
    "text": "在"
   },
   {
    "key": "C",
    "text": "給"
   },
   {
    "key": "D",
    "text": "著"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Động từ + 完: làm xong. 看完了: đọc xong rồi.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-002",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Khả năng",
  "questionText": "黑板上的字太小了，我看不___。",
  "options": [
   {
    "key": "A",
    "text": "給"
   },
   {
    "key": "B",
    "text": "在"
   },
   {
    "key": "C",
    "text": "清楚"
   },
   {
    "key": "D",
    "text": "過"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "看不清楚: nhìn không rõ (bổ ngữ khả năng).",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-003",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Mức độ",
  "questionText": "他中文說___很流利。",
  "options": [
   {
    "key": "A",
    "text": "的"
   },
   {
    "key": "B",
    "text": "了"
   },
   {
    "key": "C",
    "text": "地"
   },
   {
    "key": "D",
    "text": "得"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Động từ + 得 + đánh giá: 說得很流利 nói rất lưu loát.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-004",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Đang làm",
  "questionText": "我打電話給他的時候，他___吃飯。",
  "options": [
   {
    "key": "A",
    "text": "剛才"
   },
   {
    "key": "B",
    "text": "已經"
   },
   {
    "key": "C",
    "text": "正在"
   },
   {
    "key": "D",
    "text": "曾經"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "正在 + động từ: đang làm gì (tại thời điểm đó).",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-005",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Liên từ",
  "questionText": "___明天下雨，我們就不去爬山了。",
  "options": [
   {
    "key": "A",
    "text": "因為"
   },
   {
    "key": "B",
    "text": "雖然"
   },
   {
    "key": "C",
    "text": "如果"
   },
   {
    "key": "D",
    "text": "不但"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "如果……就……: nếu… thì….",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-006",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Liên từ",
  "questionText": "___他很忙，___他每天都去運動。",
  "options": [
   {
    "key": "A",
    "text": "雖然／但是"
   },
   {
    "key": "B",
    "text": "不但／而且"
   },
   {
    "key": "C",
    "text": "如果／就"
   },
   {
    "key": "D",
    "text": "因為／所以"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "雖然……但是……: tuy… nhưng….",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-007",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Liên từ",
  "questionText": "這家餐廳___便宜，___好吃。",
  "options": [
   {
    "key": "A",
    "text": "雖然／但是"
   },
   {
    "key": "B",
    "text": "不但／而且"
   },
   {
    "key": "C",
    "text": "如果／就"
   },
   {
    "key": "D",
    "text": "因為／所以"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "不但……而且……: không những… mà còn….",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-008",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Câu 把",
  "questionText": "請你___門關上。",
  "options": [
   {
    "key": "A",
    "text": "把"
   },
   {
    "key": "B",
    "text": "讓"
   },
   {
    "key": "C",
    "text": "給"
   },
   {
    "key": "D",
    "text": "被"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Câu 把: 把 + tân ngữ + động từ + bổ ngữ: 把門關上 đóng cửa lại.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-009",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Câu 被",
  "questionText": "我的腳踏車___人偷走了。",
  "options": [
   {
    "key": "A",
    "text": "讓我"
   },
   {
    "key": "B",
    "text": "被"
   },
   {
    "key": "C",
    "text": "給我"
   },
   {
    "key": "D",
    "text": "把"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Câu bị động: 被 + người làm + động từ. Xe bị người ta lấy trộm.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-010",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "So sánh",
  "questionText": "今天沒有昨天___熱。",
  "options": [
   {
    "key": "A",
    "text": "更"
   },
   {
    "key": "B",
    "text": "比較"
   },
   {
    "key": "C",
    "text": "那麼"
   },
   {
    "key": "D",
    "text": "最"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "A 沒有 B 那麼 + tính từ: A không… bằng B.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-011",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "So sánh",
  "questionText": "我的手機跟你的___。",
  "options": [
   {
    "key": "A",
    "text": "一點"
   },
   {
    "key": "B",
    "text": "一樣"
   },
   {
    "key": "C",
    "text": "比較"
   },
   {
    "key": "D",
    "text": "更"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "A 跟 B 一樣: A giống B.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-012",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Thời gian",
  "questionText": "我___下課就去打工。",
  "options": [
   {
    "key": "A",
    "text": "一"
   },
   {
    "key": "B",
    "text": "都"
   },
   {
    "key": "C",
    "text": "再"
   },
   {
    "key": "D",
    "text": "已"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "一……就……: vừa… là….",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-013",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Mục đích",
  "questionText": "我學中文___去臺灣念大學。",
  "options": [
   {
    "key": "A",
    "text": "因為"
   },
   {
    "key": "B",
    "text": "但是"
   },
   {
    "key": "C",
    "text": "雖然"
   },
   {
    "key": "D",
    "text": "是為了"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "是為了……: là để…. 我學中文是為了去臺灣念大學: tôi học tiếng Trung là để đi Đài Loan học đại học.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-014",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Thời lượng",
  "questionText": "我學中文學了兩年___。",
  "options": [
   {
    "key": "A",
    "text": "過"
   },
   {
    "key": "B",
    "text": "了"
   },
   {
    "key": "C",
    "text": "著"
   },
   {
    "key": "D",
    "text": "的"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Động từ + thời lượng + 了 ở cuối câu: đã học được 2 năm và vẫn đang học.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-015",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Bổ ngữ xu hướng",
  "questionText": "外面很冷，你快___吧！",
  "options": [
   {
    "key": "A",
    "text": "進來"
   },
   {
    "key": "B",
    "text": "上去"
   },
   {
    "key": "C",
    "text": "下去"
   },
   {
    "key": "D",
    "text": "出去"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Ngoài trời lạnh, gọi người vào trong: 進來 (vào đây).",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-a2-gram-016",
  "band": "A",
  "level": 2,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Phó từ",
  "questionText": "他昨天十二點___睡覺，所以今天很累。",
  "options": [
   {
    "key": "A",
    "text": "才"
   },
   {
    "key": "B",
    "text": "都"
   },
   {
    "key": "C",
    "text": "再"
   },
   {
    "key": "D",
    "text": "就"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "才 nhấn mạnh muộn: 12 giờ mới ngủ.",
  "tags": [
   "hdhanzi",
   "level2",
   "grammar"
  ],
  "isActive": true
 }
];
