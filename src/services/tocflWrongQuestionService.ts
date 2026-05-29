import { db } from '../lib/firebase';
import { collection, getDocs, setDoc, doc, query, where, Timestamp, updateDoc } from 'firebase/firestore';
import { TocflWrongQuestion, TocflQuestion } from '../types/tocfl-dynamic';

export const tocflWrongQuestionService = {
  async addWrongQuestionsToNotebook(userId: string, wrongQuestionsData: TocflQuestion[]): Promise<void> {
    if (!wrongQuestionsData.length) return;

    // Use a subcollection standard /users/{userId}/tocflWrongQuestions
    const basePath = `users/${userId}/tocflWrongQuestions`;

    for (const q of wrongQuestionsData) {
      if (!q.id) continue;
      const ref = doc(db, basePath, q.id); // Use questionId as document ID for dedup

      // Attempt to check if exists to increment wrongCount
      // Simplest way is to set with merge
      // But we need to know current count. So we get it first.
      
      const snap = await getDocs(query(collection(db, basePath), where('questionId', '==', q.id)));
      
      if (!snap.empty) {
         // Existing
         const existing = snap.docs[0].data() as TocflWrongQuestion;
         await updateDoc(doc(db, basePath, snap.docs[0].id), {
            wrongCount: existing.wrongCount + 1,
            lastWrongAt: Timestamp.now(),
            mastered: false, // reset if they got it wrong again
            questionData: q // Update cached data if changed
         });
      } else {
         // New entry
         const newbie: Omit<TocflWrongQuestion, 'id'> = {
            userId,
            questionId: q.id,
            questionData: q,
            wrongCount: 1,
            lastWrongAt: Timestamp.now(),
            mastered: false,
            createdAt: Timestamp.now()
         };
         await setDoc(doc(db, basePath, q.id), newbie);
      }
    }
  },

  async getWrongQuestionsByUser(userId: string): Promise<TocflWrongQuestion[]> {
    const basePath = `users/${userId}/tocflWrongQuestions`;
    const q = query(collection(db, basePath));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(d => ({id: d.id, ...d.data()} as TocflWrongQuestion))
             .sort((a,b) => (b.lastWrongAt?.seconds||0) - (a.lastWrongAt?.seconds||0));
  },

  async markWrongQuestionAsMastered(userId: string, questionId: string): Promise<void> {
    const basePath = `users/${userId}/tocflWrongQuestions`;
    const snap = await getDocs(query(collection(db, basePath), where('questionId', '==', questionId)));
    if(!snap.empty){
        await updateDoc(doc(db, basePath, snap.docs[0].id), {
            mastered: true
        });
    }
  }
};
