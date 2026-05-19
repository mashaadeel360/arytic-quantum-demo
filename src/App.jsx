import { Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.jsx';
import Onboarding from './pages/Onboarding.jsx';
import SmartCard from './pages/SmartCard.jsx';
import Dashboard from './pages/Dashboard.jsx';
import RecruiterDashboard from './pages/RecruiterDashboard.jsx';
import Login from './pages/Login.jsx';
import RequireAuth from './components/RequireAuth.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Onboarding />} />
        <Route path="/smart-card" element={<SmartCard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
      </Route>
    </Routes>
  );
}
