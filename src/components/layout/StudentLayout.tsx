import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  Home, Map as MapIcon, RotateCcw, FileText, UserCircle, BookA, Sparkles, LogIn, LogOut,
  GraduationCap, Layers, Headphones, BookOpen, Mic, CalendarCheck, Flame, PhoneCall,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../contexts/AuthContext';
import { useStudyProgress } from '../../contexts/StudyProgressContext';

// 5 mục chính: giống nhau trên điện thoại (thanh dưới) và máy tính (cột trái)
const mainItems = [
  { name: 'Hôm nay', path: '/student', icon: Home, end: true },
  { name: 'Lộ trình', path: '/student/lessons', icon: MapIcon, end: false },
  { name: 'Ôn tập', path: '/student/weak-words', icon: RotateCcw, end: false },
  { name: 'Thi thử', path: '/student/tocfl', icon: FileText, end: false },
  { name: 'Cá nhân', path: '/student/profile', icon: UserCircle, end: false },
];

// Công cụ học thêm, chỉ hiện ở cột trái trên máy tính (trên điện thoại nằm ở trang Hôm nay)
const toolItems = [
  { name: 'Nhiệm vụ hôm nay', path: '/student/today', icon: CalendarCheck },
  { name: 'Từ vựng', path: '/student/vocabulary', icon: GraduationCap },
  { name: 'Flashcard', path: '/student/flashcards', icon: Layers },
  { name: 'Luyện nghe', path: '/student/listening', icon: Headphones },
  { name: 'Ngữ pháp', path: '/student/grammar', icon: BookOpen },
  { name: 'Luyện phỏng vấn', path: '/student/interview', icon: Mic },
  { name: 'Từ điển', path: '/student/dictionary', icon: BookA },
  { name: 'Hỏi AI', path: '/student/ai', icon: Sparkles },
];

function Logo() {
  return (
    <NavLink to="/student" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-serif text-lg font-bold text-white">漢</span>
      <span className="text-lg font-extrabold tracking-tight text-ink">HD Hanzi</span>
    </NavLink>
  );
}

function StreakPill() {
  const { currentStreak } = useStudyProgress();
  return (
    <span
      className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-bold text-ink"
      title="Số ngày học liên tục"
    >
      <Flame className="h-4 w-4 fill-brand-500 text-brand-600" />
      {currentStreak} ngày
    </span>
  );
}

export function StudentLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const isGuest = !user || user.id === 'guest';

  return (
    <div className="flex h-screen flex-col bg-cream pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:flex-row md:pb-0">
      {/* Thanh trên cùng (điện thoại) */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200/70 bg-cream/95 px-4 py-2.5 backdrop-blur md:hidden">
        <Logo />
        <div className="flex items-center gap-2">
          <StreakPill />
          <NavLink
            to="/student/ai"
            aria-label="Hỏi AI"
            className={({ isActive }) => cn(
              'flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
              isActive ? 'border-ink bg-ink text-white' : 'border-gray-200 bg-white text-ink'
            )}
          >
            <Sparkles className="h-4 w-4" />
          </NavLink>
        </div>
      </header>

      {/* Cột trái (máy tính) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-200 bg-white md:flex">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
        </div>
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <div className="space-y-1">
            {mainItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors',
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50 hover:text-ink'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            ))}
          </div>
          <p className="mt-6 mb-2 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">Công cụ học</p>
          <div className="space-y-0.5">
            {toolItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-gray-100 text-ink' : 'text-gray-500 hover:bg-gray-50 hover:text-ink'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="space-y-3 border-t border-gray-200 p-4">
          <a
            href="tel:0912434666"
            className="flex items-center gap-3 rounded-xl bg-ink p-3 text-white transition-opacity hover:opacity-90"
          >
            <PhoneCall className="h-4 w-4 shrink-0" />
            <span className="leading-tight">
              <span className="block text-xs opacity-70">Du học Hải Dương</span>
              <span className="block text-sm font-bold">0912.434.666</span>
            </span>
          </a>
          {!isGuest ? (
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 text-sm">
                <p className="truncate font-semibold text-ink">{user?.name}</p>
                <p className="truncate text-xs text-gray-500">{user?.email}</p>
              </div>
              <button
                onClick={signOut}
                className="shrink-0 rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-brand-600"
                title="Đăng xuất"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
              title="Đăng nhập để lưu tiến độ học"
            >
              <LogIn className="h-4 w-4" />
              Đăng nhập để lưu tiến độ
            </button>
          )}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Thanh trên cùng (máy tính) */}
        <div className="hidden h-16 shrink-0 items-center justify-end gap-3 border-b border-gray-200/70 px-8 md:flex">
          <StreakPill />
        </div>
        <main className="relative flex-1 overflow-auto px-4 py-5 md:px-8 md:py-8">
          <div className="mx-auto w-full max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Thanh dưới cùng (điện thoại) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="grid h-[4.5rem] grid-cols-5">
          {mainItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className="flex flex-col items-center justify-center gap-1"
            >
              {({ isActive }) => (
                <>
                  <span className={cn(
                    'flex h-8 w-12 items-center justify-center rounded-full transition-colors',
                    isActive ? 'bg-brand-50' : ''
                  )}>
                    <item.icon className={cn('h-5 w-5', isActive ? 'text-brand-600 stroke-[2.5px]' : 'text-gray-500')} />
                  </span>
                  <span className={cn('text-[11px] leading-none', isActive ? 'font-bold text-brand-600' : 'font-medium text-gray-500')}>
                    {item.name}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
