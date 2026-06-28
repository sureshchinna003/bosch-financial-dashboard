import React from 'react';
import { ArrowUpRight, Footprints, Laptop, Layers } from 'lucide-react';

export default function MostSpendingList() {
  const spending = [
    { name: 'Sneakers', desc: '2 Pair Of Shoes', amount: '-$2,242', icon: <Footprints size={16} /> },
    { name: 'Apple Mac', desc: 'MacBook 16-Inch', amount: '-$1,745', icon: <Laptop size={16} /> },
    { name: 'Ui8 Market', desc: 'Lifetime All Access', amount: '-$1,278', icon: <Layers size={16} /> },
  ];

  return (
    /* h-full and flex-col allow the component to stretch to match the chart card perfectly */
    <div className="w-full h-full flex flex-col justify-between">
      
      {/* Header Panel */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#06372B] rounded-xl flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h2 className="text-[15px] font-semibold text-[#5A6A65]">Most Spending</h2>
        </div>
        <ArrowUpRight size={16} className="text-[#A2B1A9] cursor-pointer hover:text-slate-600" />
      </div>

      {/* List Container: flex-1 and justify-around spreads items out perfectly to eliminate bottom gaps */}
      <div className="flex-1 flex flex-col justify-around min-h-[200px]">
        {spending.map((item, idx) => (
          <div 
            key={idx} 
            className="flex items-center justify-between p-3.5 bg-[#EEF2F6] rounded-xl border border-slate-200/40 my-1 transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#92A39C] text-white flex items-center justify-center shadow-inner">
                {item.icon}
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-[#2A3B35] tracking-tight">{item.name}</h4>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{item.desc}</p>
              </div>
            </div>
            <span className="text-sm font-extrabold text-[#2A3B35] tracking-tight">{item.amount}</span>
          </div>
        ))}
      </div>

    </div>
  );
}