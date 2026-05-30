import React, { useState, useEffect, useRef } from 'react';
import { Headphones, Mic, Square, PlayCircle, Eye, EyeOff, CheckCircle, ChevronLeft, Volume2 } from 'lucide-react';
import { mockListeningLessons, ListeningLesson, ListeningQuestion } from '../../../data/listening';
import { cn } from '../../../lib/utils';

export function ListeningPractice() {
  const [selectedLesson, setSelectedLesson] = useState<ListeningLesson | null>(null);
  
  const handleBack = () => setSelectedLesson(null);

  return (
    <div className="mx-auto max-w-2xl pb-20">
      {!selectedLesson ? (
        <ListeningLessonList onSelect={setSelectedLesson} />
      ) : (
        <ListeningSession lesson={selectedLesson} onBack={handleBack} />
      )}
    </div>
  );
}

function ListeningLessonList({ onSelect }: { onSelect: (l: ListeningLesson) => void }) {
  return (
    <div className="space-y-6">
      <header className="px-4 py-4 md:py-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
          <Headphones className="text-amber-500" /> Luyện nghe
        </h1>
        <p className="text-sm text-gray-500 mt-2">Nghe hiểu và luyện phản xạ đọc bằng AI nhận diện giọng nói.</p>
      </header>
      <div className="px-4 space-y-4">
         {mockListeningLessons.map(lesson => (
           <div 
             key={lesson.id}
             onClick={() => onSelect(lesson)}
             className="bg-white rounded-[2rem] border border-gray-100 p-5 shadow-sm cursor-pointer hover:border-amber-200 transition-colors group flex items-center gap-4"
           >
             <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center shrink-0">
               <Headphones className="w-6 h-6" />
             </div>
             <div className="flex-1 min-w-0">
                <div className="inline-block px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-black tracking-widest mb-1.5">
                  BAND {lesson.level}
                </div>
                <h3 className="font-black text-lg text-gray-900 truncate group-hover:text-amber-500 transition-colors">{lesson.title}</h3>
                <p className="text-xs font-bold text-gray-400 mt-1">{lesson.questions.length} câu hỏi</p>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
}

function ListeningSession({ lesson, onBack }: { lesson: ListeningLesson, onBack: () => void }) {
  const [showTranscript, setShowTranscript] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Setup SpeechRecognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'zh-TW';
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
            }
        }
        if (finalTranscript) {
          setSpokenText(prev => prev + ' ' + finalTranscript);
        }
      };
      
      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };
      
      recognition.onend = () => {
         setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handlePlayTTS = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(lesson.transcript.replace(/A:|B:/g, ''));
      utterance.lang = 'zh-TW';
      const voices = window.speechSynthesis.getVoices();
      const zhVoice = voices.find(v => v.lang.includes('zh') || v.lang.includes('cmn'));
      if (zhVoice) utterance.voice = zhVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Trình duyệt không hỗ trợ nhận diện giọng nói (Web Speech API). Vui lòng dùng Chrome.");
      return;
    }
    
    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      setSpokenText('');
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleAnswer = (qId: string, idx: number) => {
    setAnswers(prev => ({ ...prev, [qId]: idx }));
  };

  return (
    <div className="space-y-6 px-4 py-6 md:py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold text-sm mb-2">
        <ChevronLeft className="w-5 h-5" /> Trở về
      </button>

      <div className="bg-white rounded-[2rem] border border-amber-100 shadow-sm p-6">
         <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-black text-gray-900">{lesson.title}</h2>
              <p className="text-[10px] font-black text-amber-500 tracking-widest mt-1 uppercase">Nghe đoạn hội thoại</p>
            </div>
            <button 
               onClick={handlePlayTTS}
               className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-amber-200 hover:scale-105 active:scale-95 transition-all shrink-0"
            >
               <Volume2 className="w-6 h-6 fill-current" />
            </button>
         </div>

         {/* Transcript area */}
         <div className="border border-gray-100 bg-gray-50/50 rounded-2xl p-4 mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Transcript</span>
              <button 
                onClick={() => setShowTranscript(!showTranscript)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
              >
                {showTranscript ? <><EyeOff className="w-3.5 h-3.5" /> Ẩn</> : <><Eye className="w-3.5 h-3.5" /> Hiện</>}
              </button>
            </div>

            {showTranscript ? (
               <div className="space-y-3">
                 <p className="text-gray-900 font-bold text-[15px] leading-relaxed">{lesson.transcript}</p>
                 <p className="text-amber-600 font-mono text-xs">{lesson.pinyin}</p>
                 <div className="border-t border-gray-200 mt-2 pt-2">
                   <p className="text-gray-500 text-sm italic">{lesson.meaning}</p>
                 </div>
               </div>
            ) : (
               <div className="h-16 flex items-center justify-center">
                 <p className="text-sm font-bold text-gray-400">Đang ẩn transcript</p>
               </div>
            )}
         </div>

         {/* STT Read back */}
         <div className="border border-gray-100 rounded-2xl p-4 bg-white">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Luyện đọc lại (STT)</h3>
            <p className="text-[13px] text-gray-600 mb-4 leading-relaxed bg-blue-50/50 p-3 rounded-xl border border-blue-50">
              Bạn có thể nhấn ghi âm và đọc lại đoạn hội thoại trên để kiểm tra phát âm.
            </p>
            
            <div className="flex gap-4 items-center">
              <button 
                onClick={toggleRecording}
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-md shrink-0",
                  isRecording 
                    ? "bg-red-500 text-white animate-pulse" 
                    : "bg-blue-600 text-white"
                )}
              >
                {isRecording ? <Square className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
              </button>
              <div className="flex-1 min-h-[48px] bg-gray-50 rounded-xl p-3 border border-gray-100 flex items-center">
                 <p className={cn("text-sm", spokenText ? "text-gray-900 font-medium" : "text-gray-400 italic")}>
                   {spokenText || (isRecording ? "Đang nghe..." : "Kết quả giọng nói sẽ hiển thị tại đây")}
                 </p>
              </div>
            </div>
         </div>
      </div>

      {/* Quiz */}
      <div className="space-y-4">
         <h3 className="text-lg font-black text-gray-900 px-2 mt-8">Câu hỏi trắc nghiệm</h3>
         {lesson.questions.map((q, qIndex) => {
            const selectedIdx = answers[q.id];
            const isAnswered = selectedIdx !== undefined;

            return (
              <div key={q.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <p className="font-bold text-gray-900 mb-4">{qIndex + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, optIndex) => {
                    const isSelected = selectedIdx === optIndex;
                    const isCorrect = q.correctAnswerIndex === optIndex;
                    
                    let bgStatus = "bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-700";
                    if (isAnswered) {
                      if (isCorrect) bgStatus = "bg-green-50 border-green-200 text-green-700";
                      else if (isSelected) bgStatus = "bg-red-50 border-red-200 text-red-700";
                      else bgStatus = "bg-gray-50 border-gray-100 text-gray-400 opacity-50";
                    }

                    return (
                      <button 
                        key={optIndex}
                        disabled={isAnswered}
                        onClick={() => handleAnswer(q.id, optIndex)}
                        className={cn("w-full text-left p-4 rounded-xl border text-sm font-bold transition-colors flex justify-between items-center group", bgStatus)}
                      >
                         <span>{opt}</span>
                         {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 text-green-500" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            );
         })}
      </div>
    </div>
  );
}
