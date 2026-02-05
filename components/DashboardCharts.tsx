
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, LineChart, Line, ComposedChart, Legend,
  AreaChart, Area
} from 'recharts';

interface ChartProps {
  data: any[];
}

// --- Metrics Row (Generic) ---
export const MetricsRow: React.FC<{ metrics: any }> = ({ metrics }) => {
  const cards = [
    metrics.contacts,
    metrics.businesses,
    metrics.proposals,
    metrics.acceptedProposals,
    metrics.sales
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h3 className="font-bold text-navy-900 text-lg mb-4">{card.label}</h3>
          
          <div className="space-y-1">
            {card.subtext && <p className="text-xs text-slate-500">{card.subtext}</p>}
            
            {card.unique !== undefined ? (
               <>
                 <p className="text-sm font-semibold text-slate-700">Quantidade: {card.count}</p>
                 <p className="text-sm text-slate-500">Únicas: {card.unique}</p>
                 {card.power && <p className="text-sm text-slate-500">{card.power}</p>}
               </>
            ) : card.value && !card.totalValue ? (
                <>
                  <p className="text-sm font-semibold text-slate-700">Quantidade: {card.count}</p>
                  <p className="text-sm text-green-600 font-bold">{card.value}</p>
                </>
            ) : card.totalValue ? (
                <>
                  <p className="text-sm font-semibold text-slate-700">Quantidade: {card.count}</p>
                  <p className="text-sm text-green-600 font-bold">Valor total: {card.totalValue}</p>
                  <p className="text-xs text-slate-500">Ticket Médio: {card.avgTicket}</p>
                  <p className="text-xs text-slate-500">Ciclo: {card.salesCycle}</p>
                  <p className="text-xs text-slate-500">Conv.: {card.conversionRate}</p>
                </>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- Origins Chart ---
export const OriginsChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="horizontal" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px' }} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

// --- Smooth Wave Funnel Chart (New Request) ---
export const SmoothFunnelChart: React.FC<ChartProps> = ({ data }) => {
  // Mocking conversion percentages based on drops in value for visual labels
  const steps = data.map((d, i) => {
    const prev = data[i-1]?.value || d.value;
    const percent = Math.round((d.value / prev) * 100);
    return { ...d, percent: i === 0 ? '100%' : `${percent}%` };
  });

  return (
    <div className="w-full h-[350px] bg-[#1e293b] rounded-xl p-6 relative overflow-hidden flex flex-col">
       {/* Labels Row */}
       <div className="flex justify-between text-slate-400 text-xs font-bold mb-4 px-4 uppercase tracking-wider">
          {data.map((item, idx) => (
            <div key={idx} className="text-center w-1/5">{item.name}</div>
          ))}
       </div>

       {/* The Chart Area */}
       <div className="flex-1 relative">
         <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
               <defs>
                  <linearGradient id="funnelGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="40%" stopColor="#3b82f6" />
                    <stop offset="70%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
               </defs>
               {/* We need a "centered" stream graph effect. 
                   Since Recharts Area is usually from bottom-up, we can simulate a symmetric shape 
                   by transforming the data or just using a visual trick. 
                   Actually, simplest way to get that "Wave" looks in pure SVG is Custom.
                   But let's try a stacked area approach or just Draw simple Paths.
               */}
            </AreaChart>
         </ResponsiveContainer>
         
         {/* Custom SVG Overlay for the Wave - Easier to control visuals than Recharts for this specific shape */}
         <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
             {/* 
                We draw a path that varies in height. 
                Start: Height 100%. End: Height 10%.
                Center Y = 50%.
             */}
             <path d="M0,20 Q150,20 250,100 T500,100 T750,120 T1000,130 
                      L1000,170 T750,180 T500,200 T250,200 Q150,280 0,280 Z" 
                   fill="url(#funnelGradientCustom)" 
                   className="drop-shadow-lg"
             />
             <defs>
                <linearGradient id="funnelGradientCustom" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0284c7" /> {/* Sky Blue */}
                    <stop offset="50%" stopColor="#6366f1" /> {/* Indigo */}
                    <stop offset="100%" stopColor="#ec4899" /> {/* Pink */}
                </linearGradient>
             </defs>
             
             {/* Divider Lines */}
             <line x1="20%" y1="0" x2="20%" y2="100%" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
             <line x1="40%" y1="0" x2="40%" y2="100%" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
             <line x1="60%" y1="0" x2="60%" y2="100%" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
             <line x1="80%" y1="0" x2="80%" y2="100%" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
         </svg>

         {/* Data Overlay */}
         <div className="absolute inset-0 flex justify-between items-center px-4">
             {steps.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center w-1/5 z-10">
                   <span className="text-white font-black text-2xl drop-shadow-md">{item.percent}</span>
                   <span className="text-slate-300 text-xs mt-2 font-mono">{item.value.toLocaleString()}</span>
                </div>
             ))}
         </div>

       </div>
    </div>
  );
};

// --- Pie/Donut Chart ---
export const CustomPieChart: React.FC<ChartProps & { innerRadius?: number }> = ({ data, innerRadius = 0 }) => {
  return (
    <div className="flex flex-col h-full">
         <ResponsiveContainer width="100%" height={250}>
        <PieChart>
        <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={80}
            dataKey="value"
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: '8px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// --- Line Chart ---
export const CycleLineChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="month" tick={{ fontSize: 10 }} />
        <YAxis yAxisId="left" tick={{ fontSize: 10 }} />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} />
        <Tooltip contentStyle={{ borderRadius: '8px' }} />
        <Legend />
        <Line yAxisId="left" type="monotone" dataKey="cycle" name="Ciclo (Dias)" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
        <Line yAxisId="right" type="monotone" dataKey="ticket" name="Ticket Médio" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

// --- Combo Chart ---
export const RevenueComboChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="month" />
        <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
        <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
        <Tooltip contentStyle={{ borderRadius: '8px' }} />
        <Legend />
        <Bar yAxisId="left" dataKey="revenue" name="Faturamento" barSize={20} fill="#413ea0" radius={[4, 4, 0, 0]} />
        <Line yAxisId="right" type="monotone" dataKey="sales" name="Vendas" stroke="#ff7300" strokeWidth={2} />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

// --- Business Map (General) ---
export const BusinessMap: React.FC = () => {
  return (
    <div className="bg-slate-100 rounded-lg w-full h-[300px] overflow-hidden relative flex items-center justify-center border border-slate-200">
      <div className="absolute inset-0 bg-[#e2e8f0]">
         <div className="absolute inset-0 opacity-20" 
              style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
         </div>
      </div>
      
      {/* World Map SVG (Simplified) */}
      <svg viewBox="0 0 1000 500" className="w-full h-full opacity-60">
        <path d="M250,150 Q200,100 150,150 T50,200 T150,350 T300,400 T350,250 T250,150" fill="#94a3b8" />
        <path d="M450,100 Q500,50 550,100 T650,150 T550,300 T450,350 T400,200 T450,100" fill="#94a3b8" />
        <path d="M700,100 Q750,50 850,100 T950,150 T850,300 T750,250 T700,100" fill="#94a3b8" />
      </svg>

      {/* Pins */}
      <div className="absolute top-1/2 left-[30%] translate-x-[-10px] translate-y-[20px] group">
          <span className="material-symbols-outlined text-red-600 text-3xl drop-shadow-xl cursor-pointer hover:scale-125 transition-transform animate-bounce">location_on</span>
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white px-2 py-1 rounded shadow text-xs whitespace-nowrap hidden group-hover:block z-10">Matriz</div>
      </div>
      
      <p className="absolute bottom-4 right-4 text-xs text-slate-400 font-mono">Global Coverage Map</p>
    </div>
  );
};
