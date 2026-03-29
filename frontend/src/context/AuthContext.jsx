import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext();
const googleProvider = new GoogleAuthProvider();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Email / Password Login ──────────────────────────────────────────────
  const login = async (email, password, role = 'employee') => {
    setError(null);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await _syncUserDoc(cred.user, role);
      return cred;
    } catch (err) {
      setError(getFirebaseError(err.code));
      throw err;
    }
  };

  // ── Google Sign-In / Sign-Up ────────────────────────────────────────────
  const loginWithGoogle = async (role = 'employee') => {
    setError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await _syncUserDoc(cred.user, role);
      return cred;
    } catch (err) {
      setError(getFirebaseError(err.code));
      throw err;
    }
  };

  // ── Email / Password Register ───────────────────────────────────────────
  const register = async (email, password, displayName, role = 'employee') => {
    setError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName });
      await _syncUserDoc(cred.user, role, displayName);
      return cred;
    } catch (err) {
      setError(getFirebaseError(err.code));
      throw err;
    }
  };

  // ── Logout ──────────────────────────────────────────────────────────────
  const logout = async () => {
    setError(null);
    await signOut(auth);
    setCurrentUser(null);
    setUserRole(null);
  };

  // ── Shared: create/update user doc in Firestore ─────────────────────────
  const _syncUserDoc = async (user, role, displayName) => {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      // User already exists → keep existing role, just update lastLogin
      const existingRole = snap.data().role || role;
      setUserRole(existingRole);
      await setDoc(ref, { lastLogin: serverTimestamp() }, { merge: true });
    } else {
      // New user → write full profile
      const name = displayName || user.displayName || user.email.split('@')[0];
      await setDoc(ref, {
        email: user.email,
        displayName: name,
        photoURL: user.photoURL || null,
        role,
        provider: user.providerData[0]?.providerId || 'password',
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
      });
      setUserRole(role);
    }
  };

  // ── Auth state listener ─────────────────────────────────────────────────
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const snap = await getDoc(doc(db, 'users', user.uid));
          const role = snap.exists() ? snap.data().role : 'employee';
          setUserRole(role);
          setCurrentUser({ ...user, role });
        } catch {
          setCurrentUser(user);
          setUserRole('employee');
        }
      } else {
        setCurrentUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // ── Human-readable Firebase errors ─────────────────────────────────────
  const getFirebaseError = (code) => {
    const map = {
      'auth/user-not-found':        'No account found with this email.',
      'auth/wrong-password':        'Incorrect password. Please try again.',
      'auth/invalid-email':         'Please enter a valid email address.',
      'auth/too-many-requests':     'Too many failed attempts. Try again later.',
      'auth/email-already-in-use':  'An account already exists with this email.',
      'auth/weak-password':         'Password must be at least 6 characters.',
      'auth/network-request-failed':'Network error. Check your connection.',
      'auth/invalid-credential':    'Invalid email or password.',
      'auth/operation-not-allowed': 'This sign-in method is not enabled. Enable it in the Firebase Console.',
      'auth/popup-closed-by-user':  'Google sign-in was cancelled.',
    };
    return map[code] || 'An error occurred. Please try again.';
  };

  const value = { currentUser, userRole, error, login, loginWithGoogle, logout, register, setError };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
