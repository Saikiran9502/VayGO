// Firestore service functions for VayGo
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore';
import { db } from './config';

// ─── BOOKINGS ───────────────────────────────────────────────────────────────

/** Create a new ride booking */
export const createBooking = async (userId, bookingData) => {
  const ref = await addDoc(collection(db, 'bookings'), {
    userId,
    ...bookingData,
    status: 'confirmed',
    createdAt: serverTimestamp()
  });
  return ref.id;
};

/** Get all bookings for a specific user */
export const getUserBookings = async (userId) => {
  const q = query(
    collection(db, 'bookings'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

/** Get all bookings (Admin only) */
export const getAllBookings = async () => {
  const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

/** Update a booking status */
export const updateBookingStatus = async (bookingId, status) => {
  await updateDoc(doc(db, 'bookings', bookingId), { status, updatedAt: serverTimestamp() });
};

/** Cancel (delete) a booking */
export const cancelBooking = async (bookingId) => {
  await deleteDoc(doc(db, 'bookings', bookingId));
};

/** Real-time listener for user bookings */
export const subscribeToUserBookings = (userId, callback) => {
  const q = query(
    collection(db, 'bookings'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const bookings = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    callback(bookings);
  });
};

// ─── USERS ───────────────────────────────────────────────────────────────────

/** Get user profile from Firestore */
export const getUserProfile = async (userId) => {
  const docSnap = await getDoc(doc(db, 'users', userId));
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

/** Update user profile */
export const updateUserProfile = async (userId, data) => {
  await updateDoc(doc(db, 'users', userId), { ...data, updatedAt: serverTimestamp() });
};

/** Get all users (Admin only) */
export const getAllUsers = async () => {
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

// ─── LOST & FOUND ─────────────────────────────────────────────────────────────

/** Report a lost item */
export const reportLostItem = async (userId, itemData) => {
  const ref = await addDoc(collection(db, 'lostItems'), {
    userId,
    ...itemData,
    status: 'reported',
    createdAt: serverTimestamp()
  });
  return ref.id;
};

/** Get all lost items */
export const getLostItems = async () => {
  const q = query(collection(db, 'lostItems'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

// ─── ROUTES (Admin) ──────────────────────────────────────────────────────────

/** Get all routes */
export const getAllRoutes = async () => {
  const snapshot = await getDocs(collection(db, 'routes'));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

/** Add a new route */
export const addRoute = async (routeData) => {
  const ref = await addDoc(collection(db, 'routes'), {
    ...routeData,
    createdAt: serverTimestamp()
  });
  return ref.id;
};
