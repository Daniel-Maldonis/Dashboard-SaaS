import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { BarChart3, PieChartIcon, Flame, CalendarRange } from 'lucide-react';
import { 
  PROJECT_ANALYTICS_WEEKLY, 
  CATEGORY_DISTRIBUTION, 
  PROJECT_BURNDOWN_DATA 
} from '../data';

export default function InteractiveCharts() {
  const [chartMode, setChartMode] = useState<'velocity' | 'burndown'>('velocity');

  const COLORS = ['#3b82f6', '#6366f1', '#a855f7', '#10b981'];

  // Custom tooltips for premium aesthetic
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3 rounded-lg border border-slate-800 shadow-xl text-xs font-sans">
          <p className="font-semibold text-slate-200 mb-1">{label}</p>
          {payload.map((item: any, idx: number) => (
            <div key={idx} className="flex items-center gap-2 mt-1">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-slate-400 capitalize">{item.name}:</span>
              <span className="font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Primary Area / Line Chart Card (Left 2/3) */}
      <div className="lg:col-span-2 bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 hover:shadow-lg transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="font-display font-semibold text-sm text-slate-800 flex items-center gap-2">
              <BarChart3 size={16} className="text-indigo-600" />
              Project Performance Engine
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Analyze sprint execution rates, completed tasks, and scope velocity</p>
          </div>

          {/* Chart Toggle */}
          <div className="flex bg-slate-50 border border-slate-100 p-1 rounded-lg self-start">
            <button
              onClick={() => setChartMode('velocity')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-semibold transition cursor-pointer ${
                chartMode === 'velocity' 
                  ? 'bg-white text-indigo-600 shadow-xs border border-slate-100' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <CalendarRange size={12} />
              Weekly Velocity
            </button>
            <button
              onClick={() => setChartMode('burndown')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-semibold transition cursor-pointer ${
                chartMode === 'burndown' 
                  ? 'bg-white text-indigo-600 shadow-xs border border-slate-100' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Flame size={12} />
              Sprint Burndown
            </button>
          </div>
        </div>

        {/* Chart Window */}
        <div className="h-64 w-full text-xs">
          <ResponsiveContainer width="100%" height="100%">
            {chartMode === 'velocity' ? (
              <AreaChart data={PROJECT_ANALYTICS_WEEKLY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01}/>
                  </linearGradient>
                  <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="completed" 
                  name="Completed Tasks" 
                  stroke="#3b82f6" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorCompleted)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="points" 
                  name="Story Points Delivered" 
                  stroke="#6366f1" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorPoints)" 
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '10px', paddingTop: '15px' }} />
              </AreaChart>
            ) : (
              <AreaChart data={PROJECT_BURNDOWN_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIdeal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.05}/>
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorRemaining" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="sprint" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="ideal" 
                  name="Ideal Burndown" 
                  stroke="#94a3b8" 
                  strokeWidth={1.5} 
                  strokeDasharray="4 4"
                  fillOpacity={1} 
                  fill="url(#colorIdeal)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="remaining" 
                  name="Remaining Effort" 
                  stroke="#ef4444" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorRemaining)" 
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '10px', paddingTop: '15px' }} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut Chart Card (Right 1/3) */}
      <div className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-200 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-semibold text-sm text-slate-800 flex items-center gap-2 mb-1">
            <PieChartIcon size={16} className="text-indigo-600" />
            Workspace Allocation
          </h3>
          <p className="text-[11px] text-slate-400">Distribution of efforts across major team departments</p>
        </div>

        <div className="h-44 w-full flex items-center justify-center relative text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={CATEGORY_DISTRIBUTION}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
              >
                {CATEGORY_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Centered label inside donut chart */}
          <div className="absolute flex flex-col items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scope</span>
            <span className="text-base font-bold text-slate-700">100%</span>
          </div>
        </div>

        {/* Legend grid */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-50">
          {CATEGORY_DISTRIBUTION.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
              <div className="overflow-hidden">
                <p className="text-[10px] font-semibold text-slate-600 truncate">{item.name}</p>
                <p className="text-[9px] text-slate-400">{item.value}% allocation</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
