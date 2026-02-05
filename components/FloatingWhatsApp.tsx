
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FloatingWhatsApp: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = () => {
    navigate('/chat');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      {/* Popover de Suporte */}
      <div 
        className={`mb-4 transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-white border border-slate-100 rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-6 w-[280px]">
          <div className="flex items-center gap-4 mb-4">
            <div className="size-12 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <span className="material-symbols-outlined text-2xl fill-1">support_agent</span>
            </div>
            <div>
              <p className="text-base font-black text-navy-900 leading-tight">Suporte Dimond</p>
              <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mt-0.5">Online agora</p>
            </div>
          </div>
          
          <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed">
            Olá! Como podemos ajudar na sua operação solar hoje?
          </p>
          
          <button 
            onClick={handleNavigate}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl text-sm font-black transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 active:scale-95"
          >
             Iniciar Conversa
          </button>
        </div>
      </div>
      
      {/* Botão Flutuante (Bolinha) */}
      <button 
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={handleNavigate}
        className="size-16 bg-emerald-500 text-white rounded-full shadow-[0_10px_30px_rgba(16,185,129,0.4)] flex items-center justify-center transition-all hover:scale-110 active:scale-95 hover:rotate-6"
      >
        <span className="material-symbols-outlined text-3xl fill-1">chat</span>
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
