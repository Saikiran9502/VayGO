/**
 * VayGo Firebase Seed Script
 * Run this ONCE to populate your Firestore database with demo data.
 * 
 * HOW TO RUN:
 *   node seed.js
 * 
 * You must have Node.js installed and run from the frontend directory.
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, setDoc, doc, serverTimestamp } from 'firebase/firestore';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCDKdl8pAAz3HN1S8mVJiu-E5zN2Dtc4ek",
  authDomain: "smart-company-travel-system.firebaseapp.com",
  projectId: "smart-company-travel-system",
  storageBucket: "smart-company-travel-system.firebasestorage.app",
  messagingSenderId: "578800877316",
  appId: "1:578800877316:web:378effb177126471e45a51"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const now = new Date();

// ─── DEMO USERS ──────────────────────────────────────────────────────────────
const demoUsers = [
  { email: 'employee@vaygo.com',  password: 'vaygo123', displayName: 'Priya Sharma',    role: 'employee' },
  { email: 'admin@vaygo.com',     password: 'vaygo123', displayName: 'Ravi Kumar',       role: 'admin'    },
  { email: 'driver@vaygo.com',    password: 'vaygo123', displayName: 'Suresh Reddy',     role: 'driver'   },
];

// ─── DEMO BOOKINGS ────────────────────────────────────────────────────────────
const demoBookings = [
  {
    pickup: 'Kukatpally Phase 1',
    office: 'Google Capgemini Link',
    vehicleMode: 'bus',
    date: '2024-04-01',
    time: '09:00',
    status: 'confirmed',
    isCarpool: true,
    seatPreference: 'window',
    userEmail: 'employee@vaygo.com',
  },
  {
    pickup: 'KPHB Colony',
    office: 'Microsoft Campus',
    vehicleMode: 'car',
    date: '2024-04-02',
    time: '08:30',
    status: 'confirmed',
    isCarpool: false,
    seatPreference: 'aisle',
    userEmail: 'employee@vaygo.com',
  },
  {
    pickup: 'Gachibowli',
    office: 'Amazon Dev Center',
    vehicleMode: 'bus',
    date: '2024-04-03',
    time: '09:00',
    status: 'completed',
    isCarpool: true,
    seatPreference: 'any',
    userEmail: 'employee@vaygo.com',
  },
];

// ─── DEMO ROUTES ─────────────────────────────────────────────────────────────
const demoRoutes = [
  {
    routeId: 'R-HYD-01',
    name: 'Kukatpally → Google Campus',
    stops: ['Kukatpally', 'KPHB', 'Miyapur', 'Financial District', 'Google Campus'],
    vehicleCount: 4,
    capacity: 40,
    status: 'Active',
    shift: '09:00 AM',
  },
  {
    routeId: 'R-HYD-02',
    name: 'Secunderabad → Microsoft',
    stops: ['Secunderabad', 'Begumpet', 'Ameerpet', 'HITEC City', 'Microsoft Campus'],
    vehicleCount: 2,
    capacity: 20,
    status: 'Active',
    shift: '08:30 AM',
  },
  {
    routeId: 'R-HYD-03',
    name: 'LB Nagar → Amazon',
    stops: ['LB Nagar', 'Dilsukhnagar', 'Uppal', 'Gachibowli', 'Amazon Dev Center'],
    vehicleCount: 3,
    capacity: 30,
    status: 'Pending Demand',
    shift: '09:30 AM',
  },
];

// ─── DEMO LOST ITEMS ──────────────────────────────────────────────────────────
const demoLostItems = [
  {
    itemName: 'Black Laptop Bag',
    description: 'Dell laptop bag with red stripe, left on seat near window',
    route: 'R-HYD-01',
    date: '2024-03-28',
    status: 'reported',
    userEmail: 'employee@vaygo.com',
    contact: 'priya@company.com',
  },
  {
    itemName: 'Airpods Pro Case',
    description: 'White AirPods Pro charging case with name sticker',
    route: 'R-HYD-02',
    date: '2024-03-27',
    status: 'found',
    userEmail: 'employee@vaygo.com',
    contact: 'employee@vaygo.com',
  },
];

// ─── SEED FUNCTION ────────────────────────────────────────────────────────────
async function seed() {
  console.log('\n🔥 Starting VayGo Firebase Seed...\n');

  // 1. Create demo users
  console.log('👤 Creating users in Firebase Auth + Firestore...');
  const userIds = {};
  for (const user of demoUsers) {
    try {
      const cred = await createUserWithEmailAndPassword(auth, user.email, user.password);
      const uid = cred.user.uid;
      userIds[user.email] = uid;
      await setDoc(doc(db, 'users', uid), {
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        createdAt: now,
        lastLogin: now,
      });
      console.log(`   ✅ Created: ${user.displayName} (${user.role}) — ${user.email}`);
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        console.log(`   ⚠️  Already exists: ${user.email} — skipping`);
      } else {
        console.error(`   ❌ Error for ${user.email}:`, err.message);
      }
    }
  }

  // 2. Seed bookings
  console.log('\n🚌 Seeding bookings...');
  const employeeId = userIds['employee@vaygo.com'];
  for (const booking of demoBookings) {
    await addDoc(collection(db, 'bookings'), {
      ...booking,
      userId: employeeId || 'demo-user',
      createdAt: now,
    });
    console.log(`   ✅ Booking: ${booking.pickup} → ${booking.office}`);
  }

  // 3. Seed routes
  console.log('\n🗺️  Seeding routes...');
  for (const route of demoRoutes) {
    await addDoc(collection(db, 'routes'), { ...route, createdAt: now });
    console.log(`   ✅ Route: ${route.name}`);
  }

  // 4. Seed lost items
  console.log('\n🔍 Seeding lost items...');
  for (const item of demoLostItems) {
    await addDoc(collection(db, 'lostItems'), {
      ...item,
      userId: employeeId || 'demo-user',
      createdAt: now,
    });
    console.log(`   ✅ Lost item: ${item.itemName}`);
  }

  console.log('\n✅ Seed complete! Check your Firebase Console:');
  console.log('   → Firestore: https://console.firebase.google.com/project/smart-company-travel-system/firestore');
  console.log('   → Auth:      https://console.firebase.google.com/project/smart-company-travel-system/authentication/users');
  console.log('\n📋 Demo Login Credentials:');
  console.log('   Employee:  employee@vaygo.com  /  vaygo123');
  console.log('   Admin:     admin@vaygo.com     /  vaygo123');
  console.log('   Driver:    driver@vaygo.com    /  vaygo123');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
