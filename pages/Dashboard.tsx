
import React, { useState } from 'react';
import { useDashboard } from '../contexts/DashboardContext';
import { 
  mockDashboardMetrics, originsData, funnelData, 
  salesByPowerData, lossReasonsData, salesCycleData, revenueData 
} from '../services/mockData';
import { 
  MetricsRow, OriginsChart, SmoothFunnelChart, 
  CustomPieChart, CycleLineChart, RevenueComboChart, BusinessMap 
} from '../components/DashboardCharts';
import { DashboardWidget, DashboardWidgetType } from '../types';

// Map widget types to components
const WIDGET_COMPONENTS: Record<string, React.FC<any>> = {
  'METRICS_ROW': MetricsRow,
  'BAR_CHART': OriginsChart,
  'FUNNEL_CHART': SmoothFunnelChart,
  'PIE_CHART': CustomPieChart,
  'LINE_CHART': CycleLineChart,
  'COMBO_CHART': RevenueComboChart,
  'MAP': BusinessMap
};

// Map dataKeys to mock data
const DATA_SOURCES: Record<string, any> = {
  'metrics': mockDashboardMetrics,
  'origins': originsData,
  'funnel': funnelData,
  'salesByPower': salesByPowerData,
  'lossReasons': lossReasonsData,
  'salesCycle': salesCycleData,
  'revenue': revenueData,
  'map': {}
};

const Dashboard: React.FC = () => {
  const { widgets, isEditMode, toggleEditMode, addWidget, removeWidget, exportWidgetData, resetLayout } = useDashboard();
  const [activeTab, setActiveTab] = useState('Visão Geral');

  const tabs = ['Visão Geral', 'Tarefas', 'Etapas', 'Comercial', 'Ranking', 'Metas', 'Vendas', 'Comissão', 'Mapa', 'Ligações'];

  const renderWidget = (widget: DashboardWidget) => {
    const Component = WIDGET_COMPONENTS[widget.type];
    const data = widget.dataKey ? DATA_SOURCES[widget.dataKey] : [];

    if (!Component) return null;

    return (
      <div className={`bg-white p-6 rounded-lg shadow-sm border ${isEditMode ? 'border-dashed border-primary bg-blue-50/50' : 'border-slate-200'} relative group transition-all duration-200`}>
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-navy-900">{widget.title}</h3>
          
          <div className="flex items-center gap-2">
            {/* Edit Mode Controls */}
            {isEditMode && (
              <button 
                onClick={() => removeWidget(widget.id)}
                className="p-1.5 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                title="Remover Widget"
              >
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
            )}

            {/* Export Button (Always visible or conditional) */}
            <button 
              onClick={() => exportWidgetData(widget.id)}
              className="flex items-center gap-1 bg-navy-900 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-navy-800 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              <span className="hidden sm:inline">Exportar</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="w-full relative z-0">
          {widget.type === 'METRICS_ROW' ? (
             <Component metrics={data} />
          ) : (
             <Component data={data} {...widget.config} />
          )}
        </div>

        {/* Edit Overlay */}
        {isEditMode && (
            <div className="absolute inset-x-0 bottom-0 h-1 bg-primary/20 cursor-move"></div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 max-w-full mx-auto w-full bg-[#f6f7f8] min-h-screen relative">
      
      {/* Top Controls */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-2">
        <nav className="flex space-x-6 overflow-x-auto pb-2 custom-scrollbar flex-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap pb-2 text-sm font-bold border-b-2 transition-colors duration-200 ${
                activeTab === tab 
                  ? 'border-navy-900 text-navy-900' 
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        
        <div className="flex items-center gap-2 mb-2 ml-4">
            {isEditMode ? (
                <>
                  <button onClick={() => addWidget('BAR_CHART', 'Novo Gráfico')} className="px-3 py-1.5 bg-green-600 text-white rounded text-xs font-bold hover:bg-green-700 gap-1 flex items-center">
                      <span className="material-symbols-outlined text-sm">add</span> Add Card
                  </button>
                  <button onClick={resetLayout} className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-xs font-bold hover:bg-slate-300">Reset</button>
                  <button onClick={toggleEditMode} className="px-3 py-1.5 bg-primary text-white rounded text-xs font-bold hover:bg-blue-700">Salvar</button>
                </>
            ) : (
                <button onClick={toggleEditMode} className="px-3 py-1.5 border border-slate-300 text-slate-600 rounded text-xs font-bold hover:bg-slate-50 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">edit</span> Editar Dashboard
                </button>
            )}
        </div>
      </div>

      {/* Dynamic Grid Layout */}
      {/* 
         We are using a simplistic grid mapping here. 
         Full width items get col-span-2 (on lg). 
         Half width items get col-span-1.
      */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {widgets.map((widget) => (
           <div key={widget.id} className={`${widget.size === 'full' ? 'lg:col-span-2' : 'lg:col-span-1'}`}>
              {renderWidget(widget)}
           </div>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
