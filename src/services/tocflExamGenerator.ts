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
  const selectedTexts = new Set<string>(); // to prevent duplicate content

  const targetDist = config.skillDistribution;
  let hasDeficit = false;

  (Object.keys(targetDist) as TocflSkill[]).forEach(skill => {
      const needed = targetDist[skill];
      const pool = categorized[skill];
      
      let count = 0;
      for (const q of pool) {
          if (count >= needed) break;
          // Only add if we haven't seen this questionText before
          if (!selectedTexts.has(q.questionText)) {
              selectedTexts.add(q.questionText);
              selected.push(q);
              count++;
          }
      }

      if (count < needed) {
          hasDeficit = true;
          console.warn(`Deficit in ${skill}: needed ${needed}, found ${count}`);
      }
  });

  // 5. If there's a deficit, pad to reach totalQuestions (allow duplicates if absolutely necessary in test env)
  if (hasDeficit && selected.length < config.totalQuestions) {
      const deficitCount = config.totalQuestions - selected.length;
      const allUnused = bank.filter(q => !selected.find(s => s.id === q.id));
      const shuffledUnused = shuffleArray(allUnused);
      
      let count = 0;
      // First pass: try to add unique ones
      for (const q of shuffledUnused) {
          if (count >= deficitCount) break;
          if (!selectedTexts.has(q.questionText)) {
              selectedTexts.add(q.questionText);
              selected.push(q);
              count++;
          }
      }

      // Second pass: if still deficit (due to mock data lacking variety), just add anything but clone the ID to make it unique
      if (count < deficitCount) {
          for (const q of shuffledUnused) {
              if (count >= deficitCount) break;
              // Clone and modify ID to avoid React key collisions
              const duplicatedQ = { ...q, id: `${q.id}-dup-${count}` };
              selected.push(duplicatedQ);
              count++;
          }
      }
  }

  // 6. Shuffle the final selected options for each question, then shuffle the question list itself
  selected = selected.map(q => {
      // Create options with their original keys included so we can track the correctAnswer exactly
      const optionsWithOriginalKeys = q.options.map(o => ({ ...o, originalKey: o.key }));
      const shuffledOptions = shuffleArray([...optionsWithOriginalKeys]);
      
      let newCorrectKey = q.correctAnswer;
      
      const newOptions = shuffledOptions.map((opt, idx) => {
          const newKey = ['A', 'B', 'C', 'D'][idx] || 'A';
          if (opt.originalKey === q.correctAnswer) {
              newCorrectKey = newKey;
          }
          const { originalKey, ...cleanOpt } = opt;
          return { ...cleanOpt, key: newKey };
      });

      return {
          ...q,
          options: newOptions,
          correctAnswer: newCorrectKey
      };
  });
  
  // Actually, we usually group by skill so let's sort them listening -> vocabulary -> grammar -> reading to simulate a real linear exam flow
  const order: Record<TocflSkill, number> = { listening: 1, vocabulary: 2, grammar: 3, reading: 4 };
  selected.sort((a, b) => order[a.skill] - order[b.skill]);

  return selected;
}
