import { db } from '../lib/firebase';
import { collection, doc, getDocs, addDoc, updateDoc, deleteDoc, query, where, Timestamp, documentId } from 'firebase/firestore';
import { TocflQuestion, TocflQuestionBand, TocflQuestionLevel } from '../types/tocfl-dynamic';

const COLLECTION = 'tocflQuestions';

export const tocflQuestionService = {
  async getAllQuestions(): Promise<TocflQuestion[]> {
    const snapshot = await getDocs(collection(db, COLLECTION));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TocflQuestion));
  },

  async getActiveQuestions(band: TocflQuestionBand, level: TocflQuestionLevel): Promise<TocflQuestion[]> {
    const q = query(
      collection(db, COLLECTION),
      where('isActive', '==', true),
      where('band', '==', band),
      where('level', '==', level)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TocflQuestion));
  },

  async getQuestionsByIds(ids: string[]): Promise<TocflQuestion[]> {
      if (!ids || ids.length === 0) return [];

      // Câu soạn sẵn trong code (id bắt đầu bằng "hd-") không nằm trong Firestore.
      const localIds = ids.filter(id => id.startsWith('hd-'));
      let localFound: TocflQuestion[] = [];
      if (localIds.length > 0) {
          const { hdTocflQuestions } = await import('../data/tocflBankHd');
          localFound = hdTocflQuestions.filter(q => q.id && localIds.includes(q.id));
          ids = ids.filter(id => !id.startsWith('hd-'));
          if (ids.length === 0) return localFound;
      }
      
      // Firestore `in` max 10 elements. We chunk it.
      const chunks = [];
      for(let i=0; i<ids.length; i+=10) {
          chunks.push(ids.slice(i, i+10));
      }

      let all: TocflQuestion[] = [];
      for(const chunk of chunks) {
          const q = query(collection(db, COLLECTION), where(documentId(), 'in', chunk));
          const snap = await getDocs(q);
          const chunkData = snap.docs.map(d => ({id: d.id, ...d.data()} as TocflQuestion));
          all = [...all, ...chunkData];
      }
      return [...localFound, ...all];
  },

  async addQuestion(question: Omit<TocflQuestion, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION), {
      ...question,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  },

  async updateQuestion(id: string, question: Partial<TocflQuestion>): Promise<void> {
    const docRef = doc(db, COLLECTION, id);
    await updateDoc(docRef, { ...question, updatedAt: Timestamp.now() });
  },

  async deleteQuestionHard(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION, id);
    await deleteDoc(docRef);
  },
  
  async deleteQuestionSoft(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION, id);
    await updateDoc(docRef, { isActive: false, updatedAt: Timestamp.now() });
  }
};
