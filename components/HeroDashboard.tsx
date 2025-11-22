import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Bitcoin, Activity, Wallet, Bell, Settings, Search, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const data = [
  { name: '1H', value: 24000 },
  { name: '2H', value: 24200 },
  { name: '3H', value: 23800 },
  { name: '4H', value: 24500 },
  { name: '5H', value: 24100 },
  { name: '6H', value: 24800 },
  { name: '7H', value: 24600 },
  { name: '8H', value: 25100 },
  { name: '9H', value: 24900 },
  { name: '10H', value: 25400 },
  { name: '11H', value: 25200 },
  { name: '12H', value: 26000 },
];

export const HeroDashboard: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.2, type: "spring" }}
      className="relative mx-auto max-w-5xl w-full perspective-1000"
    >
      {/* Glass Container */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0F1322]/80">
        
        {/* Mock Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="h-4 w-[1px] bg-white/10 mx-2 hidden md:block" />
            <div className="hidden md:flex items-center gap-2 text-textGray text-sm bg-white/5 px-3 py-1.5 rounded-md">
              <Search size={14} />
              <span>Search assets...</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-textGray">
            <Bell size={18} className="hover:text-white cursor-pointer" />
            <Settings size={18} className="hover:text-white cursor-pointer" />
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary" />
          </div>
        </div>

        {/* Mock Body */}
        <div className="flex flex-col md:flex-row h-[400px] md:h-[500px]">
          
          {/* Sidebar */}
          <div className="w-16 border-r border-white/5 hidden md:flex flex-col items-center py-6 gap-8 text-textGray">
            <div className="p-2 rounded-lg bg-primary/20 text-primary"><Activity size={20} /></div>
            <Wallet size={20} className="hover:text-white transition-colors cursor-pointer" />
            <Bitcoin size={20} className="hover:text-white transition-colors cursor-pointer" />
          </div>

          {/* Main Chart Area */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Bitcoin size={24} className="text-[#F7931A]" />
                  <h3 className="text-xl font-bold text-white">Bitcoin <span className="text-textGray font-normal text-sm ml-1">BTC/USD</span></h3>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-white">$26,000.00</span>
                  <span className="flex items-center text-success text-sm font-medium bg-success/10 px-2 py-0.5 rounded">
                    <ArrowUpRight size={14} className="mr-1" /> +2.4%
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                 {['1H', '1D', '1W', '1M', '1Y'].map((t, i) => (
                   <button key={t} className={`px-3 py-1 rounded text-xs font-medium transition-colors ${i === 1 ? 'bg-white/10 text-white' : 'text-textGray hover:text-white'}`}>
                     {t}
                   </button>
                 ))}
              </div>
            </div>

            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#19E38A" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#19E38A" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#13172A', borderColor: '#1E2237', color: '#fff' }} 
                    itemStyle={{ color: '#19E38A' }}
                  />
                  <XAxis dataKey="name" hide />
                  <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#19E38A" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Panel (Order Book Mock) */}
          <div className="w-64 border-l border-white/5 p-4 hidden lg:block">
            <h4 className="text-sm font-semibold text-textGray mb-4">Market Trades</h4>
            <div className="space-y-3">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span className={i % 2 === 0 ? "text-success" : "text-red-400"}>
                    {25900 + Math.floor(Math.random() * 200)}.00
                  </span>
                  <span className="text-textGray">0.0{Math.floor(Math.random() * 90)} BTC</span>
                  <span className="text-white/40">{Math.floor(Math.random() * 59)}s</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/5">
                <button className="w-full bg-success hover:bg-success/90 text-background font-bold py-2 rounded mb-2 transition-colors">Buy BTC</button>
                <button className="w-full bg-red-500 hover:bg-red-500/90 text-white font-bold py-2 rounded transition-colors">Sell BTC</button>
            </div>
          </div>

        </div>
      </div>
      
      {/* Decorative Glow behind dashboard */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-20 -z-10 animate-pulse" />
    </motion.div>
  );
};
