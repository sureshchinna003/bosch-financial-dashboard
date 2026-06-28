import React from 'react';
import { LayoutGrid, MessageSquare, Wallet, CreditCard, BarChart2, Settings, ShieldCheck } from 'lucide-react';

export default function Sidebar() {
  const menuItems = [
    { name: 'Overview', icon: <LayoutGrid size={18} />, active: true },
    { name: 'Message', icon: <MessageSquare size={18} /> },
    { name: 'My wallet', icon: <Wallet size={18} /> },
    { name: 'Credit Card', icon: <CreditCard size={18} /> },
    { name: 'Analytics', icon: <BarChart2 size={18} /> },
    { name: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-64 min-h-screen bg-white border-r border-slate-100 p-6 flex flex-col justify-between">
      <div>
        {/* Logo and Icon match */}
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="text-[#06372B] font-black text-xl flex items-center gap-1.5">
           <svg className="w-5.5 h-6.5" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Left - Light Pink Box */}
      <rect x="0" y="0" width="12" height="10" rx="1.5" fill="#818CF8" />
      {/* Top Right - Cyan/Teal Box */}
      <rect x="15" y="4" width="12" height="10" rx="1.5" fill="#34D399" />
      {/* Bottom Left - Purple Box */}
      <rect x="4" y="15" width="12" height="10" rx="1.5" fill="#18392b" />
    </svg>
                    <h1 className="text-3xl font-bold text-brandGreen">betakit</h1>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                item.active
                  ? 'bg-[#EBF5F1] text-[#06372B]'
                  : 'text-[#8A94A6] hover:bg-slate-50 hover:text-[#1E2640]'
              }`}
            >
              <span className={item.active ? 'text-[#06372B]' : 'text-[#8A94A6]'}>
                {item.icon}
              </span>
              {item.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Upgrade Pro Widget */}
      <div className="bg-[#EBF5F1] p-5 rounded-2xl relative overflow-hidden flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
          <span className="text-xl">💡</span>
        </div>
        <h4 className="text-sm font-extrabold text-[#06372B]">Upgrade to pro</h4>
        <p className="text-[#8A94A6] text-[11px] font-medium mt-1 mb-4">
          Discover the benefits of an upgraded account.
        </p>
        <button className="w-full bg-[#06372B] text-white text-xs font-bold py-3 rounded-xl hover:bg-opacity-90 shadow-md shadow-[#06372B]/10 transition">
          UPGRADE NOW $20
        </button>
      </div>
    </div>
  );
}