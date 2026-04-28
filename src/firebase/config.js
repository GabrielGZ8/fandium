// src/firebase/config.js
// ⚠️ Reemplaza estos valores con tu configuración real de Firebase
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyD_yKLKjb1Hng-o1lyU6Yw9-yoWEb7DVBU",
  authDomain: "fan-dium.firebaseapp.com",
  projectId: "fan-dium",
  storageBucket: "fan-dium.firebasestorage.app",
  messagingSenderId: "103395855167",
  appId: "1:103395855167:web:eb42ff4800f4e19a31218a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const rtdb = getDatabase(app);
export default app;
