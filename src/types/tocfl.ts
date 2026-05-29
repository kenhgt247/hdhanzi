export type TocflBand = 'A' | 'B' | 'C';
export type TocflLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type TocflQuestionType = 'listening' | 'reading' | 'vocabulary' | 'grammar';
export type TocflDifficulty = 'easy' | 'medium' | 'hard';
export type ExamType = 'mini' | 'half' | 'full';

export interface TocflOption {
  key: string; // "A", "B", "C", "D"
  text: string;
}

export interface TocflQuestion {
  id: string;
  type: TocflQuestionType;
  level: TocflLevel;
  questionText: string;
  passage?: string; // For reading comprehension
  audioScript?: string; // For listening
  options: TocflOption[];
  correctAnswer: string; // "A", "B", "C", "D"
  explanation: string;
  vocabularyNote?: string;
  grammarNote?: string;
  difficulty: TocflDifficulty;
  tags?: string[];
}

export interface TocflExam {
  id: string;
  title: string;
  band: TocflBand;
  level: TocflLevel;
  examType: ExamType;
  durationMinutes: number;
  totalQuestions: number;
  sections: TocflQuestionType[];
  questions: TocflQuestion[];
}

export interface TocflExamResult {
  id: string;
  examId: string;
  userId: string;
  answers: Record<string, string>; // questionId -> option key (e.g., "A")
  score: number;
  totalScore: number;
  listeningScore: number;
  readingScore: number;
  vocabularyScore: number;
  grammarScore: number;
  timeSpentSec: number;
  completedAt: Date | any; // Firebase Timestamp or Date
  passed: boolean;
  resultLevel: string; // e.g., "Level 2 Passed", "Failed"
}
