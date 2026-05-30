export interface ListeningQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface ListeningLesson {
  id: string;
  title: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  transcript: string;
  pinyin: string;
  meaning: string;
  questions: ListeningQuestion[];
}

export const mockListeningLessons: ListeningLesson[] = [
  {
    id: "l1",
    title: "Mua sắm ở siêu thị",
    level: "A1",
    transcript: "A: 請問，蘋果一斤多少錢？B: 一斤五十塊。A: 好，我要買兩斤蘋果。謝謝！",
    pinyin: "A: Qǐngwèn, píngguǒ yī jīn duōshǎo qián? B: Yī jīn wǔshí kuài. A: Hǎo, wǒ yào mǎi liǎng jīn píngguǒ. Xièxiè!",
    meaning: "A: Xin hỏi, táo một cân bao nhiêu tiền? B: Một cân 50 tệ. A: Được, tôi muốn mua hai cân. Cảm ơn!",
    questions: [
      {
        id: "q1",
        question: "Người A muốn mua cái gì?",
        options: ["Trái táo", "Trái xoài", "Trái dừa", "Trái chuối"],
        correctAnswerIndex: 0
      },
      {
        id: "q2",
        question: "Tổng cộng người A phải trả bao nhiêu tiền?",
        options: ["50 tệ", "100 tệ", "150 tệ", "20 tệ"],
        correctAnswerIndex: 1
      }
    ]
  },
  {
    id: "l2",
    title: "Đi làm trễ",
    level: "A2",
    transcript: "A: 糟糕，今天路上塞車，我遲到了。B: 沒關係，老闆還沒來。你快點開始工作吧。",
    pinyin: "A: Zāogāo, jīntiān lùshang sāichē, wǒ chídào le. B: Méiguānxi, lǎobǎn hái méi lái. Nǐ kuàidiǎn kāishǐ gōngzuò ba.",
    meaning: "A: Chết rồi, hôm nay trên đường kẹt xe, tôi đến trễ rồi. B: Không sao, sếp vẫn chưa tới. Bạn mau bắt đầu làm việc đi.",
    questions: [
      {
        id: "q3",
        question: "Tại sao người A đến trễ?",
        options: ["Ngủ quên", "Kẹt xe", "Trời mưa", "Hỏng xe"],
        correctAnswerIndex: 1
      },
      {
        id: "q4",
        question: "Sếp của họ đã đến chưa?",
        options: ["Đã đến", "Chưa đến", "Không biết", "Hôm nay nghỉ"],
        correctAnswerIndex: 1
      }
    ]
  }
];
