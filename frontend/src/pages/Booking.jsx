import { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaBus, FaCar, FaUsers, FaChair, FaExclamationCircle, FaCheckCircle, FaSpinner, FaRoute, FaRobot } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { createBooking } from '../firebase/firestore';
import MapComponent from '../components/MapComponent';

const Booking = () => {
  const { currentUser } = useAuth();
  const [vehicleMode, setVehicleMode] = useState('bus');
  const [isCarpool, setIsCarpool] = useState(true);
  const [seatPref, setSeatPref] = useState('window');
  const [pickup, setPickup] = useState('');
  const [office, setOffice] = useState('Google Capgemini Link');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookingError, setBookingError] = useState(null);

  // Mock Map Logic for Hyderabad
  const officeCoords = {
    'Google Capgemini Link': [17.4447, 78.3483],
    'Microsoft Campus': [17.4474, 78.3488],
    'Amazon Dev Center': [17.4326, 78.3400],
    'Mindspace Junction': [17.4436, 78.3773],
  };

  const currentCenter = officeCoords[office] || [17.4447, 78.3483];
  const markers = [
    { position: currentCenter, type: 'office', label: office, sublabel: 'Enterprise Terminal' }
  ];

  const isPeakHour = time === '09:00';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setIsLoading(true);
    setBookingError(null);
    try {
      await createBooking(currentUser.uid, {
        vehicleMode,
        isCarpool,
        seatPreference: seatPref,
        pickup,
        office,
        date,
        time,
        userEmail: currentUser.email,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setBookingError('Firebase storage error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 lg:space-y-10 pb-12 px-4 lg:px-0 transition-opacity duration-700 animate-in fade-in slide-in-from-bottom-5">
      
      {/* Header */}
      <div className="bg-primary rounded-[2.5rem] lg:rounded-[4rem] p-10 lg:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]"></div>
        <div className="relative z-10 space-y-4">
          <div className="inline-block bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-[10px] font-extrabold uppercase tracking-widest text-secondary shadow-lg mb-2">
            AI Fleet Deployment v1.0
          </div>
          <h1 className="text-4xl lg:text-6xl font-black tracking-tighter leading-tight italic">Schedule Your Ride</h1>
          <p className="text-slate-300 font-medium text-lg lg:text-xl max-w-2xl mx-auto">Vaygo Enterprise provides premium, traffic-aware routing direct to your workplace terminal.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        
        {/* Left Col: Booking Form */}
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-2xl shadow-slate-200/50 border border-slate-50 relative group">
          
          {success && (
            <div className="mb-8 flex items-center gap-4 bg-green-50 border border-green-200 text-green-700 px-6 py-5 rounded-2xl font-bold shadow-sm transition-all animate-in fade-in slide-in-from-top-4">
              <FaCheckCircle className="text-green-500 text-2xl shrink-0" />
              <span>Ride confirmed! Saved to your Vaygo history.</span>
            </div>
          )}
          {bookingError && (
            <div className="mb-8 flex items-center gap-4 bg-red-50 border border-red-200 text-red-700 px-6 py-5 rounded-2xl font-bold transition-all animate-in fade-in zoom-in-95">
              <FaExclamationCircle className="text-red-500 text-2xl shrink-0" />
              <span>{bookingError}</span>
            </div>
          )}

          <form className="space-y-8" onSubmit={handleSubmit}>

            {/* Mode Selection */}
            <div className="flex gap-4 p-2 bg-slate-50 rounded-2xl border border-slate-100/50">
              <button 
                type="button" 
                onClick={() => setVehicleMode('bus')}
                className={`flex-1 py-4 lg:py-5 rounded-xl flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all ${vehicleMode === 'bus' ? 'bg-primary text-secondary shadow-lg' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/50'} `}
              >
                <FaBus className="text-xl" /> Premium Bus
              </button>
              <button 
                type="button" 
                onClick={() => setVehicleMode('car')}
                className={`flex-1 py-4 lg:py-5 rounded-xl flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all ${vehicleMode === 'car' ? 'bg-primary text-secondary shadow-lg' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/50'} `}
              >
                <FaCar className="text-xl" /> Smart AI Cab
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {/* Pick Up */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Pickup Point</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors">
                    <FaMapMarkerAlt className="text-slate-300 group-focus-within/input:text-primary" />
                  </div>
                  <input
                    type="text" required placeholder="E.g., Kukatpally Phase 1"
                    value={pickup} onChange={(e) => setPickup(e.target.value)}
                    className="block w-full pl-14 pr-4 py-5 border border-slate-100 rounded-3xl bg-slate-50 focus:bg-white text-slate-900 font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm"
                  />
                </div>
              </div>

              {/* Office Selection */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Destination Office</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <FaMapMarkerAlt className="text-secondary group-focus-within/input:text-primary" />
                  </div>
                  <select
                    value={office} onChange={(e) => setOffice(e.target.value)}
                    className="block w-full pl-14 pr-4 py-5 border border-slate-100 rounded-3xl bg-slate-50 focus:bg-white text-slate-900 font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm appearance-none cursor-pointer"
                  >
                    <optgroup label="Financial District">
                      <option>Google Capgemini Link</option>
                      <option>Microsoft Campus</option>
                    </optgroup>
                    <optgroup label="HITEC City">
                      <option>Amazon Dev Center</option>
                      <option>Mindspace Junction</option>
                    </optgroup>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {/* Date */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Travel Date</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <FaCalendarAlt className="text-slate-300" />
                  </div>
                  <input
                    type="date" required value={date} onChange={(e) => setDate(e.target.value)}
                    className="block w-full pl-14 pr-4 py-5 border border-slate-100 rounded-3xl bg-slate-50 focus:bg-white text-slate-900 font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm appearance-none"
                  />
                </div>
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Shift Time</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <FaClock className="text-slate-300" />
                  </div>
                  <input
                    type="time" required value={time} onChange={(e) => setTime(e.target.value)}
                    className="block w-full pl-14 pr-4 py-5 border border-slate-100 rounded-3xl bg-slate-50 focus:bg-white text-slate-900 font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm appearance-none"
                  />
                </div>
              </div>
            </div>

            {/* Advanced Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-100 pt-8">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col justify-between hover:border-primary/20 transition-all">
                <div>
                  <h4 className="font-extrabold text-lg flex items-center gap-3 mb-1"><FaUsers className="text-secondary" /> AI Carpool Match</h4>
                  <p className="text-[10px] font-bold text-slate-400 tracking-wider">Connect with colleagues instantly</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-auto mt-4">
                  <input type="checkbox" className="sr-only peer" checked={isCarpool} onChange={() => setIsCarpool(!isCarpool)} />
                  <div className="w-14 h-8 bg-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-400 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-primary/20 transition-all">
                 <h4 className="font-extrabold text-lg flex items-center gap-3 mb-1"><FaChair className="text-primary" /> Seating</h4>
                 <p className="text-[10px] font-bold text-slate-400 tracking-wider mb-6 uppercase">Preferred AI Placement</p>
                 <div className="flex bg-white rounded-2xl border border-slate-100 p-1.5 shadow-sm">
                   {['Window', 'Aisle', 'Any'].map(opt => (
                     <button 
                       key={opt} type="button" onClick={() => setSeatPref(opt.toLowerCase())}
                       className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${seatPref === opt.toLowerCase() ? 'bg-primary text-secondary shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}
                     >
                       {opt}
                     </button>
                   ))}
                 </div>
              </div>
            </div>

            {/* Submit Section */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPeakHour || isLoading}
                className={`w-full flex justify-center items-center gap-4 py-6 rounded-full shadow-2xl transition-all active:scale-95 text-xl font-black tracking-widest uppercase ${isPeakHour ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' : 'bg-secondary hover:bg-secondary-dark text-primary shadow-secondary/20 hover:shadow-secondary/40'} disabled:opacity-70`}
              >
                {isLoading ? (
                  <><FaSpinner className="animate-spin" /> Finalizing Booking...</>
                ) : isPeakHour ? 'Waitlist (Queue #12)' : <><FaCheckCircle className="text-2xl" /> Confirm Route</>}
              </button>
              {isPeakHour && (
                <p className="text-center text-[10px] font-bold text-orange-600 mt-4 uppercase tracking-[0.2em] italic">Peak Demand Active for 09:00 AM Shift</p>
              )}
            </div>
          </form>
        </div>

        {/* Right Col: Map & Route Info */}
        <div className="space-y-8">
           <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-50 overflow-hidden group transition-all hover:shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                 <div>
                    <h3 className="font-extrabold text-xl text-slate-900 tracking-tight flex items-center gap-3">
                       <FaRoute className="text-primary" /> Trip Preview
                    </h3>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Live OpenStreetMap View</p>
                 </div>
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400 uppercase">FB</div>
                    ))}
                 </div>
              </div>
              
              <MapComponent 
                height="450px" 
                center={currentCenter} 
                zoom={14} 
                markers={markers}
              />

              <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="bg-slate-50 p-6 rounded-3xl border border-slate-50 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Distance</p>
                    <p className="text-2xl font-black text-primary tracking-tighter">12.4 km</p>
                 </div>
                 <div className="bg-slate-50 p-6 rounded-3xl border border-slate-50 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Est. Time</p>
                    <p className="text-2xl font-black text-primary tracking-tighter">~24 mins</p>
                 </div>
              </div>

              <div className="mt-8 flex items-center gap-4 bg-primary text-white p-6 rounded-[2rem] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
                <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 shrink-0">
                  <FaRobot className="text-secondary text-xl" />
                </div>
                <p className="text-xs font-medium leading-relaxed relative z-10">
                  <span className="text-secondary font-black block text-[10px] uppercase tracking-widest mb-1">AI Recommendation</span>
                  Our systems predict low traffic for this route on {date || 'the selected date'}.
                </p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Booking;

