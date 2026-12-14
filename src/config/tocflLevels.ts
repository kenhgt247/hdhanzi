// Số từ vựng cần cho mỗi cấp TOCFL (theo quy định của kỳ thi TOCFL Đài Loan)
export const tocflLevels = [
  { id: 'novice', short: 'Nhập môn', name: 'Nhập môn', words: 300 },
  { id: 'A1', short: 'A1', name: 'TOCFL A1 (Cấp 1)', words: 500 },
  { id: 'A2', short: 'A2', name: 'TOCFL A2 (Cấp 2)', words: 1000 },
  { id: 'B1', short: 'B1', name: 'TOCFL B1 (Cấp 3)', words: 2500 },
  { id: 'B2', short: 'B2', name: 'TOCFL B2 (Cấp 4)', words: 5000 },
  { id: 'C', short: 'C', name: 'TOCFL C (Cấp 5–6)', words: 8000 },
];

// Cấp tiếp theo mà học viên đang hướng tới, dựa trên số từ đã học
export function nextTocflLevel(wordsLearned: number) {
  return tocflLevels.find((l) => wordsLearned < l.words) || tocflLevels[tocflLevels.length - 1];
}
