export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Số ngẫu nhiên có thể lặp lại theo một chuỗi "seed": cùng seed thì cùng kết quả.
function seededRandom(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(array: T[], seed: string): T[] {
  const rand = seededRandom(seed);
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

interface ShufflableQuestion {
  id?: string;
  questionText: string;
  options: { key: string; text: string }[];
  correctAnswer: string;
}

// Đảo thứ tự đáp án của một câu hỏi và đổi lại chữ cái A/B/C/D.
// Có seed thì lần nào đảo cũng ra cùng thứ tự, nên trang kết quả dựng lại đúng như lúc thi.
export function shuffleQuestionOptions<Q extends ShufflableQuestion>(q: Q, seed?: string): Q {
  const tagged = q.options.map((o) => ({ ...o, originalKey: o.key }));
  const shuffled = seed ? seededShuffle(tagged, `${seed}:${q.id || q.questionText}`) : shuffleArray(tagged);
  let newCorrectKey = q.correctAnswer;
  const newOptions = shuffled.map((opt, idx) => {
    const newKey = ['A', 'B', 'C', 'D', 'E', 'F'][idx] || 'A';
    if (opt.originalKey === q.correctAnswer) newCorrectKey = newKey;
    const { originalKey, ...clean } = opt;
    return { ...clean, key: newKey };
  });
  return { ...q, options: newOptions, correctAnswer: newCorrectKey };
}
