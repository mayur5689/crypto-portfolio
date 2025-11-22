import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, CheckCircle2, Bell, 
  ArrowUpRight, ArrowDownLeft, RefreshCw, Wallet, 
  Search, Wifi
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Button } from './ui/Button';

// --- Mock Data ---

const balanceData = [
  { value: 1000 }, { value: 1200 }, { value: 1100 }, { value: 1300 }, 
  { value: 1250 }, { value: 1400 }, { value: 1350 }, { value: 1500 },
  { value: 1450 }, { value: 1600 }, { value: 1550 }, { value: 1700 },
  { value: 1650 }, { value: 1800 }, { value: 1750 }, { value: 1900 },
  { value: 1850 }, { value: 2000 }, { value: 2100 }, { value: 2200 }
];

const assets = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$26,400', change: '+2.4%', isUp: true },
  { name: 'Ethereum', symbol: 'ETH', price: '$1,640', change: '+1.8%', isUp: true },
  { name: 'Solana', symbol: 'SOL', price: '$22.50', change: '-0.5%', isUp: false },
  { name: 'Cardano', symbol: 'ADA', price: '$0.35', change: '+0.2%', isUp: true },
  { name: 'Ripple', symbol: 'XRP', price: '$0.52', change: '-1.1%', isUp: false },
];

// --- Helper Component: Floating Card ---

const FloatingCard = () => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    animate={{ y: [-5, 5, -5], rotate: [12, 14, 12] }}
    className="absolute top-20 -right-16 md:-right-32 z-0 block pointer-events-none"
  >
    <div className="w-48 h-64 md:w-60 md:h-80 bg-gradient-to-bl from-[#2a2f45] to-[#0C0F1A] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden">
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      
      {/* Card Header */}
      <div className="flex justify-between items-start relative z-10">
        <div className="w-11 h-8 rounded bg-white/10 flex items-center justify-center border border-white/5 backdrop-blur-md">
             <div className="w-7 h-5 border border-white/30 rounded-[2px] grid grid-cols-2 gap-[1px]">
                 <div className="bg-white/20"></div>
                 <div className="bg-white/20"></div>
             </div>
        </div>
        <div className="flex flex-col items-end">
            <span className="font-bold italic text-white text-xl tracking-wider">VISA</span>
            <span className="text-[8px] text-white/80 font-mono uppercase">Debit</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 mt-4">
         <div className="flex items-center gap-2 mb-6">
            <Wifi size={20} className="rotate-90 text-white" />
         </div>
         
         <div className="font-mono text-white text-lg md:text-xl tracking-[0.15em] drop-shadow-lg whitespace-nowrap">
            •••• 4289
         </div>
      </div>

      {/* Card Footer */}
      <div className="flex justify-between items-end relative z-10">
         <div>
            <div className="text-[9px] text-textGray uppercase tracking-wider mb-1">Card Holder</div>
            <div className="text-white text-xs font-medium tracking-wide">JOHN DOE</div>
         </div>
          <div className="text-right">
            <div className="text-[9px] text-textGray uppercase tracking-wider mb-1">Expires</div>
            <div className="text-white text-xs font-medium tracking-wide">12/28</div>
         </div>
      </div>
    </div>
  </motion.div>
);

// --- Phone Component ---

const PhoneMockup = () => {
  return (
    <div className="relative mx-auto w-[260px] h-[380px] md:w-[300px] md:h-[450px] z-10" style={{ perspective: "1000px" }}>
      
      <FloatingCard />

      <motion.div 
        initial={{ opacity: 0, y: 50, rotateY: 0, rotateX: 0 }}
        whileInView={{ opacity: 1, y: 0, rotateY: -12, rotateX: 5 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-full transform-style-3d"
      >
        {/* BACKING PLATE: Blocks the card from showing through the faded phone. Removed bottom radius and border for cut-off look */}
        <div className="absolute inset-0 bg-[#0F1322] rounded-t-[40px] rounded-b-none shadow-[0_0_0_10px_#0F1322,0_0_0_11px_#0F1322] border-[3px] border-[#0F1322] border-b-0 z-0" />

        {/* PHONE CHASSIS: Visible content with mask to fade at bottom. Removed bottom radius and border for cut-off look */}
        <div className="absolute inset-0 bg-[#1E1E1E] rounded-t-[40px] rounded-b-none shadow-[0_0_0_10px_#1E1E1E,0_0_0_11px_#333] overflow-hidden border-[3px] border-[#333] border-b-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] z-10">
          
          {/* Notch & Sensors */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[22px] bg-[#1E1E1E] rounded-b-[14px] z-30 flex justify-center items-end pb-1 gap-2">
              <div className="w-8 h-1 rounded-full bg-[#333]"></div>
              <div className="w-1 h-1 rounded-full bg-[#333]"></div>
          </div>

          {/* Status Bar */}
          <div className="absolute top-2.5 left-5 right-5 flex justify-between items-center z-20 text-[9px] font-medium text-white">
            <span>9:41</span>
            <div className="flex gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                <div className="w-3.5 h-2.5 rounded-[2px] border border-white/20"></div>
            </div>
          </div>

          {/* Screen Content */}
          <div className="w-full h-full bg-[#0C0F1A] pt-10 pb-16 px-4 flex flex-col overflow-hidden font-sans text-white relative">
              
              {/* App Header */}
              <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-white">
                          JD
                      </div>
                      <div>
                          <div className="text-[9px] text-textGray">Welcome back</div>
                          <div className="text-xs font-bold">John Doe</div>
                      </div>
                  </div>
                  <div className="p-1.5 rounded-full bg-white/5 relative">
                      <Bell size={14} />
                      <div className="absolute top-1 right-1 w-1 h-1 bg-red-500 rounded-full border border-[#0C0F1A]"></div>
                  </div>
              </div>

              {/* Balance Card */}
              <div className="bg-gradient-to-br from-[#13172A] to-[#0F1322] border border-white/10 rounded-2xl p-4 mb-5 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
                  
                  <div className="text-[9px] text-textGray mb-1 flex items-center gap-1">
                      Total Balance <ArrowUpRight size={9} className="text-success" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">$124,500<span className="text-sm text-white/50">.00</span></h2>
                  
                  <div className="h-[50px] -mx-2 mb-1">
                      <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={balanceData}>
                          <defs>
                              <linearGradient id="phoneBalanceGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#6A5CFF" stopOpacity={0.4}/>
                              <stop offset="100%" stopColor="#6A5CFF" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <Area 
                              type="monotone" 
                              dataKey="value" 
                              stroke="#6A5CFF" 
                              strokeWidth={2} 
                              fill="url(#phoneBalanceGrad)" 
                          />
                          </AreaChart>
                      </ResponsiveContainer>
                  </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                  {[
                      { icon: ArrowUpRight, label: "Send" },
                      { icon: ArrowDownLeft, label: "Receive" },
                      { icon: RefreshCw, label: "Swap" },
                      { icon: Wallet, label: "Earn" }
                  ].map((item, i) => (
                      <div key={i} className="flex flex-col items-center gap-1.5 group cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-primary/20 transition-colors flex items-center justify-center text-white">
                              <item.icon size={18} />
                          </div>
                          <span className="text-[9px] text-textGray group-hover:text-white transition-colors">{item.label}</span>
                      </div>
                  ))}
              </div>

              {/* Asset List */}
              <div className="flex-1 overflow-hidden flex flex-col">
                  <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-xs">My Assets</h3>
                      <Search size={12} className="text-textGray" />
                  </div>
                  <div className="flex-1 space-y-1 pr-1">
                      {assets.map((asset, i) => (
                          <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                              <div className="flex items-center gap-2.5">
                                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center font-bold text-[9px] text-white">
                                      {asset.symbol[0]}
                                  </div>
                                  <div>
                                      <div className="text-xs font-medium">{asset.name}</div>
                                      <div className="text-[9px] text-textGray">{asset.symbol}</div>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <div className="text-xs font-medium">{asset.price}</div>
                                  <div className={`text-[9px] ${asset.isUp ? 'text-success' : 'text-red-400'}`}>
                                      {asset.change}
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

          </div>
          
          {/* Glossy Reflection */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none z-40"></div>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Component ---

export const PortfolioSection: React.FC = () => {
  const features = [
    "Real-time profit/loss tracking",
    "Automated trading bots",
    "Customizable price alerts",
    "Seamless mobile integration"
  ];

  return (
    <section className="pt-24 pb-12 bg-[#0F1322] relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content - Left Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6 leading-tight">
                Manage your portfolio <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">from anywhere</span>
              </h2>
              <p className="text-textGray text-lg mb-8 leading-relaxed">
                Stay connected to the markets 24/7 with our top-rated mobile app. Execute trades, track your portfolio, and set alerts on the go.
              </p>
              
              <ul className="space-y-4 mb-10">
                {features.map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center text-success shrink-0">
                      <CheckCircle2 size={14} />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
              
              {/* Buttons */}
              <div className="flex flex-row gap-4">
                <Button className="whitespace-nowrap flex-shrink-0" icon={<ArrowRight size={16} />}>
                    Download App
                </Button>
                <Button variant="outline" className="whitespace-nowrap flex-shrink-0" icon={<ArrowUpRight size={16} />}>
                    View Features
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Phone Mockup - Right Side */}
          <div className="relative flex justify-center lg:justify-end py-10 lg:py-0">
             {/* Ambient Glow behind Phone */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[500px] bg-gradient-to-tr from-primary/20 to-secondary/20 blur-[60px] rounded-full pointer-events-none" />
             
             <PhoneMockup />
          </div>

        </div>
      </div>
    </section>
  );
};