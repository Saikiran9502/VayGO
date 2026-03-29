import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaUser, FaBuilding, FaSpinner, FaExclamationCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('employee');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const { register, loginWithGoogle, error, setError } = useAuth();

  const redirectByRole = (r) => {
    if (r === 'admin') navigate('/admin');
    else if (r === 'driver') navigate('/driver');
    else navigate('/dashboard');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await register(email, password, name, role);
      redirectByRole(role);
    } catch (_) {}
    finally { setIsLoading(false); }
  };

  const handleGoogle = async () => {
    setIsGoogleLoading(true);
    setError(null);
    try {
      await loginWithGoogle(role);
      redirectByRole(role);
    } catch (_) {}
    finally { setIsGoogleLoading(false); }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Left Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=3538')] bg-cover bg-center opacity-30 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-80"></div>
        <div className="relative z-10 text-center space-y-6">
          <div className="bg-secondary p-4 inline-block rounded-3xl shadow-2xl mb-4 rotate-12 hover:rotate-0 transition-transform">
            <FaBuilding className="text-primary w-16 h-16" />
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
            Join Vaygo's enterprise<br />commute network.
          </h2>
          <p className="text-xl text-slate-300 font-medium max-w-md mx-auto">
            Create your account and start commuting smarter across Hyderabad.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 lg:px-24 py-10">
        <div className="max-w-md w-full mx-auto">
          <Link to="/" className="text-4xl font-extrabold tracking-tight mb-8 block">
            <span className="text-primary">Vay</span><span className="text-secondary">go</span>
          </Link>
          <h2 className="text-3xl font-extrabold text-primary mb-2">Create Account</h2>
          <p className="text-slate-500 font-medium mb-6">Register to access corporate commutes.</p>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm font-semibold">
              <FaExclamationCircle className="shrink-0 text-red-500" />{error}
            </div>
          )}

          {/* Role Selector */}
          <div className="mb-5">
            <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Account Role</label>
            <div className="flex flex-wrap gap-2 p-2 bg-slate-50 rounded-2xl border border-slate-200">
              {['employee', 'admin', 'driver'].map((r) => (
                <label key={r} className={`cursor-pointer px-4 lg:px-6 py-2 rounded-xl text-sm font-bold transition-colors ${role === r ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:bg-slate-200'}`}>
                  <input type="radio" value={r} checked={role === r} onChange={() => setRole(r)} className="hidden" />
                  {r === 'employee' ? 'Employee' : r === 'admin' ? 'Transport Admin' : 'Driver'}
                </label>
              ))}
            </div>
          </div>

          {/* Google Sign-Up */}
          <button
            type="button" onClick={handleGoogle} disabled={isGoogleLoading}
            className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border-2 border-slate-200 rounded-2xl bg-white hover:bg-slate-50 font-bold text-slate-700 shadow-sm transition-all hover:shadow-md hover:border-slate-300 mb-5 disabled:opacity-70"
          >
            {isGoogleLoading ? <FaSpinner className="animate-spin text-slate-500" /> : <GoogleIcon />}
            {isGoogleLoading ? 'Connecting...' : 'Sign up with Google'}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Or, with email</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <form className="space-y-4" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><FaUser className="h-5 w-5 text-slate-400" /></div>
                <input type="text" required
                  className="block w-full pl-12 px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all hover:bg-white"
                  placeholder="e.g. Priya Sharma" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Corporate Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><FaEnvelope className="h-5 w-5 text-slate-400" /></div>
                <input type="email" required
                  className="block w-full pl-12 px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all hover:bg-white"
                  placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><FaLock className="h-5 w-5 text-slate-400" /></div>
                <input type="password" required minLength={6}
                  className="block w-full pl-12 px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all hover:bg-white"
                  placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            <button type="submit" disabled={isLoading}
              className="w-full flex justify-center items-center gap-3 py-4 rounded-2xl shadow-lg shadow-secondary/30 text-lg font-extrabold text-primary bg-secondary hover:bg-secondary-dark focus:outline-none transition-all uppercase tracking-wider disabled:opacity-70 mt-2"
            >
              {isLoading ? <><FaSpinner className="animate-spin" /> Creating Account...</> : 'Create Account'}
            </button>

            <p className="text-center text-sm font-medium text-slate-500 pt-2">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-primary hover:text-secondary hover:underline">Sign in</Link>
            </p>
            <p className="text-center text-xs text-slate-400">Secured by Firebase Authentication</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
