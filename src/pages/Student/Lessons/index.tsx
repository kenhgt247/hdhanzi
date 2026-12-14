import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { useStudyProgress } from '../../../contexts/StudyProgressContext';
import { getLessons, fetchLessons } from '../../../services/lessonService';
import { Lesson } from '../../../types/lesson';
import { tocflLevels, nextTocflLevel } from '../../../config/tocflLevels';
import { cn } from '../../../lib/utils';

// "CHẶNG 1: NHẬP MÔN TIẾNG TRUNG PHỒN THỂ" -> { short: "Chặng 1", name: "Nhập môn tiếng Trung phồn thể" }
function splitStage(stage: string) {
  const [head, ...rest] = stage.split(':');
  const tail = rest.join(':').trim();
  const nice = (s: string) => {
    const lower = s.toLocaleLowerCase('vi');
    return lower.charAt(0).toLocaleUpperCase('vi') + lower.slice(1)
      .replace(/\btrung\b/g, 'Trung')
      .replace(/\bđài loan\b/g, 'Đài Loan');
  };
  return { short: nice(head.trim()), name: tail ? nice(tail) : nice(head.trim()) };
}

export function Lessons() {
  const navigate = useNavigate();
  const { completedLessonIds, lastLessonId, totalWordsLearned } = useStudyProgress();
  const [lessons, setLessons] = useState<Lesson[]>(() => getLessons());

  useEffect(() => {
    fetchLessons().then(setLessons).catch(() => {});
  }, []);

  const sorted = useMemo(() => [...lessons].sort((a, b) => a.day - b.day), [lessons]);
  const stages = useMemo(() => Array.from(new Set(sorted.map((l) => l.stage))), [sorted]);

  const currentLesson = useMemo(() => {
    const last = sorted.find((l) => l.id === lastLessonId);
    if (last && !completedLessonIds.includes(last.id)) return last;
    return sorted.find((l) => !completedLessonIds.includes(l.id)) || sorted[0];
  }, [sorted, lastLessonId, completedLessonIds]);

  const [activeStage, setActiveStage] = useState<string | null>(null);
  const stage = activeStage || currentLesson?.stage || stages[0];
  const stageLessons = sorted.filter((l) => l.stage === stage);
  const stageDone = stageLessons.filter((l) => completedLessonIds.includes(l.id)).length;

  const overallPct = sorted.length ? Math.round((completedLessonIds.length / sorted.length) * 100) : 0;
  const level = nextTocflLevel(totalWordsLearned);

  return (
    <div className="space-y-6 pb-8">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Lộ trình học</h1>
        <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-gray-500">
          {sorted.length} ngày học tiếng Trung phồn thể, đi từ phát âm tới giao tiếp khi sống và học ở Đài Loan. Mỗi chặng giúp bạn tiến gần hơn tới cấp TOCFL tiếp theo.
        </p>
      </header>

      {/* Đích đến TOCFL */}
      <section className="rounded-3xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-gray-500">Đã xong {completedLessonIds.length}/{sorted.length} bài · {overallPct}%</p>
            <p className="mt-0.5 text-base font-bold text-ink">Đích đến gần nhất: {level.name}</p>
          </div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 font-serif text-2xl font-bold text-brand-600">台</span>
        </div>
        <div className="mt-4 flex gap-1.5">
          {tocflLevels.slice(0, 5).map((l) => {
            const reached = totalWordsLearned >= l.words;
            const isNext = l.id === level.id;
            return (
              <div key={l.id} className="flex-1">
                <div className={cn('h-2 rounded-full', reached ? 'bg-jade-600' : isNext ? 'bg-brand-200' : 'bg-gray-100')} />
                <p className={cn('mt-1.5 text-center text-[11px] font-semibold', isNext ? 'text-brand-700' : 'text-gray-500')}>{l.short}</p>
                <p className="text-center text-[10px] text-gray-400">{l.words} từ</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chọn chặng */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide md:mx-0 md:flex-wrap md:px-0">
        {stages.map((s, i) => {
          // Đánh số chặng theo thứ tự trong lộ trình (dữ liệu cũ có chỗ ghi "Stage 4", "Stage 5"...)
          const short = `Chặng ${i + 1}`;
          const active = s === stage;
          return (
            <button
              key={s}
              onClick={() => setActiveStage(s)}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                active ? 'border-ink bg-ink text-white' : 'border-gray-200 bg-white text-ink hover:border-gray-300'
              )}
            >
              {short}
            </button>
          );
        })}
      </div>

      {stage && (
        <section>
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2 className="min-w-0 text-xl font-bold text-ink">{splitStage(stage).name}</h2>
            <span className="shrink-0 text-sm font-semibold text-gray-500">{stageDone}/{stageLessons.length} bài</span>
          </div>

          <ol className="relative">
            <span className="absolute left-6 top-6 bottom-6 w-[3px] -translate-x-1/2 rounded-full bg-gray-200" aria-hidden />
            {stageLessons.map((lesson) => {
              const done = completedLessonIds.includes(lesson.id);
              const current = !done && lesson.id === currentLesson?.id;
              return (
                <li key={lesson.id} className="relative">
                  <button
                    onClick={() => navigate(`/student/lessons/${lesson.id}`)}
                    className={cn(
                      'flex w-full items-center gap-4 rounded-2xl py-2.5 pr-3 text-left transition-colors hover:bg-white',
                      current && 'bg-white shadow-sm ring-1 ring-brand-200'
                    )}
                  >
                    <span className={cn(
                      'relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] text-base font-extrabold',
                      done && 'border-jade-600 bg-jade-600 text-white',
                      current && 'border-brand-600 bg-white text-brand-600',
                      !done && !current && 'border-gray-200 bg-gray-100 text-gray-500'
                    )}>
                      {done ? <Check className="h-5 w-5 stroke-[3px]" /> : lesson.day}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn('block truncate text-[15px] font-bold', done || current ? 'text-ink' : 'text-gray-600')}>
                        {lesson.title}
                      </span>
                      <span className="block truncate text-sm text-gray-500">
                        {done ? 'Đã xong' : current ? 'Đang học' : lesson.topic}
                      </span>
                    </span>
                    {current && (
                      <span className="flex shrink-0 items-center gap-1 rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white">
                        Học <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}
