
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-primary selection:text-white">
      {/* Navegação Superior */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-white text-2xl">diamond</span>
            </div>
            <span className="text-xl font-black text-navy-900 tracking-tight">DIMOND CRM</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#funcionalidades" className="text-sm font-bold text-slate-600 hover:text-primary transition-colors">Funcionalidades</a>
            <a href="#beneficios" className="text-sm font-bold text-slate-600 hover:text-primary transition-colors">Benefícios</a>
            <a href="#precos" className="text-sm font-bold text-slate-600 hover:text-primary transition-colors">Preços</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-sm font-bold text-navy-900 hover:text-primary transition-colors"
            >
              Entrar no Painel
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95"
            >
              Teste Grátis
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
        
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-solar-yellow/10 border border-solar-yellow/20 rounded-full text-amber-700 text-xs font-black uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm">wb_sunny</span>
            O CRM #1 para Integradores de Energia Solar
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-navy-900 leading-[1.1] tracking-tight max-w-4xl mx-auto">
            Venda mais projetos solares com <span className="text-primary italic">inteligência</span> operacional.
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Gerencie leads, gere propostas em segundos e automatize seu funil de vendas em uma plataforma desenhada exclusivamente para o mercado fotovoltaico.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-2xl text-lg font-black shadow-2xl shadow-primary/30 hover:bg-primary-dark transition-all hover:-translate-y-1"
            >
              Começar Agora Grátis
            </button>
            <button className="w-full sm:w-auto bg-white text-navy-900 border border-slate-200 px-10 py-5 rounded-2xl text-lg font-black hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">play_circle</span>
              Ver Demonstração
            </button>
          </div>

          {/* App Preview Mockup */}
          <div className="pt-16 max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl p-2 border border-slate-200 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] relative group">
               <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                className="rounded-2xl w-full h-auto object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700" 
                alt="Interface DIMOND CRM" 
              />
              <div className="absolute -bottom-10 -right-10 hidden lg:block bg-navy-900 text-white p-6 rounded-2xl shadow-2xl border border-white/10 max-w-[240px] animate-bounce">
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">Venda Fechada!</p>
                <p className="text-xl font-black">+ R$ 45.200</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="material-symbols-outlined text-solar-yellow">verified</span>
                  <span className="text-[10px] font-bold">Projeto Ricardo Lima</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <h4 className="text-4xl font-black text-white">500+</h4>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Integradores</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-4xl font-black text-solar-yellow">R$ 2B</h4>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Gerados em Propostas</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-4xl font-black text-white">35%</h4>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Aumento em Conversão</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-4xl font-black text-solar-yellow">24/7</h4>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Suporte Especializado</p>
          </div>
        </div>
      </section>

      {/* Funcionalidades */}
      <section id="funcionalidades" className="py-32 bg-[#f6f7f8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl font-black text-navy-900 tracking-tight">Tudo o que você precisa para <br/>dominar o mercado solar</h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">Funcionalidades pensadas na rotina de quem lida com dimensionamento, visitas técnicas e fechamentos complexos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'view_kanban', title: 'Funil Kanban Visual', desc: 'Acompanhe cada lead desde a primeira conta de luz até a assinatura do contrato.' },
              { icon: 'description', title: 'Gerador de Propostas', desc: 'Crie propostas comerciais profissionais e personalizadas em menos de 2 minutos.' },
              { icon: 'smart_toy', title: 'Automação de Follow-up', desc: 'Não perca vendas por falta de retorno. O DIMOND CRM lembra você de cada contato.' },
              { icon: 'analytics', title: 'Dashboards em Tempo Real', desc: 'Métricas de conversão, ticket médio e performance da equipe na palma da mão.' },
              { icon: 'map', title: 'Geolocalização de Leads', desc: 'Otimize suas rotas de vistoria técnica visualizando seus clientes no mapa.' },
              { icon: 'verified_user', title: 'Gestão de Pós-Venda', desc: 'Acompanhe a homologação e instalação garantindo a satisfação total do cliente.' },
            ].map((feat, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-slate-200 hover:border-primary transition-all group">
                <div className="size-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all mb-6 shadow-sm">
                  <span className="material-symbols-outlined text-3xl">{feat.icon}</span>
                </div>
                <h3 className="text-xl font-black text-navy-900 mb-4">{feat.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-primary rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-primary/40">
            <div className="absolute top-0 right-0 size-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 size-64 bg-solar-yellow/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">Pronto para elevar o nível da sua <br/>empresa de energia solar?</h2>
              <p className="text-primary-light text-lg font-medium max-w-xl mx-auto">Junte-se a centenas de integradores que já escalaram suas operações com o DIMOND CRM.</p>
              <button 
                onClick={() => navigate('/dashboard')}
                className="bg-white text-primary px-12 py-5 rounded-2xl text-xl font-black shadow-xl hover:bg-slate-50 transition-all hover:scale-105"
              >
                Criar Minha Conta Agora
              </button>
              <p className="text-white/60 text-sm font-bold">Teste grátis por 14 dias • Sem cartão de crédito</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl">diamond</span>
              </div>
              <span className="text-lg font-black text-navy-900 tracking-tight">DIMOND CRM</span>
            </div>
            <p className="text-slate-500 font-medium max-w-xs">
              A solução definitiva para gestão de vendas e operações no setor de energia fotovoltaica.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors font-bold uppercase text-[10px] tracking-widest">LinkedIn</a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors font-bold uppercase text-[10px] tracking-widest">Instagram</a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors font-bold uppercase text-[10px] tracking-widest">Suporte</a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h5 className="text-sm font-black text-navy-900 uppercase tracking-widest">Plataforma</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">Recursos</a></li>
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">Preços</a></li>
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">Segurança</a></li>
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">Integrações</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="text-sm font-black text-navy-900 uppercase tracking-widest">Legal</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">Privacidade</a></li>
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">Termos de Uso</a></li>
              <li><a href="#" className="text-sm font-bold text-slate-500 hover:text-primary">LGPD</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-slate-200 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            © 2024 DIMOND CRM • Inteligência para Integradores Solar • Feito no Brasil
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
