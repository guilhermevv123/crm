
import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';

interface LeadModalProps {
  lead: Lead;
  onClose: () => void;
}

const LeadModal: React.FC<LeadModalProps> = ({ lead, onClose }) => {
  const [activeTab, setActiveTab] = useState<'detalhes' | 'conversas' | 'arquivos'>('detalhes');
  const [message, setMessage] = useState('');

  const tabs = [
    { id: 'detalhes', label: 'Detalhes', icon: 'info' },
    { id: 'conversas', label: 'Conversas', icon: 'chat' },
    { id: 'arquivos', label: 'Arquivos', icon: 'description' },
  ];

  const mockMessages = [
    { sender: 'Sistema', text: 'Lead captado via Instagram Ads', time: '10:00', type: 'system' },
    { sender: 'Vendedor', text: 'Primeiro contato realizado. Cliente interessado em financiamento.', time: '10:15', type: 'me' },
    { sender: lead.name, text: 'Gostaria de saber se aceitam entrada com carro.', time: '11:30', type: 'client' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[32px] shadow-2xl relative flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header do Modal */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
          <div className="flex gap-5">
            <div className={`size-16 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg ${lead.type === 'Comercial' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
              {lead.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-black text-navy-900">{lead.name}</h2>
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase rounded-full tracking-wider">{lead.type}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500 font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  {lead.location}
                </div>
                <div className="size-1 bg-slate-300 rounded-full"></div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                  Captado em {new Date(lead.createdAt).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-400">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-8 border-b border-slate-100 bg-white">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-black transition-all border-b-2 ${
                activeTab === tab.id 
                ? 'border-primary text-primary' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Conteúdo Central */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeTab === 'detalhes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Informações do Projeto</h4>
                  <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-500">Valor Estimado</span>
                      <span className="text-lg font-black text-navy-900">R$ {lead.value.toLocaleString('pt-BR')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-500">Capacidade</span>
                      <span className="text-sm font-black text-primary">{lead.capacity}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-500">Status Atual</span>
                      <span className="px-3 py-1 bg-solar-yellow/20 text-amber-700 text-[10px] font-black uppercase rounded-lg">{lead.status}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Contato</h4>
                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-primary transition-all group">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">call</span>
                        <span className="text-sm font-bold text-navy-900">(51) 98765-4321</span>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">open_in_new</span>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-primary transition-all group">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">mail</span>
                        <span className="text-sm font-bold text-navy-900">contato@cliente.com.br</span>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">open_in_new</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Ações Rápidas</h4>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary transition-all group">
                    <span className="material-symbols-outlined text-primary text-3xl">description</span>
                    <span className="text-xs font-black text-navy-900">Gerar Proposta</span>
                  </button>
                  <button className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary transition-all group">
                    <span className="material-symbols-outlined text-primary text-3xl">calendar_month</span>
                    <span className="text-xs font-black text-navy-900">Agendar Vistoria</span>
                  </button>
                  <button className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary transition-all group">
                    <span className="material-symbols-outlined text-primary text-3xl">assignment_turned_in</span>
                    <span className="text-xs font-black text-navy-900">Checklist Técnico</span>
                  </button>
                  <button className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-primary/5 hover:border-primary transition-all group">
                    <span className="material-symbols-outlined text-primary text-3xl">share</span>
                    <span className="text-xs font-black text-navy-900">Enviar WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'conversas' && (
            <div className="h-[400px] flex flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto pr-4 custom-scrollbar mb-4">
                {mockMessages.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.type === 'me' ? 'items-end' : msg.type === 'system' ? 'items-center' : 'items-start'}`}>
                    {msg.type === 'system' ? (
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{msg.text}</span>
                    ) : (
                      <div className={`max-w-[80%] p-4 rounded-2xl ${msg.type === 'me' ? 'bg-primary text-white rounded-tr-none' : 'bg-slate-100 text-navy-900 rounded-tl-none'}`}>
                        <p className="text-sm font-medium">{msg.text}</p>
                        <span className={`text-[9px] mt-2 block ${msg.type === 'me' ? 'text-white/60' : 'text-slate-400'} font-bold`}>{msg.time}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="relative">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Digite sua mensagem para o cliente..."
                  className="w-full pl-6 pr-16 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-sm"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 size-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'arquivos' && (
            <div className="space-y-4">
               <div className="border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center group hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer">
                <span className="material-symbols-outlined text-slate-300 text-5xl mb-4 group-hover:text-primary group-hover:scale-110 transition-all">cloud_upload</span>
                <p className="text-sm font-black text-navy-900 mb-1">Arraste documentos ou fotos aqui</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">PDF, PNG, JPG (Máx 20MB)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">picture_as_pdf</span>
                    <div>
                      <p className="text-xs font-black text-navy-900">Conta_de_Luz.pdf</p>
                      <p className="text-[10px] text-slate-400 font-bold">1.2 MB • Ontem às 14:20</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400">
                    <span className="material-symbols-outlined text-lg">download</span>
                  </button>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">image</span>
                    <div>
                      <p className="text-xs font-black text-navy-900">Telhado_Visao_Norte.jpg</p>
                      <p className="text-[10px] text-slate-400 font-bold">4.5 MB • Ontem às 14:22</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400">
                    <span className="material-symbols-outlined text-lg">download</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer do Modal */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-3 text-sm font-black text-slate-500 hover:text-navy-900 transition-colors">Fechar Detalhes</button>
          <button className="px-8 py-3 bg-primary text-white rounded-xl text-sm font-black shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all">
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadModal;
