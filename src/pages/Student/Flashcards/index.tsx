import React, { useState, useEffect } from 'react';
import { Layers, X, Check, Volume2, ChevronRight } from 'lucide-react';
import { flashcardDecks, FlashcardDeck, FLASHCARD_LEVELS, FlashcardLevel } from '../../../data/flashcards';
import { cn } from '../../../lib/utils';

// Đọc chữ Hán bằng giọng tiếng Trung (ưu tiên giọng Đài Loan nếu máy có)
function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-TW';
  u.rate = 0.85;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang === 'zh-TW') ||
    window.speechSynthesis.getVoices().find((v) => v.lang.startsWith('zh'));
  if (voice) u.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export function Flashcards() {
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeck | null>(null);
  const [level, setLevel] = useState<FlashcardLevel>(() => {
    const saved = localStorage.getItem('flashcards_level');
    return (FLASHCARD_LEVELS as readonly string[]).includes(saved || '') ? (saved as FlashcardLevel) : 'A1';
  });
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [learnedCards, setLearnedCards] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('flashcards_progress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('flashcards_progress', JSON.stringify(learnedCards));
  }, [learnedCards]);

  useEffect(() => {
    localStorage.setItem('flashcards_level', level);
  }, [level]);

  const openDeck = (deck: FlashcardDeck) => {
    setSelectedDeck(deck);
    setCurrentCardIndex(0);
    setRevealed(false);
  };

  const markCard = (isRemembered: boolean) => {
    if (!selectedDeck) return;
    const cardId = selectedDeck.cards[currentCardIndex].id;
    setLearnedCards((prev) => ({ ...prev, [cardId]: isRemembered }));
    setRevealed(false);
    setCurrentCardIndex((i) => i + 1);
  };

  if (selectedDeck) {
    const total = selectedDeck.cards.length;
    const card = selectedDeck.cards[currentCardIndex];
    const pct = Math.round((Math.min(currentCardIndex, total) / total) * 100);

    if (!card) {
      const remembered = selectedDeck.cards.filter((c) => learnedCards[c.id]).length;
      return (
        <div className="mx-auto max-w-lg py-6">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-jade-600 text-white">
              <Check className="h-8 w-8 stroke-[3px]" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-ink">Xong bộ thẻ rồi!</h2>
            <p className="mt-1 text-gray-500">Bạn nhớ {remembered}/{total} từ trong bộ “{selectedDeck.title}”.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button onClick={() => openDeck(selectedDeck)} className="rounded-2xl border-2 border-gray-200 py-3 font-bold text-ink hover:bg-gray-50">
                Học lại
              </button>
              <button onClick={() => setSelectedDeck(null)} className="rounded-2xl bg-brand-600 py-3 font-bold text-white hover:bg-brand-700">
                Chọn bộ khác
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-lg space-y-5 pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedDeck(null)}
            aria-label="Thoát"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-ink hover:bg-gray-50"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-200">
            <div className="h-full rounded-full bg-jade-600 transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-sm font-bold text-gray-500">{currentCardIndex + 1}/{total}</span>
        </div>

        <p className="text-sm font-semibold text-gray-500">{selectedDeck.title}</p>

        <div className="flex flex-col items-center gap-3 rounded-3xl border border-gray-200 bg-white px-6 pb-6 pt-8 shadow-[0_8px_24px_rgba(28,35,51,0.06)]">
          <span className={cn('text-xl font-medium text-gray-500 transition-opacity', revealed ? 'opacity-100' : 'opacity-0')}>
            {card.pinyin}
          </span>
          <span className="font-serif text-7xl font-bold leading-tight text-ink sm:text-8xl">{card.hanzi}</span>
          <button
            onClick={() => speak(card.hanzi)}
            className="flex items-center gap-2 rounded-full bg-jade-50 px-4 py-2 text-sm font-bold text-jade-700 hover:bg-jade-100"
          >
            <Volume2 className="h-4 w-4" /> Nghe đọc
          </button>
          <div className="my-2 h-px w-full bg-gray-200" />
          {revealed ? (
            <div className="w-full space-y-3">
              <p className="text-center text-2xl font-extrabold text-ink">{card.meaning}</p>
              {card.example && (
                <button
                  onClick={() => speak(card.example)}
                  className="w-full rounded-2xl bg-gray-50 px-4 py-3 text-left"
                >
                  <span className="block text-xs font-semibold text-gray-500">Câu ví dụ · chạm để nghe</span>
                  <span className="mt-1 block font-serif text-xl font-semibold text-ink">{card.example}</span>
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={() => setRevealed(true)}
              className="w-full rounded-2xl border-2 border-dashed border-gray-200 py-4 text-[15px] font-semibold text-gray-500 hover:bg-gray-50"
            >
              Chạm để xem nghĩa
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => markCard(false)}
            className="rounded-2xl border-2 border-gray-200 bg-white py-4 text-base font-bold text-ink transition-transform active:scale-95"
          >
            Chưa nhớ
          </button>
          <button
            onClick={() => markCard(true)}
            className="rounded-2xl bg-brand-600 py-4 text-base font-bold text-white transition-transform hover:bg-brand-700 active:scale-95"
          >
            Đã nhớ
          </button>
        </div>
        <p className="text-center text-sm text-gray-500">Từ “Chưa nhớ” nên ôn lại vào ngày mai.</p>
      </div>
    );
  }

  const levelDecks = flashcardDecks.filter((d) => d.level === level);
  const levelCards = levelDecks.reduce((n, d) => n + d.cards.length, 0);
  const levelLearned = levelDecks.reduce((n, d) => n + d.cards.filter((c) => learnedCards[c.id]).length, 0);
  const nextDeck = levelDecks.find((d) => d.cards.some((c) => !learnedCards[c.id]));

  return (
    <div className="mx-auto max-w-2xl space-y-5 pb-8">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Flashcard</h1>
        <p className="mt-1 text-[15px] text-gray-500">Từ vựng theo danh sách TOCFL, mỗi bộ 20 từ. Nhìn chữ, đoán nghĩa, rồi chạm để kiểm tra.</p>
      </header>

      <div className="flex gap-2">
        {FLASHCARD_LEVELS.map((lv) => (
          <button
            key={lv}
            onClick={() => setLevel(lv)}
            className={cn(
              'flex-1 rounded-2xl border px-3 py-2.5 text-sm font-bold transition-colors',
              lv === level ? 'border-ink bg-ink text-white' : 'border-gray-200 bg-white text-ink hover:border-gray-300'
            )}
          >
            {lv}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4 rounded-3xl bg-ink p-5 text-white">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-white/70">Từ vựng {level} đã nhớ</p>
          <p className="mt-1 text-2xl font-extrabold">{levelLearned}<span className="text-base font-semibold text-white/60"> / {levelCards} từ</span></p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
            <div className="h-full rounded-full bg-jade-500" style={{ width: `${levelCards ? Math.round((levelLearned / levelCards) * 100) : 0}%` }} />
          </div>
        </div>
        {nextDeck && (
          <button
            onClick={() => openDeck(nextDeck)}
            className="shrink-0 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-bold text-white hover:bg-brand-700"
          >
            Học tiếp
          </button>
        )}
      </div>

      <div className="space-y-3">
        {levelDecks.map((deck) => {
          const totalCards = deck.cards.length;
          const learnedCount = deck.cards.filter((c) => learnedCards[c.id]).length;
          const progress = Math.round((learnedCount / totalCards) * 100) || 0;

          return (
            <button
              key={deck.id}
              onClick={() => openDeck(deck)}
              className="group flex w-full items-center gap-4 rounded-3xl border border-gray-200 bg-white p-4 text-left transition-shadow hover:shadow-sm"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-100 font-serif text-2xl font-bold text-ink">
                {deck.cards[0]?.hanzi?.charAt(0) || <Layers className="h-6 w-6" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base font-bold text-ink">{deck.title}</span>
                <span className="block truncate text-sm text-gray-500">{deck.description} · {totalCards} thẻ</span>
                <span className="mt-2 flex items-center gap-3">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <span className="block h-full rounded-full bg-jade-600" style={{ width: `${progress}%` }} />
                  </span>
                  <span className="min-w-[2.5rem] text-right text-xs font-bold text-gray-500">{progress}%</span>
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-ink" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
