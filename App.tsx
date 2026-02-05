
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import LeadsPage from './pages/LeadsPage';
import FunnelPage from './pages/FunnelPage';
import ProposalsPage from './pages/ProposalsPage';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import { DashboardProvider } from './contexts/DashboardContext';

const Placeholder: React.FC<{ name: string }> = ({ name }) => (
  <div className="p-8">
    <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
      <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
        <span className="material-symbols-outlined text-4xl">construction</span>
      </div>
      <h2 className="text-2xl font-black text-navy-900">Página de {name}</h2>
      <p className="text-slate-500 max-w-md mx-auto">Este módulo está atualmente em desenvolvimento como parte do roadmap de evolução do DIMOND CRM.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <DashboardProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leads" element={<LeadsPage />} />
            <Route path="/funnel" element={<FunnelPage />} />
            <Route path="/proposals" element={<ProposalsPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/automation" element={<Placeholder name="Automação" />} />
            <Route path="/schedule" element={<Placeholder name="Agenda" />} />
            <Route path="/reports" element={<Placeholder name="Relatórios" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </DashboardProvider>
  );
};

export default App;
