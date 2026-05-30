import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Target, PlayCircle, BarChart2, BookX, History, Trophy, ExternalLink, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'mock' | 'wrong' | 'sctop'>('mock');
  const [loading, setLoading] = useState(false);

  const [selectedBand, setSelectedBand] = useState<TocflQuestionBand>('A');
  const [selectedLevel, setSelectedLevel] = useState<TocflQuestionLevel>(1);
  const [selectedMode, setSelectedMode] = useState<TocflExamMode>('quick');
  
  const [stats, setStats] = useState({ totalAttempts: 0, highestScore: 0, lastScore: 0 });

  useEffect(() => {
     async function loadStats() {
        if (!user) return;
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
      if (!user) {
          alert('Vui lòng đăng nhập để thi thử.');
          return;
      }
      setLoading(true);
      try {
          const questions = await generateTocflExam({
              band: selectedBand,
              level: selectedLevel,
              examMode: selectedMode,
              userId: user.id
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

  return (
    <div className="space-y-6 h-full flex flex-col pb-20 md:pb-0">
      <header className="flex-none">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" /> Luyện thi TOCFL Động
        </h1>
        <p className="text-gray-500 font-medium mt-2">Hệ thống tạo đề tự động từ ngân hàng câu hỏi, bám sát cấu trúc TOCFL thực tế.</p>
      </header>

      <div className="flex-none border-b border-gray-200">
        <nav className="-mb-px flex space-x-6 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('mock')}
            className={cn(
              "whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-colors",
              activeTab === 'mock'
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            )}
          >
            Mở Phòng Thi
          </button>
          <button
            onClick={() => setActiveTab('wrong')}
            className={cn(
              "whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-1",
              activeTab === 'wrong'
                ? "border-rose-500 text-rose-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            )}
          >
             <BookX className="w-4 h-4" />
             Quản Lý Câu Sai
          </button>
          <button
            onClick={() => setActiveTab('sctop')}
            className={cn(
              "whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-colors",
              activeTab === 'sctop'
                ? "border-gray-800 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            )}
          >
            Đề SC-TOP
          </button>
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto pb-6 relative">
      {activeTab === 'mock' && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
          <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Target className="w-5 h-5 text-blue-600"/> 1. Chọn cấp độ</h2>
                  
                  <div className="space-y-4">
                     <div>
                         <label className="text-sm font-bold text-gray-700 mb-2 block">Band</label>
                         <div className="flex gap-3">
                             {(['A', 'B'] as TocflQuestionBand[]).map(band => (
                                 <button key={band} onClick={() => { setSelectedBand(band); setSelectedLevel(band === 'A' ? 1 : 3); }} className={cn("flex-1 py-3 rounded-2xl font-bold border-2 transition-all", selectedBand === band ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-100 hover:border-gray-200 text-gray-500")}>
                                     Band {band}
                                 </button>
                             ))}
                             <button disabled className="flex-1 py-3 rounded-2xl font-bold border-2 border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed">
                                Band C (Sắp có)
                             </button>
                         </div>
                     </div>
                     <div>
                         <label className="text-sm font-bold text-gray-700 mb-2 block">Level</label>
                         <div className="flex gap-3">
                             {selectedBand === 'A' && ([1, 2] as TocflQuestionLevel[]).map(level => (
                                 <button key={level} onClick={() => setSelectedLevel(level)} className={cn("flex-1 py-3 rounded-2xl font-bold border-2 transition-all", selectedLevel === level ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-100 hover:border-gray-200 text-gray-500")}>Level {level}</button>
                             ))}
                             {selectedBand === 'B' && ([3, 4] as TocflQuestionLevel[]).map(level => (
                                 <button key={level} onClick={() => setSelectedLevel(level)} className={cn("flex-1 py-3 rounded-2xl font-bold border-2 transition-all", selectedLevel === level ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-100 hover:border-gray-200 text-gray-500")}>Level {level}</button>
                             ))}
                             {selectedBand === 'C' && ([5, 6] as TocflQuestionLevel[]).map(level => (
                                 <button key={level} onClick={() => setSelectedLevel(level)} className={cn("flex-1 py-3 rounded-2xl font-bold border-2 transition-all", selectedLevel === level ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-100 hover:border-gray-200 text-gray-500")}>Level {level}</button>
                             ))}
                         </div>
                     </div>
                  </div>
              </div>

              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Clock className="w-5 h-5 text-blue-600"/> 2. Chọn chế độ thi</h2>
                  <div className="grid sm:grid-cols-3 gap-4">
                      {(['quick', 'half', 'full'] as TocflExamMode[]).map(mode => {
                          const config = TOCFL_EXAM_CONFIGS[mode];
                          return (
                             <button key={mode} onClick={() => setSelectedMode(mode)} className={cn("p-5 rounded-2xl border-2 text-left transition-all", selectedMode === mode ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-gray-200")}>
                                 <h3 className={cn("font-bold text-lg mb-1", selectedMode === mode ? "text-blue-900" : "text-gray-900")}>
                                     {mode === 'quick' ? 'Luyện nhanh' : mode === 'half' ? 'Nửa đề' : 'Thi thật (Full)'}
                                 </h3>
                                 <p className={cn("text-sm font-medium", selectedMode === mode ? "text-blue-700" : "text-gray-500")}>
                                     {config.totalQuestions} câu • {config.durationMinutes} phút
                                 </p>
                             </button>
                          )
                      })}
                  </div>
              </div>
              
              <button 
                  onClick={handleStartExam} 
                  disabled={loading}
                  className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-gray-800 disabled:opacity-50 transition-all shadow-xl shadow-gray-900/10 hover:-translate-y-1"
              >
                  {loading ? <span className="animate-pulse">Đang rọc phách tạo đề...</span> : <><PlayCircle className="w-6 h-6"/> Bắt Đầu Làm Bài</>}
              </button>
          </div>

          <div className="space-y-6">
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2"><BarChart2 className="w-5 h-5 text-emerald-600"/> Thống kê cá nhân</h3>
                <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-gray-50 flex items-center justify-between border border-gray-100">
                        <span className="font-semibold text-gray-600">Số lần thi</span>
                        <span className="font-black text-xl text-gray-900">{stats.totalAttempts}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-orange-50 flex items-center justify-between border border-orange-100">
                        <span className="font-semibold text-orange-800 flex items-center gap-2"><Trophy className="w-4 h-4"/> Điểm cao nhất</span>
                        <span className="font-black text-xl text-orange-600">{stats.highestScore}%</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-blue-50 flex items-center justify-between border border-blue-100">
                        <span className="font-semibold text-blue-800">Điểm gần nhất</span>
                        <span className="font-black text-xl text-blue-600">{stats.lastScore}%</span>
                    </div>
                </div>
             </div>

             <button onClick={() => navigate('/student/tocfl/history')} className="w-full bg-white border border-gray-200 p-6 rounded-3xl hover:bg-gray-50 transition-colors flex items-center gap-4 group text-left shadow-sm">
                 <div className="w-12 h-12 rounded-full border-2 border-gray-200 text-gray-500 flex items-center justify-center shrink-0 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-colors">
                     <History className="w-6 h-6" />
                 </div>
                 <div>
                     <h4 className="font-bold text-gray-900">Lịch sử thi</h4>
                     <p className="text-sm text-gray-500 font-medium">Xem phân tích & chi tiết lỗi</p>
                 </div>
             </button>
          </div>
        </motion.div>
      )}

      {activeTab === 'wrong' && (
         <TocflWrongQuestionPage />
      )}

      {activeTab === 'sctop' && (
        <div className="h-full flex flex-col min-h-0 bg-white rounded-xl border border-gray-200 overflow-hidden">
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

