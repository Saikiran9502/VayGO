import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import Booking from './pages/Booking';
import DriverDashboard from './pages/DriverDashboard';
import HistoryAnalytics from './pages/HistoryAnalytics';
import LostAndFound from './pages/LostAndFound';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/driver" element={<DriverDashboard />} />
          {/* Protected Routes Wrapper (future) */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/history" element={<HistoryAnalytics />} />
            <Route path="/lost-found" element={<LostAndFound />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
