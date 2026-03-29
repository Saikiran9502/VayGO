import { Link } from 'react-router-dom';
import { FaCheckCircle, FaMapMarkerAlt, FaCalendarAlt, FaClock, FaQrcode, FaMoon, FaStar, FaRobot, FaUserCircle, FaSpinner } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import MapComponent from '../components/MapComponent';
import { getUserBookings } from '../firebase/firestore';

const Dashboard = () => {
  const { currentUser, userRole } = useAuth();
  const [autoBook, setAutoBook] = useState(true);
  const [showRating, setShowRating] = useState(true);
  const [nextTrip, setNextTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNextTrip = async () => {
      if (!currentUser) return;
      try {
        const bookings = await getUserBookings(currentUser.uid);
        if (bookings.length > 0) {
          setNextTrip(bookings[0]);
        }
      } catch (err) {
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNextTrip();
  }, [currentUser]);

  // Map coordinates (Mocked based on common Hyderabad points)
  const mapCenter = [17.4447, 78.3483]; // Financial District
  const markers = [
    { position: [17.4447, 78.3483], type: 'office', label: 'Google Campus', sublabel: 'Destination' },
    { position: [17.4837, 78.3483], type: 'pickup', label: 'Your Pickup', sublabel: 'Kukatpally' }
  ];
  const polyline = [ [17.4837, 78.3483], [17.4447, 78.3483] ];

  return (
    <div className="space-y-6 lg:space-y-8 pb-12 px-4 lg:px-0 transition-opacity duration-700 animate-in fade-in slide-in-from-bottom-5">
      
      {/* Night Safety Monitoring Banner */}
      <div className="bg-slate-900 text-white p-5 rounded-[2rem] flex flex-col md:flex-row items-center justify-between shadow-2xl border border-slate-700 space-y-4 md:space-y-0 relative overflow-hidden transition-all hover:border-slate-600">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
            <FaMoon className="text-secondary text-xl" />
          </div>
          <div>
            <h4 className="font-bold tracking-tight text-lg">Night Safety Monitoring Active</h4>
            <p className="text-xs text-slate-400 max-w-sm">Command Center is actively monitoring your 09:30 PM drop-off tonight.</p>
          </div>
        </div>
        <button className="w-full md:w-auto text-xs font-bold uppercase tracking-widest bg-white/10 px-6 py-3 text-white border border-white/20 rounded-2xl hover:bg-white/20 transition-all hover:scale-105 active:scale-95">
          Share Live Tracking Link
        </button>
      </div>

      {/* Header & Quick Profile */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden transition-all hover:shadow-md">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-50 rounded-full blur-2xl"></div>
        <div className="flex items-center gap-6 relative z-10">
          {currentUser?.photoURL ? (
            <img src={currentUser.photoURL} className="w-20 h-20 rounded-[1.5rem] border-4 border-slate-50 shadow-md object-cover" alt="Profile" />
          ) : (
            <div className="w-20 h-20 bg-slate-100 rounded-[1.5rem] flex items-center justify-center text-primary text-4xl border-4 border-slate-50 shadow-md"><FaUserCircle /></div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">Hi, {currentUser?.displayName?.split(' ')[0] || 'Member'}</h1>
              <span className="text-[10px] font-extrabold bg-primary text-secondary px-2 py-0.5 rounded-md uppercase tracking-widest mt-1 hidden sm:inline-block">{userRole || 'Employee'}</span>
            </div>
            <p className="text-slate-500 mt-1 font-medium text-lg leading-snug">Vaygo Smart Commute Gateway</p>
          </div>
        </div>
        
        <Link 
          to="/book" 
          className="w-full lg:w-auto bg-secondary hover:bg-secondary-dark text-primary px-10 py-4 rounded-full font-extrabold shadow-xl shadow-secondary/20 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
        >
          <FaCheckCircle className="text-lg" /> Book Your Next Journey
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Left Col: Next Trip & History (Responsive) */}
        <div className="xl:col-span-2 space-y-6 lg:space-y-8">
          
          <div className="bg-white p-6 lg:p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 relative transition-all hover:shadow-2xl">
             <div className="flex flex-col lg:flex-row gap-8">
               
               {/* Trip Details */}
               <div className="flex-1 space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">Next Scheduled Trip</h2>
                    <div className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> Confirmed
                    </div>
                  </div>

                  <div className="relative pl-10 h-32 flex flex-col justify-between py-1">
                    <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200 border-l border-dashed"></div>
                    
                    <div className="relative">
                      <div className="absolute -left-[32px] top-1 w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center">
                        <FaMapMarkerAlt className="text-secondary text-sm" />
                      </div>
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Pickup Location</p>
                      <p className="font-extrabold text-lg text-slate-800 leading-tight">{nextTrip?.pickup || 'Analyzing home location...'}</p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[32px] top-1 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                      </div>
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Destination Office</p>
                      <p className="font-extrabold text-lg text-slate-800 leading-tight">{nextTrip?.office || 'Determining Enterprise Terminal...'}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                     <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase mb-1">Shift Time</p>
                        <p className="font-extrabold text-primary text-lg">{nextTrip?.time || '–'}</p>
                     </div>
                     <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase mb-1">Travel Date</p>
                        <p className="font-extrabold text-primary text-lg">{nextTrip?.date?.slice(5) || '–'}</p>
                     </div>
                     <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center col-span-2 md:col-span-1">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase mb-1">Vehicle</p>
                        <p className="font-extrabold text-primary text-lg">{nextTrip?.vehicleMode === 'car' ? 'AI CAB-08' : 'FRESHBUS-4'}</p>
                     </div>
                  </div>
               </div>

               {/* Live Map Integration (Responsive) */}
               <div className="w-full lg:w-72 xl:w-96">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    Live Route Prediction
                  </h4>
                  <MapComponent 
                    height="280px" 
                    center={mapCenter} 
                    markers={markers} 
                    polyline={polyline}
                    zoom={12}
                  />
                  <button className="mt-4 w-full bg-slate-900 text-white text-xs font-extrabold uppercase tracking-widest py-4 rounded-2xl hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-3">
                    <FaQrcode className="text-lg" /> Show Boarding QR
                  </button>
               </div>
             </div>
          </div>

          {showRating && (
            <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl flex flex-col md:flex-row items-center justify-between border border-white/10 gap-6 overflow-hidden transition-all animate-in fade-in zoom-in-95 duration-500">
              <div>
                <h3 className="font-extrabold text-xl flex items-center gap-3"><FaStar className="text-secondary" /> Rate your experience</h3>
                <p className="text-slate-300 font-medium mt-1">Vehicle TS09 EZ 4499 · Driver: Suresh Reddy</p>
              </div>
              <div className="flex gap-4">
                {[1,2,3,4,5].map(star => (
                  <button key={star} onClick={() => setShowRating(false)} className="text-slate-500 hover:text-secondary text-4xl hover:scale-125 transition-transform drop-shadow-lg">★</button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Col: AI Auto-Booking & Stats */}
        <div className="space-y-6 lg:space-y-8">
          
          <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors"></div>
            <h3 className="font-extrabold text-2xl mb-3 flex items-center gap-3 relative z-10">
              <FaRobot className="text-secondary" /> AI Scheduler
            </h3>
            <p className="text-slate-300 font-medium text-sm mb-8 leading-relaxed relative z-10">
              Vaygo AI is analyzing your patterns to automate your weekly commute schedule.
            </p>
            
            <div className="flex items-center justify-between bg-white/5 backdrop-blur-md p-5 rounded-2xl mb-8 border border-white/10 group-hover:border-white/20 transition-all">
              <div className="relative z-10">
                <p className="font-extrabold text-white">Smart Auto-Book</p>
                <p className="text-xs text-slate-400 mt-0.5">Auto-reserve 24h prior</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer z-10">
                <input type="checkbox" className="sr-only peer" checked={autoBook} onChange={() => setAutoBook(!autoBook)} />
                <div className="w-14 h-8 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-secondary"></div>
              </label>
            </div>

            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-secondary mb-4 relative z-10 opacity-70">Suggested Next Shift</p>
            <div className="bg-slate-900/50 p-5 rounded-3xl border border-white/5 space-y-4 hover:border-white/10 transition-all relative z-10">
              <div className="flex justify-between items-center">
                <p className="font-extrabold text-white">Monday, 09:00 AM</p>
                <span className="text-[10px] bg-secondary text-primary px-2 py-0.5 rounded font-black tracking-tighter">98% Match</span>
              </div>
              <p className="text-xs text-slate-400">Home ➔ Google Campus, Block C</p>
              <button className="w-full bg-white text-primary text-xs font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-slate-50 transition-all active:scale-95 shadow-lg">
                1-Tap Reserve Seat
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden transition-all hover:border-primary/10 hover:shadow-lg">
            <h3 className="font-extrabold text-slate-800 mb-6 text-xl">Travel Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-5 bg-slate-50 rounded-2xl border border-slate-100/50 hover:bg-slate-100 transition-colors">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total Trips</span>
                <span className="font-extrabold text-primary text-2xl tracking-tighter">42</span>
              </div>
              <div className="flex justify-between items-center p-5 bg-slate-50 rounded-2xl border border-slate-100/50 hover:bg-slate-100 transition-colors">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Environment Savings</span>
                <span className="font-extrabold text-secondary text-2xl tracking-tighter bg-primary px-3 py-1 rounded-xl">~12kg CO₂</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

