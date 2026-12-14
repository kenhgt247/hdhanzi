import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Award, Clock, Flame, BookOpen, Target } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { useStudyProgress } from '../../../contexts/StudyProgressContext';
import { useDailyPlan } from '../../../contexts/DailyPlanContext';
import { LearningShortcutGrid } from '../../../components/Student/LearningShortcutGrid';
import { getLessons, fetchLessons } from '../../../services/lessonService';
import { Lesson } from '../../../types/lesson';
import { nextTocflLevel } from '../../../config/tocflLevels';
import { cn } from '../../../lib/utils';

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Chào buổi sáng';
  if (h < 14) return 'Chào buổi trưa';
  if (h < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

export function StudentDashboard() {
  const { user } = useAuth();
  const { currentStreak, totalWordsLearned, dailyStats, completedLessonIds, lastLessonId } = useStudyProgress();
  const { plan } = useDailyPlan();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState<Lesson[]>(() => getLessons());

  useEffect(() => {
    fetchLessons().then(setLessons).catch(() => {});
  }, []);

  const isGuest = !user || user.id === 'guest';
  const firstName = !isGuest && user?.name ? user.name.trim().split(/\s+/).slice(-1)[0] : '';

  // Bài học tiếp theo: bài đang học dở, nếu không thì bài đầu tiên chưa xong
  const nextLesson = useMemo(() => {
    const sorted = [...lessons].sort((a, b) => a.day - b.day);
    const last = sorted.find((l) => l.id === lastLessonId);
    if (last && !completedLessonIds.includes(last.id)) return last;
    return sorted.find((l) => !completedLessonIds.includes(l.id)) || sorted[0];
  }, [lessons, lastLessonId, completedLessonIds]);

  const level = nextTocflLevel(totalWordsLearned);
  const levelPct = Math.min(100, Math.round((totalWordsLearned / level.words) * 100));
  const tasks = plan?.tasks?.slice(0, 4) || [];
  const totalMinutes = Object.values(dailyStats).reduce((s, d) => s + (d.minutesStudied || 0), 0);

  const badges = [
    { name: 'Học 3 ngày liền', icon: Flame, done: currentStreak >= 3 },
    { name: '50 từ đầu tiên', icon: BookOpen, done: totalWordsLearned >= 50 },
    { name: '120 phút học', icon: Clock, done: totalMinutes >= 120 },
    { name: 'Xong 5 bài', icon: Target, done: completedLessonIds.length >= 5 },
    { name: '500 từ', icon: Award, done: totalWordsLearned >= 500 },
  ];

  return (
    <div className="space-y-6 pb-8">
      <header>
        <p className="text-sm font-medium text-gray-500">{greeting()}{firstName ? `, ${firstName}` : ''}</p>
        <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Hôm nay học gì nhỉ?</h1>
      </header>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Học tiếp */}
        {nextLesson && (
          <button
            onClick={() => navigate(`/student/lessons/${nextLesson.id}`)}
            className="group relative overflow-hidden rounded-3xl bg-ink p-6 text-left text-white lg:col-span-3"
          >
            <span className="pointer-events-none absolute -right-4 -bottom-8 font-serif text-[9rem] font-bold leading-none text-white/[0.07]">學</span>
            <p className="text-sm font-medium text-white/70">Học tiếp · Ngày {nextLesson.day}</p>
            <h2 className="mt-1 text-2xl font-extrabold leading-tight">{nextLesson.title}</h2>
            <p className="mt-1 line-clamp-2 max-w-md text-sm text-white/70">{nextLesson.topic}</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-[15px] font-bold transition-colors group-hover:bg-brand-500">
              Học tiếp <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        )}

        {/* Tiến độ tới cấp TOCFL */}
        <button
          onClick={() => navigate('/student/lessons')}
          className="rounded-3xl border border-gray-200 bg-white p-6 text-left transition-shadow hover:shadow-sm lg:col-span-2"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-500">Tiến độ tới {level.name}</p>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-ink">
            {totalWordsLearned}<span className="text-lg font-bold text-gray-400">/{level.words} từ</span>
          </p>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-jade-600 transition-all duration-700" style={{ width: `${levelPct}%` }} />
          </div>
          <p className="mt-3 text-sm text-gray-500">
            {currentStreak > 0 ? `Bạn đã học ${currentStreak} ngày liền. Giữ chuỗi nhé!` : 'Học một chút mỗi ngày để giữ chuỗi.'}
          </p>
        </button>
      </div>

      {/* Mục tiêu hôm nay */}
      <section className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">Mục tiêu hôm nay</h2>
          <span className="text-sm font-semibold text-gray-500">
            {plan?.completedTasks || 0}/{plan?.totalTasks || tasks.length} xong
          </span>
        </div>
        {tasks.length === 0 ? (
          <p className="text-sm text-gray-500">Đang chuẩn bị nhiệm vụ cho hôm nay…</p>
        ) : (
          <div className="space-y-2">
            {tasks.map((t) => {
              const done = t.status === 'completed';
              return (
                <button
                  key={t.id}
                  onClick={() => navigate('/student/today')}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors',
                    done ? 'border-jade-200 bg-jade-50' : 'border-gray-200 hover:bg-gray-50'
                  )}
                >
                  <span className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2',
                    done ? 'border-jade-600 bg-jade-600 text-white' : 'border-gray-300'
                  )}>
                    {done && <Check className="h-3.5 w-3.5 stroke-[3px]" />}
                  </span>
                  <span className={cn('flex-1 text-[15px] font-semibold', done ? 'text-gray-500 line-through' : 'text-ink')}>{t.title}</span>
                  <span className="text-sm font-semibold text-gray-400">{Math.min(t.completedCount, t.targetCount)}/{t.targetCount}</span>
                </button>
              );
            })}
          </div>
        )}
        <button
          onClick={() => navigate('/student/today')}
          className="mt-4 w-full rounded-2xl bg-brand-600 py-3 text-[15px] font-bold text-white transition-colors hover:bg-brand-700"
        >
          Làm nhiệm vụ hôm nay
        </button>
      </section>

      <LearningShortcutGrid />

      {/* Thi thử */}
      <section className="flex flex-col gap-4 rounded-3xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 font-serif text-3xl font-bold text-brand-600">考</span>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-ink">Thi thử TOCFL</h2>
          <p className="text-sm text-gray-500">Đề theo đúng cấu trúc thi thật, có điểm và cấp độ ngay sau khi làm.</p>
        </div>
        <button
          onClick={() => navigate('/student/tocfl')}
          className="rounded-xl border-2 border-ink px-5 py-2.5 text-[15px] font-bold text-ink transition-colors hover:bg-ink hover:text-white"
        >
          Vào thi thử
        </button>
      </section>

      {/* Huy hiệu */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink">Huy hiệu</h2>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {badges.map((b) => (
            <div
              key={b.name}
              className={cn(
                'flex w-28 shrink-0 flex-col items-center gap-2 rounded-2xl border p-3 text-center',
                b.done ? 'border-brand-200 bg-brand-50' : 'border-gray-200 bg-white opacity-60'
              )}
            >
              <span className={cn('flex h-10 w-10 items-center justify-center rounded-full', b.done ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-400')}>
                <b.icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold leading-tight text-ink">{b.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
