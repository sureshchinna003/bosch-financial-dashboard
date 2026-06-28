import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

export default function Header({ profile }) {
  return (
    <header className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold text-brandGreen">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Let's see what we've got for you today</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2.5 bg-white rounded-full border border-gray-100 shadow-sm text-gray-400"><Search size={18} /></button>
        <button className="p-2.5 bg-white rounded-full border border-gray-100 shadow-sm text-gray-400 relative">
          <Bell size={18} /><span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 bg-white pl-2 pr-4 py-1.5 rounded-full border border-gray-100 shadow-sm cursor-pointer">
          <img 
           src={profile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80"} 
            alt="User Avatar" className="w-10 h-10 rounded-full object-cover"/>
          <span className="text-sm font-semibold text-gray-700">{profile?.name || "Loading..."}</span>
          <ChevronDown size={14} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}