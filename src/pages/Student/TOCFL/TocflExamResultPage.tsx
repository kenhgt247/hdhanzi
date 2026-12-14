import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, Trophy, Target, Clock, ArrowRight, RotateCcw, ChevronLeft, AlertCircle } from 'lucide-react';
import { tocflResultService } from '../../../services/tocflResultService';
import { tocflExamSessionService } from '../../../services/tocflExamSessionService';
import { tocflQuestionService } from '../../../services/tocflQuestionService';
import { TocflExamResult, TocflQuestion } from '../../../types/tocfl-dynamic';
import { getTocflResultMessage } from '../../../utils/tocflScoring';
import { cn } from '../../../lib/utils';
import { useAuth } from '../../../contexts/AuthContext';
import { shuffleQuestionOptions } from '../../../utils/tocflShuffle';

export function TocflExamResultPage() {
  const [searchParams] = useSearchParams();
  const resultId = searchParams.get('resultId');
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [result, setResult] = useState<TocflExamResult | null>(null);
  const [questions, setQuestions] = useState<TocflQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  // We need to fetch the result, then the session to know questionIds, then the questions themselves
  useEffect(() => {
     async function loadResult() {
         if (!resultId || !user) return;
         try {
             const r = await tocflResultService.getResultById(resultId);
             if (r && r.userId === user.id) {
                 setResult(r);
                 const session = await tocflExamSessionService.getSession(r.sessionId);
                 if (session) {
                     const qs = await tocflQuestionService.getQuestionsByIds(session.questionIds);
                     // Need to sort them in the order they appeared in the session
                     const sortedQs: TocflQuestion[] = [];
                     session.questionIds.forEach(id => {
                         const match = qs.find(q => q.id === id);
                         if(match) sortedQs.push(session.shuffleSeed ? shuffleQuestionOptions(match, session.shuffleSeed) : match);
                     });
                     setQuestions(sortedQs);
                 }
             }
         } catch (e) {
             console.error(e);
         } finally {
             setLoading(false);
         }
     }
     loadResult();
  }, [resultId, user]);

  if (loading) {
      return <div className="text-center py-20 font-bold text-gray-500 animate-pulse">Đang tải kết quả...</div>;
  }

  if (!result) {
      return <div className="text-center py-20">Không tìm thấy kết quả.</div>;
  }

  const m = Math.floor(result.timeSpentSeconds / 60);
  const s = result.timeSpentSeconds % 60;
  
  const skillLabel = (sk: string) => {
      switch(sk) {
          case 'listening': return 'Nghe';
          case 'reading': return 'Đọc';
          case 'vocabulary': return 'Từ vựng';
          case 'grammar': return 'Ngữ pháp';
          default: return sk;
      }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
       <button onClick={() => navigate('/student/tocfl')} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold mb-4">
           <ChevronLeft className="w-5 h-5"/> Về trang chủ TOCFL
       </button>

       {/* Top Metrics Card */}
       <div className="bg-white rounded-[2rem] p-8 md:p-12 text-center shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-sm rotate-3">
                <Trophy className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-3">{result.scorePercent}%</h1>
            <h2 className="text-xl font-bold text-gray-700 mb-8">{getTocflResultMessage(result.scorePercent)}</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-8">
               <div className="bg-gray-50 p-5 rounded-3xl flex flex-col items-center">
                   <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Cấp độ</div>
                   <div className="text-xl font-black text-gray-900">Band {result.band} Lvl {result.level}</div>
               </div>
               <div className="bg-emerald-50 p-5 rounded-3xl flex flex-col items-center">
                   <div className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-1">Đúng</div>
                   <div className="text-xl font-black text-emerald-700">{result.correctCount}/{result.totalQuestions}</div>
               </div>
               <div className="bg-rose-50 p-5 rounded-3xl flex flex-col items-center">
                   <div className="text-sm font-bold text-rose-600 uppercase tracking-widest mb-1">Sai</div>
                   <div className="text-xl font-black text-rose-700">{result.wrongCount}</div>
               </div>
               <div className="bg-blue-50 p-5 rounded-3xl flex flex-col items-center">
                   <div className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-1">Thời gian</div>
                   <div className="text-xl font-black text-blue-700">
                      {m}:{s.toString().padStart(2, '0')}
                   </div>
               </div>
            </div>

            {/* Weaknesses Feedback */}
            {(result.weakSkills.length > 0 || result.weakTopics.length > 0) && (
                <div className="w-full bg-amber-50 border border-amber-100 rounded-3xl p-6 text-left mb-8 flex gap-4">
                    <AlertCircle className="w-6 h-6 text-amber-600 shrink-0" />
                    <div>
                        <h4 className="font-bold text-amber-900 mb-2">Đề xuất cải thiện:</h4>
                        {result.weakSkills.length > 0 && (
                            <p className="text-sm text-amber-800 mb-1">
                                <span className="font-semibold">Kỹ năng yếu:</span> {result.weakSkills.map(skillLabel).join(', ')}
                            </p>
                        )}
                        {result.weakTopics.length > 0 && (
                            <p className="text-sm text-amber-800">
                                <span className="font-semibold">Chủ đề yếu:</span> {result.weakTopics.join(', ')}
                            </p>
                        )}
                    </div>
                </div>
            )}

            <div className="flex gap-4">
                <button onClick={() => navigate('/student/tocfl/wrong')} className="px-8 py-4 bg-gray-100 text-gray-900 font-bold rounded-2xl hover:bg-gray-200 transition">
                    Ôn lại câu sai
                </button>
                <button onClick={() => navigate('/student/tocfl')} className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
                    Thi đề khác <ArrowRight className="w-5 h-5 inline-block ml-1"/>
                </button>
            </div>
       </div>

       {/* Detailed Answers */}
       <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
           <h3 className="text-2xl font-black text-gray-900 mb-8">Giải thích chi tiết</h3>
           <div className="space-y-10">
               {questions.map((q, idx) => {
                  const qId = q.id as string;
                  const selectedKey = result.answers[qId];
                  const isCorrect = selectedKey === q.correctAnswer;
                  const isUnanswered = !selectedKey;

                  return (
                      <div key={qId} className="border-b border-gray-100 pb-10 last:border-0 last:pb-0">
                         <div className="flex gap-4 mb-6">
                             <div className={cn(
                                 "w-10 h-10 rounded-full flex items-center justify-center font-black text-lg shrink-0",
                                 isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                             )}>
                                 {idx + 1}
                             </div>
                             <div className="flex-1 space-y-4">
                                 {q.passage && (
                                     <div className="p-4 bg-gray-50 rounded-2xl text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">{q.passage}</div>
                                 )}
                                 <p className="text-xl font-bold text-gray-900 leading-normal">{q.questionText}</p>
                                 
                                 <div className="space-y-3">
                                     {q.options.map(opt => {
                                         const isSelected = selectedKey === opt.key;
                                         const isActualCorrect = q.correctAnswer === opt.key;

                                         let optClass = "border-gray-200 text-gray-600 bg-white";
                                         if (isActualCorrect) optClass = "border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20 font-bold";
                                         else if (isSelected && !isActualCorrect) optClass = "border-rose-300 bg-rose-50 text-rose-800";

                                         return (
                                             <div key={opt.key} className={cn("p-4 rounded-xl border-2 flex items-center gap-4 transition-all", optClass)}>
                                                 <span className="w-8 h-8 flex items-center justify-center rounded-full border-2 border-current text-sm font-bold shrink-0">{opt.key}</span>
                                                 <span className="flex-1 text-lg">{opt.text}</span>
                                                 {isActualCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                                                 {isSelected && !isActualCorrect && <XCircle className="w-6 h-6 text-rose-500" />}
                                             </div>
                                         )
                                     })}
                                 </div>

                                 <div className="mt-6 p-5 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-3">
                                     <h4 className="font-black text-blue-900 uppercase tracking-widest text-xs flex items-center gap-2">
                                         <Target className="w-4 h-4"/> Giải thích
                                     </h4>
                                     <p className="text-base text-blue-900 leading-relaxed">{q.explanationVi}</p>
                                     
                                     {q.vocabularyNote && (
                                         <p className="text-sm text-blue-800 border-t border-blue-100 pt-3 mt-3">
                                             <span className="font-bold">Từ vựng:</span> {q.vocabularyNote}
                                         </p>
                                     )}
                                     {q.grammarNote && (
                                         <p className="text-sm text-blue-800 border-t border-blue-100 pt-3 mt-3">
                                             <span className="font-bold">Ngữ pháp:</span> {q.grammarNote}
                                         </p>
                                     )}
                                 </div>
                             </div>
                         </div>
                      </div>
                  )
               })}
           </div>
       </div>
    </div>
  );
}
