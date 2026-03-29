import { useState, useEffect } from 'react';
import { FaChartBar, FaHistory, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { getUserBookings } from '../firebase/firestore';

const HistoryAnalytics = () => {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!currentUser) return;
      try {
        const data = await getUserBookings(currentUser.uid);
        setBookings(data);
      } catch (err) {
        console.error('Firestore fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [currentUser]);

  const completed = bookings.filter(b => b.status === 'completed').length;
  const carpoolCount = bookings.filter(b => b.isCarpool).length;
  const carpoolPct = bookings.length ? Math.round((carpoolCount / bookings.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <FaHistory className="text-secondary" /> Ride History & Analytics
          </h1>
          <p className="text-slate-500 mt-1 font-medium text-lg">Your live commute data — powered by Firebase.</p>
        </div>
        <span className="text-xs font-bold bg-green-100 text-green-700 px-4 py-2 rounded-full uppercase tracking-widest">
          🔥 Live from Firestore
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Col: Analytics */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-primary text-white p-8 rounded-3xl shadow-xl border border-primary-light">
            <h3 className="font-extrabold text-xl mb-6 flex items-center gap-2">
              <FaChartBar className="text-secondary" /> Live Insights
            </h3>
            <div className="space-y-6">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                <p className="text-sm font-bold uppercase tracking-widest text-secondary">Total Rides</p>
                <p className="text-4xl font-extrabold mt-1">{loading ? '–' : bookings.length}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                <p className="text-sm font-bold uppercase tracking-widest text-green-400">Completed</p>
                <p className="text-4xl font-extrabold mt-1">{loading ? '–' : completed}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-300">Carpool Rate</p>
                <p className="text-4xl font-extrabold mt-1">{loading ? '–' : `${carpoolPct}%`}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Trip Ledger */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 bg-slate-50 border-b border-slate-100">
              <h2 className="text-xl font-extrabold tracking-tight">Trip Ledger</h2>
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center gap-4 text-slate-400">
                <FaSpinner className="animate-spin text-3xl text-primary" />
                <p className="font-bold">Loading from Firebase...</p>
              </div>
            ) : bookings.length === 0 ? (
              <div className="py-20 text-center text-slate-400">
                <FaHistory className="text-5xl mx-auto mb-4 opacity-30" />
                <p className="font-bold text-lg">No rides yet</p>
                <p className="text-sm mt-1">Book your first ride to see history here.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {bookings.map((booking, i) => (
                  <div key={booking.id} className="p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-slate-50 transition-colors">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-extrabold text-primary">#{String(i + 1).padStart(3, '0')}</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{booking.date}</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{booking.time}</span>
                      </div>
                      <p className="font-bold text-slate-800 text-lg">{booking.pickup} → {booking.office}</p>
                      <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">
                        {booking.vehicleMode === 'bus' ? '🚌 Premium Bus' : '🚕 Smart AI Cab'} · {booking.seatPreference} seat
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {booking.isCarpool && (
                        <span className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-lg">Carpool</span>
                      )}
                      <span className={`flex items-center gap-1 text-sm font-bold px-3 py-1 rounded-lg ${
                        booking.status === 'completed' ? 'text-green-600 bg-green-50' :
                        booking.status === 'confirmed' ? 'text-blue-600 bg-blue-50' :
                        'text-red-500 bg-red-50'
                      }`}>
                        {booking.status === 'completed' ? <><FaCheckCircle /> Completed</> :
                         booking.status === 'confirmed' ? <><FaCheckCircle /> Confirmed</> :
                         <><FaExclamationCircle /> {booking.status}</>}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryAnalytics;
