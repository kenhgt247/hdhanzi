import { db } from '../lib/firebase';
import { collection, getDocs, addDoc, query, where, Timestamp, orderBy } from 'firebase/firestore';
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
      // Direct doc get is faster, but since function pattern here is standard query
      const snapshot = await getDocs(query(collection(db, RESULTS_COLLECTION), where('__name__', '==', id)));
      if (snapshot.empty) return null;
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as TocflExamResult;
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
