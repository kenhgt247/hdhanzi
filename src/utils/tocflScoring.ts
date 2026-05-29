import { TocflExamResult, TocflQuestion, TocflSkill } from '../types/tocfl-dynamic';

export function calculateTocflScore(correctCount: number, totalQuestions: number): number {
  if (totalQuestions === 0) return 0;
  return Math.round((correctCount / totalQuestions) * 100);
}

export function analyzeWeakSkills(questions: TocflQuestion[], answers: Record<string, string>): TocflSkill[] {
  const skillStats: Record<TocflSkill, { correct: number; total: number }> = {
    listening: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    vocabulary: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
  };

  questions.forEach(q => {
    const qId = q.id as string;
    if (!qId) return;
    
    skillStats[q.skill].total += 1;
    if (answers[qId] === q.correctAnswer) {
      skillStats[q.skill].correct += 1;
    }
  });

  const weakSkills: TocflSkill[] = [];
  (Object.keys(skillStats) as TocflSkill[]).forEach(skill => {
    const stat = skillStats[skill];
    if (stat.total > 0) {
      const pct = stat.correct / stat.total;
      if (pct < 0.6) { // Below 60% is considered weak
        weakSkills.push(skill);
      }
    }
  });

  return weakSkills;
}

export function analyzeWeakTopics(questions: TocflQuestion[], answers: Record<string, string>): string[] {
  const topicStats: Record<string, { correct: number; total: number }> = {};

  questions.forEach(q => {
    const qId = q.id as string;
    if (!qId || !q.topic) return;
    
    if (!topicStats[q.topic]) {
      topicStats[q.topic] = { correct: 0, total: 0 };
    }

    topicStats[q.topic].total += 1;
    if (answers[qId] === q.correctAnswer) {
      topicStats[q.topic].correct += 1;
    }
  });

  const weakTopics: string[] = [];
  Object.keys(topicStats).forEach(topic => {
    const stat = topicStats[topic];
    if (stat.total > 0) {
      const pct = stat.correct / stat.total;
      if (pct < 0.6) weakTopics.push(topic);
    }
  });

  return weakTopics;
}

export function getTocflResultMessage(scorePercent: number): string {
  if (scorePercent < 50) return 'Cần ôn lại nền tảng.';
  if (scorePercent < 70) return 'Tạm ổn nhưng cần luyện thêm.';
  if (scorePercent < 85) return 'Khá tốt! Hãy cố gắng duy trì phong độ.';
  return 'Rất xuất sắc! Bạn đã nắm vững kiến thức phần này.';
}
