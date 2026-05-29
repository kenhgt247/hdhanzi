import { tocflQuestionService } from './tocflQuestionService';
import { TOCFL_EXAM_CONFIGS } from '../config/tocflExamConfigs';
import { TocflExamMode, TocflQuestion, TocflQuestionBand, TocflQuestionLevel, TocflSkill } from '../types/tocfl-dynamic';
import { shuffleArray } from '../utils/tocflShuffle';

export async function generateTocflExam(params: {
  band: TocflQuestionBand;
  level: TocflQuestionLevel;
  examMode: TocflExamMode;
  userId: string; // Used if we want to exclude recently used questions later
  excludeIds?: string[];
}): Promise<TocflQuestion[]> {
  
  const { band, level, examMode } = params;
  const config = TOCFL_EXAM_CONFIGS[examMode];
  
  // 1. Fetch active questions from bank for this band and level
  let bank = await tocflQuestionService.getActiveQuestions(band, level);

  // Fallback: If DB is empty, maybe load from seed for dev purposes
  if (bank.length === 0) {
      console.warn('Bank is empty! Using fallback local seed.');
      const seedModule = await import('../data/tocflQuestionBank.seed');
      bank = seedModule.seedTocflQuestions.filter(q => q.band === band && q.level === level && q.isActive);
  }

  // 2. Separate questions by skill to satisfy distribution
  const categorized: Record<TocflSkill, TocflQuestion[]> = {
    listening: [],
    reading: [],
    vocabulary: [],
    grammar: [],
  };

  bank.forEach(q => {
     if (categorized[q.skill]) {
         categorized[q.skill].push(q);
     }
  });

  // 3. Shuffle each pool
  Object.keys(categorized).forEach(skill => {
     categorized[skill as TocflSkill] = shuffleArray(categorized[skill as TocflSkill]);
  });

  // 4. Pick questions based on target distribution
  let selected: TocflQuestion[] = [];
  
  const targetDist = config.skillDistribution;
  let hasDeficit = false;

  (Object.keys(targetDist) as TocflSkill[]).forEach(skill => {
      const needed = targetDist[skill];
      const pool = categorized[skill];
      if (pool.length < needed) {
          hasDeficit = true;
          console.warn(`Deficit in ${skill}: needed ${needed}, found ${pool.length}`);
          selected = [...selected, ...pool]; // Take all we have
      } else {
          selected = [...selected, ...pool.slice(0, needed)];
      }
  });

  // 5. If there's a deficit, we should theoretically report back or just pad with other skills to reach totalQuestions
  if (hasDeficit && selected.length < config.totalQuestions) {
      const deficitCount = config.totalQuestions - selected.length;
      // We gather all remaining unused questions and take some
      const allUnused = bank.filter(q => !selected.find(s => s.id === q.id));
      const shuffledUnused = shuffleArray(allUnused);
      selected = [...selected, ...shuffledUnused.slice(0, deficitCount)];
  }

  // 6. Shuffle the final selected options for each question, then shuffle the question list itself
  selected = selected.map(q => ({
      ...q,
      options: shuffleArray(q.options)
  }));
  
  // Actually, we usually group by skill so let's sort them listening -> vocabulary -> grammar -> reading to simulate a real linear exam flow
  const order: Record<TocflSkill, number> = { listening: 1, vocabulary: 2, grammar: 3, reading: 4 };
  selected.sort((a, b) => order[a.skill] - order[b.skill]);

  return selected;
}
