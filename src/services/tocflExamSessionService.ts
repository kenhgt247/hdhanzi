import { db } from '../lib/firebase';
import { collection, doc, addDoc, updateDoc, Timestamp, getDoc } from 'firebase/firestore';
import { TocflExamSession } from '../types/tocfl-dynamic';

const SESSIONS_COLLECTION = 'tocflExamSessions';

export const tocflExamSessionService = {
  async createSession(session: Omit<TocflExamSession, 'id' | 'startedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, SESSIONS_COLLECTION), {
      ...session,
      startedAt: Timestamp.now()
    });
    return docRef.id;
  },

  async updateSessionStatus(id: string, updates: {status: TocflExamSession['status'], submittedAt?: any}): Promise<void> {
    const docRef = doc(db, SESSIONS_COLLECTION, id);
    const data: any = { status: updates.status };
    if (updates.submittedAt) data.submittedAt = updates.submittedAt;
    await updateDoc(docRef, data);
  },

  async getSession(id: string): Promise<TocflExamSession | null> {
    const docRef = doc(db, SESSIONS_COLLECTION, id);
    const snap = await getDoc(docRef);
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as TocflExamSession;
  }
};
