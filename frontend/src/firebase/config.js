// Firebase Configuration for VayGo Smart Commute System
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCDKdl8pAAz3HN1S8mVJiu-E5zN2Dtc4ek",
  authDomain: "smart-company-travel-system.firebaseapp.com",
  projectId: "smart-company-travel-system",
  storageBucket: "smart-company-travel-system.firebasestorage.app",
  messagingSenderId: "578800877316",
  appId: "1:578800877316:web:378effb177126471e45a51",
  measurementId: "G-0G9SFPE3M1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

export default app;
