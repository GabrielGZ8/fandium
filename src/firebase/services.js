// src/firebase/services.js
import { db } from './config';
import {
  collection, doc, getDoc, getDocs, setDoc, updateDoc,
  addDoc, onSnapshot, query, orderBy, limit, where,
  serverTimestamp, increment
} from 'firebase/firestore';

// ── MATCH ────────────────────────────────────────────────
export const subscribeToMatch = (matchId, callback) => {
  return onSnapshot(doc(db, 'matches', matchId), snap => {
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  });
};

export const getActiveMatch = async () => {
  const q = query(collection(db, 'matches'), where('status', '==', 'live'), limit(1));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
};

// ── FANSCORE ─────────────────────────────────────────────
export const subscribeToFanScore = (matchId, callback) => {
  return onSnapshot(doc(db, 'matches', matchId, 'fanscore', 'current'), snap => {
    callback(snap.exists() ? snap.data() : { overall: 0, sections: {} });
  });
};

// ── USER ─────────────────────────────────────────────────
export const getUserProfile = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const updateUserProfile = async (uid, data) => {
  await setDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() }, { merge: true });
};

export const subscribeToUser = (uid, callback) => {
  return onSnapshot(doc(db, 'users', uid), snap => {
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  });
};

// ── ORDERS ───────────────────────────────────────────────
export const createOrder = async (uid, orderData) => {
  const ref = await addDoc(collection(db, 'users', uid, 'orders'), {
    ...orderData,
    status: 'pending',
    createdAt: serverTimestamp()
  });
  return ref.id;
};

export const subscribeToOrders = (uid, callback) => {
  const q = query(
    collection(db, 'users', uid, 'orders'),
    orderBy('createdAt', 'desc'),
    limit(10)
  );
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
};

// ── MENU ─────────────────────────────────────────────────
export const getMenu = async () => {
  const snap = await getDocs(collection(db, 'menu'));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// ── CHALLENGES ───────────────────────────────────────────
export const subscribeToActiveChallenges = (matchId, callback) => {
  const q = query(
    collection(db, 'matches', matchId, 'challenges'),
    where('active', '==', true)
  );
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
};

export const submitChallengeResponse = async (matchId, challengeId, uid, score) => {
  await addDoc(collection(db, 'matches', matchId, 'challenges', challengeId, 'responses'), {
    uid, score, respondedAt: serverTimestamp()
  });
  await updateDoc(doc(db, 'users', uid), { fanPoints: increment(score) });
};

// ── LEADERBOARD ──────────────────────────────────────────
export const getLeaderboard = async (limit_ = 10) => {
  const q = query(collection(db, 'users'), orderBy('fanPoints', 'desc'), limit(limit_));
  const snap = await getDocs(q);
  return snap.docs.map((d, i) => ({ rank: i + 1, id: d.id, ...d.data() }));
};

// ── HEATMAP ──────────────────────────────────────────────
export const subscribeToHeatmap = (matchId, callback) => {
  return onSnapshot(doc(db, 'matches', matchId, 'analytics', 'heatmap'), snap => {
    callback(snap.exists() ? snap.data() : {});
  });
};

// ── SEED DATA (dev helper) ────────────────────────────────
export const seedMatch = async () => {
  await setDoc(doc(db, 'matches', 'demo-match'), {
    status: 'live',
    minute: 78,
    homeTeam: 'LOCAL',
    awayTeam: 'VISITANTE',
    homeScore: 2,
    awayScore: 1,
    stadium: 'Estadio Azteca',
    date: serverTimestamp()
  });
  await setDoc(doc(db, 'matches', 'demo-match', 'fanscore', 'current'), {
    overall: 87,
    label: 'MAX INTENSITY',
    peak: 14,
    sections: { A: 92, B: 78, C: 85, D: 65, E: 70, 'Sec.104': 108 },
    topSection: 'Sec. 104',
    topDb: 108
  });
  console.log('✅ Seed data created');
};
