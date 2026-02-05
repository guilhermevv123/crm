
import React, { useState } from 'react';
import { mockLeads } from '../services/mockData';
import { Lead } from '../types';

const LeadsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter Logic
  const filteredLeads = mockLeads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.code.includes(searchTerm)
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const currentLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage, 
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedLeads.length === currentLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(currentLeads.map(l => l.id));
    }
  };

  const toggleSelectLead = (id: string) => {
    setSelectedLeads(prev => 
      prev.includes(id) ? prev.filter(lid => lid !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-6 space-y-6 max-w-full mx-auto w-full bg-[#f6f7f8] min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className="text-2xl font-black text-navy-900">Gestão de Leads</h1>
           <p className="text-sm text-slate-500">Visualize e gerencie todos os leads do pipeline.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                <input 
                  type="text" 
                  placeholder="Buscar leads..." 
                  className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-navy-900 text-white rounded-lg text-sm font-bold hover:bg-navy-800 transition-colors">
                <span className="material-symbols-outlined text-sm">add</span> Novo Lead
             </button>
        </div>
      </div>

        {/* Mega Report Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <th className="p-4 w-10">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-300 text-primary focus:ring-primary"
                    checked={selectedLeads.length > 0 && selectedLeads.length === currentLeads.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="p-4 cursor-pointer hover:text-navy-900">Código <span className="material-symbols-outlined align-middle text-[10px]">sort</span></th>
                <th className="p-4 cursor-pointer hover:text-navy-900">Nome <span className="material-symbols-outlined align-middle text-[10px]">sort</span></th>
                <th className="p-4">Funil</th>
                <th className="p-4">Etapa</th>
                <th className="p-4 text-center">Propostas</th>
                <th className="p-4">Loja</th>
                <th className="p-4">Origem</th>
                <th className="p-4">Responsável</th>
                <th className="p-4">Criação</th>
                <th className="p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
              {currentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                   <td className="p-4">
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-300 text-primary focus:ring-primary"
                        checked={selectedLeads.includes(lead.id)}
                        onChange={() => toggleSelectLead(lead.id)}
                      />
                   </td>
                   <td className="p-4 font-mono text-slate-500">{lead.code}</td>
                   <td className="p-4">
                      <div className="font-bold text-navy-900">{lead.name}</div>
                      <div className="text-[10px] text-slate-400">{lead.email} • {lead.phone}</div>
                   </td>
                   <td className="p-4">
                      <span className="text-xs font-bold text-slate-700">{lead.group}</span>
                   </td>
                   <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold border ${
                        lead.status === 'Novo' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        lead.status === 'Qualificado' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        'bg-slate-50 text-slate-600 border-slate-100'
                      }`}>
                          {lead.status}
                      </span>
                   </td>
                   <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center size-6 rounded-full text-xs font-bold ${lead.proposalsCount > 0 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-400'}`}>
                        {lead.proposalsCount}
                      </span>
                   </td>
                   <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold ${lead.store === 'Sem Loja' ? 'bg-slate-100 text-slate-500' : 'bg-orange-50 text-orange-700'}`}>
                          {lead.store}
                      </span>
                   </td>
                   <td className="p-4 flex items-center gap-1">
                      {lead.source === 'WhatsApp' && <span className="text-green-500 material-symbols-outlined text-sm">chat</span>}
                      {lead.source}
                   </td>
                   <td className="p-4">
                       {lead.responsible !== 'Sem Responsável' ? (
                           <span className="flex items-center gap-1">
                              <span className="size-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold">
                                {lead.responsible[0]}
                              </span>
                              {lead.responsible}
                           </span>
                       ) : (
                           <span className="text-slate-400 italic">--</span>
                       )}
                   </td>
                   <td className="p-4 text-xs">{lead.createdAt}</td>
                   <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="text-slate-400 hover:text-primary transition-colors" title="Editar">
                              <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                           <button className="text-slate-400 hover:text-red-500 transition-colors" title="Excluir">
                              <span className="material-symbols-outlined text-lg">delete</span>
                          </button>
                      </div>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
           <span>Registros por página: 10</span>
           <div className="flex items-center gap-2">
               <span>1 - {currentLeads.length} de {filteredLeads.length}</span>
               <div className="flex gap-1 ml-4">
                   <button 
                     onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                     disabled={currentPage === 1}
                     className="size-6 flex items-center justify-center hover:bg-slate-100 rounded disabled:opacity-50"
                    >
                       <span className="material-symbols-outlined text-sm">chevron_left</span>
                   </button>
                   <span className="px-2 py-1 bg-slate-100 rounded font-bold text-navy-900">{currentPage}</span>
                   <button 
                     onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                     disabled={currentPage === totalPages}
                     className="size-6 flex items-center justify-center hover:bg-slate-100 rounded disabled:opacity-50"
                    >
                       <span className="material-symbols-outlined text-sm">chevron_right</span>
                   </button>
               </div>
           </div>
        </div>
      </div>

    </div>
  );
};

export default LeadsPage;
