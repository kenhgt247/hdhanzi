import { db } from '../lib/firebase';
import { collection, getDocs, getDoc, doc, addDoc, query, where, Timestamp, orderBy } from 'firebase/firestore';
import { TocflExamResult } from '../types/tocfl-dynamic';

const RESULTS_COLLECTION = 'tocflExamResults';

export const tocflResultService = {
  async saveResult(result: Omit<TocflExamResult, 'id' | 'createdAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, RESULTS_COLLECTION), {
      ...result,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  },

  async getResultById(id: string): Promise<TocflExamResult | null> {
      const docRef = doc(db, RESULTS_COLLECTION, id);
      const snapshot = await getDoc(docRef);
      if (!snapshot.exists()) return null;
      return { id: snapshot.id, ...snapshot.data() } as TocflExamResult;
  },

  async getResultsByUser(userId: string): Promise<TocflExamResult[]> {
    const q = query(
      collection(db, RESULTS_COLLECTION),
      where('userId', '==', userId)
      // orderBy requires index so we skip it or sort locally
    );
    const snapshot = await getDocs(q);
    const results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TocflExamResult));
    // Sort descending by date locally
    results.sort((a, b) => {
       const tx = a.createdAt?.seconds || 0;
       const ty = b.createdAt?.seconds || 0;
       return ty - tx;
    });
    return results;
  }
};
