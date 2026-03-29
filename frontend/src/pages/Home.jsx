import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaBus, FaExchangeAlt, FaBuilding, FaLeaf, FaClock, FaWifi } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col relative">
      <Navbar />

      {/* Hero Section */}
      <main className="relative bg-primary pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Visuals */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=3538')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text */}
          <div className="text-center lg:text-left space-y-6">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Smart company commutes for <span className="text-secondary bg-clip-text">Hyderabad's</span> elite.
            </h1>
            <p className="text-lg lg:text-2xl text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0">
              Vaygo optimizes your daily transit to Google, Microsoft, and top Tech Parks using AI-driven routes and carpooling.
            </p>
            <div className="hidden lg:flex gap-4 mt-8 items-center bg-white/10 w-fit rounded-full px-6 py-3 backdrop-blur-sm border border-white/20">
              <FaBus className="text-secondary text-xl" />
              <span className="text-white font-bold tracking-wider text-sm uppercase">Smart Buses & Cabs</span>
            </div>
          </div>

          {/* Right Floating Booking Form */}
          <div className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-2xl shadow-primary/50 relative lg:ml-auto w-full max-w-lg border-b-8 border-secondary transform transition-transform hover:-translate-y-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary tracking-tight">Access Corporate Shuttles</h2>
              <div className="flex gap-2 bg-slate-100 p-1.5 rounded-full">
                <button className="px-4 py-1.5 rounded-full bg-white shadow-sm text-sm font-bold text-primary">Daily</button>
                <button className="px-4 py-1.5 rounded-full text-slate-500 text-sm font-bold hover:text-primary">Flex</button>
              </div>
            </div>

            <form className="space-y-4">
              <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl mb-4">
                <button type="button" className="flex-1 py-2 rounded-xl bg-white shadow-sm text-sm font-bold text-primary flex items-center justify-center gap-2">
                  <FaBus /> Premium Bus
                </button>
                <button type="button" className="flex-1 py-2 rounded-xl text-slate-500 text-sm font-bold hover:text-primary flex items-center justify-center gap-2">
                  <span>🚗</span> Smart Cab
                </button>
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaBuilding className="text-slate-400 group-focus-within:text-primary transition-colors" />
                </div>
                <select className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-primary appearance-none hover:bg-white transition-colors">
                  <option value="" disabled selected>Your Corporate Hub</option>
                  <option>Google (Financial District)</option>
                  <option>Microsoft (Gachibowli)</option>
                  <option>Amazon (HITEC City)</option>
                  <option>CyberPearl (Madhapur)</option>
                  <option>Knowledge City</option>
                </select>
              </div>

              <div className="flex justify-center -my-3 relative z-10">
                <button type="button" className="bg-secondary p-2.5 rounded-full shadow-md text-primary hover:bg-secondary-dark transition-transform hover:rotate-180">
                  <FaExchangeAlt className="w-5 h-5 rotate-90" />
                </button>
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaMapMarkerAlt className="text-slate-400 group-focus-within:text-primary transition-colors" />
                </div>
                <input type="text" placeholder="Pickup Area (e.g., Kukatpally)" className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-primary placeholder-slate-400 hover:bg-white transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaCalendarAlt className="text-slate-400 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input type="date" className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-bold focus:ring-2 focus:ring-primary appearance-none hover:bg-white transition-colors text-sm" />
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaClock className="text-slate-400 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input type="time" className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 font-bold focus:ring-2 focus:ring-primary appearance-none hover:bg-white transition-colors text-sm" />
                </div>
              </div>

              <Link to="/login" className="w-full mt-6 bg-primary hover:bg-primary-light text-white font-extrabold py-5 rounded-2xl shadow-xl transition-all btn-animate flex justify-center items-center gap-3 text-lg group">
                SEARCH ROUTES <FaBus className="text-secondary group-hover:translate-x-1 transition-transform" />
              </Link>
            </form>
          </div>
        </div>
      </main>

      {/* Marquee Features */}
      <div className="bg-primary-light text-secondary py-4 overflow-hidden shadow-inner border-y border-white/10">
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] flex items-center gap-12 text-sm font-bold uppercase tracking-widest pl-12">
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Google</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Microsoft</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Amazon</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Deloitte</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> TCS</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Meta</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Wipro</span> •
          <span className="flex items-center gap-3"><FaBuilding className="text-white" /> Tech Mahindra</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Top Corporate Partners Section */}
      <section id="destinations" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">Trusted by Leading Enterprises</h2>
          <p className="mt-4 text-xl text-slate-500 font-medium tracking-wide">Daily smart commutes powering the world's best teams in Hyderabad.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CompanyCard 
            company="Google"
            logo="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
            img="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800"
            stats="12,000+ Daily Rides"
          />
          <CompanyCard 
            company="Microsoft"
            logo="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg"
            img="https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=800"
            stats="8,500+ Daily Rides"
          />
          <CompanyCard 
            company="Amazon"
            logo="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            img="https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=800"
            stats="15,000+ Daily Rides"
          />
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-accent/20 rounded-full blur-[100px]"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <span className="px-6 py-2 bg-white/10 text-secondary font-bold tracking-widest uppercase rounded-full border border-secondary/30 mb-8 backdrop-blur-sm">
                Vaygo Impact
              </span>
              <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-12 tracking-tight">Driving a smarter Hyderabad.</h2>
              
              <div className="grid lg:grid-cols-3 gap-8 w-full max-w-4xl border-t border-white/20 pt-12">
                <div className="space-y-2">
                  <p className="text-5xl lg:text-6xl font-extrabold text-secondary">420K+</p>
                  <p className="text-slate-300 font-bold uppercase tracking-wider text-sm">Hours Saved In Traffic</p>
                </div>
                <div className="space-y-2">
                  <p className="text-5xl lg:text-6xl font-extrabold text-green-accent">45K+</p>
                  <p className="text-slate-300 font-bold uppercase tracking-wider text-sm">Tech Employees Moved</p>
                </div>
                <div className="space-y-2">
                  <p className="text-5xl lg:text-6xl font-extrabold text-white">100%</p>
                  <p className="text-slate-300 font-bold uppercase tracking-wider text-sm">AI-Optimized Routes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const CompanyCard = ({ company, logo, img, stats }) => (
  <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg shadow-slate-200/50 border border-slate-100 group cursor-pointer hover:-translate-y-2 transition-transform duration-300 flex flex-col">
    <div className="relative h-48 overflow-hidden">
      <img src={img} alt={company} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
    </div>
    <div className="p-8 flex flex-col items-center -mt-16 relative z-10 bg-white mx-4 rounded-2xl shadow-xl border border-slate-50 mb-4">
       <div className="bg-white w-24 h-12 flex items-center justify-center mb-4">
         <img src={logo} alt={company} className="max-h-full max-w-full object-contain" />
       </div>
       <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">{company}</h3>
       <p className="text-slate-500 font-bold mt-2 text-sm uppercase tracking-widest">{stats}</p>
    </div>
  </div>
);

export default Home;
