import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, History, Clock, Target, ArrowRight } from 'lucide-react';
import { tocflResultService } from '../../../services/tocflResultService';
import { TocflExamResult } from '../../../types/tocfl-dynamic';

export function TocflHistoryPage() {
   const { user } = useAuth();
   const navigate = useNavigate();
   const [history, setHistory] = useState<TocflExamResult[]>([]);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
       async function load() {
           if (!user) return;
           try {
               const data = await tocflResultService.getResultsByUser(user.id);
               setHistory(data);
           } catch(e) {
               console.error(e);
           } finally {
               setLoading(false);
           }
       }
       load();
   }, [user]);

   if (loading) return <div className="text-center py-20 text-gray-500 font-bold">Đang tải lịch sử...</div>;

   return (
       <div className="max-w-4xl mx-auto space-y-8 pb-20">
           <button onClick={() => navigate('/student/tocfl')} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold mb-4">
               <ChevronLeft className="w-5 h-5"/> Về trang chủ TOCFL
           </button>

           <header className="bg-gray-900 rounded-[2rem] p-8 md:p-10 flex gap-6 items-center text-white shadow-lg">
                <div className="w-20 h-20 bg-gray-800 rounded-[2rem] flex items-center justify-center shrink-0">
                     <History className="w-10 h-10" />
                </div>
                <div>
                     <h1 className="text-3xl font-black mb-2">Lịch Sử Thi Thử</h1>
                     <p className="text-gray-400 font-medium">Theo dõi tiến bộ qua từng bài làm.</p>
                </div>
           </header>

           {history.length === 0 ? (
               <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                   <h3 className="text-xl font-bold text-gray-900 mb-2">Chưa có lịch sử thi</h3>
                   <p className="text-gray-500">Hãy bắt đầu bài thi thử đầu tiên của bạn.</p>
               </div>
           ) : (
               <div className="space-y-4">
                   {history.map((result) => {
                       const date = result.createdAt?.seconds ? new Date(result.createdAt.seconds * 1000).toLocaleDateString('vi-VN') : 'Gần đây';
                       
                       return (
                           <div key={result.id} className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-6 hover:border-blue-300 transition-colors">
                               
                               <div className="w-full md:w-32 text-center md:border-r border-gray-100 md:pr-6 shrink-0">
                                   <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{date}</div>
                                   <div className="text-4xl font-black text-gray-900 tracking-tighter">{result.scorePercent}%</div>
                               </div>

                               <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                                    <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center justify-center">
                                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Cấp độ</div>
                                        <div className="font-black text-gray-900">B{result.band} L{result.level}</div>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center justify-center">
                                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Chế độ</div>
                                        <div className="font-black text-gray-900 capitalize">{result.examMode}</div>
                                    </div>
                                    <div className="bg-emerald-50 p-4 rounded-2xl flex flex-col items-center justify-center">
                                        <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Câu đúng</div>
                                        <div className="font-black text-emerald-700">{result.correctCount}/{result.totalQuestions}</div>
                                    </div>
                                    <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center justify-center">
                                        <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Thời gian</div>
                                        <div className="font-black text-blue-700">{Math.floor(result.timeSpentSeconds / 60)} phút</div>
                                    </div>
                               </div>

                               <button onClick={() => navigate(`/student/tocfl/result?resultId=${result.id}`)} className="w-full md:w-auto p-4 bg-gray-50 hover:bg-blue-50 text-gray-600 hover:text-blue-600 rounded-2xl transition-colors flex items-center justify-center">
                                   <ArrowRight className="w-6 h-6" />
                               </button>

                           </div>
                       );
                   })}
               </div>
           )}
       </div>
   );
}
