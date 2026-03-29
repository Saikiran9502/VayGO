import { NavLink } from 'react-router-dom';
import { FaHome, FaBus, FaUsersCog, FaCog, FaSignOutAlt, FaHistory, FaSearch } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { currentUser, logout } = useAuth();
  
  const navItems = [
    { title: 'Dashboard', path: '/dashboard', icon: <FaHome />, roles: ['employee', 'admin'] },
    { title: 'Book Ride', path: '/book', icon: <FaBus />, roles: ['employee', 'admin'] },
    { title: 'Ride History', path: '/history', icon: <FaHistory />, roles: ['employee', 'admin'] },
    { title: 'Lost & Found', path: '/lost-found', icon: <FaSearch />, roles: ['employee', 'admin'] },
    { title: 'Admin Panel', path: '/admin', icon: <FaUsersCog />, roles: ['admin'] },
    { title: 'Settings', path: '/settings', icon: <FaCog />, roles: ['employee', 'admin'] }
  ];

  const role = currentUser?.role || 'employee';

  return (
    <aside className="w-64 bg-dark text-slate-100 flex flex-col h-screen border-r border-slate-700/50 shadow-xl transition-all duration-300">
      <div className="flex items-center justify-center h-20 border-b border-slate-700/50">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent tracking-tight">Vaygo</h1>
      </div>
      
      <div className="flex flex-col flex-1 mt-6">
        <nav className="flex-1 px-4 space-y-2">
          {navItems.filter(item => item.roles.includes(role)).map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                  isActive 
                  ? 'bg-primary/20 text-primary-dark shadow-[inset_2px_0_0_0_#14b8a6]' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {item.title}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="p-4 border-t border-slate-700/50">
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors btn-animate"
        >
          <FaSignOutAlt className="text-lg" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
