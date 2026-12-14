import { Lesson, QuizQuestion } from '../types/lesson';
import { seededShuffle } from '../utils/tocflShuffle';
import { allLessons } from '../data/seedLessons';
import { lessonExtras } from '../data/lessonExtras';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';


// Bài nào có ít câu kiểm tra thì tự thêm câu ôn từ vựng của chính bài đó,
// để mỗi bài có khoảng 6 câu. Không sửa dữ liệu gốc trong Firestore.
const TARGET_QUIZ = 6;
const MAX_AUTO = 5;

function withPracticeQuiz(lesson: Lesson): Lesson {
  const quiz = Array.isArray(lesson.quiz) ? lesson.quiz : [];
  const vocab = (Array.isArray(lesson.vocabulary) ? lesson.vocabulary : []).filter(
    (v) => v && v.traditional?.trim() && v.vietnamese?.trim()
  );
  const uniqueMeanings = new Set(vocab.map((v) => v.vietnamese.trim().toLowerCase()));
  const need = Math.min(MAX_AUTO, TARGET_QUIZ - quiz.length);
  if (need <= 0 || vocab.length < 4 || uniqueMeanings.size < 4) return lesson;

  // Bỏ qua từ đã là đáp án của một câu sẵn có
  const tested = new Set(quiz.map((q) => String(q.correctAnswer || '').trim().toLowerCase()));
  const candidates = vocab.filter(
    (v) => !tested.has(v.traditional.trim().toLowerCase()) && !tested.has(v.vietnamese.trim().toLowerCase())
  );
  const extra: QuizQuestion[] = [];

  candidates.slice(0, need).forEach((v, i) => {
    const word = v.traditional.trim();
    const meaning = v.vietnamese.trim();
    const others = vocab.filter(
      (o) => o.traditional.trim() !== word && o.vietnamese.trim().toLowerCase() !== meaning.toLowerCase()
    );
    const seed = `${lesson.id}:${word}`;
    const picked = seededShuffle(others, seed).slice(0, 3);
    if (picked.length < 3) return;
    const askMeaning = i % 2 === 0;
    const pinyin = v.pinyin ? ` (${v.pinyin})` : '';
    if (askMeaning) {
      const options = seededShuffle([meaning, ...picked.map((o) => o.vietnamese.trim())], seed + ':m');
      extra.push({
        id: `auto_${lesson.id}_${i}`,
        type: 'multiple_choice',
        question: `「${word}」${pinyin} nghĩa là gì?`,
        options,
        correctAnswer: meaning,
        explanation: `${word}${pinyin}: ${meaning}.`,
      });
    } else {
      const options = seededShuffle([word, ...picked.map((o) => o.traditional.trim())], seed + ':w');
      extra.push({
        id: `auto_${lesson.id}_${i}`,
        type: 'multiple_choice',
        question: `Từ nào có nghĩa là “${meaning}”?`,
        options,
        correctAnswer: word,
        explanation: `${word}${pinyin}: ${meaning}.`,
      });
    }
  });

  if (extra.length === 0) return lesson;
  return { ...lesson, quiz: [...quiz, ...extra] };
}

// Các bài 61–90 đặt tên chặng kiểu "Stage 4: ...", nối tiếp 6 chặng đầu.
// Đổi thành "CHẶNG 7: ..." để lộ trình đánh số liền mạch.
function normalizeStage(lesson: Lesson): Lesson {
  const m = /^stage\s+(\d+)\s*:\s*(.*)$/i.exec(lesson.stage || '');
  if (!m) return lesson;
  return { ...lesson, stage: `CHẶNG ${Number(m[1]) + 3}: ${m[2].toLocaleUpperCase('vi')}` };
}

// Ghép thêm từ mới (kèm câu ví dụ) và phần ngữ pháp từ lessonExtras.
// Làm ở đây để vẫn có hiệu lực khi dữ liệu bài học lấy từ Firestore.
function withExtras(lesson: Lesson): Lesson {
  const extra = lessonExtras[lesson.day];
  if (!extra) return lesson;
  const vocab = Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [];
  const have = new Set(vocab.map((v) => (v?.traditional || '').trim()));
  const addVocab = extra.vocabulary.filter((v) => !have.has(v.traditional.trim()));
  const grammar = Array.isArray(lesson.grammar) ? lesson.grammar : [];
  const haveTitles = new Set(grammar.map((g) => (g?.title || '').trim()));
  const addGrammar = grammar.length === 0
    ? (extra.grammar || []).filter((g) => !haveTitles.has(g.title.trim()))
    : [];
  if (addVocab.length === 0 && addGrammar.length === 0) return lesson;
  return {
    ...lesson,
    vocabulary: [...vocab, ...addVocab],
    grammar: addGrammar.length ? [...grammar, ...addGrammar] : lesson.grammar,
  };
}

const sortAndEnrich = (lessons: Lesson[]): Lesson[] =>
  [...lessons].sort((a, b) => a.day - b.day).map((l) => withPracticeQuiz(withExtras(normalizeStage(l))));

const localLessons = sortAndEnrich(allLessons);

let cachedLessons: Lesson[] | null = null;
let fetchPromise: Promise<Lesson[]> | null = null;

export const fetchLessons = async (forceRefresh = false): Promise<Lesson[]> => {
  if (cachedLessons && !forceRefresh) return cachedLessons;
  
  // If a fetch is already in progress and we are not forcing a NEW refresh, return the existing promise
  if (fetchPromise && !forceRefresh) return fetchPromise;
  
  const performFetch = async (): Promise<Lesson[]> => {
    if (!db) {
      console.warn("Firebase not properly initialized or db is unavailable. Falling back to local lessons.");
      return localLessons;
    }
    
    try {
      const snapshot = await getDocs(collection(db, 'lessons'));
      const firestoreLessons = snapshot.docs.map(doc => {
        const data = doc.data() as any;
        // Auto-unwrap grammar if it's an object instead of an array
        if (data.grammar && typeof data.grammar === 'string') {
            try {
               data.grammar = JSON.parse(data.grammar);
            } catch(e) {}
        }
        
        if (data.grammar && typeof data.grammar === 'object' && !Array.isArray(data.grammar)) {
           const keys = Object.keys(data.grammar);
           for (const key of keys) {
              if (typeof data.grammar[key] === 'string') {
                 try { 
                   const parsed = JSON.parse(data.grammar[key]);
                   if (Array.isArray(parsed)) {
                      data.grammar[key] = parsed;
                   }
                 } catch(e) {}
              }
           }
           
           if (Array.isArray(data.grammar.grammar)) {
             data.grammar = data.grammar.grammar;
           } else {
             let found = false;
             for (const key of keys) {
               if (Array.isArray(data.grammar[key])) {
                 data.grammar = data.grammar[key];
                 found = true;
                 break;
               }
             }
             if (!found && !Array.isArray(data.grammar)) {
               // Wrap the lone object in an array as fallback
               data.grammar = Object.keys(data.grammar).length > 0 ? [data.grammar] : [];
             }
           }
        }
        return { id: doc.id, ...data } as Lesson;
      });
      
      // Merge with seed lessons
      const seedLessonsMap = new Map(allLessons.map(l => [l.id, l]));
      firestoreLessons.forEach(l => {
        const parent = seedLessonsMap.get(l.id);
        if (parent) {
          // Deep merge or fallback for missing fields like grammar
          const mergedLesson = { ...parent, ...l };
          if (!l.grammar || (Array.isArray(l.grammar) && l.grammar.length === 0) || (typeof l.grammar === 'object' && Object.keys(l.grammar).length === 0)) {
             if (parent.grammar && parent.grammar.length > 0) {
                mergedLesson.grammar = parent.grammar;
             }
          }
          seedLessonsMap.set(l.id, mergedLesson);
        } else {
          seedLessonsMap.set(l.id, l);
        }
      });
      
      const merged = sortAndEnrich(Array.from(seedLessonsMap.values()));
      cachedLessons = merged;
      return merged;
    } catch (error) {
      console.warn("Failed to fetch lessons from Firestore:", error);
      return localLessons;
    } finally {
      fetchPromise = null;
    }
  };

  fetchPromise = performFetch();
  return fetchPromise;
};

export const fetchLessonById = async (id: string, forceRefresh = false): Promise<Lesson | undefined> => {
  const lessons = await fetchLessons(forceRefresh);
  return lessons.find(lesson => lesson.id === id);
};

// Fallbacks for synchronous access (might not be updated immediately until fetch completes)
export const getLessons = (): Lesson[] => {
  return cachedLessons || localLessons;
};

export const getLessonById = (id: string): Lesson | undefined => {
  return (cachedLessons || localLessons).find(lesson => lesson.id === id);
};

export const getLessonsByStage = (stage: string): Lesson[] => {
  return (cachedLessons || localLessons).filter(lesson => lesson.stage === stage).sort((a, b) => a.day - b.day);
};

export const getStages = (): string[] => {
  const stages = new Set<string>();
  (cachedLessons || localLessons).forEach(lesson => stages.add(lesson.stage));
  return Array.from(stages);
};
