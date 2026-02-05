
import React from 'react';

interface TopbarProps {
  title: string;
}

const Topbar: React.FC<TopbarProps> = ({ title }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-6 flex-1">
        <h2 className="text-xl font-extrabold tracking-tight text-navy-900">{title}</h2>
        <div className="relative w-full max-w-md hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20"
            placeholder="Buscar leads, clientes ou propostas..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-primary/10">
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span className="hidden sm:inline">Novo Lead</span>
        </button>
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        <button className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 relative hover:bg-slate-200 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-solar-yellow rounded-full ring-2 ring-white"></span>
        </button>
        <div className="size-10 rounded-full border-2 border-primary/20 p-0.5">
           <img
            src="https://picsum.photos/seed/user1/64/64"
            className="rounded-full w-full h-full object-cover"
            alt="Usuário"
          />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
