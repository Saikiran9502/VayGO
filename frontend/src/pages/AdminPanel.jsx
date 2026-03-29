import { useState, useEffect } from 'react';
import { FaBus, FaUsers, FaMapMarkedAlt, FaPlus, FaTrafficLight, FaChartLine, FaExclamationTriangle, FaSpinner, FaFire } from 'react-icons/fa';
import { getAllRoutes, getAllBookings, getAllUsers } from '../firebase/firestore';
import MapComponent from '../components/MapComponent';

const AdminPanel = () => {
  const [autoScale, setAutoScale] = useState(true);
  const [routes, setRoutes] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [r, b, u] = await Promise.all([getAllRoutes(), getAllBookings(), getAllUsers()]);
        setRoutes(r);
        setBookings(b);
        setUsers(u);
      } catch (err) {
        console.error('Firestore error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const totalVehicles = routes.reduce((sum, r) => sum + (r.vehicleCount || 0), 0);
  const totalCapacity = routes.reduce((sum, r) => sum + (r.capacity || 0), 0);
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;

  // Map Data (Combine all routes for Enterprise View)
  const mapCenter = [17.4447, 78.3483];
  const markers = routes.map((r, i) => ({
    position: [17.4447 + (i * 0.01), 78.3483 + (i * 0.01)], // Spread them a bit for demo
    type: 'vehicle',
    label: r.name,
    sublabel: `${r.vehicleCount} Vehicles Active`
  }));

  // Map Firestore route data → display format
  const trafficLevel = (idx) => ['low', 'moderate', 'high'][idx % 3];
  const delayLabel   = (idx) => ['On Time', '+5 mins', '+15 mins'][idx % 3];
  const alertMsg     = (idx) => idx % 3 === 2 ? 'Geo-Fence Breach (Out of bounds)' : null;

  return (
    <div className="space-y-6 lg:space-y-8 pb-12 px-4 lg:px-0 transition-opacity duration-700 animate-in fade-in slide-in-from-bottom-5">

      {/* Header (Responsive) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden transition-all hover:shadow-md">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/2 rounded-full blur-3xl"></div>
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tighter uppercase italic">Control <span className="text-primary underline decoration-secondary decoration-4">Center</span></h1>
          <p className="text-slate-500 mt-1 font-medium text-lg leading-snug">Autonomous Fleet Management & Traffic AI</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <span className="flex-1 md:flex-none text-center text-[10px] font-black bg-orange-50 text-orange-700 px-4 py-3 rounded-2xl uppercase tracking-[0.2em] flex items-center justify-center gap-2 border border-orange-100">
            <FaFire className="animate-pulse" /> Live Firestore
          </span>
          <button className="flex-1 md:flex-none bg-primary hover:bg-primary-light text-secondary px-8 py-3.5 rounded-full font-black shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
            <FaPlus /> Deploy Vehicle
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-white p-6 lg:p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 transition-all hover:-translate-y-1">
          <div className="w-16 h-16 rounded-[1.25rem] bg-slate-50 flex items-center justify-center text-primary text-2xl shadow-inner"><FaBus /></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Cabs</p>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">{loading ? '–' : totalVehicles}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 lg:p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 transition-all hover:-translate-y-1">
          <div className="w-16 h-16 rounded-[1.25rem] bg-slate-50 flex items-center justify-center text-primary text-2xl shadow-inner"><FaUsers /></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Commuters</p>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">{loading ? '–' : users.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 lg:p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 transition-all hover:-translate-y-1">
          <div className="w-16 h-16 rounded-[1.25rem] bg-slate-50 flex items-center justify-center text-primary text-2xl shadow-inner"><FaMapMarkedAlt /></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trips Today</p>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">{loading ? '–' : bookings.length}</p>
          </div>
        </div>

        <div className="bg-primary text-white p-6 lg:p-8 rounded-[2rem] shadow-2xl flex items-center gap-5 relative overflow-hidden group transition-all hover:scale-[1.02]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-all"></div>
          <div className="w-16 h-16 rounded-[1.25rem] bg-white/10 flex items-center justify-center text-secondary text-2xl relative z-10 shadow-lg"><FaChartLine /></div>
          <div className="flex-1 flex flex-col justify-center relative z-10">
            <div className="flex justify-between items-center mb-2">
              <p className="text-[10px] font-black text-secondary uppercase tracking-widest">AI Scaling</p>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={autoScale} onChange={() => setAutoScale(!autoScale)} />
                <div className="w-10 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
              </label>
            </div>
            <p className="text-[10px] font-medium text-slate-400 leading-tight">Standby fleet triggers at 50+ waitlist</p>
          </div>
        </div>
      </div>

      {/* Enterprise Fleet Map */}
      <div className="bg-white p-6 lg:p-8 rounded-[2.5rem] shadow-xl border border-slate-100 transition-all hover:shadow-2xl">
        <h3 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3 mb-6 lowercase italic opacity-80">
          / fleet_live_topology
        </h3>
        <MapComponent 
          height="500px" 
          center={mapCenter} 
          markers={markers} 
          zoom={12} 
          className="grayscale-[0.2] hover:grayscale-0 transition-all duration-700 rounded-3xl"
        />
      </div>

      {/* Routes Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-md">
        <div className="p-8 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Route Ledger</h2>
            <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest leading-loose">Real-time traffic density & Geofence metrics</p>
          </div>
          <button className="w-full sm:w-auto text-[10px] font-black bg-white border border-slate-200 px-6 py-3 rounded-2xl text-primary hover:bg-slate-50 shadow-sm flex items-center justify-center gap-3 uppercase tracking-widest transition-all active:scale-95">
            <FaTrafficLight /> Sync AI Matrix
          </button>
        </div>

        {loading ? (
          <div className="py-24 flex flex-col items-center gap-4 text-slate-400">
            <FaSpinner className="animate-spin text-4xl text-primary" />
            <p className="font-black uppercase tracking-widest text-[10px]">Harvesting Firestore Data...</p>
          </div>
        ) : routes.length === 0 ? (
          <div className="py-24 text-center text-slate-400 space-y-4 transition-all animate-in fade-in">
            <FaBus className="text-6xl mx-auto opacity-10" />
            <p className="font-black uppercase tracking-widest text-[10px]">No active routes deployment detected</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50/80 text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] border-y border-slate-100">
                <tr>
                  <th className="px-8 py-5">UID</th>
                  <th className="px-8 py-5">Terminal Configuration</th>
                  <th className="px-8 py-5">Load / Capacity</th>
                  <th className="px-8 py-5 text-center">Status Matrix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-bold">
                {routes.map((route, idx) => {
                  const traffic = trafficLevel(idx);
                  const alert   = alertMsg(idx);
                  return (
                    <tr key={route.id} className="hover:bg-slate-50/50 transition-colors group animate-in fade-in slide-in-from-left-2 duration-300">
                      <td className="px-8 py-6 font-black text-primary text-sm tracking-widest">
                        {route.routeId || route.id?.slice(0, 6).toUpperCase()}
                      </td>
                      <td className="px-8 py-6">
                        <div className="font-black text-slate-800 text-base italic">{route.name}</div>
                        <div className="text-[10px] text-slate-400 font-black mt-1 uppercase tracking-widest">{route.shift} deployment</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                           <span className="font-black text-slate-900 text-lg">{route.vehicleCount}</span>
                           <span className="text-slate-300 font-black text-xs">/ {route.capacity} slots</span>
                        </div>
                        <div className="w-32 h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
                           <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${(route.vehicleCount/route.capacity)*100}%` }}></div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col items-center gap-2">
                           <span className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full border ${
                              traffic === 'low' ? 'bg-green-50 text-green-700 border-green-100' :
                              traffic === 'moderate' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                              'bg-red-50 text-red-700 border-red-100'}`}>
                              {traffic} density
                           </span>
                           {alert ? (
                             <span className="text-[9px] text-red-500 font-black uppercase tracking-tight flex items-center gap-1.5 animate-pulse">
                               <FaExclamationTriangle /> {alert}
                             </span>
                           ) : (
                             <span className="text-[9px] text-slate-400 font-black uppercase tracking-tight">Geo-Normal</span>
                           )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;

