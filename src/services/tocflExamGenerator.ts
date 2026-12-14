import { tocflQuestionService } from './tocflQuestionService';
import { TOCFL_EXAM_CONFIGS } from '../config/tocflExamConfigs';
import { TocflExamMode, TocflQuestion, TocflQuestionBand, TocflQuestionLevel, TocflSkill } from '../types/tocfl-dynamic';
import { shuffleArray, shuffleQuestionOptions } from '../utils/tocflShuffle';

// Hai câu được coi là trùng khi cùng câu hỏi, cùng đoạn đọc và cùng đoạn nghe.
export function questionContentKey(q: Pick<TocflQuestion, 'questionText' | 'passage' | 'audioScript'>): string {
  return [q.questionText, q.passage || '', q.audioScript || ''].join('|');
}

// Câu hỏi soạn sẵn trong code (ngân hàng HD Hanzi), tải khi cần để không làm nặng trang.
export async function loadLocalTocflQuestions(): Promise<TocflQuestion[]> {
  const mod = await import('../data/tocflBankHd');
  return mod.hdTocflQuestions;
}

export async function generateTocflExam(params: {
  band: TocflQuestionBand;
  level: TocflQuestionLevel;
  examMode: TocflExamMode;
  userId: string; // Used if we want to exclude recently used questions later
  excludeIds?: string[];
  seed?: string; // Có seed thì thứ tự đáp án dựng lại được ở trang kết quả
}): Promise<TocflQuestion[]> {
  const { band, level, examMode, seed } = params;
  const config = TOCFL_EXAM_CONFIGS[examMode];

  // 1. Lấy câu hỏi trong Firestore và câu soạn sẵn trong code, bỏ câu trùng nội dung.
  let remote: TocflQuestion[] = [];
  try {
    remote = await tocflQuestionService.getActiveQuestions(band, level);
  } catch (e) {
    console.warn('Không tải được ngân hàng câu hỏi Firestore, dùng câu soạn sẵn.', e);
  }
  const local = (await loadLocalTocflQuestions()).filter((q) => q.band === band && q.level === level && q.isActive);

  const bankMap = new Map<string, TocflQuestion>();
  [...local, ...remote].forEach((q) => {
    const key = questionContentKey(q);
    if (!bankMap.has(key)) bankMap.set(key, q);
  });
  let bank = Array.from(bankMap.values());

  if (bank.length === 0) {
    const seedModule = await import('../data/tocflQuestionBank.seed');
    bank = seedModule.seedTocflQuestions.filter((q) => q.band === band && q.level === level && q.isActive);
  }

  // 2. Chia theo kỹ năng
  const categorized: Record<TocflSkill, TocflQuestion[]> = {
    listening: [],
    reading: [],
    vocabulary: [],
    grammar: [],
  };
  bank.forEach((q) => {
    if (categorized[q.skill]) categorized[q.skill].push(q);
  });
  (Object.keys(categorized) as TocflSkill[]).forEach((skill) => {
    categorized[skill] = shuffleArray(categorized[skill]);
  });

  // 3. Chọn câu theo tỉ lệ từng kỹ năng
  let selected: TocflQuestion[] = [];
  const targetDist = config.skillDistribution;
  (Object.keys(targetDist) as TocflSkill[]).forEach((skill) => {
    selected.push(...categorized[skill].slice(0, targetDist[skill]));
  });

  // 4. Thiếu thì bù bằng câu còn lại (không lặp câu)
  if (selected.length < config.totalQuestions) {
    const used = new Set(selected);
    const rest = shuffleArray(bank.filter((q) => !used.has(q)));
    selected.push(...rest.slice(0, config.totalQuestions - selected.length));
  }

  // 5. Đảo đáp án từng câu
  selected = selected.map((q) => shuffleQuestionOptions(q, seed));

  // Xếp như đề thật: nghe → từ vựng → ngữ pháp → đọc
  const order: Record<TocflSkill, number> = { listening: 1, vocabulary: 2, grammar: 3, reading: 4 };
  selected.sort((a, b) => order[a.skill] - order[b.skill]);

  return selected;
}
