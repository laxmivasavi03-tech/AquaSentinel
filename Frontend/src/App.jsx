import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import SubmitIssue from './pages/SubmitIssue';
import ReporterDashboard from './pages/ReporterDashboard';
import CoordinatorDashboard from './pages/CoordinatorDashboard';
import TechnicianDashboard from './pages/TechnicianDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/submit-issue" element={<SubmitIssue />} />

      <Route path="/reporter-dashboard" element={<ReporterDashboard />} />
      <Route path="/coordinator-dashboard" element={<CoordinatorDashboard />} />
      <Route path="/technician-dashboard" element={<TechnicianDashboard />} />
    </Routes>
  );
}

export default App;