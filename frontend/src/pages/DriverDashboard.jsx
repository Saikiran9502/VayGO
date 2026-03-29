import { useState } from 'react';
import { FaMapMarkerAlt, FaUsers, FaExclamationTriangle, FaQrcode, FaCheckCircle, FaRoute, FaArrowRight, FaIdBadge, FaClock } from 'react-icons/fa';
import MapComponent from '../components/MapComponent';

const DriverDashboard = () => {
  const [activeTab, setActiveTab] = useState('navigation');

  const mockTrip = {
    route: 'Route 44 - Financial District',
    vehicle: 'AI CAB - TS09 EZ 4499',
    passengers: 3,
    nextStop: 'Google Hyderabad Campus',
    eta: '12 mins',
    trafficDelay: '2 mins (Moderate)'
  };

  const mapCenter = [17.4447, 78.3483];
  const markers = [
    { position: [17.4447, 78.3483], type: 'office', label: 'Google Campus', sublabel: 'Next Stop' },
    { position: [17.4480, 78.3500], type: 'vehicle', label: 'You are here' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col pb-24 transition-opacity duration-700 animate-in fade-in slide-in-from-bottom-5">
      
      {/* Driver Status Header */}
      <header className="bg-slate-900 p-5 shadow-2xl border-b border-white/5 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md bg-opacity-90 transition-all">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-primary font-black text-2xl shadow-xl shadow-secondary/10">
            D
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tight leading-none italic uppercase">Vaygo <span className="text-secondary">Pilot</span></h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest">Active System: Operational</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Shift End</span>
           <span className="text-sm font-bold text-white uppercase tracking-tight">06:00 PM</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 flex flex-col gap-6 max-w-4xl mx-auto w-full">
        
        {/* Real-time Trip Intelligence */}
        <div className="bg-primary p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-white/5 transition-all hover:shadow-primary/10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-[80px] group-hover:bg-secondary/20 transition-all"></div>
          
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <p className="text-secondary text-[10px] font-black uppercase tracking-[0.2em] mb-2">{mockTrip.vehicle}</p>
              <h2 className="text-3xl lg:text-4xl font-black tracking-tighter italic">{mockTrip.route}</h2>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/10 text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Riders</p>
               <p className="text-xl font-black text-secondary">{mockTrip.passengers}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            <div className="flex items-center gap-5 bg-slate-900/60 backdrop-blur-sm p-6 rounded-3xl border border-white/5 hover:border-secondary/20 transition-all">
              <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary text-xl"><FaRoute /></div>
              <div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Next Destination</p>
                <p className="font-extrabold text-lg leading-tight">{mockTrip.nextStop}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-5 bg-slate-900/60 backdrop-blur-sm p-6 rounded-3xl border border-white/5 hover:border-green-400/20 transition-all">
              <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center text-green-400 text-xl"><FaClock /></div>
              <div className="flex-1 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Estimated Arrival</p>
                  <p className="font-extrabold text-xl text-green-400">{mockTrip.eta}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-orange-400 font-black uppercase tracking-tight">Traffic Delays</p>
                  <p className="font-bold text-xs text-orange-400">+{mockTrip.trafficDelay.split(' ')[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex bg-slate-900 p-1.5 rounded-[2.5rem] border border-white/5 gap-2">
          <button 
            onClick={() => setActiveTab('navigation')}
            className={`flex-1 py-5 font-black uppercase tracking-widest text-xs rounded-full flex items-center justify-center gap-3 transition-all ${activeTab === 'navigation' ? 'bg-secondary text-primary shadow-xl shadow-secondary/10' : 'text-slate-500 hover:text-white'}`}
          >
            <FaMapMarkerAlt className="text-lg" /> AI Navigation
          </button>
          <button 
            onClick={() => setActiveTab('passengers')}
            className={`flex-1 py-5 font-black uppercase tracking-widest text-xs rounded-full flex items-center justify-center gap-3 transition-all ${activeTab === 'passengers' ? 'bg-secondary text-primary shadow-xl shadow-secondary/10' : 'text-slate-500 hover:text-white'}`}
          >
            <FaUsers className="text-lg" /> Rider Matrix
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1">
          {activeTab === 'navigation' ? (
            <div key="nav" className="space-y-4 transition-all duration-500 animate-in fade-in slide-in-from-left-2">
              <MapComponent markers={markers} height="400px" center={mapCenter} zoom={15} />
              <div className="bg-slate-900 p-6 rounded-[2.5rem] border border-white/5 flex items-center justify-between transition-all hover:bg-slate-800/50">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                       <FaMapMarkerAlt className="text-secondary" />
                    </div>
                    <p className="text-sm font-bold text-slate-300">Live Turn-by-Turn GPS Active</p>
                 </div>
                 <button className="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95">Re-route AI</button>
              </div>
            </div>
          ) : (
            <div key="riders" className="bg-slate-900 rounded-[2.5rem] border border-white/5 p-8 space-y-6 transition-all duration-500 animate-in fade-in slide-in-from-right-2">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-extrabold text-2xl tracking-tight italic">Boarding Manifest</h3>
                  <p className="text-xs text-slate-500 font-black uppercase tracking-widest mt-1">Cross-reference QR codes</p>
                </div>
                <button className="bg-primary text-secondary px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 border border-secondary/30 shadow-lg active:scale-95 transition-all hover:bg-primary-light">
                  <FaQrcode className="text-lg" /> Scan Device
                </button>
              </div>
              
              <div className="space-y-4">
                {['Rahul Verma', 'Sneha Reddy', 'Amit Kumar'].map((name, i) => (
                  <div key={i} className="flex justify-between items-center p-5 bg-slate-950/50 rounded-3xl border border-white/5 hover:border-white/10 transition-all group">
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-sm font-black text-white group-hover:scale-105 transition-transform">
                          {name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-slate-950 ${i === 0 ? 'bg-green-500' : 'bg-slate-500'}`}></div>
                      </div>
                      <div>
                        <p className="font-black text-lg tracking-tight italic">{name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <FaIdBadge className="text-slate-600 text-[10px]" />
                          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Employee: VYG-10{i}</p>
                        </div>
                      </div>
                    </div>
                    {i === 0 ? (
                      <div className="flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-xl text-green-500">
                        <FaCheckCircle className="text-sm" />
                        <span className="font-black text-[10px] uppercase tracking-widest">Boarded</span>
                      </div>
                    ) : (
                      <span className="text-slate-600 font-black text-[10px] uppercase tracking-[0.2em]">Awaiting Terminal</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </main>

      {/* Persistent Pilot Controls */}
      <div className="fixed bottom-0 inset-x-0 bg-slate-900/90 backdrop-blur-xl border-t border-white/5 p-5 pb-8 flex justify-between items-center max-w-4xl mx-auto z-50 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] transition-all animate-in slide-in-from-bottom-full duration-700">
        <div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] mb-1">Operational Loop</p>
          <div className="flex items-center gap-3">
             <h3 className="font-black text-white text-xl tracking-tighter italic">Arrive @ Google DB</h3>
             <FaArrowRight className="text-secondary text-sm animate-pulse" />
          </div>
        </div>
        <button className="bg-green-500 hover:bg-green-400 text-slate-950 font-black uppercase tracking-widest px-10 py-5 rounded-3xl shadow-2xl shadow-green-500/20 active:scale-95 transition-transform text-xs">
          Confirm Arrival
        </button>
      </div>

    </div>
  );
};

export default DriverDashboard;
