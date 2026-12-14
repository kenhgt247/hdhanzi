import { tocflVocabularies } from './vocabulary';

export interface FlashcardItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
}

export interface FlashcardDeck {
  id: string;
  level: string;
  title: string;
  description: string;
  cardsCount: number;
  cards: FlashcardItem[];
}

export const FLASHCARD_LEVELS = ['A1', 'A2', 'B1', 'B2'] as const;
export type FlashcardLevel = (typeof FLASHCARD_LEVELS)[number];

const DECK_SIZE = 20;

// Bộ thẻ được chia tự động từ danh sách từ vựng TOCFL, mỗi bộ 20 từ.
function buildDecks(): FlashcardDeck[] {
  const decks: FlashcardDeck[] = [];
  FLASHCARD_LEVELS.forEach((level) => {
    const seen = new Set<string>();
    const cards: FlashcardItem[] = [];
    tocflVocabularies
      .filter((v) => v.level === level && v.traditional?.trim() && v.vietnamese?.trim())
      .forEach((v) => {
        const id = `fc-${v.id}`;
        if (seen.has(id)) return;
        seen.add(id);
        cards.push({
          id,
          hanzi: v.traditional.trim(),
          pinyin: (v.pinyin || '').trim(),
          meaning: v.vietnamese.trim(),
          example: (v.exampleTraditional || '').trim(),
        });
      });
    for (let i = 0; i < cards.length; i += DECK_SIZE) {
      const chunk = cards.slice(i, i + DECK_SIZE);
      const n = i / DECK_SIZE + 1;
      decks.push({
        id: `deck_${level.toLowerCase()}_${n}`,
        level,
        title: `${level} · Bộ ${n}`,
        description: chunk.slice(0, 4).map((c) => c.hanzi).join(' · '),
        cardsCount: chunk.length,
        cards: chunk,
      });
    }
  });
  return decks;
}

export const flashcardDecks: FlashcardDeck[] = buildDecks();

// Tên cũ, giữ để các chỗ khác vẫn dùng được
export const mockFlashcardDecks = flashcardDecks;
