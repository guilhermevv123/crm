
export enum LeadStatus {
  // Vendas
  NEW = 'Novo',
  QUALIFIED = 'Qualificado',
  CONTACTED = 'Contatado',
  NEGOTIATION = 'Negociação',
  CLOSED = 'Fechado',
  
  // Homologação
  WAITING_DOCS = 'Aguardando Docs',
  FILED = 'Protocolado',
  APPROVED = 'Aprovado',
  INSPECTION = 'Vistoria',
  HOMOLOGATED = 'Homologado',
  
  // Instalação
  MATERIALS = 'Materiais',
  INSTALLING = 'Em Instalação',
  COMPLETED = 'Concluído',
  MONITORING = 'Monitoramento'
}

export type PipelineGroup = 'Vendas' | 'Homologação' | 'Instalação';

export interface Lead {
  id: string;
  code: string; 
  name: string;
  email: string;
  phone: string;
  type: 'Residencial' | 'Comercial' | 'B2B' | 'B2C' | 'Industrial';
  location: string;
  store: string;
  value: number;
  capacity: string;
  status: LeadStatus;
  group: PipelineGroup;
  source: string;
  createdAt: string;
  updatedAt: string;
  responsible: string;
  proposalsCount: number;
}

export interface Proposal {
  id: string;
  clientName: string;
  value: number;
  capacity: string;
  status: 'Rascunho' | 'Enviada' | 'Assinada' | 'Recusada';
  date: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  status: LeadStatus;
}

export interface MetricCardData {
  title: string;
  value: string;
  change: number;
  icon: string;
  trend: 'up' | 'down';
}

export type DashboardWidgetType = 'METRICS_ROW' | 'BAR_CHART' | 'FUNNEL_CHART' | 'PIE_CHART' | 'LINE_CHART' | 'COMBO_CHART' | 'MAP';

export interface DashboardWidget {
  id: string;
  type: DashboardWidgetType;
  title: string;
  size: 'full' | 'half' | 'third';
  dataKey?: string; 
  config?: any; 
}

export interface SecurityLog {
  id: string;
  action: string;
  user: string;
  timestamp: number;
  details: string;
}

export interface Message {
  id: string;
  text: string;
  mediaType?: 'text' | 'image' | 'video' | 'audio' | 'sticker' | 'document';
  mediaUrl?: string | null;
  fileName?: string | null;
  sender: 'me' | 'them';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

export interface Chat {
  id: string;
  name: string;
  avatar: string; // Initials or URL
  lastMessage: string;
  unreadCount: number;
  timestamp: string;
  online: boolean;
  isGroup?: boolean;
  phoneNumber?: string;
  messages: Message[];
}
