
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DashboardWidget, DashboardWidgetType } from '../types';
import { logSecurityEvent, sanitizeInput, secureDownload, validateExportPermission } from '../utils/security';

// --- Default Widgets (Initial State) ---
const INITIAL_LAYOUT: DashboardWidget[] = [
  { id: 'w1', type: 'METRICS_ROW', title: 'Visão Geral', size: 'full', dataKey: 'metrics' },
  { id: 'w2', type: 'BAR_CHART', title: 'Origens de Tráfego', size: 'full', dataKey: 'origins' },
  { id: 'w3', type: 'FUNNEL_CHART', title: 'Funil de Conversão (Geral)', size: 'full', dataKey: 'funnel' },
  { id: 'w4', type: 'PIE_CHART', title: 'Vendas por Categoria', size: 'half', dataKey: 'salesByPower' },
  { id: 'w5', type: 'PIE_CHART', title: 'Motivos de Perdas', size: 'half', dataKey: 'lossReasons' },
  { id: 'w6', type: 'LINE_CHART', title: 'Ciclo de Vendas', size: 'half', dataKey: 'salesCycle' },
  { id: 'w7', type: 'COMBO_CHART', title: 'Faturamento', size: 'half', dataKey: 'revenue' },
  { id: 'w8', type: 'MAP', title: 'Mapa Global', size: 'full', dataKey: 'map' },
];

interface DashboardContextType {
  widgets: DashboardWidget[];
  isEditMode: boolean;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  toggleEditMode: () => void;
  addWidget: (type: DashboardWidgetType, title: string) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, updates: Partial<DashboardWidget>) => void;
  exportWidgetData: (widgetId: string) => void;
  resetLayout: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [widgets, setWidgets] = useState<DashboardWidget[]>(INITIAL_LAYOUT);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedLayout = localStorage.getItem('dashboard_layout');
    const savedSidebar = localStorage.getItem('sidebar_collapsed');
    
    if (savedLayout) {
      try {
        setWidgets(JSON.parse(savedLayout));
      } catch (e) {
        console.error("Failed to parse saved layout", e);
      }
    }

    if (savedSidebar) {
        setIsSidebarCollapsed(JSON.parse(savedSidebar));
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('dashboard_layout', JSON.stringify(widgets));
  }, [widgets]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(prev => {
        const newState = !prev;
        localStorage.setItem('sidebar_collapsed', JSON.stringify(newState));
        return newState;
    });
  };

  const toggleEditMode = () => {
    setIsEditMode(prev => !prev);
    logSecurityEvent('TOGGLE_EDIT_MODE', `User toggled edit mode to ${!isEditMode}`);
  };

  const addWidget = (type: DashboardWidgetType, title: string) => {
    const safeTitle = sanitizeInput(title);
    const newWidget: DashboardWidget = {
      id: crypto.randomUUID(),
      type,
      title: safeTitle,
      size: 'half',
      dataKey: 'generic' // In a real app, you'd select the data source
    };
    setWidgets(prev => [...prev, newWidget]);
    logSecurityEvent('ADD_WIDGET', `Added widget ${newWidget.id} of type ${type}`);
  };

  const removeWidget = (id: string) => {
    setWidgets(prev => prev.filter(w => w.id !== id));
    logSecurityEvent('REMOVE_WIDGET', `Removed widget ${id}`);
  };

  const updateWidget = (id: string, updates: Partial<DashboardWidget>) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const resetLayout = () => {
    setWidgets(INITIAL_LAYOUT);
    logSecurityEvent('RESET_LAYOUT', 'User reset dashboard layout');
  };

  const exportWidgetData = (widgetId: string) => {
    // 1. Authorization Check
    if (!validateExportPermission('admin')) {
      alert('Acesso negado: Você não tem permissão para exportar.');
      logSecurityEvent('EXPORT_DENIED', `User attempted to export widget ${widgetId} without permission`);
      return;
    }

    // 2. Fetch Data (Mock)
    // In a real app, fetch from API. Here we construct CSV string.
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget) return;

    const csvContent = "Category,Value\nItem A,100\nItem B,200"; // Mock content for demo
    
    // 3. Secure Download
    secureDownload(`dashboard_export_${sanitizeInput(widget.title)}`, csvContent);
    logSecurityEvent('EXPORT_SUCCESS', `Exported data for widget ${widgetId}`);
  };

  return (
    <DashboardContext.Provider value={{
      widgets,
      isEditMode,
      isSidebarCollapsed,
      toggleSidebar,
      toggleEditMode,
      addWidget,
      removeWidget,
      updateWidget,
      exportWidgetData,
      resetLayout
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) throw new Error("useDashboard must be used within a DashboardProvider");
  return context;
};
