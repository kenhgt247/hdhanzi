import React, { useMemo, useState, useEffect } from 'react';
import { Play, Check, X, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Vocab } from '../../../data/vocabulary';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// Luyện nghe theo câu ví dụ của từ vựng. Không cần AI nên luôn dùng được.

interface ListeningConversationModeProps {
  vocab: Vocab;
  allVocabs?: Vocab[];
  onNext: () => void;
  playAudio: (text: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickOthers(pool: Vocab[], vocab: Vocab, key: (v: Vocab) => string, count: number) {
  const seen = new Set([key(vocab)]);
  const out: string[] = [];
  for (const v of shuffle(pool)) {
    const k = key(v);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(k);
    if (out.length >= count) break;
  }
  return out;
}

export function ConversationListeningMode({ vocab, allVocabs = [], onNext, playAudio }: ListeningConversationModeProps) {
  const [step, setStep] = useState<'listen' | 'question' | 'fill'>('listen');
  const [showText, setShowText] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const sentence = vocab.exampleTraditional?.trim() || vocab.traditional;
  const meaning = vocab.exampleVietnamese?.trim() || vocab.vietnamese;
  const hasBlank = !!vocab.exampleTraditional && vocab.exampleTraditional.includes(vocab.traditional);

  const quiz = useMemo(() => {
    const pool = allVocabs.length > 4 ? allVocabs : [];
    const wrongMeanings = pickOthers(pool, vocab, (v) => v.exampleVietnamese?.trim() || '', 3);
    const meaningOptions = shuffle([meaning, ...wrongMeanings]);
    const wrongWords = pickOthers(pool, vocab, (v) => v.traditional, 3);
    const wordOptions = shuffle([vocab.traditional, ...wrongWords]);
    return {
      meaningOptions,
      answerIndex: meaningOptions.indexOf(meaning),
      wordOptions,
      blanked: hasBlank ? sentence.split(vocab.traditional).join('____') : sentence,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vocab.id]);

  useEffect(() => {
    setStep('listen');
    setShowText(false);
    setSelectedAnswer(null);
    setSelectedWord(null);
  }, [vocab.id]);

  const playSentence = () => playAudio(sentence);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 text-center flex flex-col h-full max-w-2xl mx-auto">
      <div className="flex justify-center gap-2 mb-8">
        <div className={cn('h-2 w-16 rounded-full transition-colors', step === 'listen' ? 'bg-blue-600' : 'bg-gray-200')} />
        <div className={cn('h-2 w-16 rounded-full transition-colors', step === 'question' ? 'bg-blue-600' : 'bg-gray-200')} />
        {hasBlank && <div className={cn('h-2 w-16 rounded-full transition-colors', step === 'fill' ? 'bg-blue-600' : 'bg-gray-200')} />}
      </div>

      {step === 'listen' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Nghe câu có từ {vocab.traditional}</h3>
          <p className="text-gray-500 mb-6">Bấm nút để nghe, nghe vài lần rồi làm bài tập.</p>
          <div className="mb-6 flex justify-center">
            <button
              onClick={playSentence}
              className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-amber-200 hover:-translate-y-1 hover:bg-amber-400 active:translate-y-0 transition-all border-4 border-amber-300"
              aria-label="Nghe câu"
            >
              <Play className="w-6 h-6 ml-1" fill="currentColor" />
            </button>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-left">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Lời câu nghe</span>
              <button
                onClick={() => setShowText(!showText)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-50"
              >
                {showText ? <><EyeOff className="w-3.5 h-3.5" /> Ẩn</> : <><Eye className="w-3.5 h-3.5" /> Hiện</>}
              </button>
            </div>
            {showText && (
              <div className="mt-4 space-y-1">
                <p className="text-xl font-medium text-gray-900">{sentence}</p>
                <p className="text-sm text-gray-700">{meaning}</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setStep('question')}
            className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
          >
            Làm bài tập <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}

      {step === 'question' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 text-left">Câu bạn vừa nghe có nghĩa là gì?</h3>
            <button
              onClick={playSentence}
              className="w-10 h-10 shrink-0 bg-amber-500 rounded-full flex items-center justify-center text-white hover:bg-amber-400 transition-all border-2 border-amber-300"
              aria-label="Nghe lại"
            >
              <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
            </button>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            {quiz.meaningOptions.map((opt, i) => {
              const isSelected = selectedAnswer === i;
              const isCorrect = i === quiz.answerIndex;
              let btnClass = 'border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50';
              if (selectedAnswer !== null) {
                if (isCorrect) btnClass = 'bg-green-100 border-green-500 text-green-800';
                else if (isSelected) btnClass = 'bg-red-50 border-red-300 text-red-600';
                else btnClass = 'opacity-50 border-gray-200';
              }
              return (
                <button
                  key={i}
                  disabled={selectedAnswer !== null}
                  onClick={() => setSelectedAnswer(i)}
                  className={cn('p-4 border-2 rounded-xl text-left font-medium transition-all duration-300', btnClass)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span>{opt}</span>
                    {selectedAnswer !== null && isCorrect && <Check className="w-5 h-5 shrink-0 text-green-600" />}
                    {isSelected && !isCorrect && <X className="w-5 h-5 shrink-0 text-red-500" />}
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="popLayout">
            {selectedAnswer !== null && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6 space-y-3">
                <p className="text-gray-900 text-lg">{sentence}</p>
                <button
                  onClick={() => (hasBlank ? setStep('fill') : onNext())}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
                >
                  {hasBlank ? 'Tiếp theo' : 'Từ tiếp theo'} <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {step === 'fill' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col items-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Nghe và chọn từ còn thiếu</h3>
          <p className="text-gray-500 mb-6">{vocab.pinyin} · {vocab.vietnamese}</p>

          <button
            onClick={playSentence}
            className="w-16 h-16 mb-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition"
            aria-label="Nghe lại"
          >
            <Play className="w-6 h-6 ml-1" fill="currentColor" />
          </button>

          <p className="text-2xl font-medium text-gray-800 mb-8 max-w-lg leading-relaxed">
            {selectedWord ? sentence : quiz.blanked}
          </p>

          <div className="grid grid-cols-2 gap-3 w-full max-w-md">
            {quiz.wordOptions.map((w) => {
              const isCorrect = w === vocab.traditional;
              let cls = 'border-gray-200 text-gray-800 hover:border-blue-400 hover:bg-blue-50';
              if (selectedWord) {
                if (isCorrect) cls = 'bg-green-100 border-green-500 text-green-800';
                else if (w === selectedWord) cls = 'bg-red-50 border-red-300 text-red-600';
                else cls = 'opacity-50 border-gray-200';
              }
              return (
                <button
                  key={w}
                  disabled={!!selectedWord}
                  onClick={() => setSelectedWord(w)}
                  className={cn('py-4 border-2 rounded-xl text-2xl font-medium transition-all', cls)}
                >
                  {w}
                </button>
              );
            })}
          </div>

          {selectedWord && (
            <button
              onClick={onNext}
              className="mt-8 w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
            >
              Từ tiếp theo
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
}
