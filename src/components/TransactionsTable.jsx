import React from 'react';
import { ArrowUpDown, Search } from 'lucide-react';

export default function TransactionsTable({ transactions = [] }) {
  return (
    <div className="w-full flex flex-col h-full justify-between">
      
      {/* Header Container */}
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#06372B] text-[#5CE196] rounded-xl flex items-center justify-center shadow-xs">
            <ArrowUpDown size={16} />
          </div>
          <h2 className="text-[15px] font-semibold text-[#5A6A65]">Latest Transactions</h2>
        </div>
        
        {/* Actions Layout */}
        <div className="flex items-center gap-2.5">
          <button className="w-8 h-8 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 transition">
            <Search size={14} className="text-[#5A6A65]" />
          </button>
          <button className="text-[11px] font-bold text-[#5A6A65] bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition">
            View All
          </button>
        </div>
      </div>

      {/* Clean Grid-Driven Table Block */}
      <div className="w-full flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse table-fixed">
          <thead>
            {/* FIX: Precise column widths balance the horizontal spacing across the layout */}
            <tr className="border-b border-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <th className="w-[30%] pb-3 font-bold">Name</th>
              <th className="w-[20%] pb-3 font-bold">Date</th>
              <th className="w-[20%] pb-3 font-bold">Status</th>
              <th className="w-[15%] pb-3 font-bold text-center">Method</th>
              <th className="w-[15%] pb-3 font-bold text-right pr-5">Amount</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-50/50">
            {transactions.map((tx) => (
              <tr key={tx.id} className="text-[13px] text-[#1E2640] font-medium hover:bg-slate-50/40 transition">
                
                {/* 1. Name Cell with Avatar Grouping */}
                <td className="py-3 flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 shrink-0">
                    <img 
                      src={tx.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${tx.name}`} 
                      alt={tx.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="truncate font-bold text-slate-700">{tx.name}</span>
                </td>

                {/* 2. Timeline Date Cell */}
                <td className="py-3 text-slate-400/90 font-semibold">{tx.date || "25 Jan 2025"}</td>

                {/* 3. Operational Status Badge */}
                <td className="py-3">
                  <span className={`inline-flex items-center text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                    tx.status === 'Completed' 
                      ? 'text-[#10B981] bg-[#E6F4EA]' 
                      : 'text-[#EF4444] bg-[#FCE8E6]'
                  }`}>
                    <span className={`w-1 h-1 rounded-full mr-1.5 ${tx.status === 'Completed' ? 'bg-[#10B981]' : 'bg-[#EF4444]'}`}></span>
                    {tx.status}
                  </span>
                </td>

                {/* 4. FIX: Compact, centered card method box */}
                <td className="py-3 text-center">
                  <div className="inline-flex items-center justify-center bg-white border border-slate-100 rounded-md px-2 py-1 shadow-2xs max-w-[54px] w-full mx-auto">
                    {/* Inline Visa Text-Logo configuration mimicking the mockup vector format */}
                    <span className="text-[12px] font-black italic tracking-tighter text-[#005477] select-none">
                      VISA
                    </span>
                  </div>
                </td>

                {/* 5. FIX: Text-right moves amounts away from center empty spaces */}
                <td className="py-3 text-right pr-5 font-black text-slate-800">
                  ${tx.amount}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}