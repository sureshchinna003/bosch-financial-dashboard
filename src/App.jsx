import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import AnalyticsChart from './components/AnalyticsChart';
import MostSpendingList from './components/MostSpendingList';
import TransactionsTable from './components/TransactionsTable';
import SavingHistoryChart from './components/SavingHistoryChart';
import { Wallet, CreditCard, TrendingUp } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState({ name: "Henry Norman", avatar: "" });
  const [metrics, setMetrics] = useState({ balance: 0, spending: 0, earnings: 0, balanceChange: "", spendingChange: "", earningsChange: "" });
  const [earningsGraph, setEarningsGraph] = useState([]); 
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [savingHistory, setSavingHistory] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:5000/profile').then(res => res.json()).catch(() => null),
      fetch('http://localhost:5000/metrics').then(res => res.json()).catch(() => null),
      fetch('http://localhost:5000/transactions').then(res => res.json()).catch(() => null),
      fetch('http://localhost:5000/analytics').then(res => res.json()).catch(() => null),
      fetch('http://localhost:5000/savingHistory').then(res => res.json()).catch(() => null)
    ])
    .then(([profileData, metricsData, transactionsData, analyticsData, savingHistoryData]) => {
      if (profileData) setProfile(profileData);
      if (analyticsData) setAnalytics(analyticsData);
      if (savingHistoryData) setSavingHistory(savingHistoryData);
      
      if (metricsData) {
        setMetrics(metricsData);
        if (metricsData.sparklineTrend) {
          setEarningsGraph(metricsData.sparklineTrend);
        }
      }
      
      if (transactionsData && transactionsData.length > 0) {
        const strictTimelineDates = ["10 Jan 2025", "18 Jan 2025", "25 Jan 2025"];
        const dynamicTransactions = transactionsData.map((tx, index) => ({
          ...tx,
          date: strictTimelineDates[index] || tx.date
        }));
        setTransactions(dynamicTransactions);
      }
    })
    .catch((err) => console.error("API Connection Error:", err));
  }, []);

  return (
    // FIX: Changed 'w-screen' to 'w-full' and added 'overflow-x-hidden' to banish the bottom scrollbar
    <div className="flex min-h-screen w-full bg-[#FAF9F5] text-slate-800 overflow-y-auto overflow-x-hidden antialiased">
      <Sidebar />
      
      {/* Scrollable Master Container Frame */}
      {/* FIX: Set max-w-[1280px] to elegantly group cards together relative to the sidebar */}
      <div className="flex-1 flex flex-col p-5 lg:p-6 max-w-[1280px] mx-auto w-full overflow-hidden">
        <Header profile={profile} />
        
        {/* Dynamic Inner Layout Body - Using tighter gap-5 tracking */}
        <div className="flex flex-col mt-5 gap-5 w-full">
          
          {/* Row 1: Top Metric summary indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <StatCard 
              title="Total Balance" 
              amount={metrics.balance} 
              change={metrics.balanceChange} 
              updateTime={metrics.balanceTime || "1d ago"} 
              icon={<Wallet size={18} />} 
            />
            <StatCard 
              title="Total Spending" 
              amount={metrics.spending} 
              change={metrics.spendingChange} 
              updateTime={metrics.spendingTime || "30m ago"} 
              icon={<CreditCard size={18} />} 
            />
            <StatCard 
              title="Monthly Earnings" 
              amount={metrics.earnings} 
              change={metrics.earningsChange} 
              updateTime={metrics.earningsTime || "30m ago"} 
              icon={<TrendingUp size={18} />} 
              showGraph={true} 
              graphData={earningsGraph} 
            />
          </div>

          {/* Row 2: Analytics Reports & Most Spending Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
              <AnalyticsChart chartData={analytics} />
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
              <MostSpendingList />
            </div>
          </div>

          {/* Row 3: Latest Transactions & Saving History Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
              <TransactionsTable transactions={transactions} />
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
              <SavingHistoryChart data={savingHistory} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}