
import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useDashboard } from '../contexts/DashboardContext';

const MainLayout: React.FC = () => {
  const location = useLocation();
  // We can access state here if needed for layout adjustments, 
  // but usually Sidebar handles its own width and the flex-1 div takes remaining space.
  // We'll access it just to sure it triggers re-renders if needed.
  useDashboard(); 

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard': return 'Painel Executivo';
      case '/leads': return 'Gestão de Leads';
      case '/funnel': return 'Funil de Vendas';
      case '/proposals': return 'Propostas e Vendas';
      case '/automation': return 'Central de Automação';
      case '/schedule': return 'Agenda e Tarefas';
      case '/reports': return 'Relatórios de Inteligência';
      case '/chat': return 'Atendimento (Chat)';
      default: return 'DIAMOND CRM';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f6f7f8]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-300">
        <Topbar title={getPageTitle()} />
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
