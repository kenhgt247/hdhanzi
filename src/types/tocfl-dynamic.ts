export type TocflQuestionLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type TocflQuestionBand = 'A' | 'B' | 'C';
export type TocflSkill = 'listening' | 'reading' | 'vocabulary' | 'grammar';
export type TocflQuestionType = 'single_choice' | 'dialogue' | 'short_passage' | 'fill_blank' | 'reading_comprehension';
export type TocflDifficulty = 'easy' | 'medium' | 'hard';
export type TocflExamMode = 'quick' | 'half' | 'full';

export interface TocflOption {
  key: string;
  text: string;
}

export interface TocflQuestion {
  id?: string;
  band: TocflQuestionBand;
  level: TocflQuestionLevel;
  skill: TocflSkill;
  questionType: TocflQuestionType;
  difficulty: TocflDifficulty;
  topic?: string;
  questionText: string;
  passage?: string; // For reading
  audioScript?: string; // For listening
  audioUrl?: string;
  options: TocflOption[];
  correctAnswer: string;
  explanationVi: string;
  vocabularyNote?: string;
  grammarNote?: string;
  tags?: string[];
  isActive: boolean;
  createdAt?: any;
  updatedAt?: any;
}

export interface TocflExamConfig {
  mode: TocflExamMode;
  totalQuestions: number;
  durationMinutes: number;
  skillDistribution: Record<TocflSkill, number>;
}

export interface TocflExamSession {
  id?: string;
  userId: string;
  band: TocflQuestionBand;
  level: TocflQuestionLevel;
  examMode: TocflExamMode;
  questionIds: string[];
  shuffleSeed?: string; // để trang kết quả dựng lại đúng thứ tự đáp án
  startedAt: any;
  submittedAt?: any;
  durationMinutes: number;
  status: 'in_progress' | 'submitted' | 'expired';
}

export interface TocflUserAnswer {
  questionId: string;
  selectedOptionUrl?: string; // Just in case
  selectedOptionKey: string;
  timeSpentSeconds?: number;
}

export interface TocflExamResult {
  id?: string;
  userId: string;
  sessionId: string;
  band: TocflQuestionBand;
  level: TocflQuestionLevel;
  examMode: TocflExamMode;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  scorePercent: number;
  timeSpentSeconds: number;
  answers: Record<string, string>; // questionId -> selected key
  weakSkills: TocflSkill[];
  weakTopics: string[];
  createdAt?: any;
}

export interface TocflWrongQuestion {
  id?: string;
  userId: string;
  questionId: string;
  questionData: TocflQuestion; // Cache data
  wrongCount: number;
  lastWrongAt: any;
  mastered: boolean;
  createdAt: any;
}

