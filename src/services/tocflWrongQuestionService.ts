import { db } from '../lib/firebase';
import { collection, getDocs, getDoc, setDoc, doc, query, Timestamp, updateDoc } from 'firebase/firestore';
import { TocflWrongQuestion, TocflQuestion } from '../types/tocfl-dynamic';

export const tocflWrongQuestionService = {
  async addWrongQuestionsToNotebook(userId: string, wrongQuestionsData: TocflQuestion[]): Promise<void> {
    if (!wrongQuestionsData.length) return;

    // Use a subcollection standard /users/{userId}/tocflWrongQuestions
    const basePath = `users/${userId}/tocflWrongQuestions`;

    for (const q of wrongQuestionsData) {
      if (!q.id) continue;
      const ref = doc(db, basePath, q.id); // Use questionId as document ID for dedup
      const snap = await getDoc(ref);
      
      if (snap.exists()) {
         // Existing
         const existing = snap.data() as TocflWrongQuestion;
         await updateDoc(ref, {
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
    const ref = doc(db, basePath, questionId);
    await updateDoc(ref, {
        mastered: true
    }).catch(e => console.error("Error updating mastered status", e));
  }
};
