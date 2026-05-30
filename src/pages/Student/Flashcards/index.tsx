import React, { useState, useEffect } from 'react';
import { Layers, ChevronLeft, Check, X, RotateCcw } from 'lucide-react';
import { mockFlashcardDecks, FlashcardDeck, FlashcardItem } from '../../../data/flashcards';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Flashcards() {
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeck | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [learnedCards, setLearnedCards] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('flashcards_progress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('flashcards_progress', JSON.stringify(learnedCards));
  }, [learnedCards]);

  const handleDeckSelect = (deck: FlashcardDeck) => {
    setSelectedDeck(deck);
    setCurrentCardIndex(0);
    setIsFlipped(false);
  };

  const handleBack = () => {
    setSelectedDeck(null);
  };

  const markCard = (isRemembered: boolean) => {
    if (!selectedDeck) return;
    const cardId = selectedDeck.cards[currentCardIndex].id;
    setLearnedCards(prev => ({ ...prev, [cardId]: isRemembered }));
    
    // next card
    if (currentCardIndex < selectedDeck.cards.length - 1) {
      setIsFlipped(false);
      setCurrentCardIndex(prev => prev + 1);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  if (selectedDeck) {
    const card = selectedDeck.cards[currentCardIndex];
    if (!card) {
       return (
         <div className="mx-auto max-w-2xl px-4 py-8">
            <button onClick={handleBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6">
              <ChevronLeft className="w-5 h-5" /> Trở danh sách
            </button>
            <div className="bg-white rounded-[2rem] p-8 text-center shadow-sm">
                <Check className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-black text-gray-900 mb-2">Đã học xong!</h2>
                <p className="text-gray-500 font-medium">Bạn đã hoàn thành bộ flashcard này.</p>
                <button onClick={handleBack} className="mt-6 px-6 py-3 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-200">
                    Trở về danh sách
                </button>
            </div>
         </div>
       );
    }

    return (
      <div className="mx-auto max-w-2xl px-4 py-6 md:py-8 space-y-6">
        <button onClick={handleBack} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold text-sm">
          <ChevronLeft className="w-5 h-5" /> Thoát
        </button>

        <div className="flex justify-between items-center text-sm font-bold text-gray-500 px-2">
           <span>{selectedDeck.title}</span>
           <span>{currentCardIndex + 1} / {selectedDeck.cards.length}</span>
        </div>

        <div className="relative h-[24rem] w-full perspective-1000" onClick={handleFlip}>
           <motion.div 
             className="w-full h-full relative preserve-3d cursor-pointer"
             animate={{ rotateY: isFlipped ? 180 : 0 }}
             transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
           >
             {/* Front */}
             <div className="absolute w-full h-full backface-hidden bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                 <h2 className="text-6xl font-black text-gray-900 drop-shadow-sm">{card.hanzi}</h2>
                 <p className="mt-6 text-gray-400 text-sm font-bold tracking-widest uppercase">Chạm để lật</p>
             </div>
             {/* Back */}
             <div className="absolute w-full h-full backface-hidden bg-white p-8 rounded-[2rem] border border-green-100 shadow-sm flex flex-col items-center justify-center rotate-y-180">
                 <p className="text-2xl font-mono font-bold text-green-600">{card.pinyin}</p>
                 <p className="mt-4 text-xl font-bold text-gray-700 text-center">{card.meaning}</p>
                 <div className="mt-8 border-t border-gray-100 w-full pt-4">
                     <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Ví dụ</p>
                     <p className="text-gray-800 font-bold">{card.example}</p>
                 </div>
             </div>
           </motion.div>
        </div>

        {isFlipped && (
          <div className="flex gap-4 max-w-[400px] mx-auto pt-6">
            <button 
              onClick={(e) => { e.stopPropagation(); markCard(false); }}
              className="flex-1 py-4 bg-red-50 text-red-600 rounded-2xl font-black flex items-center justify-center gap-2 border border-red-100 active:scale-95 transition-transform"
            >
              <X className="w-5 h-5 stroke-[3]" /> Chưa nhớ
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); markCard(true); }}
              className="flex-1 py-4 bg-green-500 text-white rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg shadow-green-200 active:scale-95 transition-transform"
            >
              <Check className="w-5 h-5 stroke-[3]" /> Đã nhớ
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-20">
      <header className="px-4 py-4 md:py-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
          <Layers className="text-green-600" /> Flashcards
        </h1>
        <p className="text-sm text-gray-500 mt-2">Học từ vựng qua flashcard thông minh.</p>
      </header>

      <div className="px-4 space-y-4">
        {mockFlashcardDecks.map((deck) => {
          const totalCards = deck.cards.length;
          const learnedCount = deck.cards.filter(c => learnedCards[c.id]).length;
          const progress = Math.round((learnedCount / totalCards) * 100) || 0;

          return (
            <div 
              key={deck.id} 
              onClick={() => handleDeckSelect(deck)}
              className="bg-white rounded-[2rem] border border-gray-100 p-5 shadow-sm overflow-hidden flex items-center gap-4 cursor-pointer hover:border-green-200 transition-colors group"
            >
              <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center font-bold shrink-0">
                 <Layers className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-lg text-gray-900 truncate group-hover:text-green-600 transition-colors">{deck.title}</h3>
                <p className="text-sm text-gray-500 truncate mt-0.5">{deck.description}</p>
                
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="text-xs font-bold text-gray-400 min-w-[30px] text-right">{progress}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
