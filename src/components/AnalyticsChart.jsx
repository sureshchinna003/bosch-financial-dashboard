import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3, SlidersHorizontal } from 'lucide-react';

export default function AnalyticsChart({ chartData = [] }) {
  const fallbackData = [
    { name: 'Jan', Revenue: 42000, Expenses: 19000 },
    { name: 'Mar', Revenue: 38000, Expenses: 26000 },
    { name: 'May', Revenue: 22000, Expenses: 14000 },
    { name: 'Jul', Revenue: 44000, Expenses: 24000 },
    { name: 'Sep', Revenue: 49000, Expenses: 19000 },
    { name: 'Nov', Revenue: 30000, Expenses: 18000 },
  ];

  const data = chartData.length > 0 ? chartData : fallbackData;

  return (
    <div className="w-full h-[270px]">
      {/* Header Container */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#06372B] text-[#5CE196] rounded-xl">
            <BarChart3 size={18} />
          </div>
          <h2 className="text-[15px] font-semibold text-[#5A6A65]">Analytics Reports</h2>
        </div>
        
        {/* Legends + Missing Sliders Icon */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#5CE196]"></span>Revenue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#7C74BA]"></span>Expenses
            </span>
          </div>
          {/* Sliders filter icon wrapper matching target color */}
          <button className="p-2 text-slate-400 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 transition">
            <SlidersHorizontal size={14} className="text-[#1E2640]" />
          </button>
        </div>
      </div>

      {/* SVG Filters for the Custom Bar Shading/Shadows */}
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} barGap={8} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <filter id="barShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="3" dy="4" stdDeviation="0" floodColor="#000000" floodOpacity="0.07" />
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="0" vertical={false} stroke="#F8FAFC" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 600 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 600 }} tickFormatter={(v) => `${v/1000}k`} />
          <Tooltip cursor={{ fill: '#F8FAFC', opacity: 0.4 }} />
          
          {/* Much thicker barSize (24) with filter drop shadows attached */}
          <Bar dataKey="Revenue" fill="#5CE196" radius={[4, 4, 0, 0]} barSize={32} filter="url(#barShadow)" />
          <Bar dataKey="Expenses" fill="#7C74BA" radius={[4, 4, 0, 0]} barSize={32} filter="url(#barShadow)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}