import { TocflExam, TocflQuestion, TocflOption } from '../types/tocfl';

/**
 * Tính điểm dựa trên kết quả bài thi.
 * Có thể điều chỉnh trọng số điểm tùy type. Mặc định mỗi câu đúng = 10 điểm, hoặc theo scale của TOCFL.
 * Band A: Tối đa 80 điểm mỗi phần. 
 * Thực tế chấm điểm nội bộ: mỗi câu 1 điểm, rồi scale sau.
 */
export const calculateTocflScore = (
  exam: TocflExam,
  userAnswers: Record<string, string>
) => {
  let score = 0;
  let listeningScore = 0;
  let readingScore = 0;
  let vocabularyScore = 0;
  let grammarScore = 0;

  exam.questions.forEach((q) => {
    const isCorrect = userAnswers[q.id] === q.correctAnswer;
    if (isCorrect) {
      score += 1;
      if (q.type === 'listening') listeningScore += 1;
      if (q.type === 'reading') readingScore += 1;
      if (q.type === 'vocabulary') vocabularyScore += 1;
      if (q.type === 'grammar') grammarScore += 1;
    }
  });

  // Scale (ví dụ nếu tổng điểm max là 100)
  const totalScore = exam.questions.length;

  return {
    score,
    totalScore,
    listeningScore,
    readingScore,
    vocabularyScore,
    grammarScore,
    percentage: Math.round((score / totalScore) * 100),
  };
};

/**
 * Phân loại kết quả thi Band A, B
 * VD: Band A - Nghe 41 điểm, Đọc 42 điểm => Level 1 
 */
export const getTocflResultLevel = (
  band: 'A' | 'B' | 'C',
  listeningScorePercent: number,
  readingScorePercent: number
) => {
  if (band === 'A') {
    // Level 2 (A2) cần ~ 60%
    if (listeningScorePercent >= 60 && readingScorePercent >= 60) {
      return 'Level 2 (A2)';
    }
    // Level 1 (A1) cần ~ 40%
    if (listeningScorePercent >= 40 && readingScorePercent >= 40) {
      return 'Level 1 (A1)';
    }
    return 'Không đạt';
  } else if (band === 'B') {
    if (listeningScorePercent >= 60 && readingScorePercent >= 60) {
      return 'Level 4 (B2)';
    }
    if (listeningScorePercent >= 40 && readingScorePercent >= 40) {
      return 'Level 3 (B1)';
    }
    return 'Không đạt';
  }
  
  return 'Đang cập nhật';
};

/**
 * Tính tiến độ bài thi (đã làm / tổng số)
 */
export const getExamProgress = (
  totalDocs: number,
  answeredCount: number
) => {
  return Math.round((answeredCount / totalDocs) * 100);
};

/**
 * Xáo trộn câu hỏi
 */
export const shuffleQuestions = (questions: TocflQuestion[]): TocflQuestion[] => {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Xáo trộn đáp án (Lưu ý: phải map lại correctAnswer)
 */
export const shuffleOptions = (options: TocflOption[], correctAnswerKey: string): { newOptions: TocflOption[], newCorrectKey: string } => {
  const copied = [...options];
  
  // Find correct text
  const correctText = copied.find(o => o.key === correctAnswerKey)?.text;

  // Shuffle
  for (let i = copied.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }

  // Re-assign keys A, B, C, D
  const keys = ['A', 'B', 'C', 'D'];
  const newOptions = copied.map((opt, index) => ({
    key: keys[index],
    text: opt.text
  }));

  // Find new correct key
  const newCorrectKey = newOptions.find(o => o.text === correctText)?.key || 'A';

  return { newOptions, newCorrectKey };
};
