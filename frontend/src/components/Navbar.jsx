import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const { currentUser } = useAuth();
  const location = useLocation();
  
  // Decide transparent vs white background based on page
  const isHome = location.pathname === '/';
  
  return (
    <header className={`w-full z-50 transition-colors duration-300 ${isHome ? 'absolute top-0 bg-transparent' : 'sticky top-0 bg-white border-b border-slate-200 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-3xl font-extrabold tracking-tight">
              <span className={isHome ? 'text-white' : 'text-primary'}>Vay</span>
              <span className="text-secondary">go</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          {isHome && (
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className={`text-sm font-bold tracking-widest uppercase hover:text-secondary transition-colors text-white`}>Home</Link>
              <a href="#destinations" className={`text-sm font-bold tracking-widest uppercase hover:text-secondary transition-colors text-white`}>Destinations</a>
              <a href="#features" className={`text-sm font-bold tracking-widest uppercase hover:text-secondary transition-colors text-white`}>Features</a>
              <a href="#impact" className={`text-sm font-bold tracking-widest uppercase hover:text-secondary transition-colors text-white`}>Impact</a>
            </nav>
          )}

          {/* Login/User Section */}
          <div className="flex items-center gap-6">
            {!currentUser ? (
              <Link to="/login" className="px-8 py-2.5 rounded-full bg-secondary text-primary font-bold shadow-md hover:bg-secondary-dark hover:shadow-lg transition-all btn-animate">
                LOGIN
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <Link to={currentUser.role === 'admin' ? '/admin' : '/dashboard'} className={`font-bold hover:text-secondary ${isHome ? 'text-white' : 'text-primary'}`}>
                  Dashboard
                </Link>
                {/* Advanced Feature 9: Smart Notifications */}
                <div className={`relative cursor-pointer hover:text-secondary transition-colors ${isHome ? 'text-white' : 'text-primary'}`}>
                  <span className="text-xl">🔔</span>
                  <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
                </div>
                <div className="h-10 w-10 rounded-full bg-secondary p-[2px] cursor-pointer hover:scale-105 transition-transform">
                  <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                    <FaUserCircle className="w-7 h-7 text-primary" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
