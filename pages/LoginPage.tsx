
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f6f7f8] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0f66bd 1.5px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="w-full max-w-md px-6 z-10">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
          <div className="h-1.5 w-full bg-solar-yellow"></div>
          
          <div className="p-10">
            <div className="text-center mb-10">
              <div 
                onClick={() => navigate('/')} 
                className="size-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/20 cursor-pointer hover:scale-105 transition-transform"
              >
                <span className="material-symbols-outlined text-white text-4xl">diamond</span>
              </div>
              <h1 className="text-3xl font-black text-navy-900 tracking-tight">Dimond CRM</h1>
              <p className="text-slate-500 mt-2 font-medium">Portal de Operações de Venda Solar</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-900">Endereço de E-mail</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">mail</span>
                  <input
                    type="email"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    placeholder="nome@empresa.com.br"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-navy-900">Senha</label>
                  <a href="#" className="text-xs font-bold text-primary hover:underline">Esqueceu?</a>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">lock</span>
                  <input
                    type="password"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-black py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Entrar no Painel
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Acesso de Demonstração Liberado
              </p>
            </div>
          </div>
        </div>
        
        <p className="mt-8 text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
          © 2024 DIMOND CRM • Inteligência em Energia Solar
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
