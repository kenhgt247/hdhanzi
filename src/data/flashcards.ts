export interface FlashcardItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  description: string;
  cardsCount: number;
  cards: FlashcardItem[];
}

export const mockFlashcardDecks: FlashcardDeck[] = [
  {
    id: "deck_a1",
    title: "TOCFL A1",
    description: "Bộ từ vựng cơ bản",
    cardsCount: 3,
    cards: [
      { id: "c1", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "Xin chào", example: "你好！我叫王明。" },
      { id: "c2", hanzi: "謝謝", pinyin: "xièxiè", meaning: "Cảm ơn", example: "不用謝，謝謝你！" },
      { id: "c3", hanzi: "再見", pinyin: "zàijiàn", meaning: "Tạm biệt", example: "明天見，再見！" }
    ]
  },
  {
    id: "deck_a2",
    title: "TOCFL A2",
    description: "Tăng cường vốn từ",
    cardsCount: 3,
    cards: [
      { id: "c4", hanzi: "喜歡", pinyin: "xǐhuān", meaning: "Thích", example: "我喜歡看書。" },
      { id: "c5", hanzi: "知道", pinyin: "zhīdào", meaning: "Biết", example: "你知道他去哪兒了嗎？" },
      { id: "c6", hanzi: "覺得", pinyin: "juéde", meaning: "Cảm thấy", example: "我覺得這件事很重要。" }
    ]
  },
  {
    id: "deck_daily",
    title: "Giao tiếp hằng ngày",
    description: "Từ vựng dùng thực tế",
    cardsCount: 2,
    cards: [
      { id: "c7", hanzi: "早安", pinyin: "zǎo ān", meaning: "Chào buổi sáng", example: "早安，今天天氣真好。" },
      { id: "c8", hanzi: "晚安", pinyin: "wǎn ān", meaning: "Chúc ngủ ngon", example: "太晚了，大家晚安。" }
    ]
  },
  {
    id: "deck_travel",
    title: "Du lịch",
    description: "Dành cho chuyến đi",
    cardsCount: 2,
    cards: [
      { id: "c9", hanzi: "機場", pinyin: "jīchǎng", meaning: "Sân bay", example: "我要去拿行李了，機場見。" },
      { id: "c10", hanzi: "飯店", pinyin: "fàndiàn", meaning: "Khách sạn", example: "這家飯店很乾淨。" }
    ]
  },
  {
    id: "deck_food",
    title: "Ăn uống",
    description: "Tại nhà hàng, chợ",
    cardsCount: 2,
    cards: [
      { id: "c11", hanzi: "好喫", pinyin: "hǎochī", meaning: "Ngon", example: "這道菜很好吃。" },
      { id: "c12", hanzi: "買單", pinyin: "mǎidān", meaning: "Thanh toán", example: "服務員，買單！" }
    ]
  }
];
