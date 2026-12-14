import { TocflQuestion } from "../types/tocfl-dynamic";

// Ngân hàng câu hỏi thi thử TOCFL do HD Hanzi tự soạn (cấp 1 đến 4: A1, A2, B1, B2).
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
 },
 {
  "id": "hd-b1-list-001",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "男生為什麼要去臺中？",
  "audioScript": "女：聽說你下個月要調到臺中分公司了？\n男：對啊，公司本來要派別人去，可是他家裡有事走不開，只好由我去。\n女：那你太太也跟你一起搬過去嗎？\n男：她工作走不開，我們打算先分開住半年再說。",
  "options": [
   {
    "key": "A",
    "text": "臺中的薪水比較高"
   },
   {
    "key": "B",
    "text": "他太太在臺中工作"
   },
   {
    "key": "C",
    "text": "他自己想換環境"
   },
   {
    "key": "D",
    "text": "原來要去的同事走不開"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "公司本來要派別人去，可是他家裡有事走不開，只好由我去: người được cử ban đầu bận việc nhà nên anh ấy đành đi thay.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-002",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "男生和太太打算怎麼辦？",
  "audioScript": "女：聽說你下個月要調到臺中分公司了？\n男：對啊，公司本來要派別人去，可是他家裡有事走不開，只好由我去。\n女：那你太太也跟你一起搬過去嗎？\n男：她工作走不開，我們打算先分開住半年再說。",
  "options": [
   {
    "key": "A",
    "text": "太太換工作"
   },
   {
    "key": "B",
    "text": "暫時分開住"
   },
   {
    "key": "C",
    "text": "男生拒絕調職"
   },
   {
    "key": "D",
    "text": "一起搬到臺中"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "先分開住半年再說: tạm sống riêng nửa năm rồi tính tiếp.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-003",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thuê nhà",
  "questionText": "房東為什麼還沒找人修冷氣？",
  "audioScript": "男：房東，我房間的冷氣壞了，已經三天了。\n女：真不好意思，我這兩天忙著搬家，忘了找人來修。我明天早上就請師傅過去。\n男：麻煩您了，最近晚上實在熱得睡不著。",
  "options": [
   {
    "key": "A",
    "text": "她覺得不需要修"
   },
   {
    "key": "B",
    "text": "她忙著搬家忘了"
   },
   {
    "key": "C",
    "text": "師傅沒有空"
   },
   {
    "key": "D",
    "text": "冷氣太舊不能修"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我這兩天忙著搬家，忘了找人來修: mấy hôm nay bận chuyển nhà nên quên gọi thợ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-004",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thuê nhà",
  "questionText": "冷氣壞了以後，男生有什麼問題？",
  "audioScript": "男：房東，我房間的冷氣壞了，已經三天了。\n女：真不好意思，我這兩天忙著搬家，忘了找人來修。我明天早上就請師傅過去。\n男：麻煩您了，最近晚上實在熱得睡不著。",
  "options": [
   {
    "key": "A",
    "text": "房租變貴"
   },
   {
    "key": "B",
    "text": "晚上睡不好"
   },
   {
    "key": "C",
    "text": "上班遲到"
   },
   {
    "key": "D",
    "text": "不能做飯"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "熱得睡不著: nóng đến mức không ngủ được.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-005",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Học tập",
  "questionText": "老師對報告有什麼要求？",
  "audioScript": "女：你的報告寫完了嗎？\n男：還差一點。我本來想用網路上的資料，可是老師說一定要自己去做訪問。\n女：那你訪問了幾個人？\n男：才訪問了三個，老師要求至少十個。",
  "options": [
   {
    "key": "A",
    "text": "要用英文寫"
   },
   {
    "key": "B",
    "text": "只能用網路資料"
   },
   {
    "key": "C",
    "text": "要三個人一起寫"
   },
   {
    "key": "D",
    "text": "要自己去做訪問"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "老師說一定要自己去做訪問: thầy bắt phải tự đi phỏng vấn.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-006",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Học tập",
  "questionText": "男生還要再訪問幾個人？",
  "audioScript": "女：你的報告寫完了嗎？\n男：還差一點。我本來想用網路上的資料，可是老師說一定要自己去做訪問。\n女：那你訪問了幾個人？\n男：才訪問了三個，老師要求至少十個。",
  "options": [
   {
    "key": "A",
    "text": "三個"
   },
   {
    "key": "B",
    "text": "不用再訪問"
   },
   {
    "key": "C",
    "text": "至少七個"
   },
   {
    "key": "D",
    "text": "十個"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "Đã phỏng vấn 3, yêu cầu tối thiểu 10, nên còn ít nhất 7.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-007",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "男生為什麼可能不能退貨？",
  "audioScript": "男：我上星期在網路上買的外套，收到以後發現顏色跟照片差很多。\n女：那你可以申請退貨啊，七天以內都可以退。\n男：可是我已經把標籤剪掉了。\n女：那就麻煩了，很多店標籤剪掉就不能退了。",
  "options": [
   {
    "key": "A",
    "text": "已經超過七天"
   },
   {
    "key": "B",
    "text": "店家關門了"
   },
   {
    "key": "C",
    "text": "標籤已經剪掉了"
   },
   {
    "key": "D",
    "text": "外套太便宜"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "我已經把標籤剪掉了 … 標籤剪掉就不能退了: đã cắt mác nên nhiều nơi không cho trả.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-008",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "男生對外套哪裡不滿意？",
  "audioScript": "男：我上星期在網路上買的外套，收到以後發現顏色跟照片差很多。\n女：那你可以申請退貨啊，七天以內都可以退。\n男：可是我已經把標籤剪掉了。\n女：那就麻煩了，很多店標籤剪掉就不能退了。",
  "options": [
   {
    "key": "A",
    "text": "顏色"
   },
   {
    "key": "B",
    "text": "價錢"
   },
   {
    "key": "C",
    "text": "大小"
   },
   {
    "key": "D",
    "text": "材料"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "顏色跟照片差很多: màu khác ảnh nhiều.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-009",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "醫生認為女生頭痛的原因是什麼？",
  "audioScript": "女：醫生，我最近常常頭痛，是不是要做什麼檢查？\n男：你每天看電腦多久？\n女：上班八個小時，回家還會用手機到半夜。\n男：我看你是用眼過度，睡眠也不夠。先試試每工作一個小時休息十分鐘，晚上早點睡，兩個星期以後再來。",
  "options": [
   {
    "key": "A",
    "text": "吃得太少"
   },
   {
    "key": "B",
    "text": "運動太多"
   },
   {
    "key": "C",
    "text": "感冒了"
   },
   {
    "key": "D",
    "text": "用眼過度又睡得少"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "用眼過度，睡眠也不夠: dùng mắt quá nhiều và thiếu ngủ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-010",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "醫生建議女生怎麼做？",
  "audioScript": "女：醫生，我最近常常頭痛，是不是要做什麼檢查？\n男：你每天看電腦多久？\n女：上班八個小時，回家還會用手機到半夜。\n男：我看你是用眼過度，睡眠也不夠。先試試每工作一個小時休息十分鐘，晚上早點睡，兩個星期以後再來。",
  "options": [
   {
    "key": "A",
    "text": "換一份工作"
   },
   {
    "key": "B",
    "text": "工作時常休息、早點睡"
   },
   {
    "key": "C",
    "text": "馬上做檢查"
   },
   {
    "key": "D",
    "text": "吃止痛藥"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "每工作一個小時休息十分鐘，晚上早點睡: nghỉ 10 phút mỗi giờ và ngủ sớm.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-011",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "他們最後決定怎麼去墾丁？",
  "audioScript": "男：這次去墾丁，你想坐高鐵還是坐客運？\n女：高鐵快是快，可是到了左營還要再轉車，加起來也沒省多少時間。\n男：客運雖然慢，但是可以直接到，而且便宜一半。\n女：那就坐客運吧。",
  "options": [
   {
    "key": "A",
    "text": "坐客運"
   },
   {
    "key": "B",
    "text": "坐高鐵"
   },
   {
    "key": "C",
    "text": "開車"
   },
   {
    "key": "D",
    "text": "坐飛機"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "那就坐客運吧: vậy đi xe khách.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-012",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "女生覺得坐高鐵怎麼樣？",
  "audioScript": "男：這次去墾丁，你想坐高鐵還是坐客運？\n女：高鐵快是快，可是到了左營還要再轉車，加起來也沒省多少時間。\n男：客運雖然慢，但是可以直接到，而且便宜一半。\n女：那就坐客運吧。",
  "options": [
   {
    "key": "A",
    "text": "太貴了"
   },
   {
    "key": "B",
    "text": "沒有位子"
   },
   {
    "key": "C",
    "text": "要轉車，省不了多少時間"
   },
   {
    "key": "D",
    "text": "不安全"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "到了左營還要再轉車，加起來也沒省多少時間: phải đổi xe, không tiết kiệm bao nhiêu thời gian.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-013",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ngân hàng",
  "questionText": "女生打算怎麼匯錢？",
  "audioScript": "女：我要匯錢回越南，請問手續費多少？\n男：一次三百五十元。如果您是用我們的網路銀行，手續費可以打八折。\n女：那我回家用網路匯好了。",
  "options": [
   {
    "key": "A",
    "text": "下個月再匯"
   },
   {
    "key": "B",
    "text": "回家用網路銀行"
   },
   {
    "key": "C",
    "text": "現在在櫃台辦"
   },
   {
    "key": "D",
    "text": "請朋友幫忙"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "那我回家用網路匯好了: vậy về nhà chuyển qua ngân hàng điện tử.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-014",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ngân hàng",
  "questionText": "用網路銀行匯款，手續費是多少？",
  "audioScript": "女：我要匯錢回越南，請問手續費多少？\n男：一次三百五十元。如果您是用我們的網路銀行，手續費可以打八折。\n女：那我回家用網路匯好了。",
  "options": [
   {
    "key": "A",
    "text": "三百五十元"
   },
   {
    "key": "B",
    "text": "七十元"
   },
   {
    "key": "C",
    "text": "三百元"
   },
   {
    "key": "D",
    "text": "二百八十元"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "350 × 80% = 280 đồng.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-015",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Phỏng vấn",
  "questionText": "女生以前做過什麼工作？",
  "audioScript": "男：你為什麼想來我們餐廳工作？\n女：我在越南的時候在飯店做過兩年服務生，對這個工作很有興趣，而且我想多練習中文。\n男：我們晚上很忙，常常要工作到十一點，你可以嗎？\n女：沒問題，我白天上課，晚上都有空。",
  "options": [
   {
    "key": "A",
    "text": "中文老師"
   },
   {
    "key": "B",
    "text": "飯店服務生"
   },
   {
    "key": "C",
    "text": "廚師"
   },
   {
    "key": "D",
    "text": "店長"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "在飯店做過兩年服務生: làm phục vụ khách sạn hai năm.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-016",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Phỏng vấn",
  "questionText": "女生為什麼晚上可以工作？",
  "audioScript": "男：你為什麼想來我們餐廳工作？\n女：我在越南的時候在飯店做過兩年服務生，對這個工作很有興趣，而且我想多練習中文。\n男：我們晚上很忙，常常要工作到十一點，你可以嗎？\n女：沒問題，我白天上課，晚上都有空。",
  "options": [
   {
    "key": "A",
    "text": "她白天上課"
   },
   {
    "key": "B",
    "text": "她白天在別的地方打工"
   },
   {
    "key": "C",
    "text": "她不用上課"
   },
   {
    "key": "D",
    "text": "她住在餐廳旁邊"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "我白天上課，晚上都有空: ban ngày đi học, tối rảnh.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-017",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sinh hoạt",
  "questionText": "電費為什麼這麼高？",
  "audioScript": "女：我們這個月的電費怎麼這麼高？\n男：因為天氣太熱，冷氣幾乎整天都開著。\n女：那以後出門一定要記得關冷氣，睡覺的時候也可以定時。\n男：好，我會注意的。",
  "options": [
   {
    "key": "A",
    "text": "冷氣開得太久"
   },
   {
    "key": "B",
    "text": "電錶壞了"
   },
   {
    "key": "C",
    "text": "家裡人變多了"
   },
   {
    "key": "D",
    "text": "電價漲了"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "冷氣幾乎整天都開著: điều hòa gần như bật cả ngày.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-018",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sinh hoạt",
  "questionText": "女生提出了什麼辦法？",
  "audioScript": "女：我們這個月的電費怎麼這麼高？\n男：因為天氣太熱，冷氣幾乎整天都開著。\n女：那以後出門一定要記得關冷氣，睡覺的時候也可以定時。\n男：好，我會注意的。",
  "options": [
   {
    "key": "A",
    "text": "買新的冷氣"
   },
   {
    "key": "B",
    "text": "不用冷氣，改用電扇"
   },
   {
    "key": "C",
    "text": "搬到比較涼的地方"
   },
   {
    "key": "D",
    "text": "出門關冷氣，睡覺時定時"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "出門一定要記得關冷氣，睡覺的時候也可以定時: ra ngoài nhớ tắt, ngủ thì hẹn giờ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-019",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Hẹn gặp",
  "questionText": "女生為什麼不能去同學會？",
  "audioScript": "男：星期六的同學會你會去吧？\n女：本來要去的，可是我媽媽那天從越南來，我得去機場接她。\n男：那太可惜了，大家都很想見你。\n女：幫我跟大家說聲抱歉，下次我請客。",
  "options": [
   {
    "key": "A",
    "text": "要回越南"
   },
   {
    "key": "B",
    "text": "要去機場接媽媽"
   },
   {
    "key": "C",
    "text": "生病了"
   },
   {
    "key": "D",
    "text": "要加班"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我媽媽那天從越南來，我得去機場接她: phải ra sân bay đón mẹ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-020",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Hẹn gặp",
  "questionText": "女生請男生做什麼？",
  "audioScript": "男：星期六的同學會你會去吧？\n女：本來要去的，可是我媽媽那天從越南來，我得去機場接她。\n男：那太可惜了，大家都很想見你。\n女：幫我跟大家說聲抱歉，下次我請客。",
  "options": [
   {
    "key": "A",
    "text": "改同學會的時間"
   },
   {
    "key": "B",
    "text": "跟大家說抱歉"
   },
   {
    "key": "C",
    "text": "去機場接她媽媽"
   },
   {
    "key": "D",
    "text": "幫她買禮物"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "幫我跟大家說聲抱歉: nhắn mọi người giúp tôi lời xin lỗi.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-021",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Giao thông",
  "questionText": "男生為什麼被警察攔下來？",
  "audioScript": "女：先生，您剛才騎車闖紅燈了，請給我看您的駕照。\n男：對不起，我趕著上班，沒注意到。\n女：不管怎麼樣都太危險了。這是罰單，請在十五天內去繳罰款。",
  "options": [
   {
    "key": "A",
    "text": "騎車闖紅燈"
   },
   {
    "key": "B",
    "text": "沒戴安全帽"
   },
   {
    "key": "C",
    "text": "停錯地方"
   },
   {
    "key": "D",
    "text": "騎得太快"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "您剛才騎車闖紅燈了: anh vừa vượt đèn đỏ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-022",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Giao thông",
  "questionText": "男生要在多久以內繳罰款？",
  "audioScript": "女：先生，您剛才騎車闖紅燈了，請給我看您的駕照。\n男：對不起，我趕著上班，沒注意到。\n女：不管怎麼樣都太危險了。這是罰單，請在十五天內去繳罰款。",
  "options": [
   {
    "key": "A",
    "text": "三天"
   },
   {
    "key": "B",
    "text": "十五天"
   },
   {
    "key": "C",
    "text": "五天"
   },
   {
    "key": "D",
    "text": "一個月"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "請在十五天內去繳罰款: nộp phạt trong 15 ngày.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-023",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ăn uống",
  "questionText": "女生為什麼不吃牛肉麵？",
  "audioScript": "男：你點的牛肉麵怎麼都沒吃？不好吃嗎？\n女：不是不好吃，是太辣了。我跟老闆說過不要辣，可是他好像忘了。\n男：那請老闆換一碗吧。\n女：算了，人那麼多，我吃旁邊的小菜就好。",
  "options": [
   {
    "key": "A",
    "text": "已經吃飽了"
   },
   {
    "key": "B",
    "text": "不好吃"
   },
   {
    "key": "C",
    "text": "太貴了"
   },
   {
    "key": "D",
    "text": "太辣了"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "不是不好吃，是太辣了: không phải dở, mà là cay quá.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-024",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Ăn uống",
  "questionText": "女生最後決定怎麼做？",
  "audioScript": "男：你點的牛肉麵怎麼都沒吃？不好吃嗎？\n女：不是不好吃，是太辣了。我跟老闆說過不要辣，可是他好像忘了。\n男：那請老闆換一碗吧。\n女：算了，人那麼多，我吃旁邊的小菜就好。",
  "options": [
   {
    "key": "A",
    "text": "吃小菜就好"
   },
   {
    "key": "B",
    "text": "請老闆換一碗"
   },
   {
    "key": "C",
    "text": "把麵帶回家"
   },
   {
    "key": "D",
    "text": "換一家店吃"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "算了……我吃旁邊的小菜就好: thôi, ăn món phụ là được.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-025",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thời tiết",
  "questionText": "男生為什麼勸女生不要去爬山？",
  "audioScript": "男：氣象局說今天下午會有大雷雨，你還要去爬山嗎？\n女：我們約好了，改天大家又不一定有空。\n男：安全比較重要吧。山上下雨很容易發生危險。\n女：你說得也對，那我跟他們商量看看，改到下星期。",
  "options": [
   {
    "key": "A",
    "text": "路很遠"
   },
   {
    "key": "B",
    "text": "下午會有大雷雨"
   },
   {
    "key": "C",
    "text": "大家都沒空"
   },
   {
    "key": "D",
    "text": "山上太冷了"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "今天下午會有大雷雨: chiều nay có mưa dông lớn.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-026",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Thời tiết",
  "questionText": "女生最後的想法是什麼？",
  "audioScript": "男：氣象局說今天下午會有大雷雨，你還要去爬山嗎？\n女：我們約好了，改天大家又不一定有空。\n男：安全比較重要吧。山上下雨很容易發生危險。\n女：你說得也對，那我跟他們商量看看，改到下星期。",
  "options": [
   {
    "key": "A",
    "text": "自己一個人去"
   },
   {
    "key": "B",
    "text": "跟朋友商量改時間"
   },
   {
    "key": "C",
    "text": "一定要今天去"
   },
   {
    "key": "D",
    "text": "以後都不爬山了"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "那我跟他們商量看看，改到下星期: bàn với họ xem, dời sang tuần sau.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-027",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Dịch vụ",
  "questionText": "最後安排什麼時候安裝網路？",
  "audioScript": "女：喂，我上個月申請的網路，到現在還沒有人來安裝。\n男：非常抱歉，最近申請的人很多。我幫您查一下……師傅可以星期四下午過去，可以嗎？\n女：星期四下午我要上班，星期六可以嗎？\n男：可以，那就安排星期六上午。",
  "options": [
   {
    "key": "A",
    "text": "星期四下午"
   },
   {
    "key": "B",
    "text": "星期六下午"
   },
   {
    "key": "C",
    "text": "星期四上午"
   },
   {
    "key": "D",
    "text": "星期六上午"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "那就安排星期六上午: hẹn sáng thứ Bảy.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-028",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Dịch vụ",
  "questionText": "為什麼安裝得這麼慢？",
  "audioScript": "女：喂，我上個月申請的網路，到現在還沒有人來安裝。\n男：非常抱歉，最近申請的人很多。我幫您查一下……師傅可以星期四下午過去，可以嗎？\n女：星期四下午我要上班，星期六可以嗎？\n男：可以，那就安排星期六上午。",
  "options": [
   {
    "key": "A",
    "text": "最近申請的人很多"
   },
   {
    "key": "B",
    "text": "女生沒有付錢"
   },
   {
    "key": "C",
    "text": "師傅生病了"
   },
   {
    "key": "D",
    "text": "女生地址寫錯了"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "最近申請的人很多: dạo này người đăng ký nhiều.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-029",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Gia đình",
  "questionText": "女生的弟弟自己想做什麼？",
  "audioScript": "男：你弟弟大學畢業以後打算做什麼？\n女：我爸媽希望他回家鄉當公務員，可是他自己想來臺灣讀研究所。\n男：那你支持哪一邊？\n女：我覺得應該讓他自己決定，畢竟是他的人生。",
  "options": [
   {
    "key": "A",
    "text": "來臺灣讀研究所"
   },
   {
    "key": "B",
    "text": "在家鄉工作"
   },
   {
    "key": "C",
    "text": "去日本工作"
   },
   {
    "key": "D",
    "text": "當公務員"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "他自己想來臺灣讀研究所: em ấy muốn sang Đài học thạc sĩ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-030",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Gia đình",
  "questionText": "女生的看法是什麼？",
  "audioScript": "男：你弟弟大學畢業以後打算做什麼？\n女：我爸媽希望他回家鄉當公務員，可是他自己想來臺灣讀研究所。\n男：那你支持哪一邊？\n女：我覺得應該讓他自己決定，畢竟是他的人生。",
  "options": [
   {
    "key": "A",
    "text": "弟弟應該去日本"
   },
   {
    "key": "B",
    "text": "聽父母的話"
   },
   {
    "key": "C",
    "text": "弟弟應該先工作"
   },
   {
    "key": "D",
    "text": "讓弟弟自己決定"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "應該讓他自己決定，畢竟是他的人生: nên để em tự quyết, dù sao cũng là đời em ấy.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-031",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sở thích",
  "questionText": "男生覺得學吉他最重要的是什麼？",
  "audioScript": "女：你學吉他學多久了？彈得真好。\n男：其實才一年多。我每天下班以後至少練一個小時，週末練得更久。\n女：難怪進步這麼快。我也想學，可是怕沒時間。\n男：一天只要練二十分鐘也有用，重要的是不要停。",
  "options": [
   {
    "key": "A",
    "text": "買好的吉他"
   },
   {
    "key": "B",
    "text": "每次練很久"
   },
   {
    "key": "C",
    "text": "找好老師"
   },
   {
    "key": "D",
    "text": "每天都練，不要停"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "一天只要練二十分鐘也有用，重要的是不要停: 20 phút mỗi ngày cũng có ích, quan trọng là đừng bỏ.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-list-032",
  "band": "B",
  "level": 3,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "medium",
  "topic": "Sở thích",
  "questionText": "女生為什麼還沒開始學吉他？",
  "audioScript": "女：你學吉他學多久了？彈得真好。\n男：其實才一年多。我每天下班以後至少練一個小時，週末練得更久。\n女：難怪進步這麼快。我也想學，可是怕沒時間。\n男：一天只要練二十分鐘也有用，重要的是不要停。",
  "options": [
   {
    "key": "A",
    "text": "覺得太難"
   },
   {
    "key": "B",
    "text": "怕沒有時間"
   },
   {
    "key": "C",
    "text": "沒有錢買吉他"
   },
   {
    "key": "D",
    "text": "找不到老師"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我也想學，可是怕沒時間: muốn học nhưng sợ không có thời gian.",
  "tags": [
   "hdhanzi",
   "level3",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-001",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "晚上十二點以後怎麼進宿舍？",
  "passage": "【宿舍公告】為了大家的安全，從下週一開始，宿舍大門晚上十二點以後會上鎖。晚歸的同學請刷學生證進出。外人一律不能在宿舍過夜，違反規定的人將會被扣分，扣滿二十分必須搬出宿舍。",
  "options": [
   {
    "key": "A",
    "text": "刷學生證"
   },
   {
    "key": "B",
    "text": "不能進去"
   },
   {
    "key": "C",
    "text": "打電話給室友"
   },
   {
    "key": "D",
    "text": "按門鈴請管理員開門"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "晚歸的同學請刷學生證進出: về muộn thì quẹt thẻ sinh viên.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-002",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "下面哪一個是公告的內容？",
  "passage": "【宿舍公告】為了大家的安全，從下週一開始，宿舍大門晚上十二點以後會上鎖。晚歸的同學請刷學生證進出。外人一律不能在宿舍過夜，違反規定的人將會被扣分，扣滿二十分必須搬出宿舍。",
  "options": [
   {
    "key": "A",
    "text": "每個人都要扣二十分"
   },
   {
    "key": "B",
    "text": "下週一要搬宿舍"
   },
   {
    "key": "C",
    "text": "朋友不可以在宿舍過夜"
   },
   {
    "key": "D",
    "text": "晚上十二點以後不能出去"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "外人一律不能在宿舍過夜: người ngoài không được ngủ lại ký túc xá.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-003",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Email",
  "questionText": "黎文海寫這封信的主要目的是什麼？",
  "passage": "陳經理您好：謝謝您昨天抽空跟我面談。我對貴公司的工作非常有興趣。不過我剛剛收到學校通知，畢業考試延到七月十日，所以我最快只能七月十五日開始上班，不知道這樣是否可以？如果有任何問題，請隨時跟我聯絡。黎文海 敬上",
  "options": [
   {
    "key": "A",
    "text": "請經理再面談一次"
   },
   {
    "key": "B",
    "text": "詢問能不能晚一點上班"
   },
   {
    "key": "C",
    "text": "拒絕這份工作"
   },
   {
    "key": "D",
    "text": "問薪水是多少"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我最快只能七月十五日開始上班，不知道這樣是否可以: sớm nhất chỉ đi làm từ 15/7, hỏi có được không.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-004",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Email",
  "questionText": "為什麼他不能早一點上班？",
  "passage": "陳經理您好：謝謝您昨天抽空跟我面談。我對貴公司的工作非常有興趣。不過我剛剛收到學校通知，畢業考試延到七月十日，所以我最快只能七月十五日開始上班，不知道這樣是否可以？如果有任何問題，請隨時跟我聯絡。黎文海 敬上",
  "options": [
   {
    "key": "A",
    "text": "畢業考試延後了"
   },
   {
    "key": "B",
    "text": "他要回越南"
   },
   {
    "key": "C",
    "text": "他生病了"
   },
   {
    "key": "D",
    "text": "他還在別的公司工作"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "畢業考試延到七月十日: kỳ thi tốt nghiệp bị lùi đến 10/7.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-005",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài báo",
  "questionText": "根據調查，年輕人為什麼少自己做飯？",
  "passage": "根據最新調查，臺灣的年輕人越來越少自己做飯。超過六成的受訪者表示，每天至少有一餐是在便利商店解決的。專家認為，這跟工作時間長、租屋處沒有廚房有關，但也提醒大家，長期吃便利商店的食物，容易吃進太多鹽和油。",
  "options": [
   {
    "key": "A",
    "text": "家人不讓他們做飯"
   },
   {
    "key": "B",
    "text": "便利商店比較便宜"
   },
   {
    "key": "C",
    "text": "不會做飯"
   },
   {
    "key": "D",
    "text": "工作忙，住的地方沒廚房"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "跟工作時間長、租屋處沒有廚房有關: do làm việc lâu và nhà thuê không có bếp.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-006",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài báo",
  "questionText": "專家提醒什麼？",
  "passage": "根據最新調查，臺灣的年輕人越來越少自己做飯。超過六成的受訪者表示，每天至少有一餐是在便利商店解決的。專家認為，這跟工作時間長、租屋處沒有廚房有關，但也提醒大家，長期吃便利商店的食物，容易吃進太多鹽和油。",
  "options": [
   {
    "key": "A",
    "text": "不要在晚上吃飯"
   },
   {
    "key": "B",
    "text": "常吃便利商店食物容易吃太鹹太油"
   },
   {
    "key": "C",
    "text": "便利商店的東西太貴"
   },
   {
    "key": "D",
    "text": "年輕人應該多運動"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "容易吃進太多鹽和油: dễ ăn quá nhiều muối và dầu mỡ.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-007",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Quảng cáo",
  "questionText": "學生在十二月底以前加入，年費要多少？",
  "passage": "【快樂健身房開幕優惠】十二月底以前加入會員，年費只要九千九百元（原價一萬五千元），再送三堂免費私人教練課。學生憑學生證再打九折。名額有限，請把握機會！",
  "options": [
   {
    "key": "A",
    "text": "八千九百一十元"
   },
   {
    "key": "B",
    "text": "一萬五千元"
   },
   {
    "key": "C",
    "text": "一萬三千五百元"
   },
   {
    "key": "D",
    "text": "九千九百元"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "9.900 × 90% = 8.910 đồng.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-008",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Quảng cáo",
  "questionText": "加入會員還可以得到什麼？",
  "passage": "【快樂健身房開幕優惠】十二月底以前加入會員，年費只要九千九百元（原價一萬五千元），再送三堂免費私人教練課。學生憑學生證再打九折。名額有限，請把握機會！",
  "options": [
   {
    "key": "A",
    "text": "一張學生證"
   },
   {
    "key": "B",
    "text": "一件運動衣"
   },
   {
    "key": "C",
    "text": "三堂免費教練課"
   },
   {
    "key": "D",
    "text": "三個月免費"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "再送三堂免費私人教練課: tặng thêm 3 buổi huấn luyện viên riêng.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-009",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Câu chuyện",
  "questionText": "阿明第一次買雞排的時候怎麼了？",
  "passage": "阿明剛來臺灣的時候，一句中文都不會說。有一次他在夜市想買雞排，可是不知道怎麼說，只好用手指給老闆看。老闆不但很有耐心地教他說「雞排」，還多送了他一杯紅茶。從那天起，阿明下定決心一定要把中文學好。現在他已經可以用中文跟客人聊天了。",
  "options": [
   {
    "key": "A",
    "text": "雞排賣完了"
   },
   {
    "key": "B",
    "text": "錢不夠"
   },
   {
    "key": "C",
    "text": "老闆聽不懂越南話"
   },
   {
    "key": "D",
    "text": "不會說，只好用手指"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "不知道怎麼說，只好用手指給老闆看: không biết nói nên đành chỉ tay.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-010",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Câu chuyện",
  "questionText": "這件事對阿明有什麼影響？",
  "passage": "阿明剛來臺灣的時候，一句中文都不會說。有一次他在夜市想買雞排，可是不知道怎麼說，只好用手指給老闆看。老闆不但很有耐心地教他說「雞排」，還多送了他一杯紅茶。從那天起，阿明下定決心一定要把中文學好。現在他已經可以用中文跟客人聊天了。",
  "options": [
   {
    "key": "A",
    "text": "讓他決心學好中文"
   },
   {
    "key": "B",
    "text": "讓他想回越南"
   },
   {
    "key": "C",
    "text": "讓他不想再去夜市"
   },
   {
    "key": "D",
    "text": "讓他想開雞排店"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "從那天起，阿明下定決心一定要把中文學好: từ hôm đó quyết tâm học tốt tiếng Trung.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-011",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Quy định",
  "questionText": "一本書晚了四天還，要罰多少錢？",
  "passage": "【圖書館借書規定】大學部學生每次最多可借十本書，借期三十天，可以在網路上續借一次。逾期每本每天罰款五元。遺失書籍須賠償原價，並另付一百元處理費。",
  "options": [
   {
    "key": "A",
    "text": "四十元"
   },
   {
    "key": "B",
    "text": "一百元"
   },
   {
    "key": "C",
    "text": "五元"
   },
   {
    "key": "D",
    "text": "二十元"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "Mỗi cuốn mỗi ngày 5 đồng × 4 ngày = 20 đồng.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-012",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Quy định",
  "questionText": "根據規定，下面哪一個是對的？",
  "passage": "【圖書館借書規定】大學部學生每次最多可借十本書，借期三十天，可以在網路上續借一次。逾期每本每天罰款五元。遺失書籍須賠償原價，並另付一百元處理費。",
  "options": [
   {
    "key": "A",
    "text": "可以上網續借一次"
   },
   {
    "key": "B",
    "text": "書丟了只要付一百元"
   },
   {
    "key": "C",
    "text": "每次可以借二十本"
   },
   {
    "key": "D",
    "text": "借期是兩個星期"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "可以在網路上續借一次: gia hạn online được một lần.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-013",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Tin nhắn",
  "questionText": "小林為什麼會晚到？",
  "passage": "小林：不好意思，我今天可能會晚一點到。我坐的公車在半路壞了，現在大家都在等下一班車。會議可以先開始，我大概晚二十分鐘到。如果需要我的報告，我已經寄到大家的信箱了。",
  "options": [
   {
    "key": "A",
    "text": "睡過頭了"
   },
   {
    "key": "B",
    "text": "公車半路壞了"
   },
   {
    "key": "C",
    "text": "報告還沒寫完"
   },
   {
    "key": "D",
    "text": "忘了開會時間"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我坐的公車在半路壞了: xe buýt hỏng giữa đường.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-014",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Tin nhắn",
  "questionText": "小林希望大家怎麼做？",
  "passage": "小林：不好意思，我今天可能會晚一點到。我坐的公車在半路壞了，現在大家都在等下一班車。會議可以先開始，我大概晚二十分鐘到。如果需要我的報告，我已經寄到大家的信箱了。",
  "options": [
   {
    "key": "A",
    "text": "打電話給他"
   },
   {
    "key": "B",
    "text": "等他到了再開始"
   },
   {
    "key": "C",
    "text": "先開會，不用等他"
   },
   {
    "key": "D",
    "text": "改天再開會"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "會議可以先開始: cuộc họp có thể bắt đầu trước.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-015",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Văn hóa",
  "questionText": "為什麼在臺灣最好不要送傘？",
  "passage": "在臺灣，送禮的時候有一些需要注意的地方。例如不要送時鐘，因為「送鐘」聽起來像「送終」；也最好不要送傘，因為「傘」跟「散」的發音很像，有分開的意思。另外，紅包裡的錢通常是雙數，因為大家覺得「好事成雙」。",
  "options": [
   {
    "key": "A",
    "text": "傘太便宜"
   },
   {
    "key": "B",
    "text": "傘的顏色不吉利"
   },
   {
    "key": "C",
    "text": "發音像「散」"
   },
   {
    "key": "D",
    "text": "臺灣不常下雨"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "傘 đọc giống 散 (tan, chia lìa).",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-016",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Văn hóa",
  "questionText": "紅包裡的錢通常是什麼樣的數字？",
  "passage": "在臺灣，送禮的時候有一些需要注意的地方。例如不要送時鐘，因為「送鐘」聽起來像「送終」；也最好不要送傘，因為「傘」跟「散」的發音很像，有分開的意思。另外，紅包裡的錢通常是雙數，因為大家覺得「好事成雙」。",
  "options": [
   {
    "key": "A",
    "text": "一定是一千元"
   },
   {
    "key": "B",
    "text": "雙數"
   },
   {
    "key": "C",
    "text": "單數"
   },
   {
    "key": "D",
    "text": "一定要有八"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "紅包裡的錢通常是雙數: tiền lì xì thường là số chẵn.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-017",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Hướng dẫn",
  "questionText": "在公司工作的外國人什麼時候可以加入健保？",
  "passage": "【健保卡申請說明】外國人在臺灣居留滿六個月，就必須加入全民健保。在公司工作的人，從上班第一天就可以加保。申請時請帶居留證和照片到健保署辦理，約兩個星期可以拿到卡。",
  "options": [
   {
    "key": "A",
    "text": "上班第一天"
   },
   {
    "key": "B",
    "text": "居留滿六個月"
   },
   {
    "key": "C",
    "text": "拿到居留證以後兩個星期"
   },
   {
    "key": "D",
    "text": "工作滿一年"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "在公司工作的人，從上班第一天就可以加保: người đi làm thì tham gia từ ngày đầu.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-018",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Hướng dẫn",
  "questionText": "申請健保卡要帶什麼？",
  "passage": "【健保卡申請說明】外國人在臺灣居留滿六個月，就必須加入全民健保。在公司工作的人，從上班第一天就可以加保。申請時請帶居留證和照片到健保署辦理，約兩個星期可以拿到卡。",
  "options": [
   {
    "key": "A",
    "text": "居留證和照片"
   },
   {
    "key": "B",
    "text": "工作證明和存摺"
   },
   {
    "key": "C",
    "text": "護照和存摺"
   },
   {
    "key": "D",
    "text": "學生證和照片"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "請帶居留證和照片: mang thẻ cư trú và ảnh.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-019",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Nhật ký",
  "questionText": "作者覺得第一天的工作怎麼樣？",
  "passage": "今天是我在工廠上班的第一天。工作不難，但是要一直站著，一天下來腳很痠。中午吃飯的時候，一位越南同事教我怎麼用機器才比較不累，還告訴我附近哪裡的東西便宜又好吃。我覺得有同鄉在身邊，心裡安心多了。",
  "options": [
   {
    "key": "A",
    "text": "不難但很累"
   },
   {
    "key": "B",
    "text": "很輕鬆"
   },
   {
    "key": "C",
    "text": "很無聊"
   },
   {
    "key": "D",
    "text": "很難"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "工作不難，但是要一直站著，一天下來腳很痠: không khó nhưng đứng suốt nên mỏi chân.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-020",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Nhật ký",
  "questionText": "為什麼作者覺得安心多了？",
  "passage": "今天是我在工廠上班的第一天。工作不難，但是要一直站著，一天下來腳很痠。中午吃飯的時候，一位越南同事教我怎麼用機器才比較不累，還告訴我附近哪裡的東西便宜又好吃。我覺得有同鄉在身邊，心裡安心多了。",
  "options": [
   {
    "key": "A",
    "text": "薪水很高"
   },
   {
    "key": "B",
    "text": "工作很快就學會了"
   },
   {
    "key": "C",
    "text": "有越南同事幫他"
   },
   {
    "key": "D",
    "text": "老闆對他很好"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "有同鄉在身邊，心裡安心多了: có đồng hương bên cạnh nên yên tâm hơn.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-021",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "明天捷運的情況怎麼樣？",
  "passage": "【颱風停班停課通知】因為颱風影響，臺北市明天（八月二日）全天停止上班上課。捷運照常營運，但班次會減少；公車則視情況調整。請市民盡量不要外出，並注意最新消息。",
  "options": [
   {
    "key": "A",
    "text": "照常營運，但班次減少"
   },
   {
    "key": "B",
    "text": "只有上午營運"
   },
   {
    "key": "C",
    "text": "全天停駛"
   },
   {
    "key": "D",
    "text": "免費搭乘"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "捷運照常營運，但班次會減少: MRT vẫn chạy nhưng giảm chuyến.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-022",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thông báo",
  "questionText": "政府希望市民怎麼做？",
  "passage": "【颱風停班停課通知】因為颱風影響，臺北市明天（八月二日）全天停止上班上課。捷運照常營運，但班次會減少；公車則視情況調整。請市民盡量不要外出，並注意最新消息。",
  "options": [
   {
    "key": "A",
    "text": "盡量待在家裡"
   },
   {
    "key": "B",
    "text": "照常上班"
   },
   {
    "key": "C",
    "text": "去捷運站等車"
   },
   {
    "key": "D",
    "text": "去學校集合"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "請市民盡量不要外出: hạn chế ra ngoài.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-023",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài báo",
  "questionText": "外國觀光客為什麼喜歡去小鎮？",
  "passage": "最近越來越多外國觀光客喜歡到臺灣的小鎮旅行，而不只是去臺北。他們認為小鎮的生活步調比較慢，人也比較熱情，可以真正體驗當地文化。不少民宿老闆也開始學英文和日文，希望能更好地接待外國客人。",
  "options": [
   {
    "key": "A",
    "text": "交通比較方便"
   },
   {
    "key": "B",
    "text": "可以體驗當地文化"
   },
   {
    "key": "C",
    "text": "東西比較多"
   },
   {
    "key": "D",
    "text": "住宿比較便宜"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "可以真正體驗當地文化: thật sự trải nghiệm văn hóa địa phương.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-024",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Bài báo",
  "questionText": "民宿老闆為了外國客人做了什麼？",
  "passage": "最近越來越多外國觀光客喜歡到臺灣的小鎮旅行，而不只是去臺北。他們認為小鎮的生活步調比較慢，人也比較熱情，可以真正體驗當地文化。不少民宿老闆也開始學英文和日文，希望能更好地接待外國客人。",
  "options": [
   {
    "key": "A",
    "text": "搬到臺北"
   },
   {
    "key": "B",
    "text": "降價"
   },
   {
    "key": "C",
    "text": "蓋新房子"
   },
   {
    "key": "D",
    "text": "學外語"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "開始學英文和日文: bắt đầu học tiếng Anh và tiếng Nhật.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-025",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thư",
  "questionText": "阿蘭為什麼可以少打一點工？",
  "passage": "親愛的媽媽：我在臺灣一切都好，請您不要擔心。這學期我拿到了獎學金，所以不用再那麼辛苦打工了，可以把時間多花在學習上。天氣慢慢變冷了，您寄來的毛衣剛好派上用場。過年我一定會回家。女兒 阿蘭",
  "options": [
   {
    "key": "A",
    "text": "她拿到了獎學金"
   },
   {
    "key": "B",
    "text": "她找到更好的工作"
   },
   {
    "key": "C",
    "text": "學校不讓她打工"
   },
   {
    "key": "D",
    "text": "媽媽寄錢給她"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "這學期我拿到了獎學金，所以不用再那麼辛苦打工了: được học bổng nên bớt làm thêm.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-026",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thư",
  "questionText": "「派上用場」在這裡是什麼意思？",
  "passage": "親愛的媽媽：我在臺灣一切都好，請您不要擔心。這學期我拿到了獎學金，所以不用再那麼辛苦打工了，可以把時間多花在學習上。天氣慢慢變冷了，您寄來的毛衣剛好派上用場。過年我一定會回家。女兒 阿蘭",
  "options": [
   {
    "key": "A",
    "text": "太小了"
   },
   {
    "key": "B",
    "text": "不喜歡"
   },
   {
    "key": "C",
    "text": "正好用得到"
   },
   {
    "key": "D",
    "text": "送給別人"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "派上用場: đúng lúc dùng đến.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-027",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thực đơn",
  "questionText": "自備杯子買一杯大杯綠茶加珍珠，要多少錢？",
  "passage": "【飲料店】珍珠奶茶 中杯55 大杯65｜綠茶 中杯30 大杯35｜加珍珠+10 加椰果+10｜自備杯子每杯折5元",
  "options": [
   {
    "key": "A",
    "text": "四十元"
   },
   {
    "key": "B",
    "text": "三十五元"
   },
   {
    "key": "C",
    "text": "四十五元"
   },
   {
    "key": "D",
    "text": "五十元"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Trà xanh lớn 35 + trân châu 10 − 5 (tự mang ly) = 40 đồng.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-028",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Thực đơn",
  "questionText": "自備杯子有什麼好處？",
  "passage": "【飲料店】珍珠奶茶 中杯55 大杯65｜綠茶 中杯30 大杯35｜加珍珠+10 加椰果+10｜自備杯子每杯折5元",
  "options": [
   {
    "key": "A",
    "text": "可以換大杯"
   },
   {
    "key": "B",
    "text": "每杯便宜五元"
   },
   {
    "key": "C",
    "text": "送一杯綠茶"
   },
   {
    "key": "D",
    "text": "可以多加珍珠"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "自備杯子每杯折5元: tự mang ly giảm 5 đồng mỗi ly.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-029",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Khảo sát",
  "questionText": "調查中，外籍學生覺得最困難的是什麼？",
  "passage": "一份針對在臺外籍學生的調查顯示，他們覺得最困難的不是語言，而是找房子。很多房東不願意租給外國人，或是要求很高的押金。不過也有學生表示，透過學校的協助，比較容易找到合適又安全的住處。",
  "options": [
   {
    "key": "A",
    "text": "學中文"
   },
   {
    "key": "B",
    "text": "找房子"
   },
   {
    "key": "C",
    "text": "交朋友"
   },
   {
    "key": "D",
    "text": "找工作"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "最困難的不是語言，而是找房子: khó nhất không phải ngôn ngữ mà là tìm nhà.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-read-030",
  "band": "B",
  "level": 3,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "medium",
  "topic": "Khảo sát",
  "questionText": "根據文章，怎麼樣比較容易找到房子？",
  "passage": "一份針對在臺外籍學生的調查顯示，他們覺得最困難的不是語言，而是找房子。很多房東不願意租給外國人，或是要求很高的押金。不過也有學生表示，透過學校的協助，比較容易找到合適又安全的住處。",
  "options": [
   {
    "key": "A",
    "text": "住在朋友家"
   },
   {
    "key": "B",
    "text": "請學校幫忙"
   },
   {
    "key": "C",
    "text": "上網自己找"
   },
   {
    "key": "D",
    "text": "多付一點押金"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "透過學校的協助，比較容易找到: nhờ trường hỗ trợ thì dễ tìm hơn.",
  "tags": [
   "hdhanzi",
   "level3",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-001",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "這份工作雖然薪水不高，但是可以學到很多___，所以我還是決定接受。",
  "options": [
   {
    "key": "A",
    "text": "經常"
   },
   {
    "key": "B",
    "text": "經驗"
   },
   {
    "key": "C",
    "text": "經理"
   },
   {
    "key": "D",
    "text": "經過"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "經驗 (jīngyàn): kinh nghiệm.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-002",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Học tập",
  "questionText": "他每天都很努力，這次考試的成績___了很多。",
  "options": [
   {
    "key": "A",
    "text": "進行"
   },
   {
    "key": "B",
    "text": "前進"
   },
   {
    "key": "C",
    "text": "進入"
   },
   {
    "key": "D",
    "text": "進步"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "進步: tiến bộ.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-003",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Sinh hoạt",
  "questionText": "為了___環境，我們應該少用塑膠袋。",
  "options": [
   {
    "key": "A",
    "text": "保險"
   },
   {
    "key": "B",
    "text": "保證"
   },
   {
    "key": "C",
    "text": "保持"
   },
   {
    "key": "D",
    "text": "保護"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "保護環境: bảo vệ môi trường.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-004",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Giao tiếp",
  "questionText": "如果你有什麼問題，可以隨時跟我___。",
  "options": [
   {
    "key": "A",
    "text": "聯絡"
   },
   {
    "key": "B",
    "text": "連續"
   },
   {
    "key": "C",
    "text": "練習"
   },
   {
    "key": "D",
    "text": "聯合"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "跟……聯絡: liên lạc với ai.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-005",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "醫生說他的身體___很好，不用擔心。",
  "options": [
   {
    "key": "A",
    "text": "條件"
   },
   {
    "key": "B",
    "text": "環境"
   },
   {
    "key": "C",
    "text": "狀況"
   },
   {
    "key": "D",
    "text": "關係"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "身體狀況: tình trạng sức khỏe.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-006",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "這家店的東西品質好，價錢也很___，所以客人很多。",
  "options": [
   {
    "key": "A",
    "text": "合格"
   },
   {
    "key": "B",
    "text": "合理"
   },
   {
    "key": "C",
    "text": "合作"
   },
   {
    "key": "D",
    "text": "合法"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "價錢合理: giá hợp lý.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-007",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Du lịch",
  "questionText": "這次旅行的___都是我安排的，包括住的地方和交通。",
  "options": [
   {
    "key": "A",
    "text": "行程"
   },
   {
    "key": "B",
    "text": "旅客"
   },
   {
    "key": "C",
    "text": "路程"
   },
   {
    "key": "D",
    "text": "行李"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "行程: lịch trình.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-008",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "老闆對他的工作表現很___，打算明年給他加薪。",
  "options": [
   {
    "key": "A",
    "text": "注意"
   },
   {
    "key": "B",
    "text": "願意"
   },
   {
    "key": "C",
    "text": "滿意"
   },
   {
    "key": "D",
    "text": "滿足"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "對……很滿意: hài lòng với.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-009",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Cảm xúc",
  "questionText": "考試的結果還沒出來，他___得睡不著覺。",
  "options": [
   {
    "key": "A",
    "text": "緊緊"
   },
   {
    "key": "B",
    "text": "緊急"
   },
   {
    "key": "C",
    "text": "緊密"
   },
   {
    "key": "D",
    "text": "緊張"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "緊張: căng thẳng, hồi hộp.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-010",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Xã hội",
  "questionText": "這個問題很___，牽涉到很多方面，我們需要多一點時間討論。",
  "options": [
   {
    "key": "A",
    "text": "複雜"
   },
   {
    "key": "B",
    "text": "辛苦"
   },
   {
    "key": "C",
    "text": "熱鬧"
   },
   {
    "key": "D",
    "text": "舒服"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "複雜: phức tạp (vấn đề).",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-011",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Giao thông",
  "questionText": "颱風天出門一定要___，最好不要騎機車。",
  "options": [
   {
    "key": "A",
    "text": "放心"
   },
   {
    "key": "B",
    "text": "關心"
   },
   {
    "key": "C",
    "text": "傷心"
   },
   {
    "key": "D",
    "text": "小心"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "出門要小心: ra ngoài phải cẩn thận.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-012",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Học tập",
  "questionText": "老師___我們每天至少讀半個小時的中文。",
  "options": [
   {
    "key": "A",
    "text": "意見"
   },
   {
    "key": "B",
    "text": "討論"
   },
   {
    "key": "C",
    "text": "建議"
   },
   {
    "key": "D",
    "text": "主意"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "建議 (động từ): khuyên, đề nghị.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-013",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Sinh hoạt",
  "questionText": "我已經___了臺灣的天氣，不覺得那麼熱了。",
  "options": [
   {
    "key": "A",
    "text": "經過"
   },
   {
    "key": "B",
    "text": "認識"
   },
   {
    "key": "C",
    "text": "習慣"
   },
   {
    "key": "D",
    "text": "經驗"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "習慣了: đã quen với.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-014",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "這次的作業明天要___，你寫完了嗎？",
  "options": [
   {
    "key": "A",
    "text": "借"
   },
   {
    "key": "B",
    "text": "交"
   },
   {
    "key": "C",
    "text": "賣"
   },
   {
    "key": "D",
    "text": "付"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "交作業: nộp bài tập.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-015",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Xã hội",
  "questionText": "這部電影___了很多年輕人的生活。",
  "options": [
   {
    "key": "A",
    "text": "影響"
   },
   {
    "key": "B",
    "text": "影子"
   },
   {
    "key": "C",
    "text": "影片"
   },
   {
    "key": "D",
    "text": "印象"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "影響: ảnh hưởng.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-016",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Mua sắm",
  "questionText": "這個手機的___很多，可以拍照、上網、付錢。",
  "options": [
   {
    "key": "A",
    "text": "用功"
   },
   {
    "key": "B",
    "text": "成功"
   },
   {
    "key": "C",
    "text": "功課"
   },
   {
    "key": "D",
    "text": "功能"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "功能: chức năng.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-017",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Giao tiếp",
  "questionText": "我的意思不是這樣，你可能___我了。",
  "options": [
   {
    "key": "A",
    "text": "體會"
   },
   {
    "key": "B",
    "text": "誤會"
   },
   {
    "key": "C",
    "text": "機會"
   },
   {
    "key": "D",
    "text": "約會"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "誤會: hiểu lầm.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-018",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Sức khỏe",
  "questionText": "他發燒了，最好在家好好___，不要去上班。",
  "options": [
   {
    "key": "A",
    "text": "放假"
   },
   {
    "key": "B",
    "text": "休息"
   },
   {
    "key": "C",
    "text": "假日"
   },
   {
    "key": "D",
    "text": "假期"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "好好休息: nghỉ ngơi cho tốt.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-019",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Sinh hoạt",
  "questionText": "這附近的交通很___，走路五分鐘就有捷運站。",
  "options": [
   {
    "key": "A",
    "text": "方便"
   },
   {
    "key": "B",
    "text": "容易"
   },
   {
    "key": "C",
    "text": "簡單"
   },
   {
    "key": "D",
    "text": "輕鬆"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "交通方便: giao thông thuận tiện.",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-voca-020",
  "band": "B",
  "level": 3,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Công việc",
  "questionText": "公司決定___三名新員工，下個月開始上班。",
  "options": [
   {
    "key": "A",
    "text": "錄取"
   },
   {
    "key": "B",
    "text": "錄音"
   },
   {
    "key": "C",
    "text": "記錄"
   },
   {
    "key": "D",
    "text": "收到"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "錄取: tuyển chọn, nhận (người).",
  "tags": [
   "hdhanzi",
   "level3",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-001",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "他___會說中文，___會說日文和英文。",
  "options": [
   {
    "key": "A",
    "text": "因為……所以"
   },
   {
    "key": "B",
    "text": "雖然……但是"
   },
   {
    "key": "C",
    "text": "如果……就"
   },
   {
    "key": "D",
    "text": "不但……而且"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "不但……而且: không những… mà còn.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-002",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "___明天下雨，比賽___會照常舉行。",
  "options": [
   {
    "key": "A",
    "text": "雖然……可是"
   },
   {
    "key": "B",
    "text": "只要……就"
   },
   {
    "key": "C",
    "text": "因為……所以"
   },
   {
    "key": "D",
    "text": "即使……也"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "即使……也: dù cho… vẫn.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-003",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "___你努力，___一定會成功。",
  "options": [
   {
    "key": "A",
    "text": "雖然……但是"
   },
   {
    "key": "B",
    "text": "除了……以外"
   },
   {
    "key": "C",
    "text": "不但……還"
   },
   {
    "key": "D",
    "text": "只要……就"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "只要……就: chỉ cần… thì.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-004",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "他寧可走路回家，___不願意花錢坐計程車。",
  "options": [
   {
    "key": "A",
    "text": "就"
   },
   {
    "key": "B",
    "text": "才"
   },
   {
    "key": "C",
    "text": "還"
   },
   {
    "key": "D",
    "text": "也"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "寧可……也不: thà… chứ không.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-005",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "他把錢包___在計程車上了。",
  "options": [
   {
    "key": "A",
    "text": "放下"
   },
   {
    "key": "B",
    "text": "忘"
   },
   {
    "key": "C",
    "text": "離開"
   },
   {
    "key": "D",
    "text": "丟了"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "把……忘在: để quên ở. Câu: 他把錢包忘在計程車上了.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-006",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "這件事___他說，我也不會相信。",
  "options": [
   {
    "key": "A",
    "text": "除非"
   },
   {
    "key": "B",
    "text": "就是"
   },
   {
    "key": "C",
    "text": "不管"
   },
   {
    "key": "D",
    "text": "既然"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "就是……也: cho dù… cũng.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-007",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "___我們已經決定了，就不要再改了。",
  "options": [
   {
    "key": "A",
    "text": "即使"
   },
   {
    "key": "B",
    "text": "雖然"
   },
   {
    "key": "C",
    "text": "除非"
   },
   {
    "key": "D",
    "text": "既然"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "既然……就: đã… thì.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-008",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "___你親自來，___他不會答應的。",
  "options": [
   {
    "key": "A",
    "text": "除非……否則"
   },
   {
    "key": "B",
    "text": "只要……就"
   },
   {
    "key": "C",
    "text": "因為……所以"
   },
   {
    "key": "D",
    "text": "既然……就"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "除非……否則: trừ phi… nếu không thì.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-009",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "我的手機被弟弟___壞了。",
  "options": [
   {
    "key": "A",
    "text": "弄"
   },
   {
    "key": "B",
    "text": "讓"
   },
   {
    "key": "C",
    "text": "使"
   },
   {
    "key": "D",
    "text": "做"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "被……弄壞: bị làm hỏng (câu bị động).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-010",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "他說中文說得___臺灣人一樣好。",
  "options": [
   {
    "key": "A",
    "text": "比"
   },
   {
    "key": "B",
    "text": "對"
   },
   {
    "key": "C",
    "text": "跟"
   },
   {
    "key": "D",
    "text": "給"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "跟……一樣: giống như.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-011",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "天氣___熱，我___想喝冰的飲料。",
  "options": [
   {
    "key": "A",
    "text": "不但……也"
   },
   {
    "key": "B",
    "text": "越……越"
   },
   {
    "key": "C",
    "text": "又……又"
   },
   {
    "key": "D",
    "text": "一……就"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "越……越: càng… càng.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-012",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "這本書我看了三遍，___還是看不懂最後一章。",
  "options": [
   {
    "key": "A",
    "text": "可是"
   },
   {
    "key": "B",
    "text": "所以"
   },
   {
    "key": "C",
    "text": "因此"
   },
   {
    "key": "D",
    "text": "而且"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "可是: nhưng (đối lập).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-013",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "她一聽到這個消息，就高興得跳了___。",
  "options": [
   {
    "key": "A",
    "text": "過去"
   },
   {
    "key": "B",
    "text": "出來"
   },
   {
    "key": "C",
    "text": "起來"
   },
   {
    "key": "D",
    "text": "下去"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "跳了起來: nhảy cẫng lên (bổ ngữ xu hướng 起來).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-014",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "這麼多菜，我一個人吃得___嗎？",
  "options": [
   {
    "key": "A",
    "text": "到"
   },
   {
    "key": "B",
    "text": "好"
   },
   {
    "key": "C",
    "text": "完"
   },
   {
    "key": "D",
    "text": "著"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "吃得完: ăn hết được (bổ ngữ khả năng).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-015",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "___大家的幫忙，這次活動才能這麼成功。",
  "options": [
   {
    "key": "A",
    "text": "因此"
   },
   {
    "key": "B",
    "text": "既然"
   },
   {
    "key": "C",
    "text": "多虧"
   },
   {
    "key": "D",
    "text": "於是"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "多虧: may nhờ có.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-016",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "他忙___連吃飯的時間都沒有。",
  "options": [
   {
    "key": "A",
    "text": "的"
   },
   {
    "key": "B",
    "text": "著"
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
  "explanationVi": "忙得連……都沒有: bận đến mức không có cả thời gian ăn.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-017",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "你___早點告訴我，我就不會白跑一趟了。",
  "options": [
   {
    "key": "A",
    "text": "即使"
   },
   {
    "key": "B",
    "text": "要是"
   },
   {
    "key": "C",
    "text": "雖然"
   },
   {
    "key": "D",
    "text": "不管"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "要是……就: nếu… thì (giả định trái thực tế).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-018",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "我把房間打掃___乾乾淨淨的。",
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
    "text": "得"
   },
   {
    "key": "D",
    "text": "著"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "打掃得乾乾淨淨: dọn sạch bong (bổ ngữ trạng thái với 得).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-019",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "這件事是他自己決定的，___別人沒有關係。",
  "options": [
   {
    "key": "A",
    "text": "讓"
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
    "text": "給"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "跟……沒有關係: không liên quan đến.",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b1-gram-020",
  "band": "B",
  "level": 3,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "medium",
  "topic": "Ngữ pháp",
  "questionText": "門開著，可能是有人剛___去。",
  "options": [
   {
    "key": "A",
    "text": "出"
   },
   {
    "key": "B",
    "text": "開"
   },
   {
    "key": "C",
    "text": "起"
   },
   {
    "key": "D",
    "text": "到"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "出去: đi ra ngoài (bổ ngữ xu hướng).",
  "tags": [
   "hdhanzi",
   "level3",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-001",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Tin tức",
  "questionText": "今年連假的事故數量有什麼變化？",
  "audioScript": "（新聞）根據交通部統計，今年連假期間，國道車流量比去年增加了百分之十五，但事故數量反而減少。交通部表示，這主要歸功於高乘載管制和分段收費的措施，讓車流分散到不同的時段。",
  "options": [
   {
    "key": "A",
    "text": "比去年少"
   },
   {
    "key": "B",
    "text": "跟去年一樣"
   },
   {
    "key": "C",
    "text": "比去年多"
   },
   {
    "key": "D",
    "text": "增加百分之十五"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "車流量增加…但事故數量反而減少: lưu lượng tăng nhưng tai nạn lại giảm.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-002",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Tin tức",
  "questionText": "交通部認為事故減少的主要原因是什麼？",
  "audioScript": "（新聞）根據交通部統計，今年連假期間，國道車流量比去年增加了百分之十五，但事故數量反而減少。交通部表示，這主要歸功於高乘載管制和分段收費的措施，讓車流分散到不同的時段。",
  "options": [
   {
    "key": "A",
    "text": "警察增加了"
   },
   {
    "key": "B",
    "text": "開車的人變少了"
   },
   {
    "key": "C",
    "text": "管制措施讓車流分散"
   },
   {
    "key": "D",
    "text": "今年天氣比較好"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "歸功於高乘載管制和分段收費的措施，讓車流分散: nhờ các biện pháp kiểm soát giúp xe phân tán.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-003",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Công việc",
  "questionText": "女生為什麼想改變預算？",
  "audioScript": "女：經理，關於下一季的行銷計畫，我想把一部分預算從電視廣告轉到網路上。\n男：理由呢？\n女：根據上一季的數據，我們的顧客有七成是透過社群媒體認識我們的，但電視廣告卻花了一半的預算。\n男：有道理。不過全部轉過去風險太大，先轉三成試試看。",
  "options": [
   {
    "key": "A",
    "text": "網路廣告比較有名"
   },
   {
    "key": "B",
    "text": "大部分顧客是從網路認識公司的"
   },
   {
    "key": "C",
    "text": "經理要求她改"
   },
   {
    "key": "D",
    "text": "電視廣告太便宜"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "顧客有七成是透過社群媒體認識我們的: 70% khách biết đến công ty qua mạng xã hội.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-004",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Công việc",
  "questionText": "經理最後的決定是什麼？",
  "audioScript": "女：經理，關於下一季的行銷計畫，我想把一部分預算從電視廣告轉到網路上。\n男：理由呢？\n女：根據上一季的數據，我們的顧客有七成是透過社群媒體認識我們的，但電視廣告卻花了一半的預算。\n男：有道理。不過全部轉過去風險太大，先轉三成試試看。",
  "options": [
   {
    "key": "A",
    "text": "不改變預算"
   },
   {
    "key": "B",
    "text": "全部轉到網路"
   },
   {
    "key": "C",
    "text": "增加電視廣告"
   },
   {
    "key": "D",
    "text": "先轉一部分預算試試看"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "全部轉過去風險太大，先轉三成試試看: chuyển hết thì rủi ro, thử chuyển 30% trước.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-005",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Học thuật",
  "questionText": "教授對男生的題目有什麼意見？",
  "audioScript": "男：教授，我的論文題目想研究越南移工在臺灣的語言學習，您覺得可行嗎？\n女：題目很有意義，但範圍太大了。你最好縮小到某一個行業，比如說製造業或照護業，這樣比較容易收集資料。\n男：那我選照護業好了，我認識幾位在醫院工作的看護。",
  "options": [
   {
    "key": "A",
    "text": "範圍太大，需要縮小"
   },
   {
    "key": "B",
    "text": "資料太少"
   },
   {
    "key": "C",
    "text": "題目沒有意義"
   },
   {
    "key": "D",
    "text": "應該換成別的國家"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "題目很有意義，但範圍太大了: đề tài có ý nghĩa nhưng phạm vi quá rộng.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-006",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Học thuật",
  "questionText": "男生為什麼選擇照護業？",
  "audioScript": "男：教授，我的論文題目想研究越南移工在臺灣的語言學習，您覺得可行嗎？\n女：題目很有意義，但範圍太大了。你最好縮小到某一個行業，比如說製造業或照護業，這樣比較容易收集資料。\n男：那我選照護業好了，我認識幾位在醫院工作的看護。",
  "options": [
   {
    "key": "A",
    "text": "他以前做過看護"
   },
   {
    "key": "B",
    "text": "照護業的人最多"
   },
   {
    "key": "C",
    "text": "教授指定的"
   },
   {
    "key": "D",
    "text": "他認識在醫院工作的看護"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "我認識幾位在醫院工作的看護: quen vài người chăm bệnh ở bệnh viện.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-007",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Tranh luận",
  "questionText": "男生不同意哪一點？",
  "audioScript": "女：我覺得政府應該禁止在捷運上吃東西，連喝水也不行。\n男：禁止吃東西我同意，但是連喝水都禁止，對有些人來說太不合理了吧？像是老人或身體不舒服的人。\n女：可是如果開放喝水，就很難管理了，有人會說他喝的是飲料。\n男：那可以規定只能喝白開水，必要時再請站務人員處理。",
  "options": [
   {
    "key": "A",
    "text": "禁止吃東西"
   },
   {
    "key": "B",
    "text": "請站務人員處理"
   },
   {
    "key": "C",
    "text": "連喝水都禁止"
   },
   {
    "key": "D",
    "text": "只能喝白開水"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "禁止吃東西我同意，但是連喝水都禁止…太不合理了: đồng ý cấm ăn nhưng cấm cả uống nước thì vô lý.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-008",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Tranh luận",
  "questionText": "女生擔心開放喝水會有什麼問題？",
  "audioScript": "女：我覺得政府應該禁止在捷運上吃東西，連喝水也不行。\n男：禁止吃東西我同意，但是連喝水都禁止，對有些人來說太不合理了吧？像是老人或身體不舒服的人。\n女：可是如果開放喝水，就很難管理了，有人會說他喝的是飲料。\n男：那可以規定只能喝白開水，必要時再請站務人員處理。",
  "options": [
   {
    "key": "A",
    "text": "車廂會變髒"
   },
   {
    "key": "B",
    "text": "老人會不舒服"
   },
   {
    "key": "C",
    "text": "站務人員太累"
   },
   {
    "key": "D",
    "text": "很難管理"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "如果開放喝水，就很難管理了: nếu cho uống nước thì khó quản lý.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-009",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Y tế",
  "questionText": "病人什麼情況下可以下星期三出院？",
  "audioScript": "女：醫生，我父親開完刀以後，什麼時候可以出院？\n男：手術很順利，不過他年紀大了，恢復得比較慢。如果這幾天沒有發燒或感染的情況，大概下星期三就可以出院。\n女：出院以後需要注意什麼？\n男：三個月內不要提重物，每兩個星期回來複診一次。",
  "options": [
   {
    "key": "A",
    "text": "這幾天沒有發燒或感染"
   },
   {
    "key": "B",
    "text": "能自己走路"
   },
   {
    "key": "C",
    "text": "吃得下東西"
   },
   {
    "key": "D",
    "text": "手術再做一次"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "如果這幾天沒有發燒或感染的情況: nếu mấy ngày tới không sốt hay nhiễm trùng.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-010",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Y tế",
  "questionText": "出院以後，病人應該怎麼做？",
  "audioScript": "女：醫生，我父親開完刀以後，什麼時候可以出院？\n男：手術很順利，不過他年紀大了，恢復得比較慢。如果這幾天沒有發燒或感染的情況，大概下星期三就可以出院。\n女：出院以後需要注意什麼？\n男：三個月內不要提重物，每兩個星期回來複診一次。",
  "options": [
   {
    "key": "A",
    "text": "每個月住院一次"
   },
   {
    "key": "B",
    "text": "不提重物，定期回診"
   },
   {
    "key": "C",
    "text": "馬上回去上班"
   },
   {
    "key": "D",
    "text": "每天運動"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "三個月內不要提重物，每兩個星期回來複診一次.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-011",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Kinh tế",
  "questionText": "根據報導，年輕人遇到什麼困難？",
  "audioScript": "（廣播）近年來，臺灣的房價不斷上漲，許多年輕人即使工作十年，也存不夠買房的頭期款。專家指出，除了增加社會住宅以外，政府也應該檢討租屋市場的制度，保障租客的權益，讓租房子也能成為一種安心的選擇。",
  "options": [
   {
    "key": "A",
    "text": "找不到工作"
   },
   {
    "key": "B",
    "text": "不能租房子"
   },
   {
    "key": "C",
    "text": "存不夠買房的錢"
   },
   {
    "key": "D",
    "text": "房租太便宜"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "存不夠買房的頭期款: không dành dụm đủ tiền trả trước để mua nhà.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-012",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Kinh tế",
  "questionText": "專家建議政府怎麼做？",
  "audioScript": "（廣播）近年來，臺灣的房價不斷上漲，許多年輕人即使工作十年，也存不夠買房的頭期款。專家指出，除了增加社會住宅以外，政府也應該檢討租屋市場的制度，保障租客的權益，讓租房子也能成為一種安心的選擇。",
  "options": [
   {
    "key": "A",
    "text": "鼓勵大家買房子"
   },
   {
    "key": "B",
    "text": "減少社會住宅"
   },
   {
    "key": "C",
    "text": "改善租屋制度，保障租客"
   },
   {
    "key": "D",
    "text": "讓房價繼續上漲"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "檢討租屋市場的制度，保障租客的權益: xem lại chế độ thuê nhà, bảo vệ quyền người thuê.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-013",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Môi trường",
  "questionText": "社區的垃圾分類一開始為什麼效果不好？",
  "audioScript": "男：你們社區最近在推動垃圾分類，效果怎麼樣？\n女：一開始很多人抱怨太麻煩，回收量也沒增加多少。後來管委會規定，沒分類的垃圾就不收，大家才認真起來。現在每個月的垃圾量減少了將近一半。",
  "options": [
   {
    "key": "A",
    "text": "大家不知道規定"
   },
   {
    "key": "B",
    "text": "管委會不支持"
   },
   {
    "key": "C",
    "text": "很多人覺得太麻煩"
   },
   {
    "key": "D",
    "text": "沒有垃圾車"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "一開始很多人抱怨太麻煩: lúc đầu nhiều người than phiền phiền phức.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-014",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Môi trường",
  "questionText": "後來是什麼讓大家開始認真分類？",
  "audioScript": "男：你們社區最近在推動垃圾分類，效果怎麼樣？\n女：一開始很多人抱怨太麻煩，回收量也沒增加多少。後來管委會規定，沒分類的垃圾就不收，大家才認真起來。現在每個月的垃圾量減少了將近一半。",
  "options": [
   {
    "key": "A",
    "text": "給分類的人獎金"
   },
   {
    "key": "B",
    "text": "沒分類的垃圾就不收"
   },
   {
    "key": "C",
    "text": "社區開了說明會"
   },
   {
    "key": "D",
    "text": "垃圾費漲價"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "沒分類的垃圾就不收，大家才認真起來: rác không phân loại thì không thu, mọi người mới nghiêm túc.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-015",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Phỏng vấn",
  "questionText": "男生是怎麼成為專案負責人的？",
  "audioScript": "女：你在履歷上寫曾經帶領團隊完成一個大型專案，可以具體說明一下嗎？\n男：當時公司要在三個月內上線一個新的訂購系統，原本的負責人離職了，我臨時接手。我先把工作重新分配，每週跟客戶確認進度，最後提前一個星期完成。\n女：過程中遇到最大的困難是什麼？\n男：是團隊士氣。大家一開始都覺得不可能完成。",
  "options": [
   {
    "key": "A",
    "text": "他自己申請的"
   },
   {
    "key": "B",
    "text": "原來的負責人離職，他臨時接手"
   },
   {
    "key": "C",
    "text": "客戶指定他"
   },
   {
    "key": "D",
    "text": "他是公司的老闆"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "原本的負責人離職了，我臨時接手: người phụ trách cũ nghỉ việc, anh tạm thời tiếp quản.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-016",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Phỏng vấn",
  "questionText": "男生認為最大的困難是什麼？",
  "audioScript": "女：你在履歷上寫曾經帶領團隊完成一個大型專案，可以具體說明一下嗎？\n男：當時公司要在三個月內上線一個新的訂購系統，原本的負責人離職了，我臨時接手。我先把工作重新分配，每週跟客戶確認進度，最後提前一個星期完成。\n女：過程中遇到最大的困難是什麼？\n男：是團隊士氣。大家一開始都覺得不可能完成。",
  "options": [
   {
    "key": "A",
    "text": "時間不夠"
   },
   {
    "key": "B",
    "text": "客戶要求太多"
   },
   {
    "key": "C",
    "text": "錢不夠"
   },
   {
    "key": "D",
    "text": "團隊士氣不高"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "是團隊士氣。大家一開始都覺得不可能完成: tinh thần đội nhóm.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-017",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Văn hóa",
  "questionText": "講者認為過去的廟有什麼功能？",
  "audioScript": "（講座）各位好，今天要跟大家談的是臺灣的廟宇文化。很多人以為廟只是拜拜的地方，其實在過去，廟也是社區的中心，大家在這裡討論公共事務、解決糾紛，甚至舉辦教育活動。所以要了解一個地方的歷史，從當地的廟開始是一個很好的方法。",
  "options": [
   {
    "key": "A",
    "text": "商店"
   },
   {
    "key": "B",
    "text": "觀光景點"
   },
   {
    "key": "C",
    "text": "只是拜拜的地方"
   },
   {
    "key": "D",
    "text": "社區的中心"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "廟也是社區的中心: miếu còn là trung tâm cộng đồng.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-018",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Văn hóa",
  "questionText": "講者建議怎麼了解一個地方的歷史？",
  "audioScript": "（講座）各位好，今天要跟大家談的是臺灣的廟宇文化。很多人以為廟只是拜拜的地方，其實在過去，廟也是社區的中心，大家在這裡討論公共事務、解決糾紛，甚至舉辦教育活動。所以要了解一個地方的歷史，從當地的廟開始是一個很好的方法。",
  "options": [
   {
    "key": "A",
    "text": "從當地的廟開始"
   },
   {
    "key": "B",
    "text": "看歷史書"
   },
   {
    "key": "C",
    "text": "去博物館"
   },
   {
    "key": "D",
    "text": "問老人"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "從當地的廟開始是一個很好的方法.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-019",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Dịch vụ",
  "questionText": "男生為什麼認為不應該付這筆費用？",
  "audioScript": "男：您好，我上個月的帳單多扣了一筆三千元的費用，可是我並沒有使用那項服務。\n女：先生，我幫您查一下……這筆是國際漫遊費，系統顯示您的手機在十號到十二號之間在越南使用網路。\n男：那幾天我確實在越南，但是我出國前已經打電話關掉漫遊了。\n女：了解，我會幫您申請調查，如果確認是我們的疏失，費用會在下期帳單退還。",
  "options": [
   {
    "key": "A",
    "text": "他沒有去越南"
   },
   {
    "key": "B",
    "text": "出國前已經關掉漫遊"
   },
   {
    "key": "C",
    "text": "他沒有用手機"
   },
   {
    "key": "D",
    "text": "他已經付過了"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "我出國前已經打電話關掉漫遊了: trước khi đi đã gọi tắt chuyển vùng.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-020",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Dịch vụ",
  "questionText": "如果是公司的錯，會怎麼處理？",
  "audioScript": "男：您好，我上個月的帳單多扣了一筆三千元的費用，可是我並沒有使用那項服務。\n女：先生，我幫您查一下……這筆是國際漫遊費，系統顯示您的手機在十號到十二號之間在越南使用網路。\n男：那幾天我確實在越南，但是我出國前已經打電話關掉漫遊了。\n女：了解，我會幫您申請調查，如果確認是我們的疏失，費用會在下期帳單退還。",
  "options": [
   {
    "key": "A",
    "text": "送一個月免費"
   },
   {
    "key": "B",
    "text": "不會退"
   },
   {
    "key": "C",
    "text": "下期帳單退還"
   },
   {
    "key": "D",
    "text": "馬上退現金"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "費用會在下期帳單退還: hoàn vào hóa đơn kỳ sau.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-021",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Giáo dục",
  "questionText": "男生為什麼讓孩子在家自學？",
  "audioScript": "女：聽說你決定讓孩子在家自學？\n男：對，他在學校一直跟不上進度，壓力很大，晚上都睡不好。我們討論了很久，決定先讓他在家學一年，按照他自己的速度。\n女：可是這樣他會不會少了跟同學相處的機會？\n男：這點我們也考慮過，所以每個星期會讓他參加兩次社區的團體活動。",
  "options": [
   {
    "key": "A",
    "text": "學校太遠"
   },
   {
    "key": "B",
    "text": "學費太貴"
   },
   {
    "key": "C",
    "text": "孩子在學校壓力太大"
   },
   {
    "key": "D",
    "text": "孩子不喜歡同學"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "在學校一直跟不上進度，壓力很大: theo không kịp, áp lực lớn.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-022",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Giáo dục",
  "questionText": "為了讓孩子有和別人相處的機會，他們怎麼做？",
  "audioScript": "女：聽說你決定讓孩子在家自學？\n男：對，他在學校一直跟不上進度，壓力很大，晚上都睡不好。我們討論了很久，決定先讓他在家學一年，按照他自己的速度。\n女：可是這樣他會不會少了跟同學相處的機會？\n男：這點我們也考慮過，所以每個星期會讓他參加兩次社區的團體活動。",
  "options": [
   {
    "key": "A",
    "text": "每天回學校一次"
   },
   {
    "key": "B",
    "text": "讓他去補習班"
   },
   {
    "key": "C",
    "text": "請同學來家裡"
   },
   {
    "key": "D",
    "text": "每週參加兩次團體活動"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "每個星期會讓他參加兩次社區的團體活動.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-023",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Khoa học",
  "questionText": "根據研究，睡眠不足有什麼影響？",
  "audioScript": "（廣播）一項最新研究發現，每天睡眠少於六小時的人，感冒的機率比睡七小時以上的人高出四倍。研究人員認為，睡眠不足會降低免疫力。不過他們也強調，睡太多也不一定比較好，最重要的是規律。",
  "options": [
   {
    "key": "A",
    "text": "容易感冒"
   },
   {
    "key": "B",
    "text": "容易變胖"
   },
   {
    "key": "C",
    "text": "記憶力變好"
   },
   {
    "key": "D",
    "text": "精神比較好"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "感冒的機率…高出四倍: khả năng bị cảm cao gấp 4 lần.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-024",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Khoa học",
  "questionText": "研究人員認為最重要的是什麼？",
  "audioScript": "（廣播）一項最新研究發現，每天睡眠少於六小時的人，感冒的機率比睡七小時以上的人高出四倍。研究人員認為，睡眠不足會降低免疫力。不過他們也強調，睡太多也不一定比較好，最重要的是規律。",
  "options": [
   {
    "key": "A",
    "text": "每天睡六小時"
   },
   {
    "key": "B",
    "text": "睡眠要規律"
   },
   {
    "key": "C",
    "text": "睡得越多越好"
   },
   {
    "key": "D",
    "text": "不要感冒"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "最重要的是規律: quan trọng nhất là đều đặn.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-025",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Kinh doanh",
  "questionText": "女生認為生意不好的原因是什麼？",
  "audioScript": "男：我們的手搖飲料店開了一年，生意一直不太好，你覺得問題在哪裡？\n女：我觀察了一下，你們的飲料品質不錯，但是附近有五家類似的店，你們沒有什麼特色。\n男：那你建議怎麼做？\n女：可以試試用在地的水果做季節限定的飲料，再搭配環保杯的優惠，做出區隔。",
  "options": [
   {
    "key": "A",
    "text": "地點太偏僻"
   },
   {
    "key": "B",
    "text": "品質不好"
   },
   {
    "key": "C",
    "text": "價錢太貴"
   },
   {
    "key": "D",
    "text": "沒有特色"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "附近有五家類似的店，你們沒有什麼特色: nhiều quán giống nhau, quán anh không có nét riêng.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-026",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Kinh doanh",
  "questionText": "女生的建議是什麼？",
  "audioScript": "男：我們的手搖飲料店開了一年，生意一直不太好，你覺得問題在哪裡？\n女：我觀察了一下，你們的飲料品質不錯，但是附近有五家類似的店，你們沒有什麼特色。\n男：那你建議怎麼做？\n女：可以試試用在地的水果做季節限定的飲料，再搭配環保杯的優惠，做出區隔。",
  "options": [
   {
    "key": "A",
    "text": "多開幾家分店"
   },
   {
    "key": "B",
    "text": "搬到別的地方"
   },
   {
    "key": "C",
    "text": "降低價錢"
   },
   {
    "key": "D",
    "text": "用在地水果做季節限定飲料"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "用在地的水果做季節限定的飲料: dùng trái cây địa phương làm đồ uống theo mùa.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-027",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "男生認為外籍看護有什麼問題？",
  "audioScript": "女：你覺得外籍看護在臺灣的工作條件怎麼樣？\n男：老實說還有很大的改善空間。很多看護一天二十四小時都要待在雇主家，幾乎沒有休假，可是她們不受勞基法保障。\n女：那有什麼辦法嗎？\n男：最近有團體在推動《家事勞工保障法》，希望至少能保障她們每個星期休息一天。",
  "options": [
   {
    "key": "A",
    "text": "工作太輕鬆"
   },
   {
    "key": "B",
    "text": "不會說中文"
   },
   {
    "key": "C",
    "text": "薪水太高"
   },
   {
    "key": "D",
    "text": "幾乎沒有休假"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "幾乎沒有休假，可是她們不受勞基法保障: hầu như không có ngày nghỉ, không được Luật Lao động bảo vệ.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-028",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "推動新法的團體希望做到什麼？",
  "audioScript": "女：你覺得外籍看護在臺灣的工作條件怎麼樣？\n男：老實說還有很大的改善空間。很多看護一天二十四小時都要待在雇主家，幾乎沒有休假，可是她們不受勞基法保障。\n女：那有什麼辦法嗎？\n男：最近有團體在推動《家事勞工保障法》，希望至少能保障她們每個星期休息一天。",
  "options": [
   {
    "key": "A",
    "text": "讓看護住在外面"
   },
   {
    "key": "B",
    "text": "提高薪水一倍"
   },
   {
    "key": "C",
    "text": "讓看護不用工作"
   },
   {
    "key": "D",
    "text": "每週至少休息一天"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "至少能保障她們每個星期休息一天.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-029",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Du lịch",
  "questionText": "女生為什麼提到颱風？",
  "audioScript": "男：我們公司今年的員工旅遊，你覺得去澎湖還是去金門好？\n女：澎湖夏天的海很漂亮，但是六月常有颱風，班機容易取消。金門比較穩定，而且有很多戰地歷史可以參觀。\n男：大部分同事都想玩水上活動耶。\n女：那就選澎湖，不過要記得買旅遊不便險，以防萬一。",
  "options": [
   {
    "key": "A",
    "text": "颱風季節機票比較便宜"
   },
   {
    "key": "B",
    "text": "澎湖的班機可能會取消"
   },
   {
    "key": "C",
    "text": "颱風天比較涼快"
   },
   {
    "key": "D",
    "text": "金門常有颱風"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "六月常有颱風，班機容易取消: tháng Sáu hay có bão, dễ hủy chuyến bay.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-list-030",
  "band": "B",
  "level": 4,
  "skill": "listening",
  "questionType": "dialogue",
  "difficulty": "hard",
  "topic": "Du lịch",
  "questionText": "最後為什麼選擇澎湖？",
  "audioScript": "男：我們公司今年的員工旅遊，你覺得去澎湖還是去金門好？\n女：澎湖夏天的海很漂亮，但是六月常有颱風，班機容易取消。金門比較穩定，而且有很多戰地歷史可以參觀。\n男：大部分同事都想玩水上活動耶。\n女：那就選澎湖，不過要記得買旅遊不便險，以防萬一。",
  "options": [
   {
    "key": "A",
    "text": "澎湖沒有颱風"
   },
   {
    "key": "B",
    "text": "澎湖比較便宜"
   },
   {
    "key": "C",
    "text": "金門太遠了"
   },
   {
    "key": "D",
    "text": "同事想玩水上活動"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "大部分同事都想玩水上活動 → 那就選澎湖.",
  "tags": [
   "hdhanzi",
   "level4",
   "listening"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-001",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Bài báo",
  "questionText": "根據文章，遠距工作帶來什麼新問題？",
  "passage": "隨著遠距工作越來越普遍，許多上班族選擇搬離大城市，到房租較低、環境較好的地方生活。然而，這股趨勢也帶來新的問題：當地房價因此上漲，原本的居民反而負擔不起。有學者建議，地方政府在吸引新居民的同時，也應該兼顧在地人的居住權益。",
  "options": [
   {
    "key": "A",
    "text": "當地房價上漲"
   },
   {
    "key": "B",
    "text": "交通變得更方便"
   },
   {
    "key": "C",
    "text": "大城市人口增加"
   },
   {
    "key": "D",
    "text": "上班族收入減少"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "當地房價因此上漲，原本的居民反而負擔不起: giá nhà địa phương tăng, cư dân cũ lại không kham nổi.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-002",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Bài báo",
  "questionText": "學者的看法是什麼？",
  "passage": "隨著遠距工作越來越普遍，許多上班族選擇搬離大城市，到房租較低、環境較好的地方生活。然而，這股趨勢也帶來新的問題：當地房價因此上漲，原本的居民反而負擔不起。有學者建議，地方政府在吸引新居民的同時，也應該兼顧在地人的居住權益。",
  "options": [
   {
    "key": "A",
    "text": "要同時照顧在地人的權益"
   },
   {
    "key": "B",
    "text": "不應該吸引新居民"
   },
   {
    "key": "C",
    "text": "應該禁止遠距工作"
   },
   {
    "key": "D",
    "text": "大城市應該降房租"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "兼顧在地人的居住權益: đồng thời quan tâm quyền lợi nhà ở của người địa phương.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-003",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Quy định",
  "questionText": "外籍生在學期中最多每週可以工作多久？",
  "passage": "【外籍生打工規定】持學生簽證的外籍生須先向勞動部申請工作許可，取得許可後才能打工。學期中每週工作時數不得超過二十小時，寒暑假期間則不受限制。違反規定者，將處新臺幣三萬元以上罰款，情節嚴重者可能被要求出境。",
  "options": [
   {
    "key": "A",
    "text": "不受限制"
   },
   {
    "key": "B",
    "text": "三十小時"
   },
   {
    "key": "C",
    "text": "二十小時"
   },
   {
    "key": "D",
    "text": "十小時"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "學期中每週工作時數不得超過二十小時.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-004",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Quy định",
  "questionText": "根據規定，下面哪一個是對的？",
  "passage": "【外籍生打工規定】持學生簽證的外籍生須先向勞動部申請工作許可，取得許可後才能打工。學期中每週工作時數不得超過二十小時，寒暑假期間則不受限制。違反規定者，將處新臺幣三萬元以上罰款，情節嚴重者可能被要求出境。",
  "options": [
   {
    "key": "A",
    "text": "寒假每週最多二十小時"
   },
   {
    "key": "B",
    "text": "要先拿到工作許可才能打工"
   },
   {
    "key": "C",
    "text": "打工不需要申請"
   },
   {
    "key": "D",
    "text": "違反規定只會被警告"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "取得許可後才能打工: có giấy phép rồi mới được làm thêm.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-005",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Bình luận",
  "questionText": "作者的主要觀點是什麼？",
  "passage": "有人認為，孩子應該從小學習多種才藝，才不會輸在起跑點上。但我認為，與其把孩子的時間排得滿滿的，不如讓他們有機會發現自己真正的興趣。被逼著學的東西，往往一長大就放棄了；而自己喜歡的事，才能堅持下去。",
  "options": [
   {
    "key": "A",
    "text": "父母應該替孩子做決定"
   },
   {
    "key": "B",
    "text": "孩子應該學很多才藝"
   },
   {
    "key": "C",
    "text": "應該讓孩子找到自己的興趣"
   },
   {
    "key": "D",
    "text": "孩子不需要學習"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "與其…不如讓他們有機會發現自己真正的興趣: thay vì xếp kín lịch, nên để trẻ khám phá sở thích thật.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-006",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Bình luận",
  "questionText": "作者認為被逼著學的東西會怎麼樣？",
  "passage": "有人認為，孩子應該從小學習多種才藝，才不會輸在起跑點上。但我認為，與其把孩子的時間排得滿滿的，不如讓他們有機會發現自己真正的興趣。被逼著學的東西，往往一長大就放棄了；而自己喜歡的事，才能堅持下去。",
  "options": [
   {
    "key": "A",
    "text": "會變成興趣"
   },
   {
    "key": "B",
    "text": "可以學得很好"
   },
   {
    "key": "C",
    "text": "長大以後常常會放棄"
   },
   {
    "key": "D",
    "text": "對工作很有幫助"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "被逼著學的東西，往往一長大就放棄了.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-007",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Hợp đồng",
  "questionText": "如果房客想提早搬走，應該怎麼做？",
  "passage": "【租賃契約摘錄】第五條：租期為一年，自民國一一五年三月一日起至一一六年二月二十八日止。第六條：承租人應於每月五日前繳納租金。第八條：租期屆滿前，任何一方若要提前終止契約，須於一個月前通知對方，並賠償一個月租金。",
  "options": [
   {
    "key": "A",
    "text": "賠償兩個月租金"
   },
   {
    "key": "B",
    "text": "一個月前通知並賠一個月租金"
   },
   {
    "key": "C",
    "text": "不用通知，直接搬走"
   },
   {
    "key": "D",
    "text": "三個月前通知"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "須於一個月前通知對方，並賠償一個月租金.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-008",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Hợp đồng",
  "questionText": "房租應該在什麼時候繳？",
  "passage": "【租賃契約摘錄】第五條：租期為一年，自民國一一五年三月一日起至一一六年二月二十八日止。第六條：承租人應於每月五日前繳納租金。第八條：租期屆滿前，任何一方若要提前終止契約，須於一個月前通知對方，並賠償一個月租金。",
  "options": [
   {
    "key": "A",
    "text": "每個月月底"
   },
   {
    "key": "B",
    "text": "每三個月一次"
   },
   {
    "key": "C",
    "text": "每個月五號以前"
   },
   {
    "key": "D",
    "text": "每個月一號"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "應於每月五日前繳納租金: nộp trước ngày 5 hằng tháng.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-009",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Báo cáo",
  "questionText": "移工最常反映的問題是什麼？",
  "passage": "根據勞動部的報告，在臺的外籍移工人數已經超過七十五萬人，其中製造業約佔六成，照護業約佔三成。報告也指出，移工最常反映的問題是語言溝通困難，其次是工作時間過長。勞動部表示，未來將增加免費的華語課程，並加強勞動檢查。",
  "options": [
   {
    "key": "A",
    "text": "語言溝通困難"
   },
   {
    "key": "B",
    "text": "住宿環境不好"
   },
   {
    "key": "C",
    "text": "工作時間過長"
   },
   {
    "key": "D",
    "text": "薪水太低"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "最常反映的問題是語言溝通困難，其次是工作時間過長.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-010",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Báo cáo",
  "questionText": "根據報告，哪一個行業的移工最多？",
  "passage": "根據勞動部的報告，在臺的外籍移工人數已經超過七十五萬人，其中製造業約佔六成，照護業約佔三成。報告也指出，移工最常反映的問題是語言溝通困難，其次是工作時間過長。勞動部表示，未來將增加免費的華語課程，並加強勞動檢查。",
  "options": [
   {
    "key": "A",
    "text": "製造業"
   },
   {
    "key": "B",
    "text": "照護業"
   },
   {
    "key": "C",
    "text": "農業"
   },
   {
    "key": "D",
    "text": "漁業"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "製造業約佔六成: sản xuất chiếm khoảng 60%.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-011",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thư",
  "questionText": "洗衣機為什麼會有噪音？",
  "passage": "張先生您好：感謝您對本公司產品的支持。關於您反映的洗衣機噪音問題，我們已經請技術人員確認，確實是零件安裝不當所造成的。由於產品還在保固期內，我們將免費為您更換零件。另外，為了表達歉意，隨信附上五百元的購物禮券。客服部 敬上",
  "options": [
   {
    "key": "A",
    "text": "電壓不穩"
   },
   {
    "key": "B",
    "text": "張先生使用不當"
   },
   {
    "key": "C",
    "text": "洗衣機太舊了"
   },
   {
    "key": "D",
    "text": "零件安裝不當"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "確實是零件安裝不當所造成的: do lắp linh kiện không đúng.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-012",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thư",
  "questionText": "公司為什麼可以免費更換零件？",
  "passage": "張先生您好：感謝您對本公司產品的支持。關於您反映的洗衣機噪音問題，我們已經請技術人員確認，確實是零件安裝不當所造成的。由於產品還在保固期內，我們將免費為您更換零件。另外，為了表達歉意，隨信附上五百元的購物禮券。客服部 敬上",
  "options": [
   {
    "key": "A",
    "text": "張先生是老客戶"
   },
   {
    "key": "B",
    "text": "產品還在保固期內"
   },
   {
    "key": "C",
    "text": "張先生付了錢"
   },
   {
    "key": "D",
    "text": "零件很便宜"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "由於產品還在保固期內: vì sản phẩm còn trong thời hạn bảo hành.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-013",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Tiểu luận",
  "questionText": "作者為什麼提到「緣分」？",
  "passage": "語言不只是溝通的工具，也承載著一個民族的思考方式。例如中文裡有「緣分」這個詞，很難找到完全對應的外語翻譯。學習一種語言，其實也是在學習用另一種角度看世界。因此，語言學習者若只背單字和文法，而忽略了文化，就很難真正掌握這種語言。",
  "options": [
   {
    "key": "A",
    "text": "說明要多背單字"
   },
   {
    "key": "B",
    "text": "說明中文很簡單"
   },
   {
    "key": "C",
    "text": "說明翻譯很容易"
   },
   {
    "key": "D",
    "text": "說明有些詞很難翻譯，反映文化"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "很難找到完全對應的外語翻譯: ví dụ cho việc ngôn ngữ mang cách nghĩ của dân tộc.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-014",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Tiểu luận",
  "questionText": "作者認為學語言應該注意什麼？",
  "passage": "語言不只是溝通的工具，也承載著一個民族的思考方式。例如中文裡有「緣分」這個詞，很難找到完全對應的外語翻譯。學習一種語言，其實也是在學習用另一種角度看世界。因此，語言學習者若只背單字和文法，而忽略了文化，就很難真正掌握這種語言。",
  "options": [
   {
    "key": "A",
    "text": "只要背單字"
   },
   {
    "key": "B",
    "text": "文法最重要"
   },
   {
    "key": "C",
    "text": "多看電影就好"
   },
   {
    "key": "D",
    "text": "不能忽略文化"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "若只背單字和文法，而忽略了文化，就很難真正掌握.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-015",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thông báo",
  "questionText": "如果需要加班用冷氣，應該怎麼做？",
  "passage": "【公司公告】為響應節能減碳，自下月起，辦公室冷氣溫度統一設定在二十六度，每天下午六點自動關閉。需要加班的同仁，請事先向部門主管申請，經核准後由總務處開啟加班區域的冷氣。",
  "options": [
   {
    "key": "A",
    "text": "自己打開冷氣"
   },
   {
    "key": "B",
    "text": "先向主管申請"
   },
   {
    "key": "C",
    "text": "不能用冷氣"
   },
   {
    "key": "D",
    "text": "打電話給總務處"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "請事先向部門主管申請，經核准後由總務處開啟.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-016",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thông báo",
  "questionText": "公司為什麼要這樣規定？",
  "passage": "【公司公告】為響應節能減碳，自下月起，辦公室冷氣溫度統一設定在二十六度，每天下午六點自動關閉。需要加班的同仁，請事先向部門主管申請，經核准後由總務處開啟加班區域的冷氣。",
  "options": [
   {
    "key": "A",
    "text": "電費漲價"
   },
   {
    "key": "B",
    "text": "冷氣壞了"
   },
   {
    "key": "C",
    "text": "員工覺得太冷"
   },
   {
    "key": "D",
    "text": "為了節能減碳"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "為響應節能減碳: hưởng ứng tiết kiệm năng lượng, giảm carbon.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-017",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Phỏng vấn báo",
  "questionText": "老闆一開始遇到什麼問題？",
  "passage": "記者問這位在臺開了十年越南餐廳的老闆，成功的祕訣是什麼。她笑著說：「一開始我堅持做家鄉的味道，可是很多臺灣客人覺得太酸太辣。後來我保留了傳統的做法，只在調味上做一點調整。現在不但臺灣客人喜歡，連越南同鄉也說吃得到家的感覺。」",
  "options": [
   {
    "key": "A",
    "text": "沒有越南客人"
   },
   {
    "key": "B",
    "text": "材料太貴"
   },
   {
    "key": "C",
    "text": "臺灣客人覺得味道太重"
   },
   {
    "key": "D",
    "text": "找不到員工"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "很多臺灣客人覺得太酸太辣: khách Đài thấy chua cay quá.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-018",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Phỏng vấn báo",
  "questionText": "老闆後來怎麼調整？",
  "passage": "記者問這位在臺開了十年越南餐廳的老闆，成功的祕訣是什麼。她笑著說：「一開始我堅持做家鄉的味道，可是很多臺灣客人覺得太酸太辣。後來我保留了傳統的做法，只在調味上做一點調整。現在不但臺灣客人喜歡，連越南同鄉也說吃得到家的感覺。」",
  "options": [
   {
    "key": "A",
    "text": "只賣越南客人"
   },
   {
    "key": "B",
    "text": "換了新的廚師"
   },
   {
    "key": "C",
    "text": "全部改成臺灣口味"
   },
   {
    "key": "D",
    "text": "保留傳統做法，只調整調味"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "保留了傳統的做法，只在調味上做一點調整.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-019",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Khoa học",
  "questionText": "研究對「喝咖啡會脫水」的說法有什麼結論？",
  "passage": "許多人以為喝咖啡會脫水，但最新的研究顯示，適量喝咖啡並不會造成身體缺水，因為咖啡本身也含有大量水分。不過研究人員提醒，咖啡因會影響睡眠，最好在下午兩點以後就不要再喝，而孕婦每天的攝取量也應該控制在兩百毫克以內。",
  "options": [
   {
    "key": "A",
    "text": "喝咖啡一定會脫水"
   },
   {
    "key": "B",
    "text": "只有孕婦會脫水"
   },
   {
    "key": "C",
    "text": "咖啡沒有水分"
   },
   {
    "key": "D",
    "text": "適量喝不會造成缺水"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "適量喝咖啡並不會造成身體缺水.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-020",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Khoa học",
  "questionText": "研究人員建議什麼時候以後不要喝咖啡？",
  "passage": "許多人以為喝咖啡會脫水，但最新的研究顯示，適量喝咖啡並不會造成身體缺水，因為咖啡本身也含有大量水分。不過研究人員提醒，咖啡因會影響睡眠，最好在下午兩點以後就不要再喝，而孕婦每天的攝取量也應該控制在兩百毫克以內。",
  "options": [
   {
    "key": "A",
    "text": "中午十二點"
   },
   {
    "key": "B",
    "text": "下午兩點"
   },
   {
    "key": "C",
    "text": "晚上八點"
   },
   {
    "key": "D",
    "text": "早上十點"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "最好在下午兩點以後就不要再喝.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-021",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Hướng dẫn",
  "questionText": "下面哪一個不是申請永久居留的條件？",
  "passage": "【永久居留申請條件】外國人在臺灣合法連續居留五年，且每年居住超過一百八十三天，並有相當財產或技能足以自立者，可申請永久居留。申請人須無犯罪紀錄，並提出健康檢查合格證明。",
  "options": [
   {
    "key": "A",
    "text": "健康檢查合格"
   },
   {
    "key": "B",
    "text": "連續居留五年"
   },
   {
    "key": "C",
    "text": "會說流利的中文"
   },
   {
    "key": "D",
    "text": "沒有犯罪紀錄"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "Văn bản không nhắc đến yêu cầu nói tiếng Trung lưu loát.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-022",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Hướng dẫn",
  "questionText": "申請人每年至少要在臺灣住多久？",
  "passage": "【永久居留申請條件】外國人在臺灣合法連續居留五年，且每年居住超過一百八十三天，並有相當財產或技能足以自立者，可申請永久居留。申請人須無犯罪紀錄，並提出健康檢查合格證明。",
  "options": [
   {
    "key": "A",
    "text": "五年"
   },
   {
    "key": "B",
    "text": "超過一百八十三天"
   },
   {
    "key": "C",
    "text": "一整年"
   },
   {
    "key": "D",
    "text": "三個月"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "每年居住超過一百八十三天.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-023",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Bài báo",
  "questionText": "下面哪一個不是夜市面臨困難的原因？",
  "passage": "臺灣的夜市一直是吸引觀光客的重要景點。不過近年來，有些夜市因為攤商老化、年輕人不願接手，加上租金上漲，面臨經營困難。為了吸引年輕世代，部分夜市開始引進行動支付、舉辦主題活動，甚至邀請網紅來宣傳，希望能重新找回人氣。",
  "options": [
   {
    "key": "A",
    "text": "租金上漲"
   },
   {
    "key": "B",
    "text": "觀光客太多"
   },
   {
    "key": "C",
    "text": "攤商老化"
   },
   {
    "key": "D",
    "text": "年輕人不願接手"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "Nguyên nhân: 攤商老化、年輕人不願接手、租金上漲; không nói khách du lịch quá đông.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-024",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Bài báo",
  "questionText": "夜市做了哪些改變來吸引年輕人？",
  "passage": "臺灣的夜市一直是吸引觀光客的重要景點。不過近年來，有些夜市因為攤商老化、年輕人不願接手，加上租金上漲，面臨經營困難。為了吸引年輕世代，部分夜市開始引進行動支付、舉辦主題活動，甚至邀請網紅來宣傳，希望能重新找回人氣。",
  "options": [
   {
    "key": "A",
    "text": "降低食物價格"
   },
   {
    "key": "B",
    "text": "引進行動支付、邀請網紅"
   },
   {
    "key": "C",
    "text": "只賣外國食物"
   },
   {
    "key": "D",
    "text": "延長營業時間到早上"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "引進行動支付、舉辦主題活動，甚至邀請網紅來宣傳.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-025",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thư phản hồi",
  "questionText": "范明德對那篇文章有什麼看法？",
  "passage": "編輯先生：貴報上週刊登的〈外籍學生打工亂象〉一文，我認為有失公平。文中只提到少數違規的例子，卻沒有說明大多數外籍學生都是依法打工、認真讀書。這樣的報導容易讓讀者對外籍學生產生偏見。希望貴報未來能更全面地呈現事實。讀者 范明德",
  "options": [
   {
    "key": "A",
    "text": "外籍學生都不應該打工"
   },
   {
    "key": "B",
    "text": "應該多寫違規的例子"
   },
   {
    "key": "C",
    "text": "寫得很好"
   },
   {
    "key": "D",
    "text": "不夠公平，容易造成偏見"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "有失公平…容易讓讀者對外籍學生產生偏見.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-026",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thư phản hồi",
  "questionText": "范明德希望報社以後怎麼做？",
  "passage": "編輯先生：貴報上週刊登的〈外籍學生打工亂象〉一文，我認為有失公平。文中只提到少數違規的例子，卻沒有說明大多數外籍學生都是依法打工、認真讀書。這樣的報導容易讓讀者對外籍學生產生偏見。希望貴報未來能更全面地呈現事實。讀者 范明德",
  "options": [
   {
    "key": "A",
    "text": "不再報導外籍學生"
   },
   {
    "key": "B",
    "text": "更全面地報導事實"
   },
   {
    "key": "C",
    "text": "向他道歉"
   },
   {
    "key": "D",
    "text": "刊登他的照片"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "希望貴報未來能更全面地呈現事實.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-027",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Quảng cáo",
  "questionText": "購買課程以後，什麼情況可以全額退費？",
  "passage": "【線上華語課程】一對一真人教學，時間彈性，可隨時預約。首次體驗課免費，購買二十堂以上享八五折優惠。本月報名再送TOCFL模擬考一次。※課程購買後三十天內未上課可全額退費，已上課者按比例退費。",
  "options": [
   {
    "key": "A",
    "text": "購買二十堂以上"
   },
   {
    "key": "B",
    "text": "上過一堂課"
   },
   {
    "key": "C",
    "text": "三十天內還沒上課"
   },
   {
    "key": "D",
    "text": "考試沒有通過"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "課程購買後三十天內未上課可全額退費.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-028",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Quảng cáo",
  "questionText": "本月報名有什麼特別的優惠？",
  "passage": "【線上華語課程】一對一真人教學，時間彈性，可隨時預約。首次體驗課免費，購買二十堂以上享八五折優惠。本月報名再送TOCFL模擬考一次。※課程購買後三十天內未上課可全額退費，已上課者按比例退費。",
  "options": [
   {
    "key": "A",
    "text": "送一次TOCFL模擬考"
   },
   {
    "key": "B",
    "text": "送一本課本"
   },
   {
    "key": "C",
    "text": "打五折"
   },
   {
    "key": "D",
    "text": "全部課程免費"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "本月報名再送TOCFL模擬考一次.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-029",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thông báo",
  "questionText": "健保保費為什麼要調整？",
  "passage": "【健保費調整說明】自明年一月起，全民健保的保費費率將由百分之五點一七調整為百分之五點三。衛福部表示，這次調整是因為人口老化，醫療支出逐年增加。不過，低收入戶及中低收入戶的保費將繼續由政府全額或部分補助，不受這次調整影響。",
  "options": [
   {
    "key": "A",
    "text": "政府沒有錢"
   },
   {
    "key": "B",
    "text": "醫院要蓋新大樓"
   },
   {
    "key": "C",
    "text": "看病的人變少"
   },
   {
    "key": "D",
    "text": "人口老化，醫療支出增加"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "因為人口老化，醫療支出逐年增加.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-read-030",
  "band": "B",
  "level": 4,
  "skill": "reading",
  "questionType": "reading_comprehension",
  "difficulty": "hard",
  "topic": "Thông báo",
  "questionText": "哪些人不受這次調整影響？",
  "passage": "【健保費調整說明】自明年一月起，全民健保的保費費率將由百分之五點一七調整為百分之五點三。衛福部表示，這次調整是因為人口老化，醫療支出逐年增加。不過，低收入戶及中低收入戶的保費將繼續由政府全額或部分補助，不受這次調整影響。",
  "options": [
   {
    "key": "A",
    "text": "學生"
   },
   {
    "key": "B",
    "text": "低收入戶和中低收入戶"
   },
   {
    "key": "C",
    "text": "所有外國人"
   },
   {
    "key": "D",
    "text": "老年人"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "低收入戶及中低收入戶…不受這次調整影響.",
  "tags": [
   "hdhanzi",
   "level4",
   "reading"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-001",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "這項政策引起了很大的___，支持和反對的人各有理由。",
  "options": [
   {
    "key": "A",
    "text": "戰爭"
   },
   {
    "key": "B",
    "text": "爭取"
   },
   {
    "key": "C",
    "text": "競爭"
   },
   {
    "key": "D",
    "text": "爭議"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "爭議: tranh cãi.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-002",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Kinh tế",
  "questionText": "受到國際油價上漲的___，國內物價也跟著提高。",
  "options": [
   {
    "key": "A",
    "text": "影響"
   },
   {
    "key": "B",
    "text": "形象"
   },
   {
    "key": "C",
    "text": "現象"
   },
   {
    "key": "D",
    "text": "印象"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "受到……的影響: chịu ảnh hưởng.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-003",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Công việc",
  "questionText": "他做事非常___，從來不會遲交報告。",
  "options": [
   {
    "key": "A",
    "text": "負責"
   },
   {
    "key": "B",
    "text": "付出"
   },
   {
    "key": "C",
    "text": "責備"
   },
   {
    "key": "D",
    "text": "負擔"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "負責: có trách nhiệm.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-004",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Học thuật",
  "questionText": "這篇論文的___很新，但是資料還不夠完整。",
  "options": [
   {
    "key": "A",
    "text": "缺點"
   },
   {
    "key": "B",
    "text": "地點"
   },
   {
    "key": "C",
    "text": "景點"
   },
   {
    "key": "D",
    "text": "觀點"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "觀點: quan điểm. (Câu nói quan điểm mới nhưng dữ liệu chưa đủ.)",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-005",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Môi trường",
  "questionText": "為了減少___，政府鼓勵大家搭乘大眾運輸工具。",
  "options": [
   {
    "key": "A",
    "text": "汙點"
   },
   {
    "key": "B",
    "text": "感染"
   },
   {
    "key": "C",
    "text": "污染"
   },
   {
    "key": "D",
    "text": "傳染"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "污染: ô nhiễm.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-006",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "老年人口越來越多，長期照顧的___也越來越大。",
  "options": [
   {
    "key": "A",
    "text": "追求"
   },
   {
    "key": "B",
    "text": "需求"
   },
   {
    "key": "C",
    "text": "請求"
   },
   {
    "key": "D",
    "text": "尋求"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "需求: nhu cầu.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-007",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Pháp luật",
  "questionText": "根據法律___，未滿十八歲的人不能買酒。",
  "options": [
   {
    "key": "A",
    "text": "決定"
   },
   {
    "key": "B",
    "text": "約定"
   },
   {
    "key": "C",
    "text": "規定"
   },
   {
    "key": "D",
    "text": "肯定"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "法律規定: quy định pháp luật.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-008",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Công việc",
  "questionText": "經過三個月的___，雙方終於簽下了合約。",
  "options": [
   {
    "key": "A",
    "text": "評判"
   },
   {
    "key": "B",
    "text": "談判"
   },
   {
    "key": "C",
    "text": "判斷"
   },
   {
    "key": "D",
    "text": "談話"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "談判: đàm phán.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-009",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Cảm xúc",
  "questionText": "聽到父親生病的消息，他心裡非常___，馬上買了回家的機票。",
  "options": [
   {
    "key": "A",
    "text": "急躁"
   },
   {
    "key": "B",
    "text": "急忙"
   },
   {
    "key": "C",
    "text": "緊急"
   },
   {
    "key": "D",
    "text": "著急"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "著急: sốt ruột, lo lắng.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-010",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Giáo dục",
  "questionText": "這所大學很___學生的實作能力，每個學期都安排實習。",
  "options": [
   {
    "key": "A",
    "text": "重要"
   },
   {
    "key": "B",
    "text": "尊重"
   },
   {
    "key": "C",
    "text": "重視"
   },
   {
    "key": "D",
    "text": "重複"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "重視: coi trọng.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-011",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Kinh tế",
  "questionText": "這家公司去年的營業額大幅___，創下歷史新高。",
  "options": [
   {
    "key": "A",
    "text": "生長"
   },
   {
    "key": "B",
    "text": "長大"
   },
   {
    "key": "C",
    "text": "延長"
   },
   {
    "key": "D",
    "text": "成長"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "成長: tăng trưởng.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-012",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "他從小在國外長大，對臺灣的文化還不太___。",
  "options": [
   {
    "key": "A",
    "text": "成熟"
   },
   {
    "key": "B",
    "text": "熟練"
   },
   {
    "key": "C",
    "text": "熟人"
   },
   {
    "key": "D",
    "text": "熟悉"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "熟悉: quen thuộc, hiểu rõ.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-013",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Y tế",
  "questionText": "這種藥有___，吃了以後可能會想睡覺。",
  "options": [
   {
    "key": "A",
    "text": "副作用"
   },
   {
    "key": "B",
    "text": "作業"
   },
   {
    "key": "C",
    "text": "作用"
   },
   {
    "key": "D",
    "text": "作品"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "副作用: tác dụng phụ.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-014",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Công việc",
  "questionText": "因為疫情的關係，很多公司___在家上班。",
  "options": [
   {
    "key": "A",
    "text": "實現"
   },
   {
    "key": "B",
    "text": "實在"
   },
   {
    "key": "C",
    "text": "實際"
   },
   {
    "key": "D",
    "text": "實施"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "實施: thực hiện, áp dụng (chính sách).",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-015",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "這次地震造成很大的___，很多房子都倒了。",
  "options": [
   {
    "key": "A",
    "text": "遺失"
   },
   {
    "key": "B",
    "text": "失望"
   },
   {
    "key": "C",
    "text": "損失"
   },
   {
    "key": "D",
    "text": "失去"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "損失: tổn thất.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-016",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Giao tiếp",
  "questionText": "如果你對這個決定有什麼___，可以在會議上提出來。",
  "options": [
   {
    "key": "A",
    "text": "意義"
   },
   {
    "key": "B",
    "text": "意外"
   },
   {
    "key": "C",
    "text": "意見"
   },
   {
    "key": "D",
    "text": "意思"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "意見: ý kiến.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-017",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Kinh doanh",
  "questionText": "我們必須想辦法___成本，不然公司會虧錢。",
  "options": [
   {
    "key": "A",
    "text": "降低"
   },
   {
    "key": "B",
    "text": "低落"
   },
   {
    "key": "C",
    "text": "低價"
   },
   {
    "key": "D",
    "text": "下降"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "降低成本: giảm chi phí. (下降 là nội động từ, không mang tân ngữ.)",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-018",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Học tập",
  "questionText": "學好一種語言需要長時間的___，沒有捷徑。",
  "options": [
   {
    "key": "A",
    "text": "堆積"
   },
   {
    "key": "B",
    "text": "面積"
   },
   {
    "key": "C",
    "text": "累積"
   },
   {
    "key": "D",
    "text": "積極"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "累積: tích lũy.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-019",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Xã hội",
  "questionText": "政府___民眾在颱風期間不要到海邊。",
  "options": [
   {
    "key": "A",
    "text": "呼吸"
   },
   {
    "key": "B",
    "text": "招呼"
   },
   {
    "key": "C",
    "text": "稱呼"
   },
   {
    "key": "D",
    "text": "呼籲"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "呼籲: kêu gọi.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-voca-020",
  "band": "B",
  "level": 4,
  "skill": "vocabulary",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Công việc",
  "questionText": "他的提案得到了大家的___，下個月就會開始執行。",
  "options": [
   {
    "key": "A",
    "text": "保持"
   },
   {
    "key": "B",
    "text": "支持"
   },
   {
    "key": "C",
    "text": "堅持"
   },
   {
    "key": "D",
    "text": "支付"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "支持: ủng hộ.",
  "tags": [
   "hdhanzi",
   "level4",
   "vocabulary"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-001",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "___你怎麼解釋，他都不肯相信。",
  "options": [
   {
    "key": "A",
    "text": "無論"
   },
   {
    "key": "B",
    "text": "既然"
   },
   {
    "key": "C",
    "text": "除非"
   },
   {
    "key": "D",
    "text": "只要"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "無論……都: bất kể… đều.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-002",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "這次失敗___是壞事，反而讓我們學到了很多。",
  "options": [
   {
    "key": "A",
    "text": "務必"
   },
   {
    "key": "B",
    "text": "必須"
   },
   {
    "key": "C",
    "text": "未必"
   },
   {
    "key": "D",
    "text": "不必"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "未必: chưa chắc.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-003",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "他___不說話，___一開口就讓大家笑個不停。",
  "options": [
   {
    "key": "A",
    "text": "要嘛……要嘛"
   },
   {
    "key": "B",
    "text": "一方面……另一方面"
   },
   {
    "key": "C",
    "text": "不是……就是"
   },
   {
    "key": "D",
    "text": "平常……但是"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "Câu đúng: 他平常不說話，但是一開口就…: bình thường không nói, nhưng hễ mở miệng…",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-004",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "___大家的努力，我們才能提前完成這個計畫。",
  "options": [
   {
    "key": "A",
    "text": "由於"
   },
   {
    "key": "B",
    "text": "至於"
   },
   {
    "key": "C",
    "text": "關於"
   },
   {
    "key": "D",
    "text": "對於"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "由於: do, bởi vì.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-005",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "我們討論了很久，___決定延後出發。",
  "options": [
   {
    "key": "A",
    "text": "最初"
   },
   {
    "key": "B",
    "text": "最好"
   },
   {
    "key": "C",
    "text": "最後"
   },
   {
    "key": "D",
    "text": "最近"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "最後: cuối cùng.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-006",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "這個問題___簡單，其實需要很多專業知識。",
  "options": [
   {
    "key": "A",
    "text": "何況"
   },
   {
    "key": "B",
    "text": "看似"
   },
   {
    "key": "C",
    "text": "於是"
   },
   {
    "key": "D",
    "text": "甚至"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "看似……其實: trông có vẻ… thực ra.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-007",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "他把所有的錢都花___旅行上了。",
  "options": [
   {
    "key": "A",
    "text": "到"
   },
   {
    "key": "B",
    "text": "給"
   },
   {
    "key": "C",
    "text": "於"
   },
   {
    "key": "D",
    "text": "在"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "把錢花在……上: tiêu tiền vào.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-008",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "___你不同意，我們也會照原計畫進行。",
  "options": [
   {
    "key": "A",
    "text": "只要"
   },
   {
    "key": "B",
    "text": "只有"
   },
   {
    "key": "C",
    "text": "既然"
   },
   {
    "key": "D",
    "text": "哪怕"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "哪怕……也: cho dù.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-009",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "這家餐廳的菜___好吃，___便宜，難怪生意這麼好。",
  "options": [
   {
    "key": "A",
    "text": "寧可……也"
   },
   {
    "key": "B",
    "text": "越……越"
   },
   {
    "key": "C",
    "text": "一……就"
   },
   {
    "key": "D",
    "text": "既……又"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "既……又: vừa… vừa.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-010",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "___說他不知道，___說他不想參加。",
  "options": [
   {
    "key": "A",
    "text": "只要……就"
   },
   {
    "key": "B",
    "text": "與其……不如"
   },
   {
    "key": "C",
    "text": "因為……所以"
   },
   {
    "key": "D",
    "text": "即使……也"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "與其說…不如說: nói là… chi bằng nói là.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-011",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "經過這次的事情，他___明白了誠實的重要。",
  "options": [
   {
    "key": "A",
    "text": "從來"
   },
   {
    "key": "B",
    "text": "始終"
   },
   {
    "key": "C",
    "text": "終於"
   },
   {
    "key": "D",
    "text": "總是"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "終於: cuối cùng cũng.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-012",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "這件事___他負責，你有問題可以直接問他。",
  "options": [
   {
    "key": "A",
    "text": "讓"
   },
   {
    "key": "B",
    "text": "把"
   },
   {
    "key": "C",
    "text": "被"
   },
   {
    "key": "D",
    "text": "由"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "由……負責: do ai phụ trách.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-013",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "工作再忙，___要注意身體健康。",
  "options": [
   {
    "key": "A",
    "text": "也"
   },
   {
    "key": "B",
    "text": "就"
   },
   {
    "key": "C",
    "text": "才"
   },
   {
    "key": "D",
    "text": "都是"
   }
  ],
  "correctAnswer": "A",
  "explanationVi": "再……也: dù… đến mấy cũng.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-014",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "這本書值得一看，___是對想來臺灣讀書的人。",
  "options": [
   {
    "key": "A",
    "text": "甚至於說"
   },
   {
    "key": "B",
    "text": "其中"
   },
   {
    "key": "C",
    "text": "其他"
   },
   {
    "key": "D",
    "text": "尤其"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "尤其是: nhất là.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-015",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "他說得那麼肯定，好像親眼看見___。",
  "options": [
   {
    "key": "A",
    "text": "般的"
   },
   {
    "key": "B",
    "text": "似的"
   },
   {
    "key": "C",
    "text": "一樣地"
   },
   {
    "key": "D",
    "text": "那樣地"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "好像……似的: như thể là.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-016",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "___他的建議，我們修改了整個計畫。",
  "options": [
   {
    "key": "A",
    "text": "仍然"
   },
   {
    "key": "B",
    "text": "根據"
   },
   {
    "key": "C",
    "text": "依然"
   },
   {
    "key": "D",
    "text": "按時"
   }
  ],
  "correctAnswer": "B",
  "explanationVi": "根據: căn cứ vào.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-017",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "他不但沒有生氣，___還笑著跟我道謝。",
  "options": [
   {
    "key": "A",
    "text": "所以"
   },
   {
    "key": "B",
    "text": "因此"
   },
   {
    "key": "C",
    "text": "反而"
   },
   {
    "key": "D",
    "text": "而且也"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "不但沒有……反而: chẳng những không… ngược lại còn.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-018",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "這次比賽我們___贏了，___是靠運氣。",
  "options": [
   {
    "key": "A",
    "text": "因為……所以"
   },
   {
    "key": "B",
    "text": "如果……就"
   },
   {
    "key": "C",
    "text": "只要……就"
   },
   {
    "key": "D",
    "text": "雖然……但"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "雖然贏了，但是靠運氣: tuy thắng nhưng nhờ may mắn.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-019",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "你___早一點出門，就不會錯過那班車了。",
  "options": [
   {
    "key": "A",
    "text": "儘管"
   },
   {
    "key": "B",
    "text": "即使"
   },
   {
    "key": "C",
    "text": "要是"
   },
   {
    "key": "D",
    "text": "不管"
   }
  ],
  "correctAnswer": "C",
  "explanationVi": "要是……就: giá mà… thì.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 },
 {
  "id": "hd-b2-gram-020",
  "band": "B",
  "level": 4,
  "skill": "grammar",
  "questionType": "fill_blank",
  "difficulty": "hard",
  "topic": "Ngữ pháp",
  "questionText": "大家都同意了，___你一個人反對。",
  "options": [
   {
    "key": "A",
    "text": "只能"
   },
   {
    "key": "B",
    "text": "只要"
   },
   {
    "key": "C",
    "text": "只好"
   },
   {
    "key": "D",
    "text": "只有"
   }
  ],
  "correctAnswer": "D",
  "explanationVi": "只有你一個人反對: chỉ có mình bạn phản đối.",
  "tags": [
   "hdhanzi",
   "level4",
   "grammar"
  ],
  "isActive": true
 }
];
