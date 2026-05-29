import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BookX, CheckCircle, RotateCcw } from 'lucide-react';
import { tocflWrongQuestionService } from '../../../services/tocflWrongQuestionService';
import { TocflWrongQuestion } from '../../../types/tocfl-dynamic';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function TocflWrongQuestionPage() {
   const { user } = useAuth();
   const navigate = useNavigate();
   const [questions, setQuestions] = useState<TocflWrongQuestion[]>([]);
   const [loading, setLoading] = useState(true);
   const [expandedId, setExpandedId] = useState<string | null>(null);

   useEffect(() => {
       async function load() {
           if (!user) return;
           try {
               const data = await tocflWrongQuestionService.getWrongQuestionsByUser(user.id);
               setQuestions(data);
           } catch(e) {
               console.error(e);
           } finally {
               setLoading(false);
           }
       }
       load();
   }, [user]);

   const handleMarkMastered = async (qId: string) => {
       if(!user) return;
       await tocflWrongQuestionService.markWrongQuestionAsMastered(user.id, qId);
       setQuestions(prev => prev.map(q => q.questionId === qId ? { ...q, mastered: true } : q));
   };

   if (loading) return <div className="text-center py-20 text-gray-500 font-bold">Đang tải sổ câu sai...</div>;

   return (
       <div className="max-w-4xl mx-auto space-y-8 pb-20">
           <button onClick={() => navigate('/student/tocfl')} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold mb-4">
               <ChevronLeft className="w-5 h-5"/> Trở về
           </button>

           <header className="bg-rose-50 border border-rose-100 rounded-[2rem] p-8 md:p-10 flex gap-6 items-center shadow-sm">
                <div className="w-20 h-20 bg-rose-200 text-rose-600 rounded-[2rem] flex items-center justify-center shrink-0">
                     <BookX className="w-10 h-10" />
                </div>
                <div>
                     <h1 className="text-3xl font-black text-rose-950 mb-2">Sổ Câu Sai</h1>
                     <p className="text-rose-800 font-medium">Bạn có {questions.filter(q => !q.mastered).length} câu chưa nắm vững. Hãy ôn tập lại nhé!</p>
                </div>
           </header>

           {questions.length === 0 ? (
               <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                   <h3 className="text-xl font-bold text-gray-900 mb-2">Chưa có câu sai nào</h3>
                   <p className="text-gray-500">Tuyệt vời! Hãy tiếp tục làm bài thi thử nhé.</p>
               </div>
           ) : (
               <div className="space-y-4">
                   {questions.map((item) => {
                       const isExpanded = expandedId === item.questionId;
                       const q = item.questionData;
                       if (!q) return null;

                       return (
                           <div key={item.id || item.questionId} className={cn("bg-white rounded-3xl p-6 border transition-all cursor-pointer", item.mastered ? "border-emerald-100 bg-emerald-50/30" : "border-gray-100 hover:border-blue-300 shadow-sm")} onClick={() => setExpandedId(isExpanded ? null : item.questionId)}>
                               <div className="flex justify-between items-start gap-4">
                                   <div>
                                       <div className="flex items-center gap-2 mb-3">
                                           <span className={cn("px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider", item.mastered ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700")}>
                                               {item.mastered ? 'Đã nhớ' : `Sai ${item.wrongCount} lần`}
                                           </span>
                                           <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">Band {q.band} Lvl {q.level}</span>
                                           <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">{q.skill}</span>
                                       </div>
                                       <p className="text-lg font-bold text-gray-900 leading-normal">{q.questionText}</p>
                                   </div>
                                   {!item.mastered && (
                                       <button onClick={(e) => { e.stopPropagation(); handleMarkMastered(item.questionId); }} className="p-3 bg-gray-50 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors" title="Đánh dấu đã hiểu">
                                           <CheckCircle className="w-6 h-6" />
                                       </button>
                                   )}
                               </div>

                               <AnimatePresence>
                                   {isExpanded && (
                                       <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} exit={{opacity:0, height:0}} className="overflow-hidden">
                                           <div className="mt-6 pt-6 border-t border-gray-100 space-y-6">
                                               {q.passage && (
                                                   <div className="p-4 bg-gray-50 rounded-xl text-sm leading-relaxed text-gray-700">{q.passage}</div>
                                               )}
                                               
                                               <div className="space-y-2">
                                                   {q.options.map(opt => (
                                                       <div key={opt.key} className={cn("p-4 rounded-xl border-2 flex items-center gap-3", opt.key === q.correctAnswer ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold" : "border-gray-100 text-gray-500")}>
                                                           <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm font-bold">{opt.key}</span>
                                                           <span>{opt.text}</span>
                                                       </div>
                                                   ))}
                                               </div>

                                               <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl">
                                                   <h4 className="font-bold text-blue-900 mb-2">Giải thích:</h4>
                                                   <p className="text-blue-800 leading-relaxed">{q.explanationVi}</p>
                                               </div>
                                           </div>
                                       </motion.div>
                                   )}
                               </AnimatePresence>
                           </div>
                       );
                   })}
               </div>
           )}
       </div>
   );
}
