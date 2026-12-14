// Nội dung bổ sung cho các bài học: từ mới kèm câu ví dụ, và phần ngữ pháp cho bài còn thiếu.
// Tệp này được tạo tự động. Lớp này được ghép vào bài học trong lessonService, nên vẫn áp dụng khi bài học lấy từ Firestore.
import type { GrammarNote, VocabularyItem } from "../types/lesson";

export interface LessonExtra {
  vocabulary: VocabularyItem[];
  grammar?: GrammarNote[];
}

export const lessonExtras: Record<number, LessonExtra> = {
  1: {
    vocabulary: [
      { id: "vx_1_1", traditional: "請問", pinyin: "Qǐngwèn", zhuyin: "ㄑㄧㄥˇ ㄨㄣˋ", vietnamese: "Xin hỏi", partOfSpeech: "Cụm từ", exampleTraditional: "請問，你是老師嗎？", examplePinyin: "Qǐngwèn, nǐ shì lǎoshī ma?", exampleVietnamese: "Xin hỏi, bạn là giáo viên phải không?" },
      { id: "vx_1_2", traditional: "中文", pinyin: "Zhōngwén", zhuyin: "ㄓㄨㄥ ㄨㄣˊ", vietnamese: "Tiếng Trung", partOfSpeech: "Danh từ", exampleTraditional: "我在台灣學中文。", examplePinyin: "Wǒ zài Táiwān xué zhōngwén.", exampleVietnamese: "Tôi học tiếng Trung ở Đài Loan." },
    ],
  },
  2: {
    vocabulary: [
      { id: "vx_2_1", traditional: "聲調", pinyin: "Shēngdiào", zhuyin: "ㄕㄥ ㄉㄧㄠˋ", vietnamese: "Thanh điệu", partOfSpeech: "Danh từ", exampleTraditional: "中文有四個聲調。", examplePinyin: "Zhōngwén yǒu sì ge shēngdiào.", exampleVietnamese: "Tiếng Trung có bốn thanh điệu." },
      { id: "vx_2_2", traditional: "發音", pinyin: "Fāyīn", zhuyin: "ㄈㄚ ㄧㄣ", vietnamese: "Phát âm", partOfSpeech: "Danh từ / Động từ", exampleTraditional: "你的發音很好。", examplePinyin: "Nǐ de fāyīn hěn hǎo.", exampleVietnamese: "Phát âm của bạn rất tốt." },
    ],
  },
  3: {
    vocabulary: [
      { id: "vx_3_1", traditional: "念", pinyin: "Niàn", zhuyin: "ㄋㄧㄢˋ", vietnamese: "Đọc (thành tiếng)", partOfSpeech: "Động từ", exampleTraditional: "這個字怎麼念？", examplePinyin: "Zhège zì zěnme niàn?", exampleVietnamese: "Chữ này đọc thế nào?" },
      { id: "vx_3_2", traditional: "練習", pinyin: "Liànxí", zhuyin: "ㄌㄧㄢˋ ㄒㄧˊ", vietnamese: "Luyện tập", partOfSpeech: "Động từ", exampleTraditional: "我每天練習寫字。", examplePinyin: "Wǒ měitiān liànxí xiě zì.", exampleVietnamese: "Mỗi ngày tôi luyện viết chữ." },
    ],
    grammar: [
      {
        title: "Câu hỏi với 什麼 (gì)",
        explanation: "什麼 đứng ở vị trí của thứ mình muốn hỏi, không đảo trật tự câu như tiếng Anh.",
        structure: "Chủ ngữ + Động từ + 什麼？",
        examples: [
          { traditional: "你看什麼？", pinyin: "Nǐ kàn shénme?", vietnamese: "Bạn đang xem gì?" },
          { traditional: "這個字念什麼？", pinyin: "Zhège zì niàn shénme?", vietnamese: "Chữ này đọc là gì?" },
        ],
      },
    ],
  },
  4: {
    vocabulary: [
      { id: "vx_4_1", traditional: "大家", pinyin: "Dàjiā", zhuyin: "ㄉㄚˋ ㄐㄧㄚ", vietnamese: "Mọi người", partOfSpeech: "Đại từ", exampleTraditional: "大家好！", examplePinyin: "Dàjiā hǎo!", exampleVietnamese: "Chào mọi người!" },
      { id: "vx_4_2", traditional: "您", pinyin: "Nín", zhuyin: "ㄋㄧㄣˊ", vietnamese: "Ngài, ông, bà (kính trọng)", partOfSpeech: "Đại từ", exampleTraditional: "您好，請進。", examplePinyin: "Nín hǎo, qǐng jìn.", exampleVietnamese: "Chào ông/bà, mời vào." },
    ],
    grammar: [
      {
        title: "Phó từ 很 trước tính từ",
        explanation: "Câu miêu tả trong tiếng Trung thường không dùng 是 trước tính từ mà dùng 很. 很 ở đây gần như chỉ nối câu, nghĩa 'rất' rất nhẹ.",
        structure: "Chủ ngữ + 很 + Tính từ",
        examples: [
          { traditional: "我很好。", pinyin: "Wǒ hěn hǎo.", vietnamese: "Tôi khỏe." },
          { traditional: "認識你很高興。", pinyin: "Rènshì nǐ hěn gāoxìng.", vietnamese: "Rất vui được quen bạn." },
        ],
      },
    ],
  },
  5: {
    vocabulary: [
      { id: "vx_5_1", traditional: "我", pinyin: "Wǒ", zhuyin: "ㄨㄛˇ", vietnamese: "Tôi", partOfSpeech: "Đại từ", exampleTraditional: "我是學生。", examplePinyin: "Wǒ shì xuéshēng.", exampleVietnamese: "Tôi là học sinh." },
      { id: "vx_5_2", traditional: "今年", pinyin: "Jīnnián", zhuyin: "ㄐㄧㄣ ㄋㄧㄢˊ", vietnamese: "Năm nay", partOfSpeech: "Danh từ", exampleTraditional: "我今年二十歲。", examplePinyin: "Wǒ jīnnián èrshí suì.", exampleVietnamese: "Năm nay tôi 20 tuổi." },
      { id: "vx_5_3", traditional: "大學", pinyin: "Dàxué", zhuyin: "ㄉㄚˋ ㄒㄩㄝˊ", vietnamese: "Đại học", partOfSpeech: "Danh từ", exampleTraditional: "我是大學一年級的學生。", examplePinyin: "Wǒ shì dàxué yī niánjí de xuéshēng.", exampleVietnamese: "Tôi là sinh viên năm nhất đại học." },
    ],
    grammar: [
      {
        title: "Hỏi tên: 姓 và 叫",
        explanation: "姓 chỉ dùng cho họ, 叫 dùng cho cả họ tên hoặc tên gọi. Hỏi lịch sự: 您貴姓？",
        structure: "我姓 + họ ／ 我叫 + họ tên",
        examples: [
          { traditional: "我姓阮，叫阮明。", pinyin: "Wǒ xìng Ruǎn, jiào Ruǎn Míng.", vietnamese: "Tôi họ Nguyễn, tên là Nguyễn Minh." },
          { traditional: "您貴姓？", pinyin: "Nín guìxìng?", vietnamese: "Ông/bà họ gì ạ?" },
        ],
      },
    ],
  },
  6: {
    vocabulary: [
      { id: "vx_6_1", traditional: "台灣", pinyin: "Táiwān", zhuyin: "ㄊㄞˊ ㄨㄢ", vietnamese: "Đài Loan", partOfSpeech: "Danh từ riêng", exampleTraditional: "他是台灣人。", examplePinyin: "Tā shì Táiwān rén.", exampleVietnamese: "Anh ấy là người Đài Loan." },
      { id: "vx_6_2", traditional: "韓國", pinyin: "Hánguó", zhuyin: "ㄏㄢˊ ㄍㄨㄛˊ", vietnamese: "Hàn Quốc", partOfSpeech: "Danh từ riêng", exampleTraditional: "她來自韓國。", examplePinyin: "Tā láizì Hánguó.", exampleVietnamese: "Cô ấy đến từ Hàn Quốc." },
      { id: "vx_6_3", traditional: "河內", pinyin: "Hénèi", zhuyin: "ㄏㄜˊ ㄋㄟˋ", vietnamese: "Hà Nội", partOfSpeech: "Danh từ riêng", exampleTraditional: "我住在河內。", examplePinyin: "Wǒ zhù zài Hénèi.", exampleVietnamese: "Tôi sống ở Hà Nội." },
    ],
    grammar: [
      {
        title: "Phó từ 也 (cũng)",
        explanation: "也 luôn đứng sau chủ ngữ và trước động từ, không đứng đầu câu.",
        structure: "Chủ ngữ + 也 + Động từ",
        examples: [
          { traditional: "我是越南人，他也是越南人。", pinyin: "Wǒ shì Yuènán rén, tā yě shì Yuènán rén.", vietnamese: "Tôi là người Việt, anh ấy cũng là người Việt." },
          { traditional: "她也喜歡台灣。", pinyin: "Tā yě xǐhuān Táiwān.", vietnamese: "Cô ấy cũng thích Đài Loan." },
        ],
      },
    ],
  },
  7: {
    vocabulary: [
      { id: "vx_7_1", traditional: "幾", pinyin: "Jǐ", zhuyin: "ㄐㄧˇ", vietnamese: "Mấy (hỏi số nhỏ)", partOfSpeech: "Đại từ nghi vấn", exampleTraditional: "你有幾本書？", examplePinyin: "Nǐ yǒu jǐ běn shū?", exampleVietnamese: "Bạn có mấy quyển sách?" },
      { id: "vx_7_2", traditional: "千", pinyin: "Qiān", zhuyin: "ㄑㄧㄢ", vietnamese: "Nghìn", partOfSpeech: "Số từ", exampleTraditional: "這支手機一萬兩千塊。", examplePinyin: "Zhè zhī shǒujī yíwàn liǎngqiān kuài.", exampleVietnamese: "Chiếc điện thoại này 12.000 đồng." },
    ],
    grammar: [
      {
        title: "Số từ + lượng từ + danh từ",
        explanation: "Giữa số và danh từ luôn phải có lượng từ. Lượng từ chung nhất là 個. Trước lượng từ, 二 đổi thành 兩.",
        structure: "Số + Lượng từ + Danh từ",
        examples: [
          { traditional: "三個人", pinyin: "sān ge rén", vietnamese: "ba người" },
          { traditional: "兩個學生", pinyin: "liǎng ge xuéshēng", vietnamese: "hai học sinh" },
        ],
      },
    ],
  },
  8: {
    vocabulary: [
      { id: "vx_8_1", traditional: "後天", pinyin: "Hòutiān", zhuyin: "ㄏㄡˋ ㄊㄧㄢ", vietnamese: "Ngày kia", partOfSpeech: "Danh từ", exampleTraditional: "後天是星期六。", examplePinyin: "Hòutiān shì xīngqíliù.", exampleVietnamese: "Ngày kia là thứ Bảy." },
      { id: "vx_8_2", traditional: "週末", pinyin: "Zhōumò", zhuyin: "ㄓㄡ ㄇㄛˋ", vietnamese: "Cuối tuần", partOfSpeech: "Danh từ", exampleTraditional: "週末你要做什麼？", examplePinyin: "Zhōumò nǐ yào zuò shénme?", exampleVietnamese: "Cuối tuần bạn định làm gì?" },
    ],
    grammar: [
      {
        title: "Thứ tự ngày tháng",
        explanation: "Tiếng Trung nói từ lớn đến nhỏ: năm, tháng, ngày, thứ. Ngược với tiếng Việt.",
        structure: "年 + 月 + 號 + 星期",
        examples: [
          { traditional: "今天是十二月十四號星期一。", pinyin: "Jīntiān shì shí'èr yuè shísì hào xīngqíyī.", vietnamese: "Hôm nay là thứ Hai, ngày 14 tháng 12." },
          { traditional: "我的生日是五月三號。", pinyin: "Wǒ de shēngrì shì wǔ yuè sān hào.", vietnamese: "Sinh nhật tôi là ngày 3 tháng 5." },
        ],
      },
    ],
  },
  9: {
    vocabulary: [
      { id: "vx_9_1", traditional: "中午", pinyin: "Zhōngwǔ", zhuyin: "ㄓㄨㄥ ㄨˇ", vietnamese: "Buổi trưa", partOfSpeech: "Danh từ", exampleTraditional: "我中午十二點吃飯。", examplePinyin: "Wǒ zhōngwǔ shí'èr diǎn chīfàn.", exampleVietnamese: "Tôi ăn cơm lúc 12 giờ trưa." },
      { id: "vx_9_2", traditional: "下課", pinyin: "Xiàkè", zhuyin: "ㄒㄧㄚˋ ㄎㄜˋ", vietnamese: "Tan học", partOfSpeech: "Động từ", exampleTraditional: "我們下午四點下課。", examplePinyin: "Wǒmen xiàwǔ sì diǎn xiàkè.", exampleVietnamese: "Chúng tôi tan học lúc 4 giờ chiều." },
    ],
    grammar: [
      {
        title: "Thời gian đứng trước động từ",
        explanation: "Từ chỉ thời gian đặt sau chủ ngữ (hoặc đầu câu), luôn trước động từ, không đặt cuối câu như tiếng Việt.",
        structure: "Chủ ngữ + Thời gian + Động từ",
        examples: [
          { traditional: "我八點上課。", pinyin: "Wǒ bā diǎn shàngkè.", vietnamese: "Tôi vào học lúc 8 giờ." },
          { traditional: "他晚上十點睡覺。", pinyin: "Tā wǎnshang shí diǎn shuìjiào.", vietnamese: "Anh ấy đi ngủ lúc 10 giờ tối." },
        ],
      },
    ],
  },
  10: {
    vocabulary: [
      { id: "vx_10_1", traditional: "旁邊", pinyin: "Pángbiān", zhuyin: "ㄆㄤˊ ㄅㄧㄢ", vietnamese: "Bên cạnh", partOfSpeech: "Phương vị từ", exampleTraditional: "廁所在教室旁邊。", examplePinyin: "Cèsuǒ zài jiàoshì pángbiān.", exampleVietnamese: "Nhà vệ sinh ở cạnh phòng học." },
      { id: "vx_10_2", traditional: "這裡", pinyin: "Zhèlǐ", zhuyin: "ㄓㄜˋ ㄌㄧˇ", vietnamese: "Ở đây", partOfSpeech: "Đại từ", exampleTraditional: "我的書在這裡。", examplePinyin: "Wǒ de shū zài zhèlǐ.", exampleVietnamese: "Sách của tôi ở đây." },
    ],
    grammar: [
      {
        title: "Chỉ vị trí với 在",
        explanation: "在 + nơi chốn cho biết người hoặc vật ở đâu. Hỏi bằng 在哪裡.",
        structure: "A + 在 + Nơi chốn",
        examples: [
          { traditional: "廁所在哪裡？", pinyin: "Cèsuǒ zài nǎlǐ?", vietnamese: "Nhà vệ sinh ở đâu?" },
          { traditional: "老師在教室裡。", pinyin: "Lǎoshī zài jiàoshì lǐ.", vietnamese: "Thầy giáo ở trong lớp." },
        ],
      },
    ],
  },
  11: {
    vocabulary: [
      { id: "vx_11_1", traditional: "口", pinyin: "Kǒu", zhuyin: "ㄎㄡˇ", vietnamese: "Lượng từ chỉ số người trong nhà", partOfSpeech: "Lượng từ", exampleTraditional: "我家有五口人。", examplePinyin: "Wǒ jiā yǒu wǔ kǒu rén.", exampleVietnamese: "Nhà tôi có năm người." },
      { id: "vx_11_2", traditional: "和", pinyin: "Hé", zhuyin: "ㄏㄜˊ", vietnamese: "Và, với", partOfSpeech: "Liên từ", exampleTraditional: "我和哥哥都是學生。", examplePinyin: "Wǒ hé gēge dōu shì xuéshēng.", exampleVietnamese: "Tôi và anh trai đều là học sinh." },
      { id: "vx_11_3", traditional: "沒有", pinyin: "Méiyǒu", zhuyin: "ㄇㄟˊ ㄧㄡˇ", vietnamese: "Không có", partOfSpeech: "Động từ", exampleTraditional: "我沒有妹妹。", examplePinyin: "Wǒ méiyǒu mèimei.", exampleVietnamese: "Tôi không có em gái." },
    ],
    grammar: [
      {
        title: "有 và 沒有",
        explanation: "有 nghĩa là 'có'. Phủ định của 有 luôn là 沒有, không bao giờ nói 不有.",
        structure: "Chủ ngữ + 有 ／ 沒有 + Danh từ",
        examples: [
          { traditional: "我有兩個哥哥。", pinyin: "Wǒ yǒu liǎng ge gēge.", vietnamese: "Tôi có hai anh trai." },
          { traditional: "他沒有姐姐。", pinyin: "Tā méiyǒu jiějie.", vietnamese: "Anh ấy không có chị gái." },
        ],
      },
    ],
  },
  12: {
    vocabulary: [
      { id: "vx_12_1", traditional: "號碼", pinyin: "Hàomǎ", zhuyin: "ㄏㄠˋ ㄇㄚˇ", vietnamese: "Số (điện thoại, phòng…)", partOfSpeech: "Danh từ", exampleTraditional: "你的電話號碼是多少？", examplePinyin: "Nǐ de diànhuà hàomǎ shì duōshǎo?", exampleVietnamese: "Số điện thoại của bạn là bao nhiêu?" },
      { id: "vx_12_2", traditional: "零", pinyin: "Líng", zhuyin: "ㄌㄧㄥˊ", vietnamese: "Số không", partOfSpeech: "Số từ", exampleTraditional: "我的房間是三零五。", examplePinyin: "Wǒ de fángjiān shì sān líng wǔ.", exampleVietnamese: "Phòng tôi là 305." },
    ],
    grammar: [
      {
        title: "Hỏi số với 幾",
        explanation: "幾 dùng để hỏi số lượng nhỏ (thường dưới 10) và luôn đi kèm lượng từ.",
        structure: "幾 + Lượng từ + Danh từ？",
        examples: [
          { traditional: "你家有幾個人？", pinyin: "Nǐ jiā yǒu jǐ ge rén?", vietnamese: "Nhà bạn có mấy người?" },
          { traditional: "現在幾點？", pinyin: "Xiànzài jǐ diǎn?", vietnamese: "Bây giờ mấy giờ?" },
        ],
      },
    ],
  },
  13: {
    vocabulary: [
      { id: "vx_13_1", traditional: "三十", pinyin: "Sānshí", zhuyin: "ㄙㄢ ㄕˊ", vietnamese: "Ba mươi", partOfSpeech: "Số từ", exampleTraditional: "我們班有三十個學生。", examplePinyin: "Wǒmen bān yǒu sānshí ge xuéshēng.", exampleVietnamese: "Lớp chúng tôi có 30 học sinh." },
      { id: "vx_13_2", traditional: "一百", pinyin: "Yìbǎi", zhuyin: "ㄧˋ ㄅㄞˇ", vietnamese: "Một trăm", partOfSpeech: "Số từ", exampleTraditional: "這本書一百塊。", examplePinyin: "Zhè běn shū yìbǎi kuài.", exampleVietnamese: "Quyển sách này 100 đồng." },
      { id: "vx_13_3", traditional: "學號", pinyin: "Xuéhào", zhuyin: "ㄒㄩㄝˊ ㄏㄠˋ", vietnamese: "Mã số sinh viên", partOfSpeech: "Danh từ", exampleTraditional: "你的學號是多少？", examplePinyin: "Nǐ de xuéhào shì duōshǎo?", exampleVietnamese: "Mã số sinh viên của bạn là bao nhiêu?" },
      { id: "vx_13_4", traditional: "歲", pinyin: "Suì", zhuyin: "ㄙㄨㄟˋ", vietnamese: "Tuổi", partOfSpeech: "Lượng từ", exampleTraditional: "我弟弟十五歲。", examplePinyin: "Wǒ dìdi shíwǔ suì.", exampleVietnamese: "Em trai tôi 15 tuổi." },
      { id: "vx_13_5", traditional: "多少", pinyin: "Duōshǎo", zhuyin: "ㄉㄨㄛ ㄕㄠˇ", vietnamese: "Bao nhiêu", partOfSpeech: "Đại từ nghi vấn", exampleTraditional: "你們學校有多少學生？", examplePinyin: "Nǐmen xuéxiào yǒu duōshǎo xuéshēng?", exampleVietnamese: "Trường bạn có bao nhiêu học sinh?" },
    ],
    grammar: [
      {
        title: "幾 và 多少",
        explanation: "幾 hỏi số nhỏ, phải có lượng từ. 多少 hỏi số lớn hoặc chưa biết, có thể bỏ lượng từ.",
        structure: "幾 + LT + DT ／ 多少 + (LT) + DT",
        examples: [
          { traditional: "你們班有多少學生？", pinyin: "Nǐmen bān yǒu duōshǎo xuéshēng?", vietnamese: "Lớp bạn có bao nhiêu học sinh?" },
          { traditional: "你有幾本書？", pinyin: "Nǐ yǒu jǐ běn shū?", vietnamese: "Bạn có mấy quyển sách?" },
        ],
      },
    ],
  },
  14: {
    vocabulary: [
      { id: "vx_14_1", traditional: "刻", pinyin: "Kè", zhuyin: "ㄎㄜˋ", vietnamese: "Khắc (15 phút)", partOfSpeech: "Lượng từ", exampleTraditional: "現在三點一刻。", examplePinyin: "Xiànzài sān diǎn yí kè.", exampleVietnamese: "Bây giờ là 3 giờ 15." },
      { id: "vx_14_2", traditional: "差", pinyin: "Chà", zhuyin: "ㄔㄚˋ", vietnamese: "Kém (giờ)", partOfSpeech: "Động từ", exampleTraditional: "現在差五分八點。", examplePinyin: "Xiànzài chà wǔ fēn bā diǎn.", exampleVietnamese: "Bây giờ là 8 giờ kém 5." },
      { id: "vx_14_3", traditional: "早上", pinyin: "Zǎoshang", zhuyin: "ㄗㄠˇ ㄕㄤ˙", vietnamese: "Buổi sáng", partOfSpeech: "Danh từ", exampleTraditional: "我早上七點起床。", examplePinyin: "Wǒ zǎoshang qī diǎn qǐchuáng.", exampleVietnamese: "Tôi dậy lúc 7 giờ sáng." },
      { id: "vx_14_4", traditional: "下午", pinyin: "Xiàwǔ", zhuyin: "ㄒㄧㄚˋ ㄨˇ", vietnamese: "Buổi chiều", partOfSpeech: "Danh từ", exampleTraditional: "下午兩點我們有課。", examplePinyin: "Xiàwǔ liǎng diǎn wǒmen yǒu kè.", exampleVietnamese: "2 giờ chiều chúng tôi có tiết học." },
    ],
    grammar: [
      {
        title: "Nói giờ: 點, 分, 半, 刻, 差",
        explanation: "Giờ nói theo thứ tự 點 rồi 分. 半 là rưỡi, 一刻 là 15 phút, 差 là kém.",
        structure: "Số + 點 + Số + 分",
        examples: [
          { traditional: "現在九點半。", pinyin: "Xiànzài jiǔ diǎn bàn.", vietnamese: "Bây giờ là 9 giờ rưỡi." },
          { traditional: "差十分六點。", pinyin: "Chà shí fēn liù diǎn.", vietnamese: "6 giờ kém 10." },
        ],
      },
    ],
  },
  15: {
    vocabulary: [
      { id: "vx_15_1", traditional: "昨天", pinyin: "Zuótiān", zhuyin: "ㄗㄨㄛˊ ㄊㄧㄢ", vietnamese: "Hôm qua", partOfSpeech: "Danh từ", exampleTraditional: "昨天是星期天。", examplePinyin: "Zuótiān shì xīngqítiān.", exampleVietnamese: "Hôm qua là Chủ nhật." },
      { id: "vx_15_2", traditional: "年", pinyin: "Nián", zhuyin: "ㄋㄧㄢˊ", vietnamese: "Năm", partOfSpeech: "Danh từ", exampleTraditional: "今年是二〇二六年。", examplePinyin: "Jīnnián shì èr líng èr liù nián.", exampleVietnamese: "Năm nay là năm 2026." },
      { id: "vx_15_3", traditional: "生日", pinyin: "Shēngrì", zhuyin: "ㄕㄥ ㄖˋ", vietnamese: "Sinh nhật", partOfSpeech: "Danh từ", exampleTraditional: "你的生日是幾月幾號？", examplePinyin: "Nǐ de shēngrì shì jǐ yuè jǐ hào?", exampleVietnamese: "Sinh nhật bạn ngày mấy tháng mấy?" },
      { id: "vx_15_4", traditional: "下個月", pinyin: "Xià ge yuè", zhuyin: "ㄒㄧㄚˋ ㄍㄜ˙ ㄩㄝˋ", vietnamese: "Tháng sau", partOfSpeech: "Danh từ", exampleTraditional: "下個月我要去台灣。", examplePinyin: "Xià ge yuè wǒ yào qù Táiwān.", exampleVietnamese: "Tháng sau tôi sẽ đi Đài Loan." },
    ],
    grammar: [
      {
        title: "Hỏi ngày với 幾月幾號",
        explanation: "Thay số bằng 幾 để hỏi tháng, ngày. Hỏi thứ dùng 星期幾.",
        structure: "幾月幾號？ ／ 星期幾？",
        examples: [
          { traditional: "今天幾月幾號？", pinyin: "Jīntiān jǐ yuè jǐ hào?", vietnamese: "Hôm nay ngày mấy tháng mấy?" },
          { traditional: "明天星期幾？", pinyin: "Míngtiān xīngqí jǐ?", vietnamese: "Ngày mai thứ mấy?" },
        ],
      },
    ],
  },
  16: {
    vocabulary: [
      { id: "vx_16_1", traditional: "綠色", pinyin: "Lǜsè", zhuyin: "ㄌㄩˋ ㄙㄜˋ", vietnamese: "Màu xanh lá", partOfSpeech: "Danh từ", exampleTraditional: "樹葉是綠色的。", examplePinyin: "Shùyè shì lǜsè de.", exampleVietnamese: "Lá cây màu xanh lá." },
      { id: "vx_16_2", traditional: "粉紅色", pinyin: "Fěnhóngsè", zhuyin: "ㄈㄣˇ ㄏㄨㄥˊ ㄙㄜˋ", vietnamese: "Màu hồng", partOfSpeech: "Danh từ", exampleTraditional: "她喜歡粉紅色的衣服。", examplePinyin: "Tā xǐhuān fěnhóngsè de yīfu.", exampleVietnamese: "Cô ấy thích quần áo màu hồng." },
      { id: "vx_16_3", traditional: "咖啡色", pinyin: "Kāfēisè", zhuyin: "ㄎㄚ ㄈㄟ ㄙㄜˋ", vietnamese: "Màu nâu", partOfSpeech: "Danh từ", exampleTraditional: "我的包包是咖啡色的。", examplePinyin: "Wǒ de bāobāo shì kāfēisè de.", exampleVietnamese: "Túi của tôi màu nâu." },
      { id: "vx_16_4", traditional: "喜歡", pinyin: "Xǐhuān", zhuyin: "ㄒㄧˇ ㄏㄨㄢ", vietnamese: "Thích", partOfSpeech: "Động từ", exampleTraditional: "你喜歡什麼顏色？", examplePinyin: "Nǐ xǐhuān shénme yánsè?", exampleVietnamese: "Bạn thích màu gì?" },
    ],
    grammar: [
      {
        title: "Cấu trúc 是…的 để miêu tả",
        explanation: "Dùng 是…的 để nói một vật thuộc loại nào, màu gì. 的 thay cho danh từ đã biết.",
        structure: "Chủ ngữ + 是 + Tính từ + 的",
        examples: [
          { traditional: "我的車是白色的。", pinyin: "Wǒ de chē shì báisè de.", vietnamese: "Xe của tôi màu trắng." },
          { traditional: "這件衣服是紅色的。", pinyin: "Zhè jiàn yīfu shì hóngsè de.", vietnamese: "Chiếc áo này màu đỏ." },
        ],
      },
    ],
  },
  17: {
    vocabulary: [
      { id: "vx_17_1", traditional: "動物", pinyin: "Dòngwù", zhuyin: "ㄉㄨㄥˋ ㄨˋ", vietnamese: "Động vật", partOfSpeech: "Danh từ", exampleTraditional: "你喜歡什麼動物？", examplePinyin: "Nǐ xǐhuān shénme dòngwù?", exampleVietnamese: "Bạn thích con vật nào?" },
      { id: "vx_17_2", traditional: "可愛", pinyin: "Kě'ài", zhuyin: "ㄎㄜˇ ㄞˋ", vietnamese: "Dễ thương", partOfSpeech: "Tính từ", exampleTraditional: "這隻小狗很可愛。", examplePinyin: "Zhè zhī xiǎo gǒu hěn kě'ài.", exampleVietnamese: "Con chó nhỏ này rất dễ thương." },
      { id: "vx_17_3", traditional: "養", pinyin: "Yǎng", zhuyin: "ㄧㄤˇ", vietnamese: "Nuôi", partOfSpeech: "Động từ", exampleTraditional: "我家養了一隻貓。", examplePinyin: "Wǒ jiā yǎng le yì zhī māo.", exampleVietnamese: "Nhà tôi nuôi một con mèo." },
      { id: "vx_17_4", traditional: "動物園", pinyin: "Dòngwùyuán", zhuyin: "ㄉㄨㄥˋ ㄨˋ ㄩㄢˊ", vietnamese: "Sở thú", partOfSpeech: "Danh từ", exampleTraditional: "週末我們去動物園吧。", examplePinyin: "Zhōumò wǒmen qù dòngwùyuán ba.", exampleVietnamese: "Cuối tuần chúng ta đi sở thú nhé." },
    ],
    grammar: [
      {
        title: "Đại từ chỉ định + lượng từ",
        explanation: "這 (này), 那 (kia), 哪 (nào) đứng trước lượng từ, sau đó mới đến danh từ.",
        structure: "這／那／哪 + Lượng từ + Danh từ",
        examples: [
          { traditional: "這隻貓很可愛。", pinyin: "Zhè zhī māo hěn kě'ài.", vietnamese: "Con mèo này rất dễ thương." },
          { traditional: "那隻狗是你的嗎？", pinyin: "Nà zhī gǒu shì nǐ de ma?", vietnamese: "Con chó kia là của bạn à?" },
        ],
      },
    ],
  },
  18: {
    vocabulary: [
      { id: "vx_18_1", traditional: "飯", pinyin: "Fàn", zhuyin: "ㄈㄢˋ", vietnamese: "Cơm", partOfSpeech: "Danh từ", exampleTraditional: "我中午吃了一碗飯。", examplePinyin: "Wǒ zhōngwǔ chī le yì wǎn fàn.", exampleVietnamese: "Trưa tôi ăn một bát cơm." },
      { id: "vx_18_2", traditional: "雞肉", pinyin: "Jīròu", zhuyin: "ㄐㄧ ㄖㄡˋ", vietnamese: "Thịt gà", partOfSpeech: "Danh từ", exampleTraditional: "我不吃牛肉，我吃雞肉。", examplePinyin: "Wǒ bù chī niúròu, wǒ chī jīròu.", exampleVietnamese: "Tôi không ăn thịt bò, tôi ăn thịt gà." },
      { id: "vx_18_3", traditional: "餃子", pinyin: "Jiǎozi", zhuyin: "ㄐㄧㄠˇ ㄗ˙", vietnamese: "Sủi cảo", partOfSpeech: "Danh từ", exampleTraditional: "這家店的餃子很好吃。", examplePinyin: "Zhè jiā diàn de jiǎozi hěn hǎochī.", exampleVietnamese: "Sủi cảo quán này rất ngon." },
      { id: "vx_18_4", traditional: "碗", pinyin: "Wǎn", zhuyin: "ㄨㄢˇ", vietnamese: "Bát (lượng từ)", partOfSpeech: "Lượng từ", exampleTraditional: "我要一碗牛肉麵。", examplePinyin: "Wǒ yào yì wǎn niúròu miàn.", exampleVietnamese: "Tôi muốn một bát mì bò." },
    ],
    grammar: [
      {
        title: "想 và 要",
        explanation: "想 là 'muốn, nghĩ đến' (nhẹ). 要 là 'muốn, cần, sẽ' (mạnh, dùng khi gọi món).",
        structure: "Chủ ngữ + 想／要 + Động từ / Danh từ",
        examples: [
          { traditional: "我想吃牛肉麵。", pinyin: "Wǒ xiǎng chī niúròu miàn.", vietnamese: "Tôi muốn ăn mì bò." },
          { traditional: "我要一碗飯。", pinyin: "Wǒ yào yì wǎn fàn.", vietnamese: "Cho tôi một bát cơm." },
        ],
      },
    ],
  },
  19: {
    vocabulary: [
      { id: "vx_19_1", traditional: "咖啡", pinyin: "Kāfēi", zhuyin: "ㄎㄚ ㄈㄟ", vietnamese: "Cà phê", partOfSpeech: "Danh từ", exampleTraditional: "我每天早上喝咖啡。", examplePinyin: "Wǒ měitiān zǎoshang hē kāfēi.", exampleVietnamese: "Sáng nào tôi cũng uống cà phê." },
      { id: "vx_19_2", traditional: "果汁", pinyin: "Guǒzhī", zhuyin: "ㄍㄨㄛˇ ㄓ", vietnamese: "Nước ép trái cây", partOfSpeech: "Danh từ", exampleTraditional: "我要一杯果汁，不要冰的。", examplePinyin: "Wǒ yào yì bēi guǒzhī, bú yào bīng de.", exampleVietnamese: "Tôi muốn một ly nước ép, không lấy đá." },
      { id: "vx_19_3", traditional: "冰", pinyin: "Bīng", zhuyin: "ㄅㄧㄥ", vietnamese: "Đá, lạnh", partOfSpeech: "Tính từ / Danh từ", exampleTraditional: "我要冰的，不要熱的。", examplePinyin: "Wǒ yào bīng de, bú yào rè de.", exampleVietnamese: "Tôi lấy loại lạnh, không lấy nóng." },
      { id: "vx_19_4", traditional: "甜", pinyin: "Tián", zhuyin: "ㄊㄧㄢˊ", vietnamese: "Ngọt", partOfSpeech: "Tính từ", exampleTraditional: "這杯奶茶太甜了。", examplePinyin: "Zhè bēi nǎichá tài tián le.", exampleVietnamese: "Ly trà sữa này ngọt quá." },
    ],
    grammar: [
      {
        title: "Câu hỏi lựa chọn với 還是",
        explanation: "還是 dùng trong câu hỏi khi đưa ra hai lựa chọn. Cuối câu không thêm 嗎.",
        structure: "A + 還是 + B？",
        examples: [
          { traditional: "你要喝茶還是咖啡？", pinyin: "Nǐ yào hē chá háishì kāfēi?", vietnamese: "Bạn uống trà hay cà phê?" },
          { traditional: "你要冰的還是熱的？", pinyin: "Nǐ yào bīng de háishì rè de?", vietnamese: "Bạn lấy lạnh hay nóng?" },
        ],
      },
    ],
  },
  20: {
    vocabulary: [
      { id: "vx_20_1", traditional: "住", pinyin: "Zhù", zhuyin: "ㄓㄨˋ", vietnamese: "Sống, ở", partOfSpeech: "Động từ", exampleTraditional: "我住在台北。", examplePinyin: "Wǒ zhù zài Táiběi.", exampleVietnamese: "Tôi sống ở Đài Bắc." },
      { id: "vx_20_2", traditional: "學", pinyin: "Xué", zhuyin: "ㄒㄩㄝˊ", vietnamese: "Học", partOfSpeech: "Động từ", exampleTraditional: "我學中文學了半年。", examplePinyin: "Wǒ xué zhōngwén xué le bàn nián.", exampleVietnamese: "Tôi học tiếng Trung được nửa năm." },
      { id: "vx_20_3", traditional: "興趣", pinyin: "Xìngqù", zhuyin: "ㄒㄧㄥˋ ㄑㄩˋ", vietnamese: "Sở thích", partOfSpeech: "Danh từ", exampleTraditional: "我的興趣是唱歌。", examplePinyin: "Wǒ de xìngqù shì chànggē.", exampleVietnamese: "Sở thích của tôi là hát." },
      { id: "vx_20_4", traditional: "請多指教", pinyin: "Qǐng duō zhǐjiào", zhuyin: "ㄑㄧㄥˇ ㄉㄨㄛ ㄓˇ ㄐㄧㄠˋ", vietnamese: "Mong được giúp đỡ", partOfSpeech: "Cụm từ", exampleTraditional: "我是新來的同學，請多指教。", examplePinyin: "Wǒ shì xīn lái de tóngxué, qǐng duō zhǐjiào.", exampleVietnamese: "Tôi là bạn học mới, mong mọi người giúp đỡ." },
    ],
    grammar: [
      {
        title: "Hỏi tuổi: 幾歲 và 多大",
        explanation: "Hỏi trẻ em dùng 幾歲, hỏi người lớn dùng 多大 hoặc 多大年紀. Nói tuổi không cần 是.",
        structure: "Chủ ngữ + Số + 歲",
        examples: [
          { traditional: "你今年多大？", pinyin: "Nǐ jīnnián duō dà?", vietnamese: "Năm nay bạn bao nhiêu tuổi?" },
          { traditional: "我二十二歲。", pinyin: "Wǒ èrshí'èr suì.", vietnamese: "Tôi 22 tuổi." },
        ],
      },
    ],
  },
  21: {
    vocabulary: [
      { id: "vx_21_1", traditional: "黑板", pinyin: "Hēibǎn", zhuyin: "ㄏㄟ ㄅㄢˇ", vietnamese: "Bảng đen", partOfSpeech: "Danh từ", exampleTraditional: "老師在黑板上寫字。", examplePinyin: "Lǎoshī zài hēibǎn shàng xiě zì.", exampleVietnamese: "Thầy viết chữ lên bảng." },
      { id: "vx_21_2", traditional: "電腦", pinyin: "Diànnǎo", zhuyin: "ㄉㄧㄢˋ ㄋㄠˇ", vietnamese: "Máy tính", partOfSpeech: "Danh từ", exampleTraditional: "教室裡有一台電腦。", examplePinyin: "Jiàoshì lǐ yǒu yì tái diànnǎo.", exampleVietnamese: "Trong lớp có một chiếc máy tính." },
      { id: "vx_21_3", traditional: "本子", pinyin: "Běnzi", zhuyin: "ㄅㄣˇ ㄗ˙", vietnamese: "Quyển vở", partOfSpeech: "Danh từ", exampleTraditional: "請把本子打開。", examplePinyin: "Qǐng bǎ běnzi dǎkāi.", exampleVietnamese: "Hãy mở vở ra." },
      { id: "vx_21_4", traditional: "裡", pinyin: "Lǐ", zhuyin: "ㄌㄧˇ", vietnamese: "Trong", partOfSpeech: "Phương vị từ", exampleTraditional: "書包裡有三本書。", examplePinyin: "Shūbāo lǐ yǒu sān běn shū.", exampleVietnamese: "Trong cặp có ba quyển sách." },
    ],
    grammar: [
      {
        title: "Phương vị từ: 上, 下, 裡",
        explanation: "Phương vị từ đặt sau danh từ: 桌子上 (trên bàn), 椅子下 (dưới ghế), 書包裡 (trong cặp).",
        structure: "在 + Danh từ + 上／下／裡",
        examples: [
          { traditional: "書在桌子上。", pinyin: "Shū zài zhuōzi shàng.", vietnamese: "Sách ở trên bàn." },
          { traditional: "筆在書包裡。", pinyin: "Bǐ zài shūbāo lǐ.", vietnamese: "Bút ở trong cặp." },
        ],
      },
    ],
  },
  22: {
    vocabulary: [
      { id: "vx_22_1", traditional: "銀行", pinyin: "Yínháng", zhuyin: "ㄧㄣˊ ㄏㄤˊ", vietnamese: "Ngân hàng", partOfSpeech: "Danh từ", exampleTraditional: "我要去銀行換錢。", examplePinyin: "Wǒ yào qù yínháng huàn qián.", exampleVietnamese: "Tôi muốn đến ngân hàng đổi tiền." },
      { id: "vx_22_2", traditional: "超市", pinyin: "Chāoshì", zhuyin: "ㄔㄠ ㄕˋ", vietnamese: "Siêu thị", partOfSpeech: "Danh từ", exampleTraditional: "超市裡的水果很新鮮。", examplePinyin: "Chāoshì lǐ de shuǐguǒ hěn xīnxiān.", exampleVietnamese: "Trái cây trong siêu thị rất tươi." },
      { id: "vx_22_3", traditional: "圖書館", pinyin: "Túshūguǎn", zhuyin: "ㄊㄨˊ ㄕㄨ ㄍㄨㄢˇ", vietnamese: "Thư viện", partOfSpeech: "Danh từ", exampleTraditional: "我常去圖書館看書。", examplePinyin: "Wǒ cháng qù túshūguǎn kàn shū.", exampleVietnamese: "Tôi hay đến thư viện đọc sách." },
      { id: "vx_22_4", traditional: "便利商店", pinyin: "Biànlì shāngdiàn", zhuyin: "ㄅㄧㄢˋ ㄌㄧˋ ㄕㄤ ㄉㄧㄢˋ", vietnamese: "Cửa hàng tiện lợi", partOfSpeech: "Danh từ", exampleTraditional: "樓下有一家便利商店。", examplePinyin: "Lóuxià yǒu yì jiā biànlì shāngdiàn.", exampleVietnamese: "Dưới lầu có một cửa hàng tiện lợi." },
    ],
    grammar: [
      {
        title: "去 + nơi chốn + làm gì",
        explanation: "Muốn nói đi đâu để làm gì, đặt nơi chốn ngay sau 去, rồi đến việc làm.",
        structure: "Chủ ngữ + 去 + Nơi chốn + Động từ",
        examples: [
          { traditional: "我去超市買東西。", pinyin: "Wǒ qù chāoshì mǎi dōngxi.", vietnamese: "Tôi đi siêu thị mua đồ." },
          { traditional: "他去醫院看醫生。", pinyin: "Tā qù yīyuàn kàn yīshēng.", vietnamese: "Anh ấy đi bệnh viện khám bệnh." },
        ],
      },
    ],
  },
  23: {
    vocabulary: [
      { id: "vx_23_1", traditional: "火車", pinyin: "Huǒchē", zhuyin: "ㄏㄨㄛˇ ㄔㄜ", vietnamese: "Tàu hỏa", partOfSpeech: "Danh từ", exampleTraditional: "我坐火車去台中。", examplePinyin: "Wǒ zuò huǒchē qù Táizhōng.", exampleVietnamese: "Tôi đi tàu hỏa đến Đài Trung." },
      { id: "vx_23_2", traditional: "機車", pinyin: "Jīchē", zhuyin: "ㄐㄧ ㄔㄜ", vietnamese: "Xe máy", partOfSpeech: "Danh từ", exampleTraditional: "在台灣很多人騎機車。", examplePinyin: "Zài Táiwān hěn duō rén qí jīchē.", exampleVietnamese: "Ở Đài Loan nhiều người đi xe máy." },
      { id: "vx_23_3", traditional: "腳踏車", pinyin: "Jiǎotàchē", zhuyin: "ㄐㄧㄠˇ ㄊㄚˋ ㄔㄜ", vietnamese: "Xe đạp", partOfSpeech: "Danh từ", exampleTraditional: "我騎腳踏車去學校。", examplePinyin: "Wǒ qí jiǎotàchē qù xuéxiào.", exampleVietnamese: "Tôi đạp xe đến trường." },
      { id: "vx_23_4", traditional: "走路", pinyin: "Zǒulù", zhuyin: "ㄗㄡˇ ㄌㄨˋ", vietnamese: "Đi bộ", partOfSpeech: "Động từ", exampleTraditional: "我家很近，走路五分鐘。", examplePinyin: "Wǒ jiā hěn jìn, zǒulù wǔ fēnzhōng.", exampleVietnamese: "Nhà tôi rất gần, đi bộ 5 phút." },
    ],
    grammar: [
      {
        title: "Phương tiện với 坐 và 騎",
        explanation: "Phương tiện có ghế ngồi trong dùng 坐; xe hai bánh, ngựa dùng 騎. Cụm phương tiện đứng trước động từ chính.",
        structure: "坐／騎 + Phương tiện + 去 + Nơi chốn",
        examples: [
          { traditional: "我坐捷運去學校。", pinyin: "Wǒ zuò jiéyùn qù xuéxiào.", vietnamese: "Tôi đi tàu điện đến trường." },
          { traditional: "他騎機車上班。", pinyin: "Tā qí jīchē shàngbān.", vietnamese: "Anh ấy đi xe máy đi làm." },
        ],
      },
    ],
  },
  24: {
    vocabulary: [
      { id: "vx_24_1", traditional: "唱歌", pinyin: "Chànggē", zhuyin: "ㄔㄤˋ ㄍㄜ", vietnamese: "Hát", partOfSpeech: "Động từ", exampleTraditional: "我喜歡唱歌。", examplePinyin: "Wǒ xǐhuān chànggē.", exampleVietnamese: "Tôi thích hát." },
      { id: "vx_24_2", traditional: "旅行", pinyin: "Lǚxíng", zhuyin: "ㄌㄩˇ ㄒㄧㄥˊ", vietnamese: "Du lịch", partOfSpeech: "Động từ / Danh từ", exampleTraditional: "暑假我想去旅行。", examplePinyin: "Shǔjià wǒ xiǎng qù lǚxíng.", exampleVietnamese: "Kỳ nghỉ hè tôi muốn đi du lịch." },
      { id: "vx_24_3", traditional: "打籃球", pinyin: "Dǎ lánqiú", zhuyin: "ㄉㄚˇ ㄌㄢˊ ㄑㄧㄡˊ", vietnamese: "Chơi bóng rổ", partOfSpeech: "Động từ", exampleTraditional: "他每天下午打籃球。", examplePinyin: "Tā měitiān xiàwǔ dǎ lánqiú.", exampleVietnamese: "Chiều nào anh ấy cũng chơi bóng rổ." },
      { id: "vx_24_4", traditional: "常常", pinyin: "Chángcháng", zhuyin: "ㄔㄤˊ ㄔㄤˊ", vietnamese: "Thường xuyên", partOfSpeech: "Phó từ", exampleTraditional: "我常常在家聽音樂。", examplePinyin: "Wǒ chángcháng zài jiā tīng yīnyuè.", exampleVietnamese: "Tôi thường nghe nhạc ở nhà." },
    ],
    grammar: [
      {
        title: "喜歡 + động từ",
        explanation: "喜歡 có thể đi với danh từ hoặc với cả một hành động.",
        structure: "Chủ ngữ + 喜歡 + Động từ (+ Tân ngữ)",
        examples: [
          { traditional: "我喜歡聽音樂。", pinyin: "Wǒ xǐhuān tīng yīnyuè.", vietnamese: "Tôi thích nghe nhạc." },
          { traditional: "你喜歡做什麼？", pinyin: "Nǐ xǐhuān zuò shénme?", vietnamese: "Bạn thích làm gì?" },
        ],
      },
    ],
  },
  25: {
    vocabulary: [
      { id: "vx_25_1", traditional: "便宜", pinyin: "Piányí", zhuyin: "ㄆㄧㄢˊ ㄧˊ", vietnamese: "Rẻ", partOfSpeech: "Tính từ", exampleTraditional: "這件衣服很便宜。", examplePinyin: "Zhè jiàn yīfu hěn piányí.", exampleVietnamese: "Bộ quần áo này rất rẻ." },
      { id: "vx_25_2", traditional: "要", pinyin: "Yào", zhuyin: "ㄧㄠˋ", vietnamese: "Muốn, cần", partOfSpeech: "Động từ", exampleTraditional: "我要兩個麵包。", examplePinyin: "Wǒ yào liǎng ge miànbāo.", exampleVietnamese: "Tôi muốn hai cái bánh mì." },
      { id: "vx_25_3", traditional: "一共", pinyin: "Yígòng", zhuyin: "ㄧˊ ㄍㄨㄥˋ", vietnamese: "Tổng cộng", partOfSpeech: "Phó từ", exampleTraditional: "一共三百五十塊。", examplePinyin: "Yígòng sānbǎi wǔshí kuài.", exampleVietnamese: "Tổng cộng 350 đồng." },
      { id: "vx_25_4", traditional: "付錢", pinyin: "Fùqián", zhuyin: "ㄈㄨˋ ㄑㄧㄢˊ", vietnamese: "Trả tiền", partOfSpeech: "Động từ", exampleTraditional: "請在這裡付錢。", examplePinyin: "Qǐng zài zhèlǐ fùqián.", exampleVietnamese: "Vui lòng trả tiền ở đây." },
    ],
    grammar: [
      {
        title: "太…了 (quá…)",
        explanation: "太 + tính từ + 了 diễn tả mức độ quá, thường mang ý phàn nàn hoặc cảm thán.",
        structure: "太 + Tính từ + 了",
        examples: [
          { traditional: "這個太貴了！", pinyin: "Zhège tài guì le!", vietnamese: "Cái này đắt quá!" },
          { traditional: "太好了！", pinyin: "Tài hǎo le!", vietnamese: "Tuyệt quá!" },
        ],
      },
    ],
  },
  26: {
    vocabulary: [
      { id: "vx_26_1", traditional: "颳風", pinyin: "Guāfēng", zhuyin: "ㄍㄨㄚ ㄈㄥ", vietnamese: "Có gió, gió thổi", partOfSpeech: "Động từ", exampleTraditional: "今天颳風，有點冷。", examplePinyin: "Jīntiān guāfēng, yǒudiǎn lěng.", exampleVietnamese: "Hôm nay có gió, hơi lạnh." },
      { id: "vx_26_2", traditional: "溫度", pinyin: "Wēndù", zhuyin: "ㄨㄣ ㄉㄨˋ", vietnamese: "Nhiệt độ", partOfSpeech: "Danh từ", exampleTraditional: "今天的溫度是三十度。", examplePinyin: "Jīntiān de wēndù shì sānshí dù.", exampleVietnamese: "Nhiệt độ hôm nay là 30 độ." },
      { id: "vx_26_3", traditional: "雨傘", pinyin: "Yǔsǎn", zhuyin: "ㄩˇ ㄙㄢˇ", vietnamese: "Cái ô", partOfSpeech: "Danh từ", exampleTraditional: "下雨了，記得帶雨傘。", examplePinyin: "Xiàyǔ le, jìde dài yǔsǎn.", exampleVietnamese: "Trời mưa rồi, nhớ mang ô." },
      { id: "vx_26_4", traditional: "涼快", pinyin: "Liángkuai", zhuyin: "ㄌㄧㄤˊ ㄎㄨㄞ˙", vietnamese: "Mát mẻ", partOfSpeech: "Tính từ", exampleTraditional: "晚上比較涼快。", examplePinyin: "Wǎnshang bǐjiào liángkuai.", exampleVietnamese: "Buổi tối mát hơn." },
    ],
    grammar: [
      {
        title: "Trợ từ 了 chỉ thay đổi",
        explanation: "了 ở cuối câu cho biết tình huống đã thay đổi so với trước.",
        structure: "Câu + 了",
        examples: [
          { traditional: "下雨了。", pinyin: "Xiàyǔ le.", vietnamese: "Trời mưa rồi." },
          { traditional: "天氣冷了。", pinyin: "Tiānqì lěng le.", vietnamese: "Trời lạnh rồi." },
        ],
      },
    ],
  },
  27: {
    vocabulary: [
      { id: "vx_27_1", traditional: "歷史", pinyin: "Lìshǐ", zhuyin: "ㄌㄧˋ ㄕˇ", vietnamese: "Lịch sử", partOfSpeech: "Danh từ", exampleTraditional: "我對台灣歷史很有興趣。", examplePinyin: "Wǒ duì Táiwān lìshǐ hěn yǒu xìngqù.", exampleVietnamese: "Tôi rất quan tâm lịch sử Đài Loan." },
      { id: "vx_27_2", traditional: "容易", pinyin: "Róngyì", zhuyin: "ㄖㄨㄥˊ ㄧˋ", vietnamese: "Dễ", partOfSpeech: "Tính từ", exampleTraditional: "中文不容易，可是很有意思。", examplePinyin: "Zhōngwén bù róngyì, kěshì hěn yǒu yìsi.", exampleVietnamese: "Tiếng Trung không dễ nhưng rất thú vị." },
      { id: "vx_27_3", traditional: "考試", pinyin: "Kǎoshì", zhuyin: "ㄎㄠˇ ㄕˋ", vietnamese: "Thi, kỳ thi", partOfSpeech: "Danh từ / Động từ", exampleTraditional: "明天有數學考試。", examplePinyin: "Míngtiān yǒu shùxué kǎoshì.", exampleVietnamese: "Ngày mai có bài thi toán." },
      { id: "vx_27_4", traditional: "功課", pinyin: "Gōngkè", zhuyin: "ㄍㄨㄥ ㄎㄜˋ", vietnamese: "Bài tập về nhà", partOfSpeech: "Danh từ", exampleTraditional: "今天的功課很多。", examplePinyin: "Jīntiān de gōngkè hěn duō.", exampleVietnamese: "Bài tập hôm nay rất nhiều." },
    ],
    grammar: [
      {
        title: "有一點 và 一點",
        explanation: "有一點 (hơi) đứng trước tính từ, thường mang ý không hài lòng. 一點 đứng sau tính từ khi so sánh, đề nghị.",
        structure: "有一點 + Tính từ ／ Tính từ + 一點",
        examples: [
          { traditional: "數學課有一點難。", pinyin: "Shùxué kè yǒu yìdiǎn nán.", vietnamese: "Môn toán hơi khó." },
          { traditional: "請說慢一點。", pinyin: "Qǐng shuō màn yìdiǎn.", vietnamese: "Xin nói chậm một chút." },
        ],
      },
    ],
  },
  28: {
    vocabulary: [
      { id: "vx_28_1", traditional: "公司", pinyin: "Gōngsī", zhuyin: "ㄍㄨㄥ ㄙ", vietnamese: "Công ty", partOfSpeech: "Danh từ", exampleTraditional: "我在一家電子公司工作。", examplePinyin: "Wǒ zài yì jiā diànzǐ gōngsī gōngzuò.", exampleVietnamese: "Tôi làm ở một công ty điện tử." },
      { id: "vx_28_2", traditional: "工廠", pinyin: "Gōngchǎng", zhuyin: "ㄍㄨㄥ ㄔㄤˇ", vietnamese: "Nhà máy", partOfSpeech: "Danh từ", exampleTraditional: "他在工廠上班。", examplePinyin: "Tā zài gōngchǎng shàngbān.", exampleVietnamese: "Anh ấy làm ở nhà máy." },
      { id: "vx_28_3", traditional: "護士", pinyin: "Hùshì", zhuyin: "ㄏㄨˋ ㄕˋ", vietnamese: "Y tá", partOfSpeech: "Danh từ", exampleTraditional: "我姐姐是護士。", examplePinyin: "Wǒ jiějie shì hùshì.", exampleVietnamese: "Chị tôi là y tá." },
      { id: "vx_28_4", traditional: "上班", pinyin: "Shàngbān", zhuyin: "ㄕㄤˋ ㄅㄢ", vietnamese: "Đi làm", partOfSpeech: "Động từ", exampleTraditional: "我每天八點上班。", examplePinyin: "Wǒ měitiān bā diǎn shàngbān.", exampleVietnamese: "Tôi đi làm lúc 8 giờ mỗi ngày." },
    ],
    grammar: [
      {
        title: "在 + nơi chốn + động từ",
        explanation: "Khi nói làm việc ở đâu, cụm 在 + nơi chốn đặt trước động từ.",
        structure: "Chủ ngữ + 在 + Nơi chốn + Động từ",
        examples: [
          { traditional: "我在醫院工作。", pinyin: "Wǒ zài yīyuàn gōngzuò.", vietnamese: "Tôi làm việc ở bệnh viện." },
          { traditional: "她在公司上班。", pinyin: "Tā zài gōngsī shàngbān.", vietnamese: "Cô ấy đi làm ở công ty." },
        ],
      },
    ],
  },
  29: {
    vocabulary: [
      { id: "vx_29_1", traditional: "頭痛", pinyin: "Tóutòng", zhuyin: "ㄊㄡˊ ㄊㄨㄥˋ", vietnamese: "Đau đầu", partOfSpeech: "Động từ", exampleTraditional: "我今天有點頭痛。", examplePinyin: "Wǒ jīntiān yǒudiǎn tóutòng.", exampleVietnamese: "Hôm nay tôi hơi đau đầu." },
      { id: "vx_29_2", traditional: "感冒", pinyin: "Gǎnmào", zhuyin: "ㄍㄢˇ ㄇㄠˋ", vietnamese: "Cảm cúm", partOfSpeech: "Động từ / Danh từ", exampleTraditional: "我感冒了，不能去上課。", examplePinyin: "Wǒ gǎnmào le, bù néng qù shàngkè.", exampleVietnamese: "Tôi bị cảm, không đi học được." },
      { id: "vx_29_3", traditional: "睏", pinyin: "Kùn", zhuyin: "ㄎㄨㄣˋ", vietnamese: "Buồn ngủ", partOfSpeech: "Tính từ", exampleTraditional: "我昨天睡得很晚，現在好睏。", examplePinyin: "Wǒ zuótiān shuì de hěn wǎn, xiànzài hǎo kùn.", exampleVietnamese: "Hôm qua tôi ngủ muộn, giờ buồn ngủ quá." },
      { id: "vx_29_4", traditional: "舒服", pinyin: "Shūfu", zhuyin: "ㄕㄨ ㄈㄨ˙", vietnamese: "Dễ chịu, khỏe", partOfSpeech: "Tính từ", exampleTraditional: "你哪裡不舒服？", examplePinyin: "Nǐ nǎlǐ bù shūfu?", exampleVietnamese: "Bạn thấy khó chịu ở đâu?" },
    ],
    grammar: [
      {
        title: "Câu hỏi chính phản (A不A)",
        explanation: "Lặp động từ hoặc tính từ dạng khẳng định rồi phủ định để hỏi. Không thêm 嗎.",
        structure: "Động từ/Tính từ + 不 + Động từ/Tính từ？",
        examples: [
          { traditional: "你累不累？", pinyin: "Nǐ lèi bú lèi?", vietnamese: "Bạn có mệt không?" },
          { traditional: "你要不要休息？", pinyin: "Nǐ yào bú yào xiūxí?", vietnamese: "Bạn có muốn nghỉ không?" },
        ],
      },
    ],
  },
  30: {
    vocabulary: [
      { id: "vx_30_1", traditional: "緊張", pinyin: "Jǐnzhāng", zhuyin: "ㄐㄧㄣˇ ㄓㄤ", vietnamese: "Căng thẳng, hồi hộp", partOfSpeech: "Tính từ", exampleTraditional: "明天考試，我很緊張。", examplePinyin: "Míngtiān kǎoshì, wǒ hěn jǐnzhāng.", exampleVietnamese: "Mai thi, tôi rất hồi hộp." },
      { id: "vx_30_2", traditional: "害怕", pinyin: "Hàipà", zhuyin: "ㄏㄞˋ ㄆㄚˋ", vietnamese: "Sợ", partOfSpeech: "Động từ", exampleTraditional: "我妹妹害怕狗。", examplePinyin: "Wǒ mèimei hàipà gǒu.", exampleVietnamese: "Em gái tôi sợ chó." },
      { id: "vx_30_3", traditional: "想家", pinyin: "Xiǎngjiā", zhuyin: "ㄒㄧㄤˇ ㄐㄧㄚ", vietnamese: "Nhớ nhà", partOfSpeech: "Động từ", exampleTraditional: "剛來台灣的時候，我很想家。", examplePinyin: "Gāng lái Táiwān de shíhou, wǒ hěn xiǎngjiā.", exampleVietnamese: "Lúc mới sang Đài, tôi rất nhớ nhà." },
      { id: "vx_30_4", traditional: "所以", pinyin: "Suǒyǐ", zhuyin: "ㄙㄨㄛˇ ㄧˇ", vietnamese: "Cho nên", partOfSpeech: "Liên từ", exampleTraditional: "因為下雨，所以我沒出去。", examplePinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒ méi chūqù.", exampleVietnamese: "Vì trời mưa nên tôi không ra ngoài." },
    ],
    grammar: [
      {
        title: "因為…所以… (vì…nên…)",
        explanation: "因為 nêu nguyên nhân, 所以 nêu kết quả. Có thể bỏ một trong hai.",
        structure: "因為 + Nguyên nhân，所以 + Kết quả",
        examples: [
          { traditional: "因為考試，所以我很緊張。", pinyin: "Yīnwèi kǎoshì, suǒyǐ wǒ hěn jǐnzhāng.", vietnamese: "Vì đi thi nên tôi rất hồi hộp." },
          { traditional: "我很開心，因為明天放假。", pinyin: "Wǒ hěn kāixīn, yīnwèi míngtiān fàngjià.", vietnamese: "Tôi rất vui vì mai được nghỉ." },
        ],
      },
    ],
  },
  31: {
    vocabulary: [
      { id: "vx_31_1", traditional: "吧", pinyin: "Ba", zhuyin: "ㄅㄚ˙", vietnamese: "Nhé, đi (trợ từ đề nghị)", partOfSpeech: "Trợ từ", exampleTraditional: "我們一起去吃飯吧。", examplePinyin: "Wǒmen yìqǐ qù chīfàn ba.", exampleVietnamese: "Chúng ta cùng đi ăn nhé." },
      { id: "vx_31_2", traditional: "有空", pinyin: "Yǒu kòng", zhuyin: "ㄧㄡˇ ㄎㄨㄥˋ", vietnamese: "Rảnh", partOfSpeech: "Động từ", exampleTraditional: "你今天晚上有空嗎？", examplePinyin: "Nǐ jīntiān wǎnshang yǒu kòng ma?", exampleVietnamese: "Tối nay bạn rảnh không?" },
      { id: "vx_31_3", traditional: "約", pinyin: "Yuē", zhuyin: "ㄩㄝ", vietnamese: "Hẹn", partOfSpeech: "Động từ", exampleTraditional: "我約了朋友去看電影。", examplePinyin: "Wǒ yuē le péngyǒu qù kàn diànyǐng.", exampleVietnamese: "Tôi hẹn bạn đi xem phim." },
      { id: "vx_31_4", traditional: "改天", pinyin: "Gǎitiān", zhuyin: "ㄍㄞˇ ㄊㄧㄢ", vietnamese: "Hôm khác", partOfSpeech: "Phó từ", exampleTraditional: "今天不行，我們改天吧。", examplePinyin: "Jīntiān bù xíng, wǒmen gǎitiān ba.", exampleVietnamese: "Hôm nay không được, hôm khác nhé." },
    ],
    grammar: [
      {
        title: "Rủ rê với 吧 và 好嗎",
        explanation: "吧 cuối câu mang ý đề nghị. 好嗎 / 怎麼樣 thêm sau một đề nghị để hỏi ý người kia.",
        structure: "Đề nghị + 吧 ／ Đề nghị，好嗎？",
        examples: [
          { traditional: "我們去喝咖啡吧。", pinyin: "Wǒmen qù hē kāfēi ba.", vietnamese: "Chúng ta đi uống cà phê nhé." },
          { traditional: "明天一起去，好嗎？", pinyin: "Míngtiān yìqǐ qù, hǎo ma?", vietnamese: "Mai cùng đi nhé, được không?" },
        ],
      },
    ],
  },
  32: {
    vocabulary: [
      { id: "vx_32_1", traditional: "站", pinyin: "Zhàn", zhuyin: "ㄓㄢˋ", vietnamese: "Bến, ga", partOfSpeech: "Danh từ", exampleTraditional: "下一站是台北車站。", examplePinyin: "Xià yí zhàn shì Táiběi chēzhàn.", exampleVietnamese: "Ga tiếp theo là ga Đài Bắc." },
      { id: "vx_32_2", traditional: "下車", pinyin: "Xiàchē", zhuyin: "ㄒㄧㄚˋ ㄔㄜ", vietnamese: "Xuống xe", partOfSpeech: "Động từ", exampleTraditional: "我要在這裡下車。", examplePinyin: "Wǒ yào zài zhèlǐ xiàchē.", exampleVietnamese: "Tôi muốn xuống xe ở đây." },
      { id: "vx_32_3", traditional: "換車", pinyin: "Huànchē", zhuyin: "ㄏㄨㄢˋ ㄔㄜ", vietnamese: "Đổi xe, chuyển tuyến", partOfSpeech: "Động từ", exampleTraditional: "去機場要在台北換車。", examplePinyin: "Qù jīchǎng yào zài Táiběi huànchē.", exampleVietnamese: "Đi sân bay phải đổi tàu ở Đài Bắc." },
      { id: "vx_32_4", traditional: "多久", pinyin: "Duōjiǔ", zhuyin: "ㄉㄨㄛ ㄐㄧㄡˇ", vietnamese: "Bao lâu", partOfSpeech: "Đại từ nghi vấn", exampleTraditional: "坐捷運到學校要多久？", examplePinyin: "Zuò jiéyùn dào xuéxiào yào duōjiǔ?", exampleVietnamese: "Đi tàu điện đến trường mất bao lâu?" },
    ],
    grammar: [
      {
        title: "從…到… (từ…đến…)",
        explanation: "從 chỉ điểm bắt đầu, 到 chỉ điểm kết thúc, dùng cho cả nơi chốn và thời gian.",
        structure: "從 + A + 到 + B",
        examples: [
          { traditional: "從我家到學校要二十分鐘。", pinyin: "Cóng wǒ jiā dào xuéxiào yào èrshí fēnzhōng.", vietnamese: "Từ nhà tôi đến trường mất 20 phút." },
          { traditional: "從台北到高雄坐高鐵很快。", pinyin: "Cóng Táiběi dào Gāoxióng zuò gāotiě hěn kuài.", vietnamese: "Từ Đài Bắc đến Cao Hùng đi tàu cao tốc rất nhanh." },
        ],
      },
    ],
  },
  33: {
    vocabulary: [
      { id: "vx_33_1", traditional: "左轉", pinyin: "Zuǒ zhuǎn", zhuyin: "ㄗㄨㄛˇ ㄓㄨㄢˇ", vietnamese: "Rẽ trái", partOfSpeech: "Động từ", exampleTraditional: "到了路口請左轉。", examplePinyin: "Dào le lùkǒu qǐng zuǒ zhuǎn.", exampleVietnamese: "Đến ngã tư thì rẽ trái." },
      { id: "vx_33_2", traditional: "右轉", pinyin: "Yòu zhuǎn", zhuyin: "ㄧㄡˋ ㄓㄨㄢˇ", vietnamese: "Rẽ phải", partOfSpeech: "Động từ", exampleTraditional: "過了銀行再右轉。", examplePinyin: "Guò le yínháng zài yòu zhuǎn.", exampleVietnamese: "Qua ngân hàng rồi rẽ phải." },
      { id: "vx_33_3", traditional: "一直走", pinyin: "Yìzhí zǒu", zhuyin: "ㄧˋ ㄓˊ ㄗㄡˇ", vietnamese: "Đi thẳng", partOfSpeech: "Cụm động từ", exampleTraditional: "一直走就到了。", examplePinyin: "Yìzhí zǒu jiù dào le.", exampleVietnamese: "Cứ đi thẳng là tới." },
      { id: "vx_33_4", traditional: "對面", pinyin: "Duìmiàn", zhuyin: "ㄉㄨㄟˋ ㄇㄧㄢˋ", vietnamese: "Đối diện", partOfSpeech: "Phương vị từ", exampleTraditional: "郵局在學校對面。", examplePinyin: "Yóujú zài xuéxiào duìmiàn.", exampleVietnamese: "Bưu điện ở đối diện trường." },
      { id: "vx_33_5", traditional: "附近", pinyin: "Fùjìn", zhuyin: "ㄈㄨˋ ㄐㄧㄣˋ", vietnamese: "Gần đây, lân cận", partOfSpeech: "Danh từ", exampleTraditional: "這附近有捷運站嗎？", examplePinyin: "Zhè fùjìn yǒu jiéyùn zhàn ma?", exampleVietnamese: "Gần đây có ga tàu điện không?" },
    ],
    grammar: [
      {
        title: "Hỏi đường với 怎麼走",
        explanation: "怎麼 + động từ hỏi cách làm. 怎麼走 nghĩa là 'đi thế nào'.",
        structure: "Nơi chốn + 怎麼走？",
        examples: [
          { traditional: "請問，火車站怎麼走？", pinyin: "Qǐngwèn, huǒchēzhàn zěnme zǒu?", vietnamese: "Xin hỏi, ga tàu đi thế nào?" },
          { traditional: "一直走，然後左轉。", pinyin: "Yìzhí zǒu, ránhòu zuǒ zhuǎn.", vietnamese: "Đi thẳng, sau đó rẽ trái." },
        ],
      },
    ],
  },
  34: {
    vocabulary: [
      { id: "vx_34_1", traditional: "櫃檯", pinyin: "Guìtái", zhuyin: "ㄍㄨㄟˋ ㄊㄞˊ", vietnamese: "Quầy lễ tân", partOfSpeech: "Danh từ", exampleTraditional: "請到櫃檯辦入住。", examplePinyin: "Qǐng dào guìtái bàn rùzhù.", exampleVietnamese: "Vui lòng đến quầy lễ tân làm thủ tục nhận phòng." },
      { id: "vx_34_2", traditional: "入住", pinyin: "Rùzhù", zhuyin: "ㄖㄨˋ ㄓㄨˋ", vietnamese: "Nhận phòng", partOfSpeech: "Động từ", exampleTraditional: "幾點可以入住？", examplePinyin: "Jǐ diǎn kěyǐ rùzhù?", exampleVietnamese: "Mấy giờ thì được nhận phòng?" },
      { id: "vx_34_3", traditional: "早餐", pinyin: "Zǎocān", zhuyin: "ㄗㄠˇ ㄘㄢ", vietnamese: "Bữa sáng", partOfSpeech: "Danh từ", exampleTraditional: "房價有包含早餐嗎？", examplePinyin: "Fángjià yǒu bāohán zǎocān ma?", exampleVietnamese: "Giá phòng có bao gồm bữa sáng không?" },
      { id: "vx_34_4", traditional: "單人房", pinyin: "Dānrénfáng", zhuyin: "ㄉㄢ ㄖㄣˊ ㄈㄤˊ", vietnamese: "Phòng đơn", partOfSpeech: "Danh từ", exampleTraditional: "我想訂一間單人房。", examplePinyin: "Wǒ xiǎng dìng yì jiān dānrénfáng.", exampleVietnamese: "Tôi muốn đặt một phòng đơn." },
    ],
    grammar: [
      {
        title: "可以 (có thể, được phép)",
        explanation: "可以 dùng để xin phép hoặc nói việc gì được phép làm.",
        structure: "Chủ ngữ + 可以 + Động từ",
        examples: [
          { traditional: "我可以早一點入住嗎？", pinyin: "Wǒ kěyǐ zǎo yìdiǎn rùzhù ma?", vietnamese: "Tôi có thể nhận phòng sớm hơn không?" },
          { traditional: "房間裡不可以抽菸。", pinyin: "Fángjiān lǐ bù kěyǐ chōuyān.", vietnamese: "Không được hút thuốc trong phòng." },
        ],
      },
    ],
  },
  35: {
    vocabulary: [
      { id: "vx_35_1", traditional: "越南盾", pinyin: "Yuènán dùn", zhuyin: "ㄩㄝˋ ㄋㄢˊ ㄉㄨㄣˋ", vietnamese: "Đồng Việt Nam", partOfSpeech: "Danh từ", exampleTraditional: "這裡可以換越南盾嗎？", examplePinyin: "Zhèlǐ kěyǐ huàn Yuènán dùn ma?", exampleVietnamese: "Ở đây có đổi được tiền Việt không?" },
      { id: "vx_35_2", traditional: "匯率", pinyin: "Huìlǜ", zhuyin: "ㄏㄨㄟˋ ㄌㄩˋ", vietnamese: "Tỷ giá", partOfSpeech: "Danh từ", exampleTraditional: "今天的匯率是多少？", examplePinyin: "Jīntiān de huìlǜ shì duōshǎo?", exampleVietnamese: "Tỷ giá hôm nay là bao nhiêu?" },
      { id: "vx_35_3", traditional: "存錢", pinyin: "Cúnqián", zhuyin: "ㄘㄨㄣˊ ㄑㄧㄢˊ", vietnamese: "Gửi tiền, tiết kiệm", partOfSpeech: "Động từ", exampleTraditional: "我每個月存一點錢。", examplePinyin: "Wǒ měi ge yuè cún yìdiǎn qián.", exampleVietnamese: "Mỗi tháng tôi để dành một ít tiền." },
      { id: "vx_35_4", traditional: "領錢", pinyin: "Lǐngqián", zhuyin: "ㄌㄧㄥˇ ㄑㄧㄢˊ", vietnamese: "Rút tiền", partOfSpeech: "Động từ", exampleTraditional: "我要去提款機領錢。", examplePinyin: "Wǒ yào qù tíkuǎnjī lǐngqián.", exampleVietnamese: "Tôi phải ra cây ATM rút tiền." },
    ],
    grammar: [
      {
        title: "Cụm động từ liên tiếp: 去 + V",
        explanation: "Hai động từ đi liền nhau theo thứ tự xảy ra: đi đâu trước, làm gì sau.",
        structure: "Chủ ngữ + 去 + Nơi chốn + Động từ 2",
        examples: [
          { traditional: "我去銀行換錢。", pinyin: "Wǒ qù yínháng huàn qián.", vietnamese: "Tôi đi ngân hàng đổi tiền." },
          { traditional: "他去郵局寄信。", pinyin: "Tā qù yóujú jì xìn.", vietnamese: "Anh ấy đi bưu điện gửi thư." },
        ],
      },
    ],
  },
  36: {
    vocabulary: [
      { id: "vx_36_1", traditional: "郵票", pinyin: "Yóupiào", zhuyin: "ㄧㄡˊ ㄆㄧㄠˋ", vietnamese: "Tem thư", partOfSpeech: "Danh từ", exampleTraditional: "寄到越南要貼多少錢的郵票？", examplePinyin: "Jì dào Yuènán yào tiē duōshǎo qián de yóupiào?", exampleVietnamese: "Gửi về Việt Nam phải dán tem bao nhiêu tiền?" },
      { id: "vx_36_2", traditional: "地址", pinyin: "Dìzhǐ", zhuyin: "ㄉㄧˋ ㄓˇ", vietnamese: "Địa chỉ", partOfSpeech: "Danh từ", exampleTraditional: "請在這裡寫地址。", examplePinyin: "Qǐng zài zhèlǐ xiě dìzhǐ.", exampleVietnamese: "Vui lòng viết địa chỉ ở đây." },
      { id: "vx_36_3", traditional: "明信片", pinyin: "Míngxìnpiàn", zhuyin: "ㄇㄧㄥˊ ㄒㄧㄣˋ ㄆㄧㄢˋ", vietnamese: "Bưu thiếp", partOfSpeech: "Danh từ", exampleTraditional: "我想寄一張明信片給媽媽。", examplePinyin: "Wǒ xiǎng jì yì zhāng míngxìnpiàn gěi māma.", exampleVietnamese: "Tôi muốn gửi một tấm bưu thiếp cho mẹ." },
      { id: "vx_36_4", traditional: "重", pinyin: "Zhòng", zhuyin: "ㄓㄨㄥˋ", vietnamese: "Nặng", partOfSpeech: "Tính từ", exampleTraditional: "這個包裹有多重？", examplePinyin: "Zhège bāoguǒ yǒu duō zhòng?", exampleVietnamese: "Gói hàng này nặng bao nhiêu?" },
    ],
    grammar: [
      {
        title: "寄給 + người (gửi cho ai)",
        explanation: "給 đứng sau động từ để chỉ người nhận.",
        structure: "Động từ + 給 + Người nhận",
        examples: [
          { traditional: "我寄了一個包裹給媽媽。", pinyin: "Wǒ jì le yí ge bāoguǒ gěi māma.", vietnamese: "Tôi gửi một gói hàng cho mẹ." },
          { traditional: "這封信要寄給誰？", pinyin: "Zhè fēng xìn yào jì gěi shéi?", vietnamese: "Lá thư này gửi cho ai?" },
        ],
      },
    ],
  },
  37: {
    vocabulary: [
      { id: "vx_37_1", traditional: "忘了", pinyin: "Wàng le", zhuyin: "ㄨㄤˋ ㄌㄜ˙", vietnamese: "Quên mất", partOfSpeech: "Động từ", exampleTraditional: "對不起，我忘了帶書。", examplePinyin: "Duìbùqǐ, wǒ wàng le dài shū.", exampleVietnamese: "Xin lỗi, em quên mang sách." },
      { id: "vx_37_2", traditional: "下次", pinyin: "Xià cì", zhuyin: "ㄒㄧㄚˋ ㄘˋ", vietnamese: "Lần sau", partOfSpeech: "Danh từ", exampleTraditional: "下次我會早一點來。", examplePinyin: "Xià cì wǒ huì zǎo yìdiǎn lái.", exampleVietnamese: "Lần sau em sẽ đến sớm hơn." },
      { id: "vx_37_3", traditional: "原諒", pinyin: "Yuánliàng", zhuyin: "ㄩㄢˊ ㄌㄧㄤˋ", vietnamese: "Tha thứ", partOfSpeech: "Động từ", exampleTraditional: "請你原諒我。", examplePinyin: "Qǐng nǐ yuánliàng wǒ.", exampleVietnamese: "Xin bạn tha thứ cho tôi." },
      { id: "vx_37_4", traditional: "故意", pinyin: "Gùyì", zhuyin: "ㄍㄨˋ ㄧˋ", vietnamese: "Cố ý", partOfSpeech: "Phó từ", exampleTraditional: "我不是故意的。", examplePinyin: "Wǒ bú shì gùyì de.", exampleVietnamese: "Tôi không cố ý." },
    ],
    grammar: [
      {
        title: "Bổ ngữ kết quả: 錯, 完, 好",
        explanation: "Thêm một từ sau động từ để nói kết quả của hành động.",
        structure: "Động từ + 錯／完／好",
        examples: [
          { traditional: "對不起，我說錯了。", pinyin: "Duìbùqǐ, wǒ shuō cuò le.", vietnamese: "Xin lỗi, tôi nói sai rồi." },
          { traditional: "我寫完作業了。", pinyin: "Wǒ xiě wán zuòyè le.", vietnamese: "Tôi làm xong bài tập rồi." },
        ],
      },
    ],
  },
  38: {
    vocabulary: [
      { id: "vx_38_1", traditional: "慢一點", pinyin: "Màn yìdiǎn", zhuyin: "ㄇㄢˋ ㄧˋ ㄉㄧㄢˇ", vietnamese: "Chậm một chút", partOfSpeech: "Cụm từ", exampleTraditional: "請說慢一點。", examplePinyin: "Qǐng shuō màn yìdiǎn.", exampleVietnamese: "Xin hãy nói chậm một chút." },
      { id: "vx_38_2", traditional: "清楚", pinyin: "Qīngchǔ", zhuyin: "ㄑㄧㄥ ㄔㄨˇ", vietnamese: "Rõ ràng", partOfSpeech: "Tính từ", exampleTraditional: "我聽不清楚。", examplePinyin: "Wǒ tīng bù qīngchǔ.", exampleVietnamese: "Tôi nghe không rõ." },
      { id: "vx_38_3", traditional: "知道", pinyin: "Zhīdào", zhuyin: "ㄓ ㄉㄠˋ", vietnamese: "Biết", partOfSpeech: "Động từ", exampleTraditional: "我不知道這個字的意思。", examplePinyin: "Wǒ bù zhīdào zhège zì de yìsi.", exampleVietnamese: "Tôi không biết nghĩa của chữ này." },
      { id: "vx_38_4", traditional: "怎麼說", pinyin: "Zěnme shuō", zhuyin: "ㄗㄣˇ ㄇㄜ˙ ㄕㄨㄛ", vietnamese: "Nói thế nào", partOfSpeech: "Cụm từ", exampleTraditional: "這個用中文怎麼說？", examplePinyin: "Zhège yòng zhōngwén zěnme shuō?", exampleVietnamese: "Cái này tiếng Trung nói thế nào?" },
    ],
    grammar: [
      {
        title: "Bổ ngữ khả năng: 聽得懂 / 聽不懂",
        explanation: "Chèn 得 (được) hoặc 不 (không) giữa động từ và kết quả để nói có làm được hay không.",
        structure: "Động từ + 得／不 + Kết quả",
        examples: [
          { traditional: "你聽得懂嗎？", pinyin: "Nǐ tīng de dǒng ma?", vietnamese: "Bạn nghe hiểu không?" },
          { traditional: "他說得太快，我聽不懂。", pinyin: "Tā shuō de tài kuài, wǒ tīng bù dǒng.", vietnamese: "Anh ấy nói nhanh quá, tôi nghe không hiểu." },
        ],
      },
    ],
  },
  39: {
    vocabulary: [
      { id: "vx_39_1", traditional: "發燒", pinyin: "Fāshāo", zhuyin: "ㄈㄚ ㄕㄠ", vietnamese: "Sốt", partOfSpeech: "Động từ", exampleTraditional: "我昨天晚上發燒了。", examplePinyin: "Wǒ zuótiān wǎnshang fāshāo le.", exampleVietnamese: "Tối qua tôi bị sốt." },
      { id: "vx_39_2", traditional: "咳嗽", pinyin: "Késòu", zhuyin: "ㄎㄜˊ ㄙㄡˋ", vietnamese: "Ho", partOfSpeech: "Động từ", exampleTraditional: "我一直咳嗽。", examplePinyin: "Wǒ yìzhí késòu.", exampleVietnamese: "Tôi ho mãi không dứt." },
      { id: "vx_39_3", traditional: "藥", pinyin: "Yào", zhuyin: "ㄧㄠˋ", vietnamese: "Thuốc", partOfSpeech: "Danh từ", exampleTraditional: "這個藥一天吃三次。", examplePinyin: "Zhège yào yì tiān chī sān cì.", exampleVietnamese: "Thuốc này ngày uống ba lần." },
      { id: "vx_39_4", traditional: "掛號", pinyin: "Guàhào", zhuyin: "ㄍㄨㄚˋ ㄏㄠˋ", vietnamese: "Đăng ký khám bệnh", partOfSpeech: "Động từ", exampleTraditional: "看醫生要先掛號。", examplePinyin: "Kàn yīshēng yào xiān guàhào.", exampleVietnamese: "Đi khám phải đăng ký trước." },
    ],
    grammar: [
      {
        title: "Số lần với 次",
        explanation: "次 là lượng từ đếm số lần, đặt sau động từ.",
        structure: "Động từ + Số + 次",
        examples: [
          { traditional: "這個藥一天吃三次。", pinyin: "Zhège yào yì tiān chī sān cì.", vietnamese: "Thuốc này ngày uống ba lần." },
          { traditional: "我去過兩次台南。", pinyin: "Wǒ qù guò liǎng cì Táinán.", vietnamese: "Tôi đã đi Đài Nam hai lần." },
        ],
      },
    ],
  },
  40: {
    vocabulary: [
      { id: "vx_40_1", traditional: "攤位", pinyin: "Tānwèi", zhuyin: "ㄊㄢ ㄨㄟˋ", vietnamese: "Sạp hàng", partOfSpeech: "Danh từ", exampleTraditional: "這個攤位的雞排很有名。", examplePinyin: "Zhège tānwèi de jīpái hěn yǒumíng.", exampleVietnamese: "Gà rán ở sạp này rất nổi tiếng." },
      { id: "vx_40_2", traditional: "辣", pinyin: "Là", zhuyin: "ㄌㄚˋ", vietnamese: "Cay", partOfSpeech: "Tính từ", exampleTraditional: "你要辣的嗎？", examplePinyin: "Nǐ yào là de ma?", exampleVietnamese: "Bạn muốn ăn cay không?" },
      { id: "vx_40_3", traditional: "香", pinyin: "Xiāng", zhuyin: "ㄒㄧㄤ", vietnamese: "Thơm", partOfSpeech: "Tính từ", exampleTraditional: "臭豆腐聞起來臭，吃起來香。", examplePinyin: "Chòudòufu wén qǐlái chòu, chī qǐlái xiāng.", exampleVietnamese: "Đậu phụ thối ngửi thì hôi, ăn thì thơm." },
      { id: "vx_40_4", traditional: "人很多", pinyin: "Rén hěn duō", zhuyin: "ㄖㄣˊ ㄏㄣˇ ㄉㄨㄛ", vietnamese: "Đông người", partOfSpeech: "Cụm từ", exampleTraditional: "週末夜市人很多。", examplePinyin: "Zhōumò yèshì rén hěn duō.", exampleVietnamese: "Cuối tuần chợ đêm rất đông." },
    ],
    grammar: [
      {
        title: "Trải nghiệm với 過",
        explanation: "過 sau động từ nói đã từng làm việc gì. Phủ định: 沒 + V + 過.",
        structure: "Động từ + 過",
        examples: [
          { traditional: "你吃過臭豆腐嗎？", pinyin: "Nǐ chī guò chòudòufu ma?", vietnamese: "Bạn đã ăn đậu phụ thối bao giờ chưa?" },
          { traditional: "我沒去過士林夜市。", pinyin: "Wǒ méi qù guò Shìlín yèshì.", vietnamese: "Tôi chưa từng đến chợ đêm Sĩ Lâm." },
        ],
      },
    ],
  },
  41: {
    vocabulary: [
      { id: "vx_41_1", traditional: "健身房", pinyin: "Jiànshēnfáng", zhuyin: "ㄐㄧㄢˋ ㄕㄣ ㄈㄤˊ", vietnamese: "Phòng gym", partOfSpeech: "Danh từ", exampleTraditional: "我每個星期去兩次健身房。", examplePinyin: "Wǒ měi ge xīngqí qù liǎng cì jiànshēnfáng.", exampleVietnamese: "Mỗi tuần tôi đến phòng gym hai lần." },
      { id: "vx_41_2", traditional: "爬山", pinyin: "Páshān", zhuyin: "ㄆㄚˊ ㄕㄢ", vietnamese: "Leo núi", partOfSpeech: "Động từ", exampleTraditional: "週末我們去爬山吧。", examplePinyin: "Zhōumò wǒmen qù páshān ba.", exampleVietnamese: "Cuối tuần chúng ta đi leo núi nhé." },
      { id: "vx_41_3", traditional: "流汗", pinyin: "Liúhàn", zhuyin: "ㄌㄧㄡˊ ㄏㄢˋ", vietnamese: "Ra mồ hôi", partOfSpeech: "Động từ", exampleTraditional: "跑步跑得流了很多汗。", examplePinyin: "Pǎobù pǎo de liú le hěn duō hàn.", exampleVietnamese: "Chạy bộ ra rất nhiều mồ hôi." },
      { id: "vx_41_4", traditional: "身體", pinyin: "Shēntǐ", zhuyin: "ㄕㄣ ㄊㄧˇ", vietnamese: "Sức khỏe, cơ thể", partOfSpeech: "Danh từ", exampleTraditional: "常運動對身體很好。", examplePinyin: "Cháng yùndòng duì shēntǐ hěn hǎo.", exampleVietnamese: "Tập thể dục thường xuyên rất tốt cho sức khỏe." },
    ],
    grammar: [
      {
        title: "Tần suất: 每 + thời gian",
        explanation: "每 + thời gian (+ 都) diễn tả việc lặp lại đều đặn.",
        structure: "每 + Thời gian + 都 + Động từ",
        examples: [
          { traditional: "我每天都跑步。", pinyin: "Wǒ měitiān dōu pǎobù.", vietnamese: "Ngày nào tôi cũng chạy bộ." },
          { traditional: "他每個星期游兩次泳。", pinyin: "Tā měi ge xīngqí yóu liǎng cì yǒng.", vietnamese: "Mỗi tuần anh ấy bơi hai lần." },
        ],
      },
    ],
  },
  42: {
    vocabulary: [
      { id: "vx_42_1", traditional: "件", pinyin: "Jiàn", zhuyin: "ㄐㄧㄢˋ", vietnamese: "Chiếc (áo)", partOfSpeech: "Lượng từ", exampleTraditional: "這件衣服多少錢？", examplePinyin: "Zhè jiàn yīfu duōshǎo qián?", exampleVietnamese: "Chiếc áo này bao nhiêu tiền?" },
      { id: "vx_42_2", traditional: "雙", pinyin: "Shuāng", zhuyin: "ㄕㄨㄤ", vietnamese: "Đôi", partOfSpeech: "Lượng từ", exampleTraditional: "我想買一雙鞋子。", examplePinyin: "Wǒ xiǎng mǎi yì shuāng xiézi.", exampleVietnamese: "Tôi muốn mua một đôi giày." },
      { id: "vx_42_3", traditional: "大小", pinyin: "Dàxiǎo", zhuyin: "ㄉㄚˋ ㄒㄧㄠˇ", vietnamese: "Kích cỡ", partOfSpeech: "Danh từ", exampleTraditional: "這件的大小剛好。", examplePinyin: "Zhè jiàn de dàxiǎo gānghǎo.", exampleVietnamese: "Chiếc này vừa cỡ." },
      { id: "vx_42_4", traditional: "試衣間", pinyin: "Shìyījiān", zhuyin: "ㄕˋ ㄧ ㄐㄧㄢ", vietnamese: "Phòng thử đồ", partOfSpeech: "Danh từ", exampleTraditional: "請問試衣間在哪裡？", examplePinyin: "Qǐngwèn shìyījiān zài nǎlǐ?", exampleVietnamese: "Xin hỏi phòng thử đồ ở đâu?" },
    ],
    grammar: [
      {
        title: "Động từ lặp lại: 試試, 看看",
        explanation: "Lặp động từ (hoặc V一V) làm câu nhẹ nhàng, nghĩa 'thử, một chút'.",
        structure: "V + V ／ V + 一 + V",
        examples: [
          { traditional: "我可以試試看嗎？", pinyin: "Wǒ kěyǐ shì shì kàn ma?", vietnamese: "Tôi mặc thử được không?" },
          { traditional: "你看看這件。", pinyin: "Nǐ kàn kàn zhè jiàn.", vietnamese: "Bạn xem thử chiếc này." },
        ],
      },
    ],
  },
  43: {
    vocabulary: [
      { id: "vx_43_1", traditional: "深", pinyin: "Shēn", zhuyin: "ㄕㄣ", vietnamese: "Đậm (màu)", partOfSpeech: "Tính từ", exampleTraditional: "我喜歡深藍色。", examplePinyin: "Wǒ xǐhuān shēn lánsè.", exampleVietnamese: "Tôi thích màu xanh đậm." },
      { id: "vx_43_2", traditional: "淺", pinyin: "Qiǎn", zhuyin: "ㄑㄧㄢˇ", vietnamese: "Nhạt (màu)", partOfSpeech: "Tính từ", exampleTraditional: "有沒有淺一點的顏色？", examplePinyin: "Yǒu méiyǒu qiǎn yìdiǎn de yánsè?", exampleVietnamese: "Có màu nhạt hơn không?" },
      { id: "vx_43_3", traditional: "灰色", pinyin: "Huīsè", zhuyin: "ㄏㄨㄟ ㄙㄜˋ", vietnamese: "Màu xám", partOfSpeech: "Danh từ", exampleTraditional: "他穿灰色的外套。", examplePinyin: "Tā chuān huīsè de wàitào.", exampleVietnamese: "Anh ấy mặc áo khoác màu xám." },
      { id: "vx_43_4", traditional: "適合", pinyin: "Shìhé", zhuyin: "ㄕˋ ㄏㄜˊ", vietnamese: "Hợp, phù hợp", partOfSpeech: "Động từ", exampleTraditional: "這個顏色很適合你。", examplePinyin: "Zhège yánsè hěn shìhé nǐ.", exampleVietnamese: "Màu này rất hợp với bạn." },
    ],
    grammar: [
      {
        title: "So sánh với 比",
        explanation: "A 比 B + tính từ: A hơn B. Không dùng 很 trước tính từ trong câu so sánh.",
        structure: "A + 比 + B + Tính từ",
        examples: [
          { traditional: "這件比那件好看。", pinyin: "Zhè jiàn bǐ nà jiàn hǎokàn.", vietnamese: "Chiếc này đẹp hơn chiếc kia." },
          { traditional: "黑色比白色貴一點。", pinyin: "Hēisè bǐ báisè guì yìdiǎn.", vietnamese: "Màu đen đắt hơn màu trắng một chút." },
        ],
      },
    ],
  },
  44: {
    vocabulary: [
      { id: "vx_44_1", traditional: "老闆", pinyin: "Lǎobǎn", zhuyin: "ㄌㄠˇ ㄅㄢˇ", vietnamese: "Ông chủ, chủ quán", partOfSpeech: "Danh từ", exampleTraditional: "老闆，可以算便宜一點嗎？", examplePinyin: "Lǎobǎn, kěyǐ suàn piányí yìdiǎn ma?", exampleVietnamese: "Anh chủ ơi, tính rẻ hơn chút được không?" },
      { id: "vx_44_2", traditional: "算", pinyin: "Suàn", zhuyin: "ㄙㄨㄢˋ", vietnamese: "Tính (tiền)", partOfSpeech: "Động từ", exampleTraditional: "兩個算你一百塊。", examplePinyin: "Liǎng ge suàn nǐ yìbǎi kuài.", exampleVietnamese: "Hai cái tính bạn 100 đồng." },
      { id: "vx_44_3", traditional: "特價", pinyin: "Tèjià", zhuyin: "ㄊㄜˋ ㄐㄧㄚˋ", vietnamese: "Giá đặc biệt", partOfSpeech: "Danh từ", exampleTraditional: "這些衣服今天特價。", examplePinyin: "Zhèxiē yīfu jīntiān tèjià.", exampleVietnamese: "Những bộ đồ này hôm nay giảm giá." },
      { id: "vx_44_4", traditional: "划算", pinyin: "Huásuàn", zhuyin: "ㄏㄨㄚˊ ㄙㄨㄢˋ", vietnamese: "Đáng tiền, hời", partOfSpeech: "Tính từ", exampleTraditional: "買一送一很划算。", examplePinyin: "Mǎi yī sòng yī hěn huásuàn.", exampleVietnamese: "Mua một tặng một rất hời." },
    ],
    grammar: [
      {
        title: "Mặc cả với 可以…一點嗎",
        explanation: "Dùng 可以 + V + 一點嗎 để đề nghị nhẹ nhàng.",
        structure: "可以 + Tính từ/Động từ + 一點嗎？",
        examples: [
          { traditional: "可以便宜一點嗎？", pinyin: "Kěyǐ piányí yìdiǎn ma?", vietnamese: "Rẻ hơn chút được không?" },
          { traditional: "打八折，好不好？", pinyin: "Dǎ bā zhé, hǎo bù hǎo?", vietnamese: "Giảm 20% được không?" },
        ],
      },
    ],
  },
  45: {
    vocabulary: [
      { id: "vx_45_1", traditional: "叔叔", pinyin: "Shūshu", zhuyin: "ㄕㄨ ㄕㄨ˙", vietnamese: "Chú", partOfSpeech: "Danh từ", exampleTraditional: "我叔叔住在台中。", examplePinyin: "Wǒ shūshu zhù zài Táizhōng.", exampleVietnamese: "Chú tôi sống ở Đài Trung." },
      { id: "vx_45_2", traditional: "阿姨", pinyin: "Āyí", zhuyin: "ㄚ ㄧˊ", vietnamese: "Dì, cô", partOfSpeech: "Danh từ", exampleTraditional: "阿姨做的菜很好吃。", examplePinyin: "Āyí zuò de cài hěn hǎochī.", exampleVietnamese: "Món dì nấu rất ngon." },
      { id: "vx_45_3", traditional: "親戚", pinyin: "Qīnqī", zhuyin: "ㄑㄧㄣ ㄑㄧ", vietnamese: "Họ hàng", partOfSpeech: "Danh từ", exampleTraditional: "過年的時候我們會去看親戚。", examplePinyin: "Guònián de shíhou wǒmen huì qù kàn qīnqī.", exampleVietnamese: "Dịp Tết chúng tôi đi thăm họ hàng." },
      { id: "vx_45_4", traditional: "孫子", pinyin: "Sūnzi", zhuyin: "ㄙㄨㄣ ㄗ˙", vietnamese: "Cháu (nội)", partOfSpeech: "Danh từ", exampleTraditional: "爺爺很喜歡他的孫子。", examplePinyin: "Yéye hěn xǐhuān tā de sūnzi.", exampleVietnamese: "Ông rất thương cháu." },
    ],
    grammar: [
      {
        title: "Sở hữu với 的",
        explanation: "的 nối người sở hữu với vật bị sở hữu. Với người thân gần gũi có thể bỏ 的.",
        structure: "Người + (的) + Danh từ",
        examples: [
          { traditional: "這是我爺爺的房子。", pinyin: "Zhè shì wǒ yéye de fángzi.", vietnamese: "Đây là nhà của ông nội tôi." },
          { traditional: "我媽媽是老師。", pinyin: "Wǒ māma shì lǎoshī.", vietnamese: "Mẹ tôi là giáo viên." },
        ],
      },
    ],
  },
  46: {
    vocabulary: [
      { id: "vx_46_1", traditional: "鄉下", pinyin: "Xiāngxià", zhuyin: "ㄒㄧㄤ ㄒㄧㄚˋ", vietnamese: "Nông thôn, quê", partOfSpeech: "Danh từ", exampleTraditional: "我老家在鄉下。", examplePinyin: "Wǒ lǎojiā zài xiāngxià.", exampleVietnamese: "Quê tôi ở nông thôn." },
      { id: "vx_46_2", traditional: "城市", pinyin: "Chéngshì", zhuyin: "ㄔㄥˊ ㄕˋ", vietnamese: "Thành phố", partOfSpeech: "Danh từ", exampleTraditional: "胡志明市是一個大城市。", examplePinyin: "Húzhìmíng shì shì yí ge dà chéngshì.", exampleVietnamese: "TP. Hồ Chí Minh là một thành phố lớn." },
      { id: "vx_46_3", traditional: "長大", pinyin: "Zhǎngdà", zhuyin: "ㄓㄤˇ ㄉㄚˋ", vietnamese: "Lớn lên", partOfSpeech: "Động từ", exampleTraditional: "我在海防長大。", examplePinyin: "Wǒ zài Hǎifáng zhǎngdà.", exampleVietnamese: "Tôi lớn lên ở Hải Phòng." },
      { id: "vx_46_4", traditional: "風景", pinyin: "Fēngjǐng", zhuyin: "ㄈㄥ ㄐㄧㄥˇ", vietnamese: "Phong cảnh", partOfSpeech: "Danh từ", exampleTraditional: "我老家的風景很美。", examplePinyin: "Wǒ lǎojiā de fēngjǐng hěn měi.", exampleVietnamese: "Phong cảnh quê tôi rất đẹp." },
    ],
    grammar: [
      {
        title: "離 + nơi chốn + 遠/近",
        explanation: "離 dùng để nói khoảng cách giữa hai nơi.",
        structure: "A + 離 + B + 很遠／很近",
        examples: [
          { traditional: "我老家離河內很遠。", pinyin: "Wǒ lǎojiā lí Hénèi hěn yuǎn.", vietnamese: "Quê tôi cách Hà Nội rất xa." },
          { traditional: "學校離捷運站很近。", pinyin: "Xuéxiào lí jiéyùn zhàn hěn jìn.", vietnamese: "Trường rất gần ga tàu điện." },
        ],
      },
    ],
  },
  47: {
    vocabulary: [
      { id: "vx_47_1", traditional: "手機", pinyin: "Shǒujī", zhuyin: "ㄕㄡˇ ㄐㄧ", vietnamese: "Điện thoại di động", partOfSpeech: "Danh từ", exampleTraditional: "我的手機沒電了。", examplePinyin: "Wǒ de shǒujī méi diàn le.", exampleVietnamese: "Điện thoại tôi hết pin rồi." },
      { id: "vx_47_2", traditional: "留言", pinyin: "Liúyán", zhuyin: "ㄌㄧㄡˊ ㄧㄢˊ", vietnamese: "Để lại lời nhắn", partOfSpeech: "Động từ", exampleTraditional: "他不在，你要留言嗎？", examplePinyin: "Tā bú zài, nǐ yào liúyán ma?", exampleVietnamese: "Anh ấy không có ở đây, bạn muốn để lại lời nhắn không?" },
      { id: "vx_47_3", traditional: "回電", pinyin: "Huídiàn", zhuyin: "ㄏㄨㄟˊ ㄉㄧㄢˋ", vietnamese: "Gọi lại", partOfSpeech: "Động từ", exampleTraditional: "我等一下回電給你。", examplePinyin: "Wǒ děng yíxià huídiàn gěi nǐ.", exampleVietnamese: "Lát nữa tôi gọi lại cho bạn." },
      { id: "vx_47_4", traditional: "打錯了", pinyin: "Dǎ cuò le", zhuyin: "ㄉㄚˇ ㄘㄨㄛˋ ㄌㄜ˙", vietnamese: "Gọi nhầm số", partOfSpeech: "Cụm từ", exampleTraditional: "對不起，你打錯了。", examplePinyin: "Duìbùqǐ, nǐ dǎ cuò le.", exampleVietnamese: "Xin lỗi, bạn gọi nhầm số rồi." },
    ],
    grammar: [
      {
        title: "Đang làm: 在 + V",
        explanation: "在 trước động từ diễn tả hành động đang diễn ra.",
        structure: "Chủ ngữ + 在 + Động từ",
        examples: [
          { traditional: "他在開會，不能接電話。", pinyin: "Tā zài kāihuì, bù néng jiē diànhuà.", vietnamese: "Anh ấy đang họp, không nghe máy được." },
          { traditional: "我在等你的電話。", pinyin: "Wǒ zài děng nǐ de diànhuà.", vietnamese: "Tôi đang chờ điện thoại của bạn." },
        ],
      },
    ],
  },
  48: {
    vocabulary: [
      { id: "vx_48_1", traditional: "無線網路", pinyin: "Wúxiàn wǎnglù", zhuyin: "ㄨˊ ㄒㄧㄢˋ ㄨㄤˇ ㄌㄨˋ", vietnamese: "Wi-Fi, mạng không dây", partOfSpeech: "Danh từ", exampleTraditional: "這裡有無線網路嗎？", examplePinyin: "Zhèlǐ yǒu wúxiàn wǎnglù ma?", exampleVietnamese: "Ở đây có Wi-Fi không?" },
      { id: "vx_48_2", traditional: "下載", pinyin: "Xiàzài", zhuyin: "ㄒㄧㄚˋ ㄗㄞˋ", vietnamese: "Tải xuống", partOfSpeech: "Động từ", exampleTraditional: "請先下載這個App。", examplePinyin: "Qǐng xiān xiàzài zhège App.", exampleVietnamese: "Hãy tải ứng dụng này trước." },
      { id: "vx_48_3", traditional: "帳號", pinyin: "Zhànghào", zhuyin: "ㄓㄤˋ ㄏㄠˋ", vietnamese: "Tài khoản", partOfSpeech: "Danh từ", exampleTraditional: "你有LINE帳號嗎？", examplePinyin: "Nǐ yǒu LINE zhànghào ma?", exampleVietnamese: "Bạn có tài khoản LINE không?" },
      { id: "vx_48_4", traditional: "很慢", pinyin: "Hěn màn", zhuyin: "ㄏㄣˇ ㄇㄢˋ", vietnamese: "Rất chậm", partOfSpeech: "Cụm từ", exampleTraditional: "今天網路很慢。", examplePinyin: "Jīntiān wǎnglù hěn màn.", exampleVietnamese: "Hôm nay mạng rất chậm." },
    ],
    grammar: [
      {
        title: "Điều kiện với 要是 / 如果",
        explanation: "如果 (nếu) nêu điều kiện, vế sau thường có 就.",
        structure: "如果 + Điều kiện，就 + Kết quả",
        examples: [
          { traditional: "如果連不上網路，就重開機。", pinyin: "Rúguǒ lián bú shàng wǎnglù, jiù chóng kāijī.", vietnamese: "Nếu không kết nối được mạng thì khởi động lại máy." },
          { traditional: "如果忘了密碼，可以問櫃檯。", pinyin: "Rúguǒ wàng le mìmǎ, kěyǐ wèn guìtái.", vietnamese: "Nếu quên mật khẩu có thể hỏi quầy lễ tân." },
        ],
      },
    ],
  },
  49: {
    vocabulary: [
      { id: "vx_49_1", traditional: "電影院", pinyin: "Diànyǐngyuàn", zhuyin: "ㄉㄧㄢˋ ㄧㄥˇ ㄩㄢˋ", vietnamese: "Rạp chiếu phim", partOfSpeech: "Danh từ", exampleTraditional: "我們在電影院門口見。", examplePinyin: "Wǒmen zài diànyǐngyuàn ménkǒu jiàn.", exampleVietnamese: "Chúng ta gặp nhau trước cửa rạp phim." },
      { id: "vx_49_2", traditional: "節目", pinyin: "Jiémù", zhuyin: "ㄐㄧㄝˊ ㄇㄨˋ", vietnamese: "Chương trình", partOfSpeech: "Danh từ", exampleTraditional: "這個節目很有意思。", examplePinyin: "Zhège jiémù hěn yǒu yìsi.", exampleVietnamese: "Chương trình này rất thú vị." },
      { id: "vx_49_3", traditional: "歌手", pinyin: "Gēshǒu", zhuyin: "ㄍㄜ ㄕㄡˇ", vietnamese: "Ca sĩ", partOfSpeech: "Danh từ", exampleTraditional: "你最喜歡哪個歌手？", examplePinyin: "Nǐ zuì xǐhuān nǎ ge gēshǒu?", exampleVietnamese: "Bạn thích ca sĩ nào nhất?" },
      { id: "vx_49_4", traditional: "無聊", pinyin: "Wúliáo", zhuyin: "ㄨˊ ㄌㄧㄠˊ", vietnamese: "Chán, nhàm", partOfSpeech: "Tính từ", exampleTraditional: "這部電影有點無聊。", examplePinyin: "Zhè bù diànyǐng yǒudiǎn wúliáo.", exampleVietnamese: "Bộ phim này hơi chán." },
    ],
    grammar: [
      {
        title: "Bổ ngữ trạng thái với 得",
        explanation: "得 sau động từ nối với lời nhận xét về cách làm.",
        structure: "Động từ + 得 + Tính từ",
        examples: [
          { traditional: "她唱得很好聽。", pinyin: "Tā chàng de hěn hǎotīng.", vietnamese: "Cô ấy hát rất hay." },
          { traditional: "這部電影拍得很好。", pinyin: "Zhè bù diànyǐng pāi de hěn hǎo.", vietnamese: "Bộ phim này quay rất hay." },
        ],
      },
    ],
  },
  50: {
    vocabulary: [
      { id: "vx_50_1", traditional: "師傅", pinyin: "Shīfu", zhuyin: "ㄕ ㄈㄨ˙", vietnamese: "Thợ, bác thợ", partOfSpeech: "Danh từ", exampleTraditional: "師傅明天會來修冷氣。", examplePinyin: "Shīfu míngtiān huì lái xiū lěngqì.", exampleVietnamese: "Mai thợ sẽ đến sửa máy lạnh." },
      { id: "vx_50_2", traditional: "燈", pinyin: "Dēng", zhuyin: "ㄉㄥ", vietnamese: "Đèn", partOfSpeech: "Danh từ", exampleTraditional: "房間的燈壞了。", examplePinyin: "Fángjiān de dēng huài le.", exampleVietnamese: "Đèn trong phòng bị hỏng." },
      { id: "vx_50_3", traditional: "漏水", pinyin: "Lòushuǐ", zhuyin: "ㄌㄡˋ ㄕㄨㄟˇ", vietnamese: "Rò nước", partOfSpeech: "Động từ", exampleTraditional: "浴室在漏水。", examplePinyin: "Yùshì zài lòushuǐ.", exampleVietnamese: "Phòng tắm đang bị rò nước." },
      { id: "vx_50_4", traditional: "充電", pinyin: "Chōngdiàn", zhuyin: "ㄔㄨㄥ ㄉㄧㄢˋ", vietnamese: "Sạc điện", partOfSpeech: "Động từ", exampleTraditional: "我的手機要充電。", examplePinyin: "Wǒ de shǒujī yào chōngdiàn.", exampleVietnamese: "Điện thoại tôi cần sạc." },
    ],
    grammar: [
      {
        title: "Nhờ giúp với 幫",
        explanation: "幫 + người + động từ: làm gì giúp ai.",
        structure: "幫 + Người + Động từ",
        examples: [
          { traditional: "你可以幫我修電腦嗎？", pinyin: "Nǐ kěyǐ bāng wǒ xiū diànnǎo ma?", vietnamese: "Bạn sửa máy tính giúp tôi được không?" },
          { traditional: "師傅幫我們換燈。", pinyin: "Shīfu bāng wǒmen huàn dēng.", vietnamese: "Thợ thay đèn giúp chúng tôi." },
        ],
      },
    ],
  },
  51: {
    vocabulary: [
      { id: "vx_51_1", traditional: "掃地", pinyin: "Sǎodì", zhuyin: "ㄙㄠˇ ㄉㄧˋ", vietnamese: "Quét nhà", partOfSpeech: "Động từ", exampleTraditional: "我每天早上掃地。", examplePinyin: "Wǒ měitiān zǎoshang sǎodì.", exampleVietnamese: "Sáng nào tôi cũng quét nhà." },
      { id: "vx_51_2", traditional: "洗碗", pinyin: "Xǐwǎn", zhuyin: "ㄒㄧˇ ㄨㄢˇ", vietnamese: "Rửa bát", partOfSpeech: "Động từ", exampleTraditional: "吃完飯我來洗碗。", examplePinyin: "Chī wán fàn wǒ lái xǐwǎn.", exampleVietnamese: "Ăn xong để tôi rửa bát." },
      { id: "vx_51_3", traditional: "髒", pinyin: "Zāng", zhuyin: "ㄗㄤ", vietnamese: "Bẩn", partOfSpeech: "Tính từ", exampleTraditional: "地板很髒，要拖一拖。", examplePinyin: "Dìbǎn hěn zāng, yào tuō yì tuō.", exampleVietnamese: "Sàn bẩn quá, phải lau một chút." },
      { id: "vx_51_4", traditional: "洗衣機", pinyin: "Xǐyījī", zhuyin: "ㄒㄧˇ ㄧ ㄐㄧ", vietnamese: "Máy giặt", partOfSpeech: "Danh từ", exampleTraditional: "宿舍有洗衣機。", examplePinyin: "Sùshè yǒu xǐyījī.", exampleVietnamese: "Ký túc xá có máy giặt." },
    ],
    grammar: [
      {
        title: "Câu chữ 把 cơ bản",
        explanation: "把 đưa tân ngữ lên trước động từ để nhấn mạnh việc xử lý nó.",
        structure: "Chủ ngữ + 把 + Tân ngữ + Động từ + Kết quả",
        examples: [
          { traditional: "請把垃圾拿出去。", pinyin: "Qǐng bǎ lèsè ná chūqù.", vietnamese: "Hãy mang rác ra ngoài." },
          { traditional: "我把房間打掃乾淨了。", pinyin: "Wǒ bǎ fángjiān dǎsǎo gānjìng le.", vietnamese: "Tôi đã dọn phòng sạch sẽ." },
        ],
      },
    ],
  },
  52: {
    vocabulary: [
      { id: "vx_52_1", traditional: "押金", pinyin: "Yājīn", zhuyin: "ㄧㄚ ㄐㄧㄣ", vietnamese: "Tiền cọc", partOfSpeech: "Danh từ", exampleTraditional: "租房子要付兩個月押金。", examplePinyin: "Zū fángzi yào fù liǎng ge yuè yājīn.", exampleVietnamese: "Thuê nhà phải đặt cọc hai tháng." },
      { id: "vx_52_2", traditional: "家具", pinyin: "Jiājù", zhuyin: "ㄐㄧㄚ ㄐㄩˋ", vietnamese: "Đồ nội thất", partOfSpeech: "Danh từ", exampleTraditional: "這間房子有家具嗎？", examplePinyin: "Zhè jiān fángzi yǒu jiājù ma?", exampleVietnamese: "Căn nhà này có nội thất không?" },
      { id: "vx_52_3", traditional: "搬家", pinyin: "Bānjiā", zhuyin: "ㄅㄢ ㄐㄧㄚ", vietnamese: "Chuyển nhà", partOfSpeech: "Động từ", exampleTraditional: "我下個月要搬家。", examplePinyin: "Wǒ xià ge yuè yào bānjiā.", exampleVietnamese: "Tháng sau tôi chuyển nhà." },
      { id: "vx_52_4", traditional: "合約", pinyin: "Héyuē", zhuyin: "ㄏㄜˊ ㄩㄝ", vietnamese: "Hợp đồng", partOfSpeech: "Danh từ", exampleTraditional: "簽合約以前要看清楚。", examplePinyin: "Qiān héyuē yǐqián yào kàn qīngchǔ.", exampleVietnamese: "Trước khi ký hợp đồng phải đọc kỹ." },
    ],
    grammar: [
      {
        title: "Hoàn thành với 了",
        explanation: "了 sau động từ cho biết hành động đã hoàn thành.",
        structure: "Động từ + 了 + Tân ngữ",
        examples: [
          { traditional: "我租了一間套房。", pinyin: "Wǒ zū le yì jiān tàofáng.", vietnamese: "Tôi đã thuê một phòng khép kín." },
          { traditional: "我付了這個月的房租。", pinyin: "Wǒ fù le zhège yuè de fángzū.", vietnamese: "Tôi đã trả tiền nhà tháng này." },
        ],
      },
    ],
  },
  53: {
    vocabulary: [
      { id: "vx_53_1", traditional: "相處", pinyin: "Xiāngchǔ", zhuyin: "ㄒㄧㄤ ㄔㄨˇ", vietnamese: "Sống chung, hòa hợp", partOfSpeech: "Động từ", exampleTraditional: "我和室友相處得很好。", examplePinyin: "Wǒ hé shìyǒu xiāngchǔ de hěn hǎo.", exampleVietnamese: "Tôi và bạn cùng phòng sống rất hòa hợp." },
      { id: "vx_53_2", traditional: "規則", pinyin: "Guīzé", zhuyin: "ㄍㄨㄟ ㄗㄜˊ", vietnamese: "Quy tắc", partOfSpeech: "Danh từ", exampleTraditional: "宿舍有很多規則。", examplePinyin: "Sùshè yǒu hěn duō guīzé.", exampleVietnamese: "Ký túc xá có nhiều quy định." },
      { id: "vx_53_3", traditional: "借", pinyin: "Jiè", zhuyin: "ㄐㄧㄝˋ", vietnamese: "Mượn, cho mượn", partOfSpeech: "Động từ", exampleTraditional: "可以借我你的吹風機嗎？", examplePinyin: "Kěyǐ jiè wǒ nǐ de chuīfēngjī ma?", exampleVietnamese: "Cho mình mượn máy sấy tóc được không?" },
      { id: "vx_53_4", traditional: "習慣", pinyin: "Xíguàn", zhuyin: "ㄒㄧˊ ㄍㄨㄢˋ", vietnamese: "Quen, thói quen", partOfSpeech: "Động từ / Danh từ", exampleTraditional: "我還不習慣這裡的生活。", examplePinyin: "Wǒ hái bù xíguàn zhèlǐ de shēnghuó.", exampleVietnamese: "Tôi vẫn chưa quen cuộc sống ở đây." },
    ],
    grammar: [
      {
        title: "又…又… (vừa…vừa…)",
        explanation: "Nối hai tính từ cùng chiều (cùng tốt hoặc cùng xấu).",
        structure: "又 + Tính từ 1 + 又 + Tính từ 2",
        examples: [
          { traditional: "我的室友又安靜又乾淨。", pinyin: "Wǒ de shìyǒu yòu ānjìng yòu gānjìng.", vietnamese: "Bạn cùng phòng tôi vừa yên tĩnh vừa sạch sẽ." },
          { traditional: "宿舍又小又吵。", pinyin: "Sùshè yòu xiǎo yòu chǎo.", vietnamese: "Ký túc xá vừa nhỏ vừa ồn." },
        ],
      },
    ],
  },
  54: {
    vocabulary: [
      { id: "vx_54_1", traditional: "季節", pinyin: "Jìjié", zhuyin: "ㄐㄧˋ ㄐㄧㄝˊ", vietnamese: "Mùa", partOfSpeech: "Danh từ", exampleTraditional: "你最喜歡哪個季節？", examplePinyin: "Nǐ zuì xǐhuān nǎ ge jìjié?", exampleVietnamese: "Bạn thích mùa nào nhất?" },
      { id: "vx_54_2", traditional: "潮濕", pinyin: "Cháoshī", zhuyin: "ㄔㄠˊ ㄕ", vietnamese: "Ẩm ướt", partOfSpeech: "Tính từ", exampleTraditional: "台灣的冬天又冷又潮濕。", examplePinyin: "Táiwān de dōngtiān yòu lěng yòu cháoshī.", exampleVietnamese: "Mùa đông ở Đài Loan vừa lạnh vừa ẩm." },
      { id: "vx_54_3", traditional: "梅雨", pinyin: "Méiyǔ", zhuyin: "ㄇㄟˊ ㄩˇ", vietnamese: "Mưa dầm (mùa mưa phùn)", partOfSpeech: "Danh từ", exampleTraditional: "五月是梅雨季。", examplePinyin: "Wǔ yuè shì méiyǔ jì.", exampleVietnamese: "Tháng Năm là mùa mưa dầm." },
      { id: "vx_54_4", traditional: "停課", pinyin: "Tíngkè", zhuyin: "ㄊㄧㄥˊ ㄎㄜˋ", vietnamese: "Nghỉ học", partOfSpeech: "Động từ", exampleTraditional: "颱風來了，明天停課。", examplePinyin: "Táifēng lái le, míngtiān tíngkè.", exampleVietnamese: "Bão đến rồi, mai được nghỉ học." },
    ],
    grammar: [
      {
        title: "越來越… (càng ngày càng…)",
        explanation: "Diễn tả mức độ thay đổi dần theo thời gian.",
        structure: "越來越 + Tính từ",
        examples: [
          { traditional: "天氣越來越冷了。", pinyin: "Tiānqì yuè lái yuè lěng le.", vietnamese: "Trời càng ngày càng lạnh." },
          { traditional: "我的中文越來越好。", pinyin: "Wǒ de zhōngwén yuè lái yuè hǎo.", vietnamese: "Tiếng Trung của tôi ngày càng tốt." },
        ],
      },
    ],
  },
  55: {
    vocabulary: [
      { id: "vx_55_1", traditional: "過年", pinyin: "Guònián", zhuyin: "ㄍㄨㄛˋ ㄋㄧㄢˊ", vietnamese: "Ăn Tết", partOfSpeech: "Động từ", exampleTraditional: "你過年要回越南嗎？", examplePinyin: "Nǐ guònián yào huí Yuènán ma?", exampleVietnamese: "Tết này bạn có về Việt Nam không?" },
      { id: "vx_55_2", traditional: "年夜飯", pinyin: "Niányèfàn", zhuyin: "ㄋㄧㄢˊ ㄧㄝˋ ㄈㄢˋ", vietnamese: "Bữa cơm tất niên", partOfSpeech: "Danh từ", exampleTraditional: "全家一起吃年夜飯。", examplePinyin: "Quán jiā yìqǐ chī niányèfàn.", exampleVietnamese: "Cả nhà cùng ăn cơm tất niên." },
      { id: "vx_55_3", traditional: "中秋節", pinyin: "Zhōngqiūjié", zhuyin: "ㄓㄨㄥ ㄑㄧㄡ ㄐㄧㄝˊ", vietnamese: "Tết Trung thu", partOfSpeech: "Danh từ", exampleTraditional: "中秋節大家會烤肉。", examplePinyin: "Zhōngqiūjié dàjiā huì kǎoròu.", exampleVietnamese: "Trung thu mọi người hay nướng thịt." },
      { id: "vx_55_4", traditional: "放假", pinyin: "Fàngjià", zhuyin: "ㄈㄤˋ ㄐㄧㄚˋ", vietnamese: "Nghỉ lễ", partOfSpeech: "Động từ", exampleTraditional: "新年放假放五天。", examplePinyin: "Xīnnián fàngjià fàng wǔ tiān.", exampleVietnamese: "Tết được nghỉ năm ngày." },
    ],
    grammar: [
      {
        title: "…的時候 (khi…)",
        explanation: "Cụm 的時候 chỉ thời điểm, đặt trước vế chính.",
        structure: "Sự việc + 的時候，…",
        examples: [
          { traditional: "過年的時候，大人會給小孩紅包。", pinyin: "Guònián de shíhou, dàrén huì gěi xiǎohái hóngbāo.", vietnamese: "Dịp Tết, người lớn lì xì cho trẻ em." },
          { traditional: "我在台灣的時候常常想家。", pinyin: "Wǒ zài Táiwān de shíhou chángcháng xiǎngjiā.", vietnamese: "Khi ở Đài Loan, tôi thường nhớ nhà." },
        ],
      },
    ],
  },
  56: {
    vocabulary: [
      { id: "vx_56_1", traditional: "來回", pinyin: "Láihuí", zhuyin: "ㄌㄞˊ ㄏㄨㄟˊ", vietnamese: "Khứ hồi", partOfSpeech: "Danh từ", exampleTraditional: "我要買一張來回票。", examplePinyin: "Wǒ yào mǎi yì zhāng láihuí piào.", exampleVietnamese: "Tôi muốn mua một vé khứ hồi." },
      { id: "vx_56_2", traditional: "出發", pinyin: "Chūfā", zhuyin: "ㄔㄨ ㄈㄚ", vietnamese: "Khởi hành", partOfSpeech: "Động từ", exampleTraditional: "火車幾點出發？", examplePinyin: "Huǒchē jǐ diǎn chūfā?", exampleVietnamese: "Tàu mấy giờ khởi hành?" },
      { id: "vx_56_3", traditional: "到達", pinyin: "Dàodá", zhuyin: "ㄉㄠˋ ㄉㄚˊ", vietnamese: "Đến nơi", partOfSpeech: "Động từ", exampleTraditional: "我們中午到達高雄。", examplePinyin: "Wǒmen zhōngwǔ dàodá Gāoxióng.", exampleVietnamese: "Trưa chúng tôi đến Cao Hùng." },
      { id: "vx_56_4", traditional: "座位", pinyin: "Zuòwèi", zhuyin: "ㄗㄨㄛˋ ㄨㄟˋ", vietnamese: "Chỗ ngồi", partOfSpeech: "Danh từ", exampleTraditional: "你的座位在第三車廂。", examplePinyin: "Nǐ de zuòwèi zài dì sān chēxiāng.", exampleVietnamese: "Chỗ của bạn ở toa số 3." },
    ],
    grammar: [
      {
        title: "Hỏi thời lượng với 要多久",
        explanation: "要 + thời lượng nói việc gì mất bao lâu.",
        structure: "Việc + 要 + Thời lượng",
        examples: [
          { traditional: "坐高鐵到台中要多久？", pinyin: "Zuò gāotiě dào Táizhōng yào duōjiǔ?", vietnamese: "Đi tàu cao tốc đến Đài Trung mất bao lâu?" },
          { traditional: "大概要一個小時。", pinyin: "Dàgài yào yí ge xiǎoshí.", vietnamese: "Khoảng một tiếng." },
        ],
      },
    ],
  },
  57: {
    vocabulary: [
      { id: "vx_57_1", traditional: "託運", pinyin: "Tuōyùn", zhuyin: "ㄊㄨㄛ ㄩㄣˋ", vietnamese: "Ký gửi (hành lý)", partOfSpeech: "Động từ", exampleTraditional: "這個行李要託運。", examplePinyin: "Zhège xínglǐ yào tuōyùn.", exampleVietnamese: "Hành lý này cần ký gửi." },
      { id: "vx_57_2", traditional: "登機證", pinyin: "Dēngjīzhèng", zhuyin: "ㄉㄥ ㄐㄧ ㄓㄥˋ", vietnamese: "Thẻ lên máy bay", partOfSpeech: "Danh từ", exampleTraditional: "請出示護照和登機證。", examplePinyin: "Qǐng chūshì hùzhào hé dēngjīzhèng.", exampleVietnamese: "Vui lòng xuất trình hộ chiếu và thẻ lên máy bay." },
      { id: "vx_57_3", traditional: "超重", pinyin: "Chāozhòng", zhuyin: "ㄔㄠ ㄓㄨㄥˋ", vietnamese: "Quá cân", partOfSpeech: "Động từ", exampleTraditional: "你的行李超重了。", examplePinyin: "Nǐ de xínglǐ chāozhòng le.", exampleVietnamese: "Hành lý của bạn quá cân rồi." },
      { id: "vx_57_4", traditional: "起飛", pinyin: "Qǐfēi", zhuyin: "ㄑㄧˇ ㄈㄟ", vietnamese: "Cất cánh", partOfSpeech: "Động từ", exampleTraditional: "飛機十點起飛。", examplePinyin: "Fēijī shí diǎn qǐfēi.", exampleVietnamese: "Máy bay cất cánh lúc 10 giờ." },
    ],
    grammar: [
      {
        title: "Không được với 不能",
        explanation: "不能 nghĩa là không được phép hoặc không thể.",
        structure: "Chủ ngữ + 不能 + Động từ",
        examples: [
          { traditional: "行動電源不能託運。", pinyin: "Xíngdòng diànyuán bù néng tuōyùn.", vietnamese: "Sạc dự phòng không được ký gửi." },
          { traditional: "液體不能帶上飛機。", pinyin: "Yètǐ bù néng dài shàng fēijī.", vietnamese: "Chất lỏng không được mang lên máy bay." },
        ],
      },
    ],
  },
  58: {
    vocabulary: [
      { id: "vx_58_1", traditional: "入境", pinyin: "Rùjìng", zhuyin: "ㄖㄨˋ ㄐㄧㄥˋ", vietnamese: "Nhập cảnh", partOfSpeech: "Động từ", exampleTraditional: "入境要排隊。", examplePinyin: "Rùjìng yào páiduì.", exampleVietnamese: "Nhập cảnh phải xếp hàng." },
      { id: "vx_58_2", traditional: "留學", pinyin: "Liúxué", zhuyin: "ㄌㄧㄡˊ ㄒㄩㄝˊ", vietnamese: "Du học", partOfSpeech: "Động từ", exampleTraditional: "我來台灣留學。", examplePinyin: "Wǒ lái Táiwān liúxué.", exampleVietnamese: "Tôi sang Đài Loan du học." },
      { id: "vx_58_3", traditional: "住址", pinyin: "Zhùzhǐ", zhuyin: "ㄓㄨˋ ㄓˇ", vietnamese: "Địa chỉ nơi ở", partOfSpeech: "Danh từ", exampleTraditional: "你在台灣的住址是哪裡？", examplePinyin: "Nǐ zài Táiwān de zhùzhǐ shì nǎlǐ?", exampleVietnamese: "Địa chỉ của bạn ở Đài Loan là ở đâu?" },
      { id: "vx_58_4", traditional: "申報", pinyin: "Shēnbào", zhuyin: "ㄕㄣ ㄅㄠˋ", vietnamese: "Khai báo", partOfSpeech: "Động từ", exampleTraditional: "你有東西要申報嗎？", examplePinyin: "Nǐ yǒu dōngxi yào shēnbào ma?", exampleVietnamese: "Bạn có đồ gì cần khai báo không?" },
    ],
    grammar: [
      {
        title: "Mục đích với 來 / 去",
        explanation: "來／去 + động từ: đến hoặc đi để làm gì.",
        structure: "Chủ ngữ + 來／去 + Nơi chốn + Động từ",
        examples: [
          { traditional: "我來台灣讀書。", pinyin: "Wǒ lái Táiwān dúshū.", vietnamese: "Tôi sang Đài Loan để học." },
          { traditional: "我打算待兩年。", pinyin: "Wǒ dǎsuàn dāi liǎng nián.", vietnamese: "Tôi định ở lại hai năm." },
        ],
      },
    ],
  },
  59: {
    vocabulary: [
      { id: "vx_59_1", traditional: "送行", pinyin: "Sòngxíng", zhuyin: "ㄙㄨㄥˋ ㄒㄧㄥˊ", vietnamese: "Tiễn", partOfSpeech: "Động từ", exampleTraditional: "朋友來機場給我送行。", examplePinyin: "Péngyǒu lái jīchǎng gěi wǒ sòngxíng.", exampleVietnamese: "Bạn bè ra sân bay tiễn tôi." },
      { id: "vx_59_2", traditional: "祝", pinyin: "Zhù", zhuyin: "ㄓㄨˋ", vietnamese: "Chúc", partOfSpeech: "Động từ", exampleTraditional: "祝你一切順利！", examplePinyin: "Zhù nǐ yíqiè shùnlì!", exampleVietnamese: "Chúc bạn mọi việc thuận lợi!" },
      { id: "vx_59_3", traditional: "想念", pinyin: "Xiǎngniàn", zhuyin: "ㄒㄧㄤˇ ㄋㄧㄢˋ", vietnamese: "Nhớ nhung", partOfSpeech: "Động từ", exampleTraditional: "我會想念你們的。", examplePinyin: "Wǒ huì xiǎngniàn nǐmen de.", exampleVietnamese: "Tôi sẽ nhớ các bạn." },
      { id: "vx_59_4", traditional: "回來", pinyin: "Huílái", zhuyin: "ㄏㄨㄟˊ ㄌㄞˊ", vietnamese: "Quay về", partOfSpeech: "Động từ", exampleTraditional: "你什麼時候回來？", examplePinyin: "Nǐ shénme shíhou huílái?", exampleVietnamese: "Khi nào bạn quay về?" },
    ],
    grammar: [
      {
        title: "Lời chúc với 祝",
        explanation: "祝 + người + lời chúc. Dùng khi chia tay, dịp lễ.",
        structure: "祝 + (Người) + Lời chúc",
        examples: [
          { traditional: "祝你一路平安！", pinyin: "Zhù nǐ yílù píng'ān!", vietnamese: "Chúc bạn thượng lộ bình an!" },
          { traditional: "祝大家新年快樂！", pinyin: "Zhù dàjiā xīnnián kuàilè!", vietnamese: "Chúc mọi người năm mới vui vẻ!" },
        ],
      },
    ],
  },
  60: {
    vocabulary: [
      { id: "vx_60_1", traditional: "目標", pinyin: "Mùbiāo", zhuyin: "ㄇㄨˋ ㄅㄧㄠ", vietnamese: "Mục tiêu", partOfSpeech: "Danh từ", exampleTraditional: "我的目標是通過TOCFL B1。", examplePinyin: "Wǒ de mùbiāo shì tōngguò TOCFL B1.", exampleVietnamese: "Mục tiêu của tôi là đậu TOCFL B1." },
      { id: "vx_60_2", traditional: "努力", pinyin: "Nǔlì", zhuyin: "ㄋㄨˇ ㄌㄧˋ", vietnamese: "Cố gắng", partOfSpeech: "Động từ / Tính từ", exampleTraditional: "我會努力學中文。", examplePinyin: "Wǒ huì nǔlì xué zhōngwén.", exampleVietnamese: "Tôi sẽ cố gắng học tiếng Trung." },
      { id: "vx_60_3", traditional: "將來", pinyin: "Jiānglái", zhuyin: "ㄐㄧㄤ ㄌㄞˊ", vietnamese: "Tương lai", partOfSpeech: "Danh từ", exampleTraditional: "將來我想在台灣工作。", examplePinyin: "Jiānglái wǒ xiǎng zài Táiwān gōngzuò.", exampleVietnamese: "Sau này tôi muốn làm việc ở Đài Loan." },
      { id: "vx_60_4", traditional: "實現", pinyin: "Shíxiàn", zhuyin: "ㄕˊ ㄒㄧㄢˋ", vietnamese: "Thực hiện, đạt được", partOfSpeech: "Động từ", exampleTraditional: "我一定會實現我的夢想。", examplePinyin: "Wǒ yídìng huì shíxiàn wǒ de mèngxiǎng.", exampleVietnamese: "Tôi nhất định sẽ thực hiện được ước mơ." },
    ],
    grammar: [
      {
        title: "Ý định với 會 và 打算",
        explanation: "會 diễn tả việc chắc chắn sẽ xảy ra trong tương lai. 打算 là có kế hoạch, dự định.",
        structure: "Chủ ngữ + 會／打算 + Động từ",
        examples: [
          { traditional: "我會努力準備考試。", pinyin: "Wǒ huì nǔlì zhǔnbèi kǎoshì.", vietnamese: "Tôi sẽ cố gắng chuẩn bị thi." },
          { traditional: "我打算明年去台灣。", pinyin: "Wǒ dǎsuàn míngnián qù Táiwān.", vietnamese: "Tôi dự định năm sau sang Đài Loan." },
        ],
      },
    ],
  },
  61: {
    vocabulary: [
      { id: "vx_61_1", traditional: "報到", pinyin: "Bàodào", zhuyin: "ㄅㄠˋ ㄉㄠˋ", vietnamese: "Làm thủ tục nhập học", partOfSpeech: "Động từ", exampleTraditional: "新生九月一號要到學校報到。", examplePinyin: "Xīnshēng jiǔ yuè yī hào yào dào xuéxiào bàodào.", exampleVietnamese: "Tân sinh viên phải đến trường làm thủ tục ngày 1/9." },
      { id: "vx_61_2", traditional: "學期", pinyin: "Xuéqí", zhuyin: "ㄒㄩㄝˊ ㄑㄧˊ", vietnamese: "Học kỳ", partOfSpeech: "Danh từ", exampleTraditional: "這個學期我修了五門課。", examplePinyin: "Zhège xuéqí wǒ xiū le wǔ mén kè.", exampleVietnamese: "Học kỳ này tôi học năm môn." },
      { id: "vx_61_3", traditional: "獎學金", pinyin: "Jiǎngxuéjīn", zhuyin: "ㄐㄧㄤˇ ㄒㄩㄝˊ ㄐㄧㄣ", vietnamese: "Học bổng", partOfSpeech: "Danh từ", exampleTraditional: "我申請到了獎學金。", examplePinyin: "Wǒ shēnqǐng dào le jiǎngxuéjīn.", exampleVietnamese: "Tôi đã xin được học bổng." },
    ],
  },
  62: {
    vocabulary: [
      { id: "vx_62_1", traditional: "課表", pinyin: "Kèbiǎo", zhuyin: "ㄎㄜˋ ㄅㄧㄠˇ", vietnamese: "Thời khóa biểu", partOfSpeech: "Danh từ", exampleTraditional: "我的課表星期五沒有課。", examplePinyin: "Wǒ de kèbiǎo xīngqíwǔ méiyǒu kè.", exampleVietnamese: "Thời khóa biểu của tôi thứ Sáu không có tiết." },
      { id: "vx_62_2", traditional: "加選", pinyin: "Jiāxuǎn", zhuyin: "ㄐㄧㄚ ㄒㄩㄢˇ", vietnamese: "Đăng ký thêm môn", partOfSpeech: "Động từ", exampleTraditional: "這門課已經滿了，不能加選。", examplePinyin: "Zhè mén kè yǐjīng mǎn le, bù néng jiāxuǎn.", exampleVietnamese: "Môn này đã đủ người, không đăng ký thêm được." },
      { id: "vx_62_3", traditional: "名額", pinyin: "Míng'é", zhuyin: "ㄇㄧㄥˊ ㄜˊ", vietnamese: "Chỉ tiêu, số suất", partOfSpeech: "Danh từ", exampleTraditional: "外籍生的名額不多。", examplePinyin: "Wàijíshēng de míng'é bù duō.", exampleVietnamese: "Chỉ tiêu cho sinh viên nước ngoài không nhiều." },
    ],
  },
  63: {
    vocabulary: [
      { id: "vx_63_1", traditional: "室友", pinyin: "Shìyǒu", zhuyin: "ㄕˋ ㄧㄡˇ", vietnamese: "Bạn cùng phòng", partOfSpeech: "Danh từ", exampleTraditional: "我的室友是日本人。", examplePinyin: "Wǒ de shìyǒu shì Rìběn rén.", exampleVietnamese: "Bạn cùng phòng tôi là người Nhật." },
      { id: "vx_63_2", traditional: "門禁", pinyin: "Ménjìn", zhuyin: "ㄇㄣˊ ㄐㄧㄣˋ", vietnamese: "Giờ giới nghiêm", partOfSpeech: "Danh từ", exampleTraditional: "宿舍的門禁是晚上十二點。", examplePinyin: "Sùshè de ménjìn shì wǎnshang shí'èr diǎn.", exampleVietnamese: "Ký túc xá đóng cửa lúc 12 giờ đêm." },
      { id: "vx_63_3", traditional: "床位", pinyin: "Chuángwèi", zhuyin: "ㄔㄨㄤˊ ㄨㄟˋ", vietnamese: "Giường (chỗ ở)", partOfSpeech: "Danh từ", exampleTraditional: "宿舍還有空的床位嗎？", examplePinyin: "Sùshè hái yǒu kòng de chuángwèi ma?", exampleVietnamese: "Ký túc xá còn giường trống không?" },
    ],
  },
  64: {
    vocabulary: [
      { id: "vx_64_1", traditional: "參加", pinyin: "Cānjiā", zhuyin: "ㄘㄢ ㄐㄧㄚ", vietnamese: "Tham gia", partOfSpeech: "Động từ", exampleTraditional: "我參加了吉他社。", examplePinyin: "Wǒ cānjiā le jítā shè.", exampleVietnamese: "Tôi tham gia câu lạc bộ guitar." },
      { id: "vx_64_2", traditional: "報名", pinyin: "Bàomíng", zhuyin: "ㄅㄠˋ ㄇㄧㄥˊ", vietnamese: "Đăng ký", partOfSpeech: "Động từ", exampleTraditional: "想參加的人請在週五以前報名。", examplePinyin: "Xiǎng cānjiā de rén qǐng zài zhōuwǔ yǐqián bàomíng.", exampleVietnamese: "Ai muốn tham gia vui lòng đăng ký trước thứ Sáu." },
      { id: "vx_64_3", traditional: "交朋友", pinyin: "Jiāo péngyǒu", zhuyin: "ㄐㄧㄠ ㄆㄥˊ ㄧㄡˇ", vietnamese: "Kết bạn", partOfSpeech: "Động từ", exampleTraditional: "參加社團可以交很多朋友。", examplePinyin: "Cānjiā shètuán kěyǐ jiāo hěn duō péngyǒu.", exampleVietnamese: "Tham gia câu lạc bộ có thể kết nhiều bạn." },
    ],
  },
  65: {
    vocabulary: [
      { id: "vx_65_1", traditional: "還書", pinyin: "Huán shū", zhuyin: "ㄏㄨㄢˊ ㄕㄨ", vietnamese: "Trả sách", partOfSpeech: "Động từ", exampleTraditional: "我明天要去圖書館還書。", examplePinyin: "Wǒ míngtiān yào qù túshūguǎn huán shū.", exampleVietnamese: "Mai tôi phải đến thư viện trả sách." },
      { id: "vx_65_2", traditional: "期末考", pinyin: "Qímòkǎo", zhuyin: "ㄑㄧˊ ㄇㄛˋ ㄎㄠˇ", vietnamese: "Thi cuối kỳ", partOfSpeech: "Danh từ", exampleTraditional: "期末考的範圍很大。", examplePinyin: "Qímòkǎo de fànwéi hěn dà.", exampleVietnamese: "Phạm vi thi cuối kỳ rất rộng." },
      { id: "vx_65_3", traditional: "複習", pinyin: "Fùxí", zhuyin: "ㄈㄨˋ ㄒㄧˊ", vietnamese: "Ôn tập", partOfSpeech: "Động từ", exampleTraditional: "考試以前要好好複習。", examplePinyin: "Kǎoshì yǐqián yào hǎohǎo fùxí.", exampleVietnamese: "Trước khi thi phải ôn tập kỹ." },
    ],
  },
  66: {
    vocabulary: [
      { id: "vx_66_1", traditional: "便當", pinyin: "Biàndāng", zhuyin: "ㄅㄧㄢˋ ㄉㄤ", vietnamese: "Cơm hộp", partOfSpeech: "Danh từ", exampleTraditional: "我中午買了一個便當。", examplePinyin: "Wǒ zhōngwǔ mǎi le yí ge biàndāng.", exampleVietnamese: "Trưa tôi mua một hộp cơm." },
      { id: "vx_66_2", traditional: "素食", pinyin: "Sùshí", zhuyin: "ㄙㄨˋ ㄕˊ", vietnamese: "Đồ chay", partOfSpeech: "Danh từ", exampleTraditional: "學餐也有賣素食。", examplePinyin: "Xuécān yě yǒu mài sùshí.", exampleVietnamese: "Căng tin cũng có bán đồ chay." },
      { id: "vx_66_3", traditional: "餐具", pinyin: "Cānjù", zhuyin: "ㄘㄢ ㄐㄩˋ", vietnamese: "Bộ đồ ăn", partOfSpeech: "Danh từ", exampleTraditional: "吃完請把餐具放回去。", examplePinyin: "Chī wán qǐng bǎ cānjù fàng huíqù.", exampleVietnamese: "Ăn xong vui lòng để bộ đồ ăn về chỗ cũ." },
    ],
  },
  67: {
    vocabulary: [
      { id: "vx_67_1", traditional: "刷卡", pinyin: "Shuākǎ", zhuyin: "ㄕㄨㄚ ㄎㄚˇ", vietnamese: "Quẹt thẻ", partOfSpeech: "Động từ", exampleTraditional: "上車請刷卡。", examplePinyin: "Shàngchē qǐng shuākǎ.", exampleVietnamese: "Lên xe vui lòng quẹt thẻ." },
      { id: "vx_67_2", traditional: "餘額", pinyin: "Yú'é", zhuyin: "ㄩˊ ㄜˊ", vietnamese: "Số dư", partOfSpeech: "Danh từ", exampleTraditional: "我的悠遊卡餘額不夠了。", examplePinyin: "Wǒ de Yōuyóukǎ yú'é bú gòu le.", exampleVietnamese: "Số dư thẻ EasyCard của tôi không đủ nữa." },
      { id: "vx_67_3", traditional: "路線", pinyin: "Lùxiàn", zhuyin: "ㄌㄨˋ ㄒㄧㄢˋ", vietnamese: "Tuyến đường", partOfSpeech: "Danh từ", exampleTraditional: "這條公車路線經過學校。", examplePinyin: "Zhè tiáo gōngchē lùxiàn jīngguò xuéxiào.", exampleVietnamese: "Tuyến xe buýt này đi qua trường." },
    ],
  },
  68: {
    vocabulary: [
      { id: "vx_68_1", traditional: "投影片", pinyin: "Tóuyǐngpiàn", zhuyin: "ㄊㄡˊ ㄧㄥˇ ㄆㄧㄢˋ", vietnamese: "Slide trình chiếu", partOfSpeech: "Danh từ", exampleTraditional: "我做了二十張投影片。", examplePinyin: "Wǒ zuò le èrshí zhāng tóuyǐngpiàn.", exampleVietnamese: "Tôi làm 20 trang slide." },
      { id: "vx_68_2", traditional: "分組", pinyin: "Fēnzǔ", zhuyin: "ㄈㄣ ㄗㄨˇ", vietnamese: "Chia nhóm", partOfSpeech: "Động từ", exampleTraditional: "老師請我們分組討論。", examplePinyin: "Lǎoshī qǐng wǒmen fēnzǔ tǎolùn.", exampleVietnamese: "Thầy bảo chúng tôi chia nhóm thảo luận." },
      { id: "vx_68_3", traditional: "發表", pinyin: "Fābiǎo", zhuyin: "ㄈㄚ ㄅㄧㄠˇ", vietnamese: "Trình bày, phát biểu", partOfSpeech: "Động từ", exampleTraditional: "下星期輪到我們發表。", examplePinyin: "Xià xīngqí lún dào wǒmen fābiǎo.", exampleVietnamese: "Tuần sau đến lượt nhóm chúng tôi trình bày." },
    ],
  },
  69: {
    vocabulary: [
      { id: "vx_69_1", traditional: "作業", pinyin: "Zuòyè", zhuyin: "ㄗㄨㄛˋ ㄧㄝˋ", vietnamese: "Bài tập", partOfSpeech: "Danh từ", exampleTraditional: "這份作業星期五以前要交。", examplePinyin: "Zhè fèn zuòyè xīngqíwǔ yǐqián yào jiāo.", exampleVietnamese: "Bài tập này phải nộp trước thứ Sáu." },
      { id: "vx_69_2", traditional: "延後", pinyin: "Yánhòu", zhuyin: "ㄧㄢˊ ㄏㄡˋ", vietnamese: "Lùi lại, hoãn", partOfSpeech: "Động từ", exampleTraditional: "可以把截止日期延後嗎？", examplePinyin: "Kěyǐ bǎ jiézhǐ rìqí yánhòu ma?", exampleVietnamese: "Có thể lùi hạn nộp lại không ạ?" },
      { id: "vx_69_3", traditional: "回覆", pinyin: "Huífù", zhuyin: "ㄏㄨㄟˊ ㄈㄨˋ", vietnamese: "Trả lời (thư)", partOfSpeech: "Động từ", exampleTraditional: "教授已經回覆我的信了。", examplePinyin: "Jiàoshòu yǐjīng huífù wǒ de xìn le.", exampleVietnamese: "Giáo sư đã trả lời thư của tôi." },
    ],
  },
  70: {
    vocabulary: [
      { id: "vx_70_1", traditional: "請假單", pinyin: "Qǐngjiàdān", zhuyin: "ㄑㄧㄥˇ ㄐㄧㄚˋ ㄉㄢ", vietnamese: "Đơn xin nghỉ", partOfSpeech: "Danh từ", exampleTraditional: "請假要先填請假單。", examplePinyin: "Qǐngjià yào xiān tián qǐngjiàdān.", exampleVietnamese: "Xin nghỉ phải điền đơn trước." },
      { id: "vx_70_2", traditional: "拉肚子", pinyin: "Lā dùzi", zhuyin: "ㄌㄚ ㄉㄨˋ ㄗ˙", vietnamese: "Tiêu chảy", partOfSpeech: "Động từ", exampleTraditional: "我昨天吃壞肚子，一直拉肚子。", examplePinyin: "Wǒ zuótiān chī huài dùzi, yìzhí lā dùzi.", exampleVietnamese: "Hôm qua tôi ăn phải đồ hỏng, bị tiêu chảy suốt." },
      { id: "vx_70_3", traditional: "掛號費", pinyin: "Guàhàofèi", zhuyin: "ㄍㄨㄚˋ ㄏㄠˋ ㄈㄟˋ", vietnamese: "Phí khám bệnh", partOfSpeech: "Danh từ", exampleTraditional: "有健保卡，掛號費比較便宜。", examplePinyin: "Yǒu jiànbǎokǎ, guàhàofèi bǐjiào piányí.", exampleVietnamese: "Có thẻ bảo hiểm thì phí khám rẻ hơn." },
    ],
  },
  71: {
    vocabulary: [
      { id: "vx_71_1", traditional: "申請", pinyin: "Shēnqǐng", zhuyin: "ㄕㄣ ㄑㄧㄥˇ", vietnamese: "Xin, nộp đơn", partOfSpeech: "Động từ", exampleTraditional: "外籍生打工要先申請工作證。", examplePinyin: "Wàijíshēng dǎgōng yào xiān shēnqǐng gōngzuòzhèng.", exampleVietnamese: "Sinh viên nước ngoài đi làm thêm phải xin giấy phép lao động trước." },
      { id: "vx_71_2", traditional: "違法", pinyin: "Wéifǎ", zhuyin: "ㄨㄟˊ ㄈㄚˇ", vietnamese: "Trái luật", partOfSpeech: "Động từ", exampleTraditional: "沒有工作證打工是違法的。", examplePinyin: "Méiyǒu gōngzuòzhèng dǎgōng shì wéifǎ de.", exampleVietnamese: "Làm thêm không có giấy phép là trái luật." },
      { id: "vx_71_3", traditional: "寒暑假", pinyin: "Hánshǔjià", zhuyin: "ㄏㄢˊ ㄕㄨˇ ㄐㄧㄚˋ", vietnamese: "Kỳ nghỉ đông và hè", partOfSpeech: "Danh từ", exampleTraditional: "寒暑假可以工作比較多時數。", examplePinyin: "Hánshǔjià kěyǐ gōngzuò bǐjiào duō shíshù.", exampleVietnamese: "Nghỉ đông và hè được làm nhiều giờ hơn." },
    ],
  },
  72: {
    vocabulary: [
      { id: "vx_72_1", traditional: "應徵", pinyin: "Yìngzhēng", zhuyin: "ㄧㄥˋ ㄓㄥ", vietnamese: "Ứng tuyển", partOfSpeech: "Động từ", exampleTraditional: "我想應徵你們的店員工作。", examplePinyin: "Wǒ xiǎng yìngzhēng nǐmen de diànyuán gōngzuò.", exampleVietnamese: "Tôi muốn ứng tuyển vị trí nhân viên bán hàng." },
      { id: "vx_72_2", traditional: "自我介紹", pinyin: "Zìwǒ jièshào", zhuyin: "ㄗˋ ㄨㄛˇ ㄐㄧㄝˋ ㄕㄠˋ", vietnamese: "Tự giới thiệu", partOfSpeech: "Danh từ / Động từ", exampleTraditional: "面試的時候要先自我介紹。", examplePinyin: "Miànshì de shíhou yào xiān zìwǒ jièshào.", exampleVietnamese: "Khi phỏng vấn phải tự giới thiệu trước." },
      { id: "vx_72_3", traditional: "通知", pinyin: "Tōngzhī", zhuyin: "ㄊㄨㄥ ㄓ", vietnamese: "Thông báo", partOfSpeech: "Động từ / Danh từ", exampleTraditional: "如果錄取，我們會打電話通知你。", examplePinyin: "Rúguǒ lùqǔ, wǒmen huì dǎ diànhuà tōngzhī nǐ.", exampleVietnamese: "Nếu trúng tuyển, chúng tôi sẽ gọi điện báo bạn." },
    ],
  },
  73: {
    vocabulary: [
      { id: "vx_73_1", traditional: "時薪", pinyin: "Shíxīn", zhuyin: "ㄕˊ ㄒㄧㄣ", vietnamese: "Lương theo giờ", partOfSpeech: "Danh từ", exampleTraditional: "這家店的時薪是一百九十塊。", examplePinyin: "Zhè jiā diàn de shíxīn shì yìbǎi jiǔshí kuài.", exampleVietnamese: "Lương giờ của cửa hàng này là 190 đồng." },
      { id: "vx_73_2", traditional: "加班費", pinyin: "Jiābānfèi", zhuyin: "ㄐㄧㄚ ㄅㄢ ㄈㄟˋ", vietnamese: "Tiền làm thêm giờ", partOfSpeech: "Danh từ", exampleTraditional: "週末上班有加班費嗎？", examplePinyin: "Zhōumò shàngbān yǒu jiābānfèi ma?", exampleVietnamese: "Làm cuối tuần có tiền tăng ca không?" },
      { id: "vx_73_3", traditional: "薪資單", pinyin: "Xīnzīdān", zhuyin: "ㄒㄧㄣ ㄗ ㄉㄢ", vietnamese: "Phiếu lương", partOfSpeech: "Danh từ", exampleTraditional: "請仔細看你的薪資單。", examplePinyin: "Qǐng zǐxì kàn nǐ de xīnzīdān.", exampleVietnamese: "Hãy xem kỹ phiếu lương của bạn." },
    ],
  },
  74: {
    vocabulary: [
      { id: "vx_74_1", traditional: "下單", pinyin: "Xiàdān", zhuyin: "ㄒㄧㄚˋ ㄉㄢ", vietnamese: "Đặt hàng", partOfSpeech: "Động từ", exampleTraditional: "我昨天在網路上下單了。", examplePinyin: "Wǒ zuótiān zài wǎnglù shàng xiàdān le.", exampleVietnamese: "Hôm qua tôi đã đặt hàng trên mạng." },
      { id: "vx_74_2", traditional: "運費", pinyin: "Yùnfèi", zhuyin: "ㄩㄣˋ ㄈㄟˋ", vietnamese: "Phí vận chuyển", partOfSpeech: "Danh từ", exampleTraditional: "滿四百九十九塊免運費。", examplePinyin: "Mǎn sìbǎi jiǔshíjiǔ kuài miǎn yùnfèi.", exampleVietnamese: "Đơn từ 499 đồng được miễn phí ship." },
      { id: "vx_74_3", traditional: "退貨", pinyin: "Tuìhuò", zhuyin: "ㄊㄨㄟˋ ㄏㄨㄛˋ", vietnamese: "Trả hàng", partOfSpeech: "Động từ", exampleTraditional: "東西有問題可以退貨。", examplePinyin: "Dōngxi yǒu wèntí kěyǐ tuìhuò.", exampleVietnamese: "Hàng có vấn đề thì có thể trả lại." },
    ],
  },
  75: {
    vocabulary: [
      { id: "vx_75_1", traditional: "資源回收", pinyin: "Zīyuán huíshōu", zhuyin: "ㄗ ㄩㄢˊ ㄏㄨㄟˊ ㄕㄡ", vietnamese: "Tái chế", partOfSpeech: "Danh từ", exampleTraditional: "寶特瓶要拿去資源回收。", examplePinyin: "Bǎotèpíng yào ná qù zīyuán huíshōu.", exampleVietnamese: "Chai nhựa phải đem đi tái chế." },
      { id: "vx_75_2", traditional: "垃圾袋", pinyin: "Lèsèdài", zhuyin: "ㄌㄜˋ ㄙㄜˋ ㄉㄞˋ", vietnamese: "Túi rác", partOfSpeech: "Danh từ", exampleTraditional: "台北要用專用垃圾袋。", examplePinyin: "Táiběi yào yòng zhuānyòng lèsèdài.", exampleVietnamese: "Ở Đài Bắc phải dùng túi rác chuyên dụng." },
      { id: "vx_75_3", traditional: "罰款", pinyin: "Fákuǎn", zhuyin: "ㄈㄚˊ ㄎㄨㄢˇ", vietnamese: "Phạt tiền", partOfSpeech: "Động từ / Danh từ", exampleTraditional: "亂丟垃圾會被罰款。", examplePinyin: "Luàn diū lèsè huì bèi fákuǎn.", exampleVietnamese: "Vứt rác bừa bãi sẽ bị phạt tiền." },
    ],
  },
  76: {
    vocabulary: [
      { id: "vx_76_1", traditional: "到期", pinyin: "Dàoqí", zhuyin: "ㄉㄠˋ ㄑㄧˊ", vietnamese: "Hết hạn", partOfSpeech: "Động từ", exampleTraditional: "我的居留證下個月到期。", examplePinyin: "Wǒ de jūliúzhèng xià ge yuè dàoqí.", exampleVietnamese: "Thẻ cư trú của tôi hết hạn tháng sau." },
      { id: "vx_76_2", traditional: "在學證明", pinyin: "Zàixué zhèngmíng", zhuyin: "ㄗㄞˋ ㄒㄩㄝˊ ㄓㄥˋ ㄇㄧㄥˊ", vietnamese: "Giấy xác nhận sinh viên", partOfSpeech: "Danh từ", exampleTraditional: "延期要帶在學證明。", examplePinyin: "Yánqí yào dài zàixué zhèngmíng.", exampleVietnamese: "Gia hạn phải mang giấy xác nhận sinh viên." },
      { id: "vx_76_3", traditional: "預約", pinyin: "Yùyuē", zhuyin: "ㄩˋ ㄩㄝ", vietnamese: "Đặt lịch hẹn", partOfSpeech: "Động từ", exampleTraditional: "去移民署以前最好先預約。", examplePinyin: "Qù Yímínshǔ yǐqián zuì hǎo xiān yùyuē.", exampleVietnamese: "Trước khi đến Sở Di trú tốt nhất nên đặt lịch." },
    ],
  },
  77: {
    vocabulary: [
      { id: "vx_77_1", traditional: "存摺", pinyin: "Cúnzhé", zhuyin: "ㄘㄨㄣˊ ㄓㄜˊ", vietnamese: "Sổ tiết kiệm", partOfSpeech: "Danh từ", exampleTraditional: "開戶以後會拿到一本存摺。", examplePinyin: "Kāihù yǐhòu huì ná dào yì běn cúnzhé.", exampleVietnamese: "Mở tài khoản xong sẽ nhận được một sổ tiết kiệm." },
      { id: "vx_77_2", traditional: "提款機", pinyin: "Tíkuǎnjī", zhuyin: "ㄊㄧˊ ㄎㄨㄢˇ ㄐㄧ", vietnamese: "Máy rút tiền (ATM)", partOfSpeech: "Danh từ", exampleTraditional: "便利商店裡有提款機。", examplePinyin: "Biànlì shāngdiàn lǐ yǒu tíkuǎnjī.", exampleVietnamese: "Trong cửa hàng tiện lợi có máy ATM." },
      { id: "vx_77_3", traditional: "手續費", pinyin: "Shǒuxùfèi", zhuyin: "ㄕㄡˇ ㄒㄩˋ ㄈㄟˋ", vietnamese: "Phí thủ tục", partOfSpeech: "Danh từ", exampleTraditional: "跨行轉帳要付手續費。", examplePinyin: "Kuàháng zhuǎnzhàng yào fù shǒuxùfèi.", exampleVietnamese: "Chuyển khoản khác ngân hàng phải trả phí." },
    ],
  },
  78: {
    vocabulary: [
      { id: "vx_78_1", traditional: "學生票", pinyin: "Xuéshēng piào", zhuyin: "ㄒㄩㄝˊ ㄕㄥ ㄆㄧㄠˋ", vietnamese: "Vé sinh viên", partOfSpeech: "Danh từ", exampleTraditional: "大學生可以買學生票。", examplePinyin: "Dàxuéshēng kěyǐ mǎi xuéshēng piào.", exampleVietnamese: "Sinh viên đại học có thể mua vé sinh viên." },
      { id: "vx_78_2", traditional: "取票", pinyin: "Qǔpiào", zhuyin: "ㄑㄩˇ ㄆㄧㄠˋ", vietnamese: "Lấy vé", partOfSpeech: "Động từ", exampleTraditional: "網路訂票以後要去超商取票。", examplePinyin: "Wǎnglù dìngpiào yǐhòu yào qù chāoshāng qǔpiào.", exampleVietnamese: "Đặt vé online xong phải ra cửa hàng tiện lợi lấy vé." },
      { id: "vx_78_3", traditional: "車廂", pinyin: "Chēxiāng", zhuyin: "ㄔㄜ ㄒㄧㄤ", vietnamese: "Toa tàu", partOfSpeech: "Danh từ", exampleTraditional: "自由座在十到十二車廂。", examplePinyin: "Zìyóuzuò zài shí dào shí'èr chēxiāng.", exampleVietnamese: "Ghế tự do ở toa 10 đến 12." },
    ],
  },
  79: {
    vocabulary: [
      { id: "vx_79_1", traditional: "考照", pinyin: "Kǎozhào", zhuyin: "ㄎㄠˇ ㄓㄠˋ", vietnamese: "Thi bằng lái", partOfSpeech: "Động từ", exampleTraditional: "我下個月要去監理站考照。", examplePinyin: "Wǒ xià ge yuè yào qù jiānlǐzhàn kǎozhào.", exampleVietnamese: "Tháng sau tôi đi thi bằng lái ở trạm quản lý." },
      { id: "vx_79_2", traditional: "紅綠燈", pinyin: "Hónglǜdēng", zhuyin: "ㄏㄨㄥˊ ㄌㄩˋ ㄉㄥ", vietnamese: "Đèn giao thông", partOfSpeech: "Danh từ", exampleTraditional: "看到紅綠燈要減速。", examplePinyin: "Kàn dào hónglǜdēng yào jiǎnsù.", exampleVietnamese: "Thấy đèn giao thông phải giảm tốc." },
      { id: "vx_79_3", traditional: "待轉區", pinyin: "Dàizhuǎnqū", zhuyin: "ㄉㄞˋ ㄓㄨㄢˇ ㄑㄩ", vietnamese: "Ô chờ rẽ (xe máy)", partOfSpeech: "Danh từ", exampleTraditional: "機車左轉要到待轉區等。", examplePinyin: "Jīchē zuǒ zhuǎn yào dào dàizhuǎnqū děng.", exampleVietnamese: "Xe máy rẽ trái phải vào ô chờ rẽ." },
    ],
  },
  80: {
    vocabulary: [
      { id: "vx_80_1", traditional: "預付卡", pinyin: "Yùfùkǎ", zhuyin: "ㄩˋ ㄈㄨˋ ㄎㄚˇ", vietnamese: "Sim trả trước", partOfSpeech: "Danh từ", exampleTraditional: "短期留學可以用預付卡。", examplePinyin: "Duǎnqí liúxué kěyǐ yòng yùfùkǎ.", exampleVietnamese: "Du học ngắn hạn có thể dùng sim trả trước." },
      { id: "vx_80_2", traditional: "月租費", pinyin: "Yuèzūfèi", zhuyin: "ㄩㄝˋ ㄗㄨ ㄈㄟˋ", vietnamese: "Phí thuê bao tháng", partOfSpeech: "Danh từ", exampleTraditional: "這個方案月租費四百九十九。", examplePinyin: "Zhège fāng'àn yuèzūfèi sìbǎi jiǔshíjiǔ.", exampleVietnamese: "Gói này phí tháng 499 đồng." },
      { id: "vx_80_3", traditional: "方案", pinyin: "Fāng'àn", zhuyin: "ㄈㄤ ㄢˋ", vietnamese: "Gói cước, phương án", partOfSpeech: "Danh từ", exampleTraditional: "你想辦哪一種方案？", examplePinyin: "Nǐ xiǎng bàn nǎ yì zhǒng fāng'àn?", exampleVietnamese: "Bạn muốn đăng ký gói nào?" },
    ],
  },
  81: {
    vocabulary: [
      { id: "vx_81_1", traditional: "履歷表", pinyin: "Lǚlìbiǎo", zhuyin: "ㄌㄩˇ ㄌㄧˋ ㄅㄧㄠˇ", vietnamese: "Sơ yếu lý lịch", partOfSpeech: "Danh từ", exampleTraditional: "實習要先寄履歷表。", examplePinyin: "Shíxí yào xiān jì lǚlìbiǎo.", exampleVietnamese: "Muốn thực tập phải gửi CV trước." },
      { id: "vx_81_2", traditional: "累積", pinyin: "Lěijī", zhuyin: "ㄌㄟˇ ㄐㄧ", vietnamese: "Tích lũy", partOfSpeech: "Động từ", exampleTraditional: "實習可以累積工作經驗。", examplePinyin: "Shíxí kěyǐ lěijī gōngzuò jīngyàn.", exampleVietnamese: "Thực tập giúp tích lũy kinh nghiệm làm việc." },
      { id: "vx_81_3", traditional: "主管", pinyin: "Zhǔguǎn", zhuyin: "ㄓㄨˇ ㄍㄨㄢˇ", vietnamese: "Quản lý, cấp trên", partOfSpeech: "Danh từ", exampleTraditional: "我的主管對我很好。", examplePinyin: "Wǒ de zhǔguǎn duì wǒ hěn hǎo.", exampleVietnamese: "Quản lý của tôi đối xử với tôi rất tốt." },
    ],
  },
  82: {
    vocabulary: [
      { id: "vx_82_1", traditional: "題目", pinyin: "Tímù", zhuyin: "ㄊㄧˊ ㄇㄨˋ", vietnamese: "Đề tài", partOfSpeech: "Danh từ", exampleTraditional: "我的論文題目還沒決定。", examplePinyin: "Wǒ de lùnwén tímù hái méi juédìng.", exampleVietnamese: "Đề tài luận văn của tôi vẫn chưa quyết định." },
      { id: "vx_82_2", traditional: "參考", pinyin: "Cānkǎo", zhuyin: "ㄘㄢ ㄎㄠˇ", vietnamese: "Tham khảo", partOfSpeech: "Động từ", exampleTraditional: "我參考了很多資料。", examplePinyin: "Wǒ cānkǎo le hěn duō zīliào.", exampleVietnamese: "Tôi đã tham khảo rất nhiều tài liệu." },
      { id: "vx_82_3", traditional: "進度", pinyin: "Jìndù", zhuyin: "ㄐㄧㄣˋ ㄉㄨˋ", vietnamese: "Tiến độ", partOfSpeech: "Danh từ", exampleTraditional: "教授每個星期問我的進度。", examplePinyin: "Jiàoshòu měi ge xīngqí wèn wǒ de jìndù.", exampleVietnamese: "Tuần nào giáo sư cũng hỏi tiến độ của tôi." },
    ],
  },
  83: {
    vocabulary: [
      { id: "vx_83_1", traditional: "學位", pinyin: "Xuéwèi", zhuyin: "ㄒㄩㄝˊ ㄨㄟˋ", vietnamese: "Học vị, bằng cấp", partOfSpeech: "Danh từ", exampleTraditional: "他拿到了碩士學位。", examplePinyin: "Tā ná dào le shuòshì xuéwèi.", exampleVietnamese: "Anh ấy đã lấy được bằng thạc sĩ." },
      { id: "vx_83_2", traditional: "通過", pinyin: "Tōngguò", zhuyin: "ㄊㄨㄥ ㄍㄨㄛˋ", vietnamese: "Thông qua, đạt", partOfSpeech: "Động từ", exampleTraditional: "我的口試順利通過了。", examplePinyin: "Wǒ de kǒushì shùnlì tōngguò le.", exampleVietnamese: "Buổi bảo vệ của tôi đã thông qua suôn sẻ." },
      { id: "vx_83_3", traditional: "學士服", pinyin: "Xuéshìfú", zhuyin: "ㄒㄩㄝˊ ㄕˋ ㄈㄨˊ", vietnamese: "Áo cử nhân", partOfSpeech: "Danh từ", exampleTraditional: "畢業典禮要穿學士服。", examplePinyin: "Bìyè diǎnlǐ yào chuān xuéshìfú.", exampleVietnamese: "Lễ tốt nghiệp phải mặc áo cử nhân." },
    ],
  },
  84: {
    vocabulary: [
      { id: "vx_84_1", traditional: "職缺", pinyin: "Zhíquē", zhuyin: "ㄓˊ ㄑㄩㄝ", vietnamese: "Vị trí tuyển dụng", partOfSpeech: "Danh từ", exampleTraditional: "這家公司有很多職缺。", examplePinyin: "Zhè jiā gōngsī yǒu hěn duō zhíquē.", exampleVietnamese: "Công ty này có nhiều vị trí đang tuyển." },
      { id: "vx_84_2", traditional: "投履歷", pinyin: "Tóu lǚlì", zhuyin: "ㄊㄡˊ ㄌㄩˇ ㄌㄧˋ", vietnamese: "Nộp CV", partOfSpeech: "Động từ", exampleTraditional: "我已經投了十家公司的履歷。", examplePinyin: "Wǒ yǐjīng tóu le shí jiā gōngsī de lǚlì.", exampleVietnamese: "Tôi đã nộp CV cho 10 công ty." },
      { id: "vx_84_3", traditional: "語言能力", pinyin: "Yǔyán nénglì", zhuyin: "ㄩˇ ㄧㄢˊ ㄋㄥˊ ㄌㄧˋ", vietnamese: "Năng lực ngôn ngữ", partOfSpeech: "Danh từ", exampleTraditional: "會說越南文是我的語言能力優勢。", examplePinyin: "Huì shuō Yuènánwén shì wǒ de yǔyán nénglì yōushì.", exampleVietnamese: "Biết tiếng Việt là lợi thế ngôn ngữ của tôi." },
    ],
  },
  85: {
    vocabulary: [
      { id: "vx_85_1", traditional: "居留", pinyin: "Jūliú", zhuyin: "ㄐㄩ ㄌㄧㄡˊ", vietnamese: "Cư trú", partOfSpeech: "Động từ", exampleTraditional: "畢業以後我想留在台灣居留。", examplePinyin: "Bìyè yǐhòu wǒ xiǎng liú zài Táiwān jūliú.", exampleVietnamese: "Tốt nghiệp xong tôi muốn ở lại Đài Loan." },
      { id: "vx_85_2", traditional: "條件", pinyin: "Tiáojiàn", zhuyin: "ㄊㄧㄠˊ ㄐㄧㄢˋ", vietnamese: "Điều kiện", partOfSpeech: "Danh từ", exampleTraditional: "申請工作簽證有哪些條件？", examplePinyin: "Shēnqǐng gōngzuò qiānzhèng yǒu nǎxiē tiáojiàn?", exampleVietnamese: "Xin visa lao động cần những điều kiện gì?" },
      { id: "vx_85_3", traditional: "雇主", pinyin: "Gùzhǔ", zhuyin: "ㄍㄨˋ ㄓㄨˇ", vietnamese: "Chủ lao động", partOfSpeech: "Danh từ", exampleTraditional: "雇主要幫你申請工作許可。", examplePinyin: "Gùzhǔ yào bāng nǐ shēnqǐng gōngzuò xǔkě.", exampleVietnamese: "Chủ lao động phải xin giấy phép lao động cho bạn." },
    ],
  },
  86: {
    vocabulary: [
      { id: "vx_86_1", traditional: "仲介", pinyin: "Zhòngjiè", zhuyin: "ㄓㄨㄥˋ ㄐㄧㄝˋ", vietnamese: "Môi giới", partOfSpeech: "Danh từ", exampleTraditional: "透過仲介租房子要付仲介費。", examplePinyin: "Tòuguò zhòngjiè zū fángzi yào fù zhòngjièfèi.", exampleVietnamese: "Thuê nhà qua môi giới phải trả phí môi giới." },
      { id: "vx_86_2", traditional: "看房", pinyin: "Kànfáng", zhuyin: "ㄎㄢˋ ㄈㄤˊ", vietnamese: "Xem nhà", partOfSpeech: "Động từ", exampleTraditional: "我約了房東週六看房。", examplePinyin: "Wǒ yuē le fángdōng zhōuliù kànfáng.", exampleVietnamese: "Tôi hẹn chủ nhà xem phòng thứ Bảy." },
      { id: "vx_86_3", traditional: "採光", pinyin: "Cǎiguāng", zhuyin: "ㄘㄞˇ ㄍㄨㄤ", vietnamese: "Ánh sáng (độ sáng của phòng)", partOfSpeech: "Danh từ", exampleTraditional: "這間套房採光很好。", examplePinyin: "Zhè jiān tàofáng cǎiguāng hěn hǎo.", exampleVietnamese: "Phòng này đón sáng rất tốt." },
    ],
  },
  87: {
    vocabulary: [
      { id: "vx_87_1", traditional: "上下班", pinyin: "Shàng xiàbān", zhuyin: "ㄕㄤˋ ㄒㄧㄚˋ ㄅㄢ", vietnamese: "Đi làm và tan làm", partOfSpeech: "Động từ", exampleTraditional: "我每天騎機車上下班。", examplePinyin: "Wǒ měitiān qí jīchē shàng xiàbān.", exampleVietnamese: "Hằng ngày tôi đi làm bằng xe máy." },
      { id: "vx_87_2", traditional: "遲到", pinyin: "Chídào", zhuyin: "ㄔˊ ㄉㄠˋ", vietnamese: "Đến muộn", partOfSpeech: "Động từ", exampleTraditional: "塞車害我上班遲到了。", examplePinyin: "Sāichē hài wǒ shàngbān chídào le.", exampleVietnamese: "Kẹt xe làm tôi đi làm muộn." },
      { id: "vx_87_3", traditional: "距離", pinyin: "Jùlí", zhuyin: "ㄐㄩˋ ㄌㄧˊ", vietnamese: "Khoảng cách", partOfSpeech: "Danh từ", exampleTraditional: "公司跟我家的距離不遠。", examplePinyin: "Gōngsī gēn wǒ jiā de jùlí bù yuǎn.", exampleVietnamese: "Công ty cách nhà tôi không xa." },
    ],
  },
  88: {
    vocabulary: [
      { id: "vx_88_1", traditional: "期限", pinyin: "Qíxiàn", zhuyin: "ㄑㄧˊ ㄒㄧㄢˋ", vietnamese: "Thời hạn", partOfSpeech: "Danh từ", exampleTraditional: "這個專案的期限是月底。", examplePinyin: "Zhège zhuān'àn de qíxiàn shì yuèdǐ.", exampleVietnamese: "Hạn của dự án này là cuối tháng." },
      { id: "vx_88_2", traditional: "報告", pinyin: "Bàogào", zhuyin: "ㄅㄠˋ ㄍㄠˋ", vietnamese: "Báo cáo", partOfSpeech: "Danh từ / Động từ", exampleTraditional: "我要跟主管報告進度。", examplePinyin: "Wǒ yào gēn zhǔguǎn bàogào jìndù.", exampleVietnamese: "Tôi phải báo cáo tiến độ với quản lý." },
      { id: "vx_88_3", traditional: "會議", pinyin: "Huìyì", zhuyin: "ㄏㄨㄟˋ ㄧˋ", vietnamese: "Cuộc họp", partOfSpeech: "Danh từ", exampleTraditional: "下午兩點有一個會議。", examplePinyin: "Xiàwǔ liǎng diǎn yǒu yí ge huìyì.", exampleVietnamese: "Hai giờ chiều có một cuộc họp." },
    ],
  },
  89: {
    vocabulary: [
      { id: "vx_89_1", traditional: "尾牙", pinyin: "Wěiyá", zhuyin: "ㄨㄟˇ ㄧㄚˊ", vietnamese: "Tiệc tất niên công ty", partOfSpeech: "Danh từ", exampleTraditional: "公司的尾牙有抽獎。", examplePinyin: "Gōngsī de wěiyá yǒu chōujiǎng.", exampleVietnamese: "Tiệc tất niên công ty có bốc thăm trúng thưởng." },
      { id: "vx_89_2", traditional: "乾杯", pinyin: "Gānbēi", zhuyin: "ㄍㄢ ㄅㄟ", vietnamese: "Cạn ly", partOfSpeech: "Động từ", exampleTraditional: "大家一起乾杯！", examplePinyin: "Dàjiā yìqǐ gānbēi!", exampleVietnamese: "Mọi người cùng cạn ly!" },
      { id: "vx_89_3", traditional: "關係", pinyin: "Guānxì", zhuyin: "ㄍㄨㄢ ㄒㄧˋ", vietnamese: "Quan hệ", partOfSpeech: "Danh từ", exampleTraditional: "跟同事保持好關係很重要。", examplePinyin: "Gēn tóngshì bǎochí hǎo guānxì hěn zhòngyào.", exampleVietnamese: "Giữ quan hệ tốt với đồng nghiệp rất quan trọng." },
    ],
  },
  90: {
    vocabulary: [
      { id: "vx_90_1", traditional: "考績", pinyin: "Kǎojī", zhuyin: "ㄎㄠˇ ㄐㄧ", vietnamese: "Đánh giá thành tích", partOfSpeech: "Danh từ", exampleTraditional: "今年我的考績很好。", examplePinyin: "Jīnnián wǒ de kǎojī hěn hǎo.", exampleVietnamese: "Năm nay kết quả đánh giá của tôi rất tốt." },
      { id: "vx_90_2", traditional: "離職", pinyin: "Lízhí", zhuyin: "ㄌㄧˊ ㄓˊ", vietnamese: "Nghỉ việc", partOfSpeech: "Động từ", exampleTraditional: "離職以前要先跟主管說。", examplePinyin: "Lízhí yǐqián yào xiān gēn zhǔguǎn shuō.", exampleVietnamese: "Trước khi nghỉ việc phải báo quản lý trước." },
      { id: "vx_90_3", traditional: "前途", pinyin: "Qiántú", zhuyin: "ㄑㄧㄢˊ ㄊㄨˊ", vietnamese: "Tiền đồ, tương lai", partOfSpeech: "Danh từ", exampleTraditional: "這份工作很有前途。", examplePinyin: "Zhè fèn gōngzuò hěn yǒu qiántú.", exampleVietnamese: "Công việc này rất có tương lai." },
    ],
  },
};
