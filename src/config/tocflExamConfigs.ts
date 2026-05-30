import { TocflExamConfig, TocflExamMode } from '../types/tocfl-dynamic';

export const TOCFL_EXAM_CONFIGS: Record<TocflExamMode, TocflExamConfig> = {
  quick: {
    mode: 'quick',
    totalQuestions: 20,
    durationMinutes: 25,
    skillDistribution: {
      vocabulary: 4,
      grammar: 4,
      listening: 10,
      reading: 2,
    },
  },
  half: {
    mode: 'half',
    totalQuestions: 50,
    durationMinutes: 60,
    skillDistribution: {
      vocabulary: 10,
      grammar: 10,
      listening: 25,
      reading: 5,
    },
  },
  full: {
    mode: 'full',
    totalQuestions: 100,
    durationMinutes: 120,
    skillDistribution: {
      vocabulary: 20,
      grammar: 15,
      listening: 50,
      reading: 15,
    },
  },
};
