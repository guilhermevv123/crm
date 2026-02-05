
import React, { useState } from 'react';
import { mockLeads } from '../services/mockData';
import { Lead, LeadStatus, PipelineGroup, KanbanColumn } from '../types';
import LeadModal from '../components/LeadModal';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

const pipelineConfigs: Record<PipelineGroup, KanbanColumn[]> = {
  'Vendas': [
    { id: 'new', title: 'Novos Leads', status: LeadStatus.NEW, color: 'bg-slate-400' },
    { id: 'qualified', title: 'Qualificados', status: LeadStatus.QUALIFIED, color: 'bg-emerald-500' },
    { id: 'contacted', title: 'Contatados', status: LeadStatus.CONTACTED, color: 'bg-blue-500' },
    { id: 'negotiation', title: 'Negociação', status: LeadStatus.NEGOTIATION, color: 'bg-solar-amber' },
    { id: 'closed', title: 'Fechados / Ganho', status: LeadStatus.CLOSED, color: 'bg-purple-500' },
  ],
  'Homologação': [
    { id: 'waiting', title: 'Aguardando Docs', status: LeadStatus.WAITING_DOCS, color: 'bg-orange-400' },
    { id: 'filed', title: 'Protocolado', status: LeadStatus.FILED, color: 'bg-indigo-500' },
    { id: 'approved', title: 'Aprovado', status: LeadStatus.APPROVED, color: 'bg-teal-500' },
    { id: 'inspection', title: 'Vistoria', status: LeadStatus.INSPECTION, color: 'bg-yellow-600' },
    { id: 'homologated', title: 'Homologado', status: LeadStatus.HOMOLOGATED, color: 'bg-green-600' },
  ],
  'Instalação': [
    { id: 'materials', title: 'Materiais', status: LeadStatus.MATERIALS, color: 'bg-stone-500' },
    { id: 'installing', title: 'Em Instalação', status: LeadStatus.INSTALLING, color: 'bg-blue-600' },
    { id: 'completed', title: 'Concluído', status: LeadStatus.COMPLETED, color: 'bg-emerald-600' },
    { id: 'monitoring', title: 'Monitoramento', status: LeadStatus.MONITORING, color: 'bg-cyan-500' },
  ]
};

const FunnelPage: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<PipelineGroup>('Vendas');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const currentColumns = pipelineConfigs[activeGroup];
  const leadsInActiveGroup = mockLeads.filter(l => l.group === activeGroup);

  const handleGroupChange = (group: PipelineGroup) => {
    setActiveGroup(group);
    setIsDropdownOpen(false);
  };

  return (
    <div className="p-8 h-full flex flex-col space-y-8 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative">
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Operação Solar</p>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 group"
          >
            <h3 className="text-3xl font-black text-navy-900 tracking-tight flex items-center gap-2">
              Funil de {activeGroup}
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">expand_more</span>
            </h3>
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl z-20 py-2 animate-in fade-in slide-in-from-top-2">
              {(['Vendas', 'Homologação', 'Instalação'] as PipelineGroup[]).map((group) => (
                <button
                  key={group}
                  onClick={() => handleGroupChange(group)}
                  className={`w-full text-left px-6 py-3 text-sm font-bold transition-colors hover:bg-slate-50 ${activeGroup === group ? 'text-primary bg-primary/5' : 'text-slate-600'}`}
                >
                  Funil de {group}
                </button>
              ))}
            </div>
          )}
          
          <p className="text-sm text-slate-500 font-medium mt-1">
            Gerenciando {leadsInActiveGroup.length} cartões neste estágio
          </p>
        </div>

        <div className="flex gap-3">
          <div className="bg-slate-100 p-1 rounded-xl flex">
            <button className="px-4 py-1.5 text-xs font-bold bg-white rounded-lg shadow-sm text-primary">Kanban</button>
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500">Lista</button>
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-primary/20 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">add</span>
            Novo Card
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto custom-scrollbar pb-6 flex gap-6 min-w-max">
        {currentColumns.map((col) => {
          const leadsInCol = leadsInActiveGroup.filter(l => l.status === col.status);
          const totalValue = leadsInCol.reduce((acc, curr) => acc + curr.value, 0);

          return (
            <div key={col.id} className="w-80 flex flex-col bg-slate-100/50 rounded-2xl border border-slate-200/50 overflow-hidden">
              <div className="p-4 border-b border-slate-200/50 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                    <span className={`size-2 rounded-full ${col.color}`}></span>
                    {col.title}
                  </h4>
                  <span className="bg-white px-2 py-0.5 rounded-lg text-[10px] font-bold border border-slate-200">
                    {leadsInCol.length}
                  </span>
                </div>
                <p className="text-primary font-black text-lg">R$ {totalValue.toLocaleString('pt-BR')}</p>
              </div>

              <div className="p-3 flex-1 overflow-y-auto custom-scrollbar space-y-3">
                {leadsInCol.length === 0 ? (
                  <div className="h-24 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 opacity-40">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Sem cards</span>
                  </div>
                ) : (
                  leadsInCol.map((lead) => (
                    <div 
                      key={lead.id} 
                      onClick={() => setSelectedLead(lead)}
                      className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group relative"
                    >
                      {/* Selo de Chat Ativo no Card */}
                      <div className="absolute top-4 right-4 text-emerald-500 bg-emerald-50 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                         <span className="material-symbols-outlined text-base">chat</span>
                      </div>

                      <div className="flex justify-between items-start mb-3">
                        <h5 className="text-sm font-black text-navy-900 group-hover:text-primary transition-colors pr-6">{lead.name}</h5>
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${lead.type === 'Comercial' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-primary'}`}>
                          {lead.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <span className="material-symbols-outlined text-[16px]">bolt</span>
                        {lead.capacity}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                        <p className="text-sm font-black text-navy-900">R$ {lead.value.toLocaleString('pt-BR')}</p>
                        <div className="flex items-center gap-2">
                          <div className="size-6 rounded-full border-2 border-white bg-primary/10 flex items-center justify-center text-[8px] font-black text-primary">
                            {lead.name.split(' ')[0][0]}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                
                <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-bold hover:bg-white hover:text-primary hover:border-primary/30 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-lg">add</span>
                  Novo Card
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg flex items-center justify-between">
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Total no Funil</span>
            <span className="text-xl font-black text-primary">R$ {leadsInActiveGroup.reduce((a, b) => a + b.value, 0).toLocaleString('pt-BR')}</span>
          </div>
          <div className="w-px h-10 bg-slate-100"></div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Saúde da Operação</span>
            <span className="text-xl font-black text-navy-900">Excelente</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-500">Fluxo de Caixa</span>
          <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-solar-yellow rounded-full" style={{ width: '78%' }}></div>
          </div>
          <span className="text-xs font-black text-amber-600">78%</span>
        </div>
      </div>

      {selectedLead && (
        <LeadModal lead={selectedLead} onClose={() => setSelectedLead(null)} />
      )}
      
      <FloatingWhatsApp />
    </div>
  );
};

export default FunnelPage;
