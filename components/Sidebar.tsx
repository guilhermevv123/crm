
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useDashboard } from '../contexts/DashboardContext';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/leads', label: 'Leads', icon: 'group' },
  { path: '/funnel', label: 'Funil de Vendas', icon: 'view_kanban' },
  { path: '/proposals', label: 'Propostas', icon: 'description' },
  { path: '/chat', label: 'Conversas', icon: 'chat' },
  { path: '/automation', label: 'Automação', icon: 'smart_toy' },
  { path: '/schedule', label: 'Agenda', icon: 'calendar_month' },
  { path: '/reports', label: 'Relatórios', icon: 'analytics' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { isSidebarCollapsed, toggleSidebar } = useDashboard();

  return (
    <aside 
      className={`
        bg-navy-900 text-white flex flex-col h-full shrink-0 border-r border-slate-800 transition-all duration-300 ease-in-out
        ${isSidebarCollapsed ? 'w-20' : 'w-64'}
      `}
    >
      {/* Brand Section */}
      <div className={`p-6 flex items-center ${isSidebarCollapsed ? 'justify-center p-4' : 'gap-3'} transition-all`}>
        <div className="size-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-white text-2xl">diamond</span>
        </div>
        {!isSidebarCollapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="text-lg font-bold leading-tight uppercase tracking-tight">Diamond CRM</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Energia Solar</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-6">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              title={isSidebarCollapsed ? item.label : ''}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                isActive
                  ? 'bg-primary text-white font-bold'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              } ${isSidebarCollapsed ? 'justify-center px-0' : ''}`}
            >
              <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''} text-2xl`}>
                {item.icon}
              </span>
              
              {!isSidebarCollapsed && <span className="text-sm min-w-0 truncate">{item.label}</span>}
              
              {/* Badge */}
              {item.path === '/chat' && !isSidebarCollapsed && (
                <span className="ml-auto size-5 bg-solar-yellow text-navy-900 text-[10px] font-black rounded-full flex items-center justify-center shadow-lg shadow-solar-yellow/20">
                  3
                </span>
              )}
               {item.path === '/chat' && isSidebarCollapsed && (
                 <span className="absolute top-0 right-0 size-3 bg-solar-yellow rounded-full border-2 border-navy-900"></span>
               )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle (Moved to bottom or top - putting here for ease) */}
       <div className="px-3 pb-2 pt-2">
           <button 
             onClick={toggleSidebar}
             className={`w-full flex items-center p-2 rounded-lg text-slate-500 hover:bg-white/5 hover:text-white transition-colors ${isSidebarCollapsed ? 'justify-center' : 'justify-end'}`}
           >
              <span className="material-symbols-outlined">
                {isSidebarCollapsed ? 'chevron_right' : 'chevron_left'}
              </span>
           </button>
       </div>

      {/* User Core */}
      <div className={`p-4 border-t border-slate-800 ${isSidebarCollapsed ? 'items-center justify-center' : ''}`}>
        <div className={`bg-slate-800/50 p-2 rounded-xl flex items-center gap-3 ${isSidebarCollapsed ? 'justify-center bg-transparent p-0' : ''}`}>
          <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 font-bold shrink-0">
            AD
          </div>
          {!isSidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">Admin User</p>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Diretor</p>
            </div>
          )}
          {!isSidebarCollapsed && (
            <button className="text-slate-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-xl">logout</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
