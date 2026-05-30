export interface GrammarPoint {
  id: string;
  title: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  structure: string;
  explanation: string;
  pinyin: string;
  meaning: string;
  examples: {
    chinese: string;
    pinyin: string;
    vietnamese: string;
  }[];
}

export const mockGrammarData: GrammarPoint[] = [
  {
    id: "g1",
    title: "了",
    level: "A1",
    structure: "S + V + [O] + 了",
    explanation: "Dùng ở cuối câu hoặc sau động từ để chỉ một hành động đã xảy ra và hoàn thành (thì quá khứ/hiện tại hoàn thành). Hoặc dùng chỉ một sự thay đổi trạng thái.",
    pinyin: "le",
    meaning: "rồi, đã",
    examples: [
      { chinese: "我吃饭了。", pinyin: "Wǒ chīfàn le.", vietnamese: "Tôi ăn cơm rồi." },
      { chinese: "下雨了。", pinyin: "Xià yǔ le.", vietnamese: "Trời mưa rồi (thay đổi trạng thái)." }
    ]
  },
  {
    id: "g2",
    title: "過",
    level: "A1",
    structure: "S + V + 過 + [O]",
    explanation: "Dùng để biểu đạt kinh nghiệm trong quá khứ, hành động đã từng xảy ra.",
    pinyin: "guò",
    meaning: "đã từng",
    examples: [
      { chinese: "我去過台灣。", pinyin: "Wǒ qù guò Táiwān.", vietnamese: "Tôi đã từng đi Đài Loan." }
    ]
  },
  {
    id: "g3",
    title: "著",
    level: "A2",
    structure: "V + 著",
    explanation: "Gắn sau động từ, chỉ trạng thái đang tiếp diễn, thường là trạng thái có tính chất kéo dài do hành động mang lại, hoặc dùng để miêu tả phương thức của hành động khác.",
    pinyin: "zhe",
    meaning: "đang",
    examples: [
      { chinese: "他穿著紅色的衣服。", pinyin: "Tā chuān zhe hóngsè de yīfú.", vietnamese: "Anh ấy đang mặc bộ quần áo màu đỏ." },
      { chinese: "門開著。", pinyin: "Mén kāi zhe.", vietnamese: "Cửa đang mở." }
    ]
  },
  {
    id: "g4",
    title: "把字句",
    level: "A2",
    structure: "S + 把 + O + V + Kết quả/Bổ ngữ",
    explanation: "Câu chữ 把 dùng để nhấn mạnh sự tác động xử trí lên đối tượng N2, làm cho N2 thay đổi vị trí hoặc trạng thái.",
    pinyin: "bǎ zì jù",
    meaning: "câu chữ 把",
    examples: [
      { chinese: "我把功課做完了。", pinyin: "Wǒ bǎ gōngkè zuò wán le.", vietnamese: "Tôi đã làm xong bài tập rồi." }
    ]
  },
  {
    id: "g5",
    title: "被字句",
    level: "B1",
    structure: "S (bị tác động) + 被 + [Tác nhân] + V + Kết quả",
    explanation: "Câu bị động, dùng khi chủ ngữ là đối tượng bị tác động.",
    pinyin: "bèi zì jù",
    meaning: "câu bị động (chữ 被)",
    examples: [
      { chinese: "我的電腦被修好了。", pinyin: "Wǒ de diànnǎo bèi xiū hǎo le.", vietnamese: "Máy tính của tôi đã được sửa xong." },
      { chinese: "蘋果被他吃了。", pinyin: "Píngguǒ bèi tā chī le.", vietnamese: "Trái táo bị anh ta ăn mất rồi." }
    ]
  },
  {
    id: "g6",
    title: "因為...所以...",
    level: "A1",
    structure: "因為 + Nguyên nhân, 所以 + Kết quả",
    explanation: "Cấu trúc chỉ nguyên nhân - kết quả.",
    pinyin: "yīnwèi... suǒyǐ...",
    meaning: "bởi vì... cho nên...",
    examples: [
      { chinese: "因為下大雨，所以我沒去學校。", pinyin: "Yīnwèi xià dà yǔ, suǒyǐ wǒ méi qù xuéxiào.", vietnamese: "Bởi vì mưa to, cho nên tôi không đi học." }
    ]
  },
  {
    id: "g7",
    title: "雖然...但是...",
    level: "A2",
    structure: "雖然 + Nhượng bộ, 但是 + Chuyển ngoặt",
    explanation: "Cấu trúc chỉ sự nhượng bộ và chuyển ngoặt.",
    pinyin: "suīrán... dànshì...",
    meaning: "tuy rằng... nhưng...",
    examples: [
      { chinese: "雖然很累，但是很開心。", pinyin: "Suīrán hěn lèi, dànshì hěn kāixīn.", vietnamese: "Tuy rằng rất mệt, nhưng rất vui." }
    ]
  }
];
