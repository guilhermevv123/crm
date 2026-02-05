
import { Lead, LeadStatus, Proposal, Chat } from '../types';

export const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Ricardo Lima',
    avatar: 'RL',
    lastMessage: 'Vou enviar as faturas ainda hoje.',
    unreadCount: 1,
    timestamp: '11:30',
    online: true,
    messages: [
      { id: 'm1', text: 'Olá, vi que vocês têm um simulador solar no site. Como funciona para empresas?', sender: 'them', timestamp: '11:28', status: 'read' },
      { id: 'm2', text: 'Olá Ricardo! Para empresas fazemos um estudo de carga personalizado baseado na conta de alta tensão. Você teria as últimas 12 faturas?', sender: 'me', timestamp: '11:30', status: 'read' },
      { id: 'm3', text: 'Vou enviar as faturas ainda hoje.', sender: 'them', timestamp: '11:32', status: 'read' }
    ]
  },
  {
    id: '2',
    name: 'Ana Silva',
    avatar: 'AS',
    lastMessage: 'Contrato assinado! Quando começam?',
    unreadCount: 0,
    timestamp: 'Ontem',
    online: false,
    messages: [
      { id: 'm1', text: 'Oi, a proposta ficou ótima.', sender: 'them', timestamp: '09:00', status: 'read' },
      { id: 'm2', text: 'Que bom que gostou, Ana! Podemos agendar a assinatura?', sender: 'me', timestamp: '09:15', status: 'read' },
      { id: 'm3', text: 'Contrato assinado! Quando começam?', sender: 'them', timestamp: '10:45', status: 'read' }
    ]
  },
  {
    id: '3',
    name: 'Green Hotel Corp',
    avatar: 'GH',
    lastMessage: 'Aguardando o novo dimensionamento.',
    unreadCount: 3,
    timestamp: 'Segunda',
    online: true,
    messages: [
      { id: 'm1', text: 'Precisamos rever a capacidade do inversor.', sender: 'them', timestamp: '14:20', status: 'read' },
      { id: 'm2', text: 'Certo, vou pedir para engenharia recalcular.', sender: 'me', timestamp: '14:25', status: 'delivered' },
      { id: 'm3', text: 'Aguardando o novo dimensionamento.', sender: 'them', timestamp: '14:30', status: 'read' }
    ]
  },
  {
    id: '4',
    name: 'Tech Solutions',
    avatar: 'TS',
    lastMessage: 'Obrigado pelo atendimento.',
    unreadCount: 0,
    timestamp: '02/02',
    online: false,
    messages: [
        { id: 'm1', text: 'Obrigado pelo atendimento.', sender: 'them', timestamp: '18:00', status: 'read' }
    ]
  }
];

export const mockLeads: Lead[] = [
  {
    id: '1',
    code: '36202',
    name: 'Flávia Gabrielly',
    email: 'flavia.gabrielly@email.com',
    phone: '5571813345564',
    type: 'B2C',
    location: 'Porto Alegre, RS',
    store: 'Sem Loja',
    value: 45200,
    capacity: 'Standard',
    status: LeadStatus.QUALIFIED,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '03/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 2
  },
  {
    id: '2',
    code: '36203',
    name: 'Magda Riso',
    email: 'magda.riso@email.com',
    phone: '557388151608',
    type: 'B2B',
    location: 'São Paulo, SP',
    store: 'Sem Loja',
    value: 128500,
    capacity: 'Enterprise',
    status: LeadStatus.FILED,
    group: 'Homologação',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '03/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 5
  },
  {
    id: '3',
    code: '36204',
    name: 'Josiani Zenk',
    email: 'josiani.zenk@email.com',
    phone: '557398113426',
    type: 'B2C',
    location: 'Florianópolis, SC',
    store: 'Sem Loja',
    value: 32100,
    capacity: 'Standard',
    status: LeadStatus.NEW,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 0
  },
  {
    id: '4',
    code: '36205',
    name: 'Genildo Pereira Argolo',
    email: 'genildo.pa@email.com',
    phone: '73982211974',
    type: 'B2B',
    location: 'Curitiba, PR',
    store: 'Loja Energia',
    value: 350000,
    capacity: 'Enterprise',
    status: LeadStatus.NEGOTIATION,
    group: 'Vendas',
    source: 'WhatsApp',
    createdAt: '03/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Victor',
    proposalsCount: 3
  },
  {
    id: '5',
    code: '36206',
    name: 'Vanderilson',
    email: 'vanderilson@email.com',
    phone: '557799976326',
    type: 'B2C',
    location: 'Rio de Janeiro, RJ',
    store: 'Sem Loja',
    value: 18400,
    capacity: 'Basic',
    status: LeadStatus.INSTALLING,
    group: 'Instalação',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '03/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 1
  },
  {
    id: '6',
    code: '36207',
    name: 'Robson Maia',
    email: 'robson.maia@email.com',
    phone: '55739999429',
    type: 'B2B',
    location: 'Belo Horizonte, MG',
    store: 'Sem Loja',
    value: 85000,
    capacity: 'Premium',
    status: LeadStatus.APPROVED,
    group: 'Homologação',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '03/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 4
  },
  {
    id: '7',
    code: '36208',
    name: 'Rita Cardoso',
    email: 'rita.cardoso@email.com',
    phone: '557592239665',
    type: 'B2C',
    location: 'Recife, PE',
    store: 'Sem Loja',
    value: 29900,
    capacity: 'Standard',
    status: LeadStatus.CONTACTED,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '03/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 1
  },
  {
    id: '8',
    code: '36209',
    name: 'Victor Do Carmo',
    email: 'victor.carmo@email.com',
    phone: '73988222688579',
    type: 'B2C',
    location: 'Salvador, BA',
    store: 'Loja Energia',
    value: 55000,
    capacity: 'Premium',
    status: LeadStatus.NEW,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '03/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 0
  },
  {
    id: '9',
    code: '36210',
    name: 'Renata Andrade Dos Santos',
    email: 'renata.santos@email.com',
    phone: '73999222211',
    type: 'B2C',
    location: 'Ilhéus, BA',
    store: 'Loja Energia',
    value: 42000,
    capacity: 'Standard',
    status: LeadStatus.QUALIFIED,
    group: 'Vendas',
    source: 'WhatsApp',
    createdAt: '03/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Nuno Beatriz',
    proposalsCount: 1
  },
  {
    id: '10',
    code: '36211',
    name: 'Floriravani Magalhaes',
    email: 'floriravani@email.com',
    phone: '73982319223',
    type: 'B2B',
    location: 'Itabuna, BA',
    store: 'Loja Energia',
    value: 156000,
    capacity: 'Enterprise',
    status: LeadStatus.NEGOTIATION,
    group: 'Vendas',
    source: 'Prospecção de Campo',
    createdAt: '03/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Financeiro',
    proposalsCount: 2
  },
  {
    id: '11',
    code: '36213',
    name: 'Antonia Do Amparo Santos',
    email: 'antonia.santos@email.com',
    phone: '73988887777',
    type: 'B2C',
    location: 'Porto Seguro, BA',
    store: 'Loja Energia',
    value: 38000,
    capacity: 'Standard',
    status: LeadStatus.CONTACTED,
    group: 'Vendas',
    source: 'WhatsApp',
    createdAt: '04/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Victor',
    proposalsCount: 1
  },
  {
    id: '12',
    code: '36214',
    name: 'Grupo Federal Priscila Passos',
    email: 'contato@grupofederal.com',
    phone: '557599760341',
    type: 'Industrial',
    location: 'Feira de Santana, BA',
    store: 'Sem Loja',
    value: 1200000,
    capacity: 'Industrial',
    status: LeadStatus.NEW,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '04/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 0
  },
  {
    id: '13',
    code: '36215',
    name: 'Aimê Oliveira',
    email: 'aime.oliveira@email.com',
    phone: '557398272929',
    type: 'B2C',
    location: 'Eunápolis, BA',
    store: 'Sem Loja',
    value: 25000,
    capacity: 'Basic',
    status: LeadStatus.NEW,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '04/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 0
  },
  {
    id: '14',
    code: '36216',
    name: 'Deus é Fiel',
    email: 'deus.fiel@email.com',
    phone: '124056053522563',
    type: 'B2B',
    location: 'Teixeira de Freitas, BA',
    store: 'Sem Loja',
    value: 65000,
    capacity: 'Premium',
    status: LeadStatus.NEW,
    group: 'Vendas',
    source: 'Indefinido',
    createdAt: '04/02/2026',
    updatedAt: '04/02/2026',
    responsible: 'Sem Responsável',
    proposalsCount: 0
  }
];

export const mockProposals: Proposal[] = [
  { id: 'P1', clientName: 'Ricardo Lima', value: 45200, capacity: 'Standard', status: 'Enviada', date: '2023-11-01' },
  { id: 'P2', clientName: 'Ana Silva', value: 128500, capacity: 'Enterprise', status: 'Assinada', date: '2023-10-28' },
  { id: 'P3', clientName: 'Green Hotel Corp', value: 350000, capacity: 'Enterprise', status: 'Rascunho', date: '2023-11-05' },
  { id: 'P4', clientName: 'Shopping Center', value: 92000, capacity: 'Premium', status: 'Recusada', date: '2023-10-15' },
];

export const mockDashboardMetrics = {
  contacts: {
    label: 'Contatos',
    count: 6006,
    subtext: 'Leads Totais: 6006'
  },
  businesses: {
    label: 'Negócios',
    count: 6002,
    subtext: 'Oportunidades em Aberto'
  },
  proposals: {
    label: 'Propostas',
    count: 16,
    unique: 13,
    power: 'Pipeline: R$ 1.2M'
  },
  acceptedProposals: {
    label: 'Propostas Aceitas',
    count: 2,
    value: 'Total: R$ 28.450,00'
  },
  sales: {
    label: 'Vendas',
    count: 457,
    totalValue: 'R$ 10.4M',
    avgTicket: 'R$ 22.7k',
    salesCycle: '18 dias',
    conversionRate: '7.6%'
  }
};

export const originsData = [
  { name: 'Instagram', value: 35, fill: '#4ade80' },
  { name: 'Google Ads', value: 24, fill: '#a3e635' },
  { name: 'Indicação', value: 3, fill: '#facc15' },
  { name: 'Facebook', value: 5, fill: '#f87171' },
  { name: 'Outbound', value: 2, fill: '#a8a29e' },
  { name: 'Email Mkt', value: 228, fill: '#4f46e5' }, 
  { name: 'Site', value: 224, fill: '#84cc16' },
  { name: 'Eventos', value: 7, fill: '#facc15' },
];

export const funnelData = [
  { name: 'Cliques', value: 723, fill: '#2563eb' },
  { name: 'Vis. Página', value: 144, fill: '#3b82f6' },
  { name: 'Leads', value: 81, fill: '#6366f1' },
  { name: 'Vendas Inic.', value: 3, fill: '#8b5cf6' },
  { name: 'Vendas Apr.', value: 1, fill: '#ec4899' },
];

export const salesByPowerData = [
  { name: 'Enterprise (>100k)', value: 0, fill: '#16a34a' },
  { name: 'Small Business', value: 100, fill: '#10b981' },
  { name: 'Mid-Market', value: 0, fill: '#4ade80' },
  { name: 'Micro', value: 0, fill: '#86efac' },
];

export const lossReasonsData = [
  { name: 'Preço Alto', value: 45, fill: '#c2410c' },
  { name: 'Concorrência', value: 15, fill: '#ea580c' },
  { name: 'Sem Resposta', value: 10, fill: '#f97316' },
  { name: 'Incompatibilidade', value: 8, fill: '#fb923c' },
  { name: 'Timing', value: 25, fill: '#fdba74' },
  { name: 'Outros', value: 12, fill: '#94a3b8' }
];

export const salesCycleData = [
  { month: 'Jan', cycle: 20, ticket: 22000 },
  { month: 'Fev', cycle: 25, ticket: 23500 },
  { month: 'Mar', cycle: 18, ticket: 21000 },
  { month: 'Abr', cycle: 22, ticket: 24000 },
  { month: 'Mai', cycle: 15, ticket: 19500 },
  { month: 'Jun', cycle: 28, ticket: 26000 },
  { month: 'Jul', cycle: 19, ticket: 22500 },
  { month: 'Ago', cycle: 24, ticket: 25000 },
  { month: 'Set', cycle: 16, ticket: 20000 },
  { month: 'Out', cycle: 21, ticket: 30000 },
  { month: 'Nov', cycle: 30, ticket: 18000 },
  { month: 'Dez', cycle: 25, ticket: 27000 },
];

export const revenueData = [
  { month: 'Jan', revenue: 120000, sales: 15 },
  { month: 'Fev', revenue: 20000, sales: 2 },
  { month: 'Mar', revenue: 480000, sales: 35 },
  { month: 'Abr', revenue: 410000, sales: 28 },
  { month: 'Mai', revenue: 750000, sales: 50 },
  { month: 'Jun', revenue: 760000, sales: 52 },
];
