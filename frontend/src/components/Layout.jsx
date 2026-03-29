import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { FaHome, FaHistory, FaBus, FaSearch, FaUserAstronaut, FaBars, FaTimes, FaSignOutAlt, FaRadiationAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
  const { currentUser, userRole, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: <FaHome />, roles: ['employee', 'admin', 'driver'] },
    { path: '/book', label: 'Schedule', icon: <FaBus />, roles: ['employee', 'admin'] },
    { path: '/history', label: 'History', icon: <FaHistory />, roles: ['employee'] },
    { path: '/lost-found', label: 'Lost & Found', icon: <FaSearch />, roles: ['employee', 'admin', 'driver'] },
    { path: '/admin', label: 'Fleet Control', icon: <FaRadiationAlt />, roles: ['admin'] },
  ];

  const filteredLinks = navLinks.filter(link => link.roles.includes(userRole || 'employee'));

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans selection:bg-primary selection:text-white overflow-hidden">

      {/* ── Sidebar (Desktop) ── */}
      <aside className="hidden lg:flex w-72 bg-primary flex-col border-r border-white/5 relative shadow-2xl transition-all">
        <div className="p-10 flex flex-col items-center">
          <Link to="/" className="text-3xl font-black tracking-tighter text-white mb-2 italic hover:scale-105 transition-transform">
            Vay<span className="text-secondary underline decoration-4 decoration-secondary underline-offset-4">go</span>
          </Link>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Enterprise Commute</p>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          {filteredLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all relative group ${
                location.pathname === link.path 
                ? 'bg-secondary text-primary shadow-xl shadow-secondary/10' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`text-xl transition-transform group-hover:scale-110 ${location.pathname === link.path ? 'text-primary' : 'text-slate-500'}`}>
                {link.icon}
              </span>
              <span className="tracking-tight">{link.label}</span>
              {location.pathname === link.path && (
                <div className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              )}
            </Link>
          ))}
        </nav>

        <div className="p-8 border-t border-white/5">
          <div className="bg-white/5 rounded-3xl p-6 flex flex-col gap-4 transition-all hover:bg-white/10">
             <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-2">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary font-black shadow-lg">
                  {currentUser?.email?.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                   <p className="text-white font-bold text-sm truncate">{currentUser?.displayName || 'Member'}</p>
                   <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{userRole || 'Employee'}</p>
                </div>
             </div>
             <button 
                onClick={logout}
                className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/5 text-slate-400 font-bold hover:bg-white/10 hover:text-white transition-all text-xs uppercase tracking-widest"
             >
                <FaSignOutAlt /> Log Out
             </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content Area (Responsive) ── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* Top Header (Responsive) */}
        <header className="h-20 lg:h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-6 lg:px-12 z-50">
          
          <div className="flex items-center gap-4">
            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-3 bg-slate-50 rounded-2xl text-primary text-xl active:scale-95 transition-transform hover:bg-slate-100"
            >
              <FaBars />
            </button>
            <div className="hidden lg:block">
              <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3 lowercase italic opacity-80">
                / smart_{location.pathname.replace('/', '') || 'app'}
              </h2>
            </div>
            {/* Mobile Logo */}
            <Link to="/" className="lg:hidden text-2xl font-black text-primary italic transition-all hover:scale-105">
              Vay<span className="text-secondary">go</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-4">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Enterprise Status</p>
              <p className="text-sm font-black text-green-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> All Routes Normal
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-primary text-2xl border-2 border-slate-50 shadow-sm cursor-pointer hover:bg-slate-200 transition-colors">
              <FaUserAstronaut />
            </div>
          </div>
        </header>

        {/* Page Content with Native Transitions */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 p-6 lg:p-12 scroll-smooth">
          <div key={location.pathname} className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-2">
            <Outlet />
          </div>
        </div>
      </main>

      {/* ── Mobile Navigation Drawer (Native CSS Logic) ── */}
      <div 
        className={`fixed inset-0 bg-primary/60 backdrop-blur-md z-[100] lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <aside 
        className={`fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-primary z-[101] lg:hidden flex flex-col p-8 transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex justify-between items-center mb-12">
          <div className="flex flex-col">
            <span className="text-3xl font-black text-white italic">Vay<span className="text-secondary">go</span></span>
            <span className="text-[10px] text-slate-500 font-extrabold uppercase mt-1 tracking-widest">Enterprise Mobile</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="w-12 h-12 rounded-2xl bg-white/5 text-white flex items-center justify-center text-xl active:scale-95 transition-transform hover:bg-white/10">
            <FaTimes />
          </button>
        </div>

        <nav className="flex-1 flex flex-col gap-3">
          {filteredLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-6 p-6 rounded-3xl font-black transition-all text-lg ${
                location.pathname === link.path 
                ? 'bg-secondary text-primary shadow-2xl shadow-secondary/20 scale-[1.02]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-2xl">{link.icon}</span>
              <span className="tracking-tight uppercase">{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-white/5 space-y-6">
           <div className="flex items-center gap-5 p-4 bg-white/5 rounded-3xl">
              <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary text-2xl font-black shadow-lg shadow-secondary/10">
                 {currentUser?.email?.charAt(0).toUpperCase()}
              </div>
              <div>
                 <p className="text-white font-extrabold text-lg leading-tight">{currentUser?.displayName || 'User'}</p>
                 <p className="text-slate-500 text-xs font-black uppercase tracking-widest mt-0.5">{userRole || 'Employee'}</p>
              </div>
           </div>
           <button onClick={logout} className="w-full py-5 bg-white/5 rounded-3xl text-slate-400 font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
              <FaSignOutAlt /> Sign Out Securely
           </button>
        </div>
      </aside>

    </div>
  );
};

export default Layout;

