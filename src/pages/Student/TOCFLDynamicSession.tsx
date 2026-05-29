import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Volume2,
  PlayCircle
} from "lucide-react";
import {
  TocflExamMode,
  TocflQuestion,
} from "../../types/tocfl-dynamic";
import { tocflExamSessionService } from "../../services/tocflExamSessionService";
import { tocflResultService } from "../../services/tocflResultService";
import { tocflWrongQuestionService } from "../../services/tocflWrongQuestionService";
import { TOCFL_EXAM_CONFIGS } from "../../config/tocflExamConfigs";
import { calculateTocflScore, analyzeWeakSkills, analyzeWeakTopics } from "../../utils/tocflScoring";
import { useAuth } from "../../contexts/AuthContext";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function TOCFLDynamicSession() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const state = location.state as {
    questions: TocflQuestion[];
    session: { id: string; mode: TocflExamMode; durationMinutes: number };
  };

  const [questions] = useState(state?.questions || []);
  const [session] = useState(state?.session);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(
    (state?.session?.durationMinutes || 25) * 60,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!session || questions.length === 0) {
      navigate("/student/tocfl", { replace: true });
    }
  }, [session, questions, navigate]);

  useEffect(() => {
    if (!session || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [session, timeLeft]);

  // Auto submit when time's up
  useEffect(() => {
    if (timeLeft === 0 && !isSubmitting) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitting]);

  const handleAnswer = (optionKey: string) => {
    const currentQ = questions[currentIndex];
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id || String(currentIndex)]: optionKey,
    }));
  };

  const handleSubmit = async () => {
    if (isSubmitting || !user || !session) return;
    setIsSubmitting(true);

    try {
      let correctCount = 0;
      let wrongCount = 0;
      const wrongQs: TocflQuestion[] = [];

      questions.forEach((q, idx) => {
        const qId = q.id || String(idx);
        if (answers[qId] === q.correctAnswer) {
          correctCount++;
        } else {
          wrongCount++;
          wrongQs.push(q);
        }
      });

      const totalQuestions = questions.length;
      const weakSkills = analyzeWeakSkills(questions, answers);
      const weakTopics = analyzeWeakTopics(questions, answers);

      const resultId = await tocflResultService.saveResult({
        userId: user.id,
        sessionId: session.id,
        band: questions[0]?.band || "A",
        level: questions[0]?.level || 1,
        examMode: session.mode,
        totalQuestions,
        correctCount,
        wrongCount,
        scorePercent: calculateTocflScore(correctCount, totalQuestions),
        timeSpentSeconds: session.durationMinutes * 60 - timeLeft,
        answers,
        weakSkills,
        weakTopics,
      });

      await tocflExamSessionService.updateSessionStatus(session.id, {
        status: "submitted",
        submittedAt: new Date(),
      });

      if (wrongQs.length > 0) {
         await tocflWrongQuestionService.addWrongQuestionsToNotebook(user.id, wrongQs);
      }

      navigate(`/student/tocfl/result?resultId=${resultId}`, { replace: true });
    } catch (e) {
      console.error(e);
      alert("Không thể lưu kết quả bài thi. " + (e as Error).message);
      setIsSubmitting(false);
    }
  };

  if (!session || questions.length === 0) return null;

  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  const timeString = `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  const isTimeWarning = timeLeft < 300;

  const currentQ = questions[currentIndex];
  const qId = currentQ?.id || String(currentIndex);

  const handlePlayTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const cleanText = text.replace(/M:|F:/g, '');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        
        // Try to find a Chinese voice, fallback to default if not found
        const voices = window.speechSynthesis.getVoices();
        const zhVoice = voices.find(v => v.lang.includes('zh') || v.lang.includes('cmn'));
        if (zhVoice) {
            utterance.voice = zhVoice;
        } else {
            utterance.lang = 'zh-TW'; // Fallback hint
        }
        
        utterance.onerror = (e) => {
           console.error("TTS Error: ", e);
           alert("Lỗi phát âm thanh. Có thể trình duyệt của bạn không hỗ trợ giọng đọc tiếng Trung hoặc bị chặn trong chế độ xem trước (iFrame). Vui lòng Mở tab mới.");
        };
        
        window.speechSynthesis.speak(utterance);
      } catch(e) {
        alert("Lỗi khi gọi SpeechSynthesis. Hãy thử mở ứng dụng ở tab mới.");
      }
    } else {
      alert("Trình duyệt của bạn không hỗ trợ đọc tự động (Web Speech API).");
    }
  };

  const getSkillLabel = (skill: string) => {
     if(skill === 'listening') return 'Nghe hiểu';
     if(skill === 'reading') return 'Đọc hiểu';
     if(skill === 'vocabulary') return 'Từ vựng';
     if(skill === 'grammar') return 'Ngữ pháp';
     return skill;
  };

  // Testing View
  return (
    <div className="max-w-4xl mx-auto h-screen flex flex-col pt-4 pb-4">
      <header className="flex-none bg-white p-4 rounded-2xl shadow-sm border mb-4 flex items-center justify-between z-10 sticky top-4">
        <button
          onClick={() => {
            if (confirm("Bạn có chắc muốn thoát? Kết quả sẽ không được lưu."))
              navigate("/student/tocfl");
          }}
          className="text-gray-500 hover:text-gray-900 font-medium text-sm flex items-center gap-1"
        >
          <ChevronLeft className="w-5 h-5" /> Thoát
        </button>

        <div
          className={cn(
            "flex items-center gap-2 font-mono text-xl font-bold px-4 py-2 rounded-xl transition-colors",
            isTimeWarning
              ? "bg-rose-100 text-rose-700 animate-pulse"
              : "bg-gray-100 text-gray-900",
          )}
        >
          <Clock className="w-5 h-5" />
          {timeString}
        </div>

        <button
          onClick={() => {
            if (confirm("Bạn có chắc chắn muốn nộp bài?")) handleSubmit();
          }}
          disabled={isSubmitting}
          className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Đang nộp..." : "Nộp bài"}
        </button>
      </header>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border overflow-hidden flex flex-col">
          {/* Top Info Bar */}
         <div className="flex-none flex items-center justify-between p-6 border-b bg-gray-50/50">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl">
                     {currentIndex + 1}
                 </div>
                 <div>
                     <span className="px-2.5 py-1 bg-gray-200 rounded-lg text-xs font-bold text-gray-700 tracking-wider">
                         {getSkillLabel(currentQ.skill)}
                     </span>
                     <div className="text-sm font-semibold text-gray-500 mt-1.5">Câu hỏi {currentIndex + 1} / {questions.length}</div>
                 </div>
             </div>
             
             {/* Minimap for Desktop */}
             <div className="hidden lg:flex gap-1 flex-wrap justify-end max-w-sm">
                {questions.map((q, idx) => {
                    const qIdLocal = q.id || String(idx);
                    const isAnswered = !!answers[qIdLocal];
                    const isCurrent = idx === currentIndex;
                    return (
                        <button key={idx} onClick={() => setCurrentIndex(idx)} title={`Câu ${idx+1}`} className={cn("w-2.5 h-2.5 rounded-full transition-all", isCurrent ? "bg-blue-600 scale-150 shadow-md" : isAnswered ? "bg-emerald-400" : "bg-gray-200 hover:bg-gray-300")} />
                    )
                })}
             </div>
         </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
              className="max-w-2xl mx-auto space-y-8"
            >
              {/* Audio or Passage context */}
              {currentQ.skill === 'listening' && (
                  <div className="p-6 bg-blue-50 text-blue-900 rounded-2xl flex items-center gap-4 justify-center border border-blue-100 shadow-inner">
                      {currentQ.audioUrl && currentQ.audioUrl !== '/assets/sample.mp3' ? (
                          <audio controls src={currentQ.audioUrl} className="w-full" />
                      ) : (
                          <div className="flex flex-col items-center gap-2">
                            <Volume2 className="w-8 h-8 opacity-50" />
                            <p className="font-medium text-center">Audio mô phỏng (Dùng Trợ lý ảo đọc)</p>
                            {currentQ.audioScript && (
                               <button 
                                  onClick={() => handlePlayTTS(currentQ.audioScript!)}
                                  className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                               >
                                  <PlayCircle className="w-5 h-5"/> Nghe Đoạn Hội Thoại
                               </button>
                            )}
                          </div>
                      )}
                  </div>
              )}

              {currentQ.passage && (
                <div className="p-6 bg-amber-50 text-amber-900 rounded-2xl leading-relaxed text-lg border border-amber-100 shadow-inner whitespace-pre-wrap">
                  {currentQ.passage}
                </div>
              )}

              <h3 className="text-2xl font-semibold text-gray-900 leading-normal">
                {currentQ.questionText}
              </h3>

              <div className="space-y-4">
                {currentQ.options.map((opt) => {
                  const isSelected = answers[qId] === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => handleAnswer(opt.key)}
                      className={cn(
                        "w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center gap-5 group",
                        isSelected
                          ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600/20"
                          : "border-gray-200 hover:border-gray-300 bg-white",
                      )}
                    >
                      <div
                        className={cn(
                          "w-10 h-10 rounded-full border-2 flex items-center justify-center text-base font-bold transition-all group-hover:scale-105",
                          isSelected
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "border-gray-300 text-gray-600",
                        )}
                      >
                        {opt.key}
                      </div>
                      <span
                        className={cn(
                          "flex-1 text-xl tracking-wide",
                          isSelected
                            ? "font-bold text-blue-900"
                            : "text-gray-700",
                        )}
                      >
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex-none p-6 border-t bg-gray-50 flex justify-between items-center">
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="px-6 py-3 rounded-xl bg-white border border-gray-200 font-bold text-gray-700 hover:bg-gray-100 disabled:opacity-50 flex items-center gap-2 shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" /> Trước
          </button>
          
           {/* Mobile progress indicator */}
           <div className="lg:hidden text-sm font-bold text-gray-400">
               {Math.round((Object.keys(answers).length / questions.length) * 100)}% hoàn thành
           </div>

          {currentIndex === questions.length - 1 ? (
             <button
                onClick={() => { if(window.confirm('Bạn đã đến câu cuối. Nộp bài nhé?')) handleSubmit() }}
                disabled={isSubmitting}
                className="px-8 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm"
             >
                Nộp bài
             </button>
          ) : (
            <button
               onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
               disabled={currentIndex === questions.length - 1}
               className="px-6 py-3 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2 shadow-sm"
            >
               Sau <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
