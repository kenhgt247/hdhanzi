import React, { useState, useEffect } from 'react';
import { PlayCircle, BarChart2, History, Trophy, ExternalLink, Globe } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { tocflResultService } from '../../../services/tocflResultService';
import { tocflExamSessionService } from '../../../services/tocflExamSessionService';
import { generateTocflExam } from '../../../services/tocflExamGenerator';
import { TOCFL_EXAM_CONFIGS } from '../../../config/tocflExamConfigs';
import { TocflExamMode, TocflQuestionBand, TocflQuestionLevel } from '../../../types/tocfl-dynamic';
import { TocflWrongQuestionPage } from './TocflWrongQuestionPage'; 

export function TOCFL() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const isGuest = !user || user.id === 'guest';
  
  const [activeTab, setActiveTab] = useState<'mock' | 'wrong' | 'sctop'>('mock');
  const [loading, setLoading] = useState(false);

  const [selectedBand, setSelectedBand] = useState<TocflQuestionBand>('A');
  const [selectedLevel, setSelectedLevel] = useState<TocflQuestionLevel>(1);
  const [selectedMode, setSelectedMode] = useState<TocflExamMode>('quick');
  
  const [stats, setStats] = useState({ totalAttempts: 0, highestScore: 0, lastScore: 0 });

  useEffect(() => {
     async function loadStats() {
        if (!user || user.id === 'guest') return;
        try {
           const history = await tocflResultService.getResultsByUser(user.id);
           if (history.length > 0) {
               const highest = Math.max(...history.map(h => h.scorePercent));
               const last = history[0].scorePercent; // sorted by newest first
               setStats({ totalAttempts: history.length, highestScore: highest, lastScore: last });
           }
        } catch (e) {
            console.error(e);
        }
     }
     loadStats();
  }, [user]);

  const handleStartExam = async () => {
      if (!user || user.id === 'guest') {
          // Khách: đưa sang trang đăng nhập, đăng nhập xong quay lại đây
          navigate('/login', { state: { from: location } });
          return;
      }
      setLoading(true);
      try {
          const shuffleSeed = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
          const questions = await generateTocflExam({
              band: selectedBand,
              level: selectedLevel,
              examMode: selectedMode,
              userId: user.id,
              seed: shuffleSeed
          });

          if (questions.length === 0) {
              alert('Ngân hàng câu hỏi hiện chưa có đủ dữ liệu cho cấp độ này. Vui lòng chọn cấp độ khác hoặc liên hệ Admin.');
              return;
          }

          if (questions.length < TOCFL_EXAM_CONFIGS[selectedMode].totalQuestions) {
              const proceed = window.confirm(`Ngân hàng câu hỏi hiện chỉ rút được ${questions.length} câu (Cần ${TOCFL_EXAM_CONFIGS[selectedMode].totalQuestions} câu). Bạn có muốn tiếp tục thi với số lượng câu hỏi hiện có không?`);
              if (!proceed) return;
          }

          const sessionId = await tocflExamSessionService.createSession({
              userId: user.id,
              band: selectedBand,
              level: selectedLevel,
              examMode: selectedMode,
              questionIds: questions.map(q => q.id as string),
              shuffleSeed,
              durationMinutes: TOCFL_EXAM_CONFIGS[selectedMode].durationMinutes,
              status: 'in_progress'
          });

          navigate(`/student/tocfl/take`, { state: { questions, session: { id: sessionId, mode: selectedMode, durationMinutes: TOCFL_EXAM_CONFIGS[selectedMode].durationMinutes } } });
      } catch (err) {
          console.error(err);
          alert('Có lỗi xảy ra khi tạo đề thi.');
      } finally {
          setLoading(false);
      }
  };

  const modeName: Record<TocflExamMode, string> = { quick: 'Luyện nhanh', half: 'Nửa đề', full: 'Thi như thật' };
  const bandLevels: Record<TocflQuestionBand, TocflQuestionLevel[]> = { A: [1, 2], B: [3, 4], C: [5, 6] };
  const levelName: Record<number, string> = { 1: 'Cấp 1 · A1', 2: 'Cấp 2 · A2', 3: 'Cấp 3 · B1', 4: 'Cấp 4 · B2', 5: 'Cấp 5 · C1', 6: 'Cấp 6 · C2' };
  const chip = (active: boolean) => cn(
      "rounded-2xl border px-4 py-3 text-left transition-colors",
      active ? "border-ink bg-ink text-white" : "border-gray-200 bg-white text-ink hover:border-gray-300"
  );

  return (
    <div className="space-y-6 h-full flex flex-col pb-8">
      <header className="flex-none">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">Thi thử TOCFL</h1>
        <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-gray-500">Đề được tạo theo cấu trúc kỳ thi thật. Làm xong có điểm, biết cấp độ và xem lại câu sai.</p>
      </header>

      <div className="flex-none -mx-4 flex gap-2 overflow-x-auto px-4 scrollbar-hide md:mx-0 md:px-0">
          {([
            ['mock', 'Phòng thi'],
            ['wrong', 'Câu đã sai'],
            ['sctop', 'Đề chính thức SC-TOP'],
          ] as const).map(([tab, label]) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                activeTab === tab ? "border-ink bg-ink text-white" : "border-gray-200 bg-white text-ink hover:border-gray-300"
              )}
            >
              {label}
            </button>
          ))}
      </div>

      <div className="flex-1 relative">
      {activeTab === 'mock' && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
              <section>
                  <h2 className="mb-3 text-base font-bold text-ink">1. Chọn cấp độ</h2>
                  <div className="grid grid-cols-3 gap-2">
                      {(['A', 'B', 'C'] as TocflQuestionBand[]).map(band => {
                          const disabled = band === 'C';
                          return (
                              <button
                                  key={band}
                                  disabled={disabled}
                                  onClick={() => { setSelectedBand(band); setSelectedLevel(bandLevels[band][0]); }}
                                  className={cn(chip(selectedBand === band), "text-center", disabled && "cursor-not-allowed opacity-50 hover:border-gray-200")}
                              >
                                  <span className="block text-[15px] font-extrabold">Band {band}</span>
                                  <span className="block text-xs opacity-75">{disabled ? 'Sắp có' : band === 'A' ? 'Cấp 1–2' : 'Cấp 3–4'}</span>
                              </button>
                          );
                      })}
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                      {bandLevels[selectedBand].map(level => (
                          <button
                              key={level}
                              onClick={() => setSelectedLevel(level)}
                              className={cn(
                                  "rounded-2xl border py-2.5 text-sm font-bold transition-colors",
                                  selectedLevel === level ? "border-brand-600 bg-brand-50 text-brand-700" : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                              )}
                          >
                              {levelName[level]}
                          </button>
                      ))}
                  </div>
              </section>

              <section>
                  <h2 className="mb-3 text-base font-bold text-ink">2. Chọn kiểu thi</h2>
                  <div className="grid gap-2 sm:grid-cols-3">
                      {(['quick', 'half', 'full'] as TocflExamMode[]).map(mode => {
                          const config = TOCFL_EXAM_CONFIGS[mode];
                          return (
                             <button key={mode} onClick={() => setSelectedMode(mode)} className={chip(selectedMode === mode)}>
                                 <span className="block text-[15px] font-bold">{modeName[mode]}</span>
                                 <span className="block text-sm opacity-75">{config.totalQuestions} câu · {config.durationMinutes} phút</span>
                             </button>
                          )
                      })}
                  </div>
              </section>

              <section className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white">
                  <span className="pointer-events-none absolute -right-2 -top-4 font-serif text-[7rem] font-bold leading-none text-white/[0.07]">考</span>
                  <p className="text-sm text-white/70">Đề sẽ làm</p>
                  <p className="mt-0.5 text-xl font-extrabold">Band {selectedBand} · {levelName[selectedLevel]} · {modeName[selectedMode]}</p>
                  <p className="mt-1 text-sm text-white/70">
                      {TOCFL_EXAM_CONFIGS[selectedMode].totalQuestions} câu nghe và đọc, làm trong {TOCFL_EXAM_CONFIGS[selectedMode].durationMinutes} phút.
                  </p>
                  <button
                      onClick={handleStartExam}
                      disabled={loading}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 py-4 text-base font-extrabold transition-colors hover:bg-brand-500 disabled:opacity-60"
                  >
                      {loading ? <span className="animate-pulse">Đang tạo đề…</span> : <><PlayCircle className="h-5 w-5"/> {isGuest ? 'Đăng nhập để bắt đầu thi' : 'Bắt đầu thi'}</>}
                  </button>
              </section>
          </div>

          <div className="space-y-4">
             <section className="rounded-3xl border border-gray-200 bg-white p-5">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-ink"><BarChart2 className="h-5 w-5 text-jade-600"/> Kết quả của bạn</h3>
                {isGuest ? (
                    <p className="text-sm text-gray-500">Đăng nhập để lưu điểm các lần thi và theo dõi tiến bộ.</p>
                ) : (
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-2xl bg-gray-50 p-3">
                            <p className="text-xl font-extrabold text-ink">{stats.totalAttempts}</p>
                            <p className="text-xs font-semibold text-gray-500">lần thi</p>
                        </div>
                        <div className="rounded-2xl bg-brand-50 p-3">
                            <p className="text-xl font-extrabold text-brand-700">{stats.highestScore}%</p>
                            <p className="flex items-center justify-center gap-1 text-xs font-semibold text-brand-700"><Trophy className="h-3 w-3"/> cao nhất</p>
                        </div>
                        <div className="rounded-2xl bg-jade-50 p-3">
                            <p className="text-xl font-extrabold text-jade-700">{stats.lastScore}%</p>
                            <p className="text-xs font-semibold text-jade-700">gần nhất</p>
                        </div>
                    </div>
                )}
             </section>

             <button onClick={() => navigate('/student/tocfl/history')} className="group flex w-full items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 text-left transition-colors hover:bg-gray-50">
                 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                     <History className="h-5 w-5" />
                 </span>
                 <span>
                     <span className="block font-bold text-ink">Lịch sử thi</span>
                     <span className="block text-sm text-gray-500">Xem lại từng đề và câu sai</span>
                 </span>
             </button>
          </div>
        </motion.div>
      )}

      {activeTab === 'wrong' && (
         <TocflWrongQuestionPage />
      )}

      {activeTab === 'sctop' && (
        <div className="h-[75vh] flex flex-col min-h-0 bg-white rounded-3xl border border-gray-200 overflow-hidden">
          <div className="flex-none p-3 border-b flex justify-between items-center bg-gray-50">
             <div className="flex items-center gap-2 text-sm text-gray-700">
               <Globe className="h-4 w-4 text-blue-500" />
               <span>Hệ thống thi thử TOCFL (SC-TOP)</span>
             </div>
             <a 
               href="https://cbt.sc-top.org.tw/sctopj/" 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-md transition"
             >
               Mở trong tab mới <ExternalLink className="h-3 w-3" />
             </a>
          </div>
          <div className="flex-1 relative bg-gray-100">
             <iframe 
               src="https://cbt.sc-top.org.tw/sctopj/"
               className="w-full h-full absolute inset-0 border-0"
               title="SC-TOP Mock Test"
               sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
             />
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

