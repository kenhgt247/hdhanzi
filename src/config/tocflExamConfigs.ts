import { TocflExamConfig, TocflExamMode } from '../types/tocfl-dynamic';

export const TOCFL_EXAM_CONFIGS: Record<TocflExamMode, TocflExamConfig> = {
  quick: {
    mode: 'quick',
    totalQuestions: 20,
    durationMinutes: 25,
    skillDistribution: {
      vocabulary: 5,
      grammar: 5,
      listening: 5,
      reading: 5,
    },
  },
  half: {
    mode: 'half',
    totalQuestions: 50,
    durationMinutes: 60,
    skillDistribution: {
      vocabulary: 10,
      grammar: 10,
      listening: 15,
      reading: 15,
    },
  },
  full: {
    mode: 'full',
    totalQuestions: 100,
    durationMinutes: 120,
    skillDistribution: {
      vocabulary: 0, // In standard TOCFL, full test is split mostly 50 listening, 50 reading. 
      // Vocab/Grammar are tested inside reading portions. We'll map them explicitly here:
      grammar: 0,
      listening: 50,
      reading: 50,
    },
  },
};
