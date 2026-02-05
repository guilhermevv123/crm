
import React from 'react';
import { mockProposals } from '../services/mockData';

const ProposalsPage: React.FC = () => {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Assinada': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Enviada': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Recusada': return 'bg-red-100 text-red-700 border-red-200';
      case 'Rascunho': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Vendas e Contratos</p>
          <h3 className="text-3xl font-black text-navy-900 tracking-tight">Propostas Geradas</h3>
        </div>
        <button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-black shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
          <span className="material-symbols-outlined">description</span>
          Gerar Nova Proposta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Taxa de Conversão</p>
          <p className="text-2xl font-black text-navy-900">24.8%</p>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-600">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            +2.4% este mês
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Ticket Médio</p>
          <p className="text-2xl font-black text-navy-900">R$ 42.500</p>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-400">
            Baseado em 89 vendas
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Tempo de Fechamento</p>
          <p className="text-2xl font-black text-navy-900">14 dias</p>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600">
            Melhor que a média regional
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h4 className="font-black text-navy-900">Lista de Propostas Recentes</h4>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Filtrar por cliente..." 
              className="text-xs px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">ID / Cliente</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Valor do Projeto</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Sistema</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Data</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockProposals.map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-xs font-black text-primary mb-0.5">{prop.id}</p>
                    <p className="text-sm font-bold text-navy-900">{prop.clientName}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-black text-navy-900">R$ {prop.value.toLocaleString('pt-BR')}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                      <span className="material-symbols-outlined text-[16px] text-solar-amber">wb_sunny</span>
                      {prop.capacity}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-500">
                    {new Date(prop.date).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border ${getStatusStyle(prop.status)}`}>
                      {prop.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors" title="Visualizar PDF">
                        <span className="material-symbols-outlined text-lg">visibility</span>
                      </button>
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors" title="Enviar novamente">
                        <span className="material-symbols-outlined text-lg">send</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProposalsPage;
