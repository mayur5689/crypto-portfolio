'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Activity, ArrowUpRight, BarChart3, Terminal, Cpu, Globe } from 'lucide-react';

// --- Graphics Components ---

const CornerAccents = () => (
  <>
    {/* Top Left */}
    <div className="absolute top-0 left-0 w-px h-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:h-12" />
    <div className="absolute top-0 left-0 h-px w-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:w-12" />
    
    {/* Top Right */}
    <div className="absolute top-0 right-0 w-px h-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:h-12" />
    <div className="absolute top-0 right-0 h-px w-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:w-12" />
    
    {/* Bottom Right */}
    <div className="absolute bottom-0 right-0 w-px h-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:h-12" />
    <div className="absolute bottom-0 right-0 h-px w-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:w-12" />
    
    {/* Bottom Left */}
    <div className="absolute bottom-0 left-0 w-px h-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:h-12" />
    <div className="absolute bottom-0 left-0 h-px w-8 bg-primary/50 transition-all group-hover:bg-primary group-hover:w-12" />
  </>
);

const SecurityGraphic = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative min-h-[240px] overflow-hidden bg-[#0C0F1A]">
       {/* Matrix Grid */}
       <div className="absolute inset-0 opacity-20" 
            style={{ 
              backgroundImage: 'linear-gradient(#3D7EFF 1px, transparent 1px), linear-gradient(90deg, #3D7EFF 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} 
       />
       
       {/* Scanning Radar */}
       <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
             className="w-[300px] h-[300px] rounded-full border border-primary/20"
             animate={{ rotate: 360 }}
             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
             <div className="w-full h-1/2 bg-gradient-to-t from-primary/20 to-transparent origin-bottom blur-sm" />
          </motion.div>
       </div>
       
       {/* Central Shield Hub */}
       <div className="relative z-10">
         <motion.div 
           whileHover={{ scale: 1.1 }}
           className="bg-[#13172A] p-6 border border-primary shadow-[0_0_30px_rgba(106,92,255,0.2)] relative"
         >
            <Shield className="text-primary w-12 h-12" />
            {/* Decoration bits */}
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-white" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white" />
         </motion.div>
       </div>

       {/* Floating Data Nodes */}
       {[...Array(4)].map((_, i) => (
         <motion.div
            key={i}
            className="absolute p-2 bg-[#0C0F1A] border border-white/10 text-[10px] text-success font-mono"
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ 
              x: Math.cos(i * 1.5) * 120, 
              y: Math.sin(i * 1.5) * 80, 
              opacity: [0.4, 1, 0.4] 
            }}
            transition={{ duration: 4, repeat: Infinity, delay: i }}
         >
           SECURE_NODE_{i+1}
         </motion.div>
       ))}
    </div>
  );
};

const SpeedGraphic = () => {
  return (
    <div className="w-full h-full relative min-h-[240px] overflow-hidden flex items-center justify-center bg-[#0C0F1A]">
      {/* Vertical Data Streams */}
      <div className="absolute inset-0 flex justify-between px-10 opacity-30">
        {[...Array(3)].map((_, i) => (
           <div key={i} className="w-[1px] h-full bg-white/10 relative overflow-hidden">
             <motion.div 
               className="absolute w-full h-[100px] bg-gradient-to-b from-transparent via-success to-transparent"
               animate={{ top: ['-100%', '100%'] }}
               transition={{ duration: 1 + Math.random(), repeat: Infinity, ease: "linear" }}
             />
           </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4">
         <motion.div 
            className="bg-[#13172A] border border-success p-4 relative"
            animate={{ boxShadow: ["0 0 0px rgba(25,227,138,0)", "0 0 20px rgba(25,227,138,0.5)", "0 0 0px rgba(25,227,138,0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
         >
            <Zap className="text-success w-8 h-8" />
            <div className="absolute -right-1 -top-1 w-2 h-2 bg-success" />
         </motion.div>
         <div className="font-mono text-xs text-success">
            <motion.span 
              animate={{ opacity: [1, 0.5, 1] }} 
              transition={{ duration: 0.2, repeat: Infinity }}
            >
              0.0024ms
            </motion.span> LATENCY
         </div>
      </div>
    </div>
  );
};

const AnalyticsGraphic = () => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sophisticated Candle Data
  const candles = [
    { o: 42300, h: 42500, l: 42200, c: 42450, v: 150 },
    { o: 42450, h: 42600, l: 42400, c: 42550, v: 200 },
    { o: 42550, h: 42580, l: 42350, c: 42400, v: 180 }, // down
    { o: 42400, h: 42500, l: 42380, c: 42480, v: 120 },
    { o: 42480, h: 42700, l: 42450, c: 42650, v: 300 }, // big up
    { o: 42650, h: 42800, l: 42600, c: 42750, v: 250 },
    { o: 42750, h: 42780, l: 42500, c: 42550, v: 400 }, // big down
    { o: 42550, h: 42650, l: 42520, c: 42600, v: 220 },
    { o: 42600, h: 42900, l: 42580, c: 42850, v: 350 }, // rally
    { o: 42850, h: 43000, l: 42800, c: 42950, v: 450 },
  ];

  const minPrice = 42100;
  const maxPrice = 43100;
  const range = maxPrice - minPrice;

  const getY = (price: number) => 100 - ((price - minPrice) / range) * 100;

  // Simple Moving Average Lines (SVG Path)
  const generateMA = (length: number, color: string) => {
     // Simple fake logic for visuals: slight smoothing of closes
     const points = candles.map((c, i) => {
        const x = (i / (candles.length - 1)) * 100;
        // Offset differently to look like different MAs
        const y = getY(c.c + (length === 7 ? 50 : -50) * Math.sin(i)); 
        return `${x},${y}`;
     }).join(' ');
     
     // Bezier smoothing would be better but polyline is fine for this scale
     const d = `M ${points.replace(/ /g, ' L ')}`;
     return <path d={d} stroke={color} strokeWidth="1.5" fill="none" className="opacity-70" />;
  };

  const currentCandle = hoverIndex !== null ? candles[hoverIndex] : candles[candles.length - 1];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const index = Math.min(Math.max(Math.floor((x / width) * candles.length), 0), candles.length - 1);
    setHoverIndex(index);
  };

  const handleMouseLeave = () => setHoverIndex(null);

  return (
    <div className="w-full h-full relative min-h-[350px] flex flex-col bg-[#0C0F1A] border-l border-white/5">
       
       {/* Pro Toolbar */}
       <div className="h-10 border-b border-white/10 flex items-center px-4 gap-4 text-[10px] md:text-xs text-textGray font-mono bg-[#0F1322]">
          <div className="flex gap-1.5 items-center mr-2">
             <div className="w-2 h-2 rounded-full bg-red-500/50" />
             <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
             <div className="w-2 h-2 rounded-full bg-green-500/50" />
          </div>
          <span className="text-white font-bold">BTC/USD</span>
          <span className="text-primary hidden sm:inline">1H</span>
          
          {/* Dynamic Data Display */}
          <div className="hidden md:flex gap-3 ml-4 border-l border-white/10 pl-4 text-[10px]">
             <span className="text-textGray">O: <span className={currentCandle.c >= currentCandle.o ? "text-success" : "text-red-400"}>{currentCandle.o}</span></span>
             <span className="text-textGray">H: <span className={currentCandle.c >= currentCandle.o ? "text-success" : "text-red-400"}>{currentCandle.h}</span></span>
             <span className="text-textGray">L: <span className={currentCandle.c >= currentCandle.o ? "text-success" : "text-red-400"}>{currentCandle.l}</span></span>
             <span className="text-textGray">C: <span className={currentCandle.c >= currentCandle.o ? "text-success" : "text-red-400"}>{currentCandle.c}</span></span>
          </div>

          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-success">Live</span>
          </div>
       </div>

       <div className="flex-1 relative flex">
          
          {/* Chart Surface */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="flex-1 relative cursor-crosshair overflow-hidden"
          >
             {/* Grid Lines */}
             <div className="absolute inset-0 pointer-events-none opacity-10" 
                  style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
             />

             {/* Render Content */}
             <div className="absolute inset-0 p-4 pb-8 flex items-end justify-between pointer-events-none z-10">
                {/* SVG Layer for MAs */}
                <svg className="absolute inset-0 w-full h-full p-4 pb-8 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                   {generateMA(7, "#FCD34D")} {/* Yellow MA */}
                   {generateMA(25, "#8A7FFF")} {/* Purple MA */}
                </svg>

                {/* Candles */}
                {candles.map((c, i) => {
                   const isUp = c.c >= c.o;
                   const highY = getY(c.h);
                   const lowY = getY(c.l);
                   const openY = getY(c.o);
                   const closeY = getY(c.c);
                   
                   const bodyTop = Math.min(openY, closeY);
                   const bodyHeight = Math.max(Math.abs(closeY - openY), 0.5); // Min height for doji
                   
                   return (
                      <div key={i} className="flex-1 h-full relative flex justify-center mx-[1px]">
                         {/* High-Low Wick */}
                         <div className={`absolute w-[1px] ${isUp ? 'bg-[#19E38A]' : 'bg-[#FF4D4D]'}`} 
                              style={{ top: `${highY}%`, bottom: `${100 - lowY}%` }} />
                         {/* Open-Close Body */}
                         <div className={`absolute w-full max-w-[12px] ${isUp ? 'bg-[#19E38A]' : 'bg-[#FF4D4D]'}`} 
                              style={{ top: `${bodyTop}%`, height: `${bodyHeight}%` }} />
                      </div>
                   );
                })}
             </div>

             {/* Crosshair Overlay */}
             {hoverIndex !== null && (
                <div className="absolute inset-0 pointer-events-none z-20">
                   {/* Vertical Line */}
                   <div className="absolute top-0 bottom-0 w-[1px] bg-white/30 border-l border-dashed border-white/30"
                        style={{ left: `${(hoverIndex / candles.length) * 100 + (100 / candles.length / 2)}%` }} />
                   {/* Horizontal Line */}
                   <div className="absolute left-0 right-0 h-[1px] bg-white/30 border-t border-dashed border-white/30"
                        style={{ top: `${getY(candles[hoverIndex].c)}%` }} />
                   {/* Price Label on Axis */}
                   <div className="absolute right-0 bg-primary text-white text-[10px] px-1 font-mono"
                        style={{ top: `${getY(candles[hoverIndex].c)}%`, transform: 'translateY(-50%)' }}>
                      {candles[hoverIndex].c}
                   </div>
                </div>
             )}

             {/* Volume Histogram */}
             <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-between px-4 pb-0 opacity-20 pointer-events-none">
                {candles.map((c, i) => (
                   <div key={i} 
                        className={`flex-1 mx-[1px] ${c.c >= c.o ? 'bg-success' : 'bg-red-500'}`} 
                        style={{ height: `${(c.v / 500) * 100}%` }} />
                ))}
             </div>
          </div>

          {/* Order Book / DOM Panel */}
          <div className="w-48 hidden lg:flex flex-col border-l border-white/10 bg-[#0F1322]">
             <div className="p-2 border-b border-white/5 text-[10px] font-bold text-textGray flex justify-between">
               <span>PRICE</span>
               <span>AMOUNT</span>
             </div>
             
             <div className="flex-1 overflow-hidden flex flex-col text-[10px] font-mono relative">
                {/* Sells */}
                <div className="flex-1 flex flex-col justify-end overflow-hidden">
                   {[...Array(8)].map((_, i) => {
                     const vol = Math.random();
                     return (
                       <div key={`ask-${i}`} className="flex justify-between items-center px-2 py-0.5 relative group cursor-pointer hover:bg-white/5">
                         <div className="absolute top-0 right-0 bottom-0 bg-red-500/10 transition-all duration-500" style={{ width: `${vol * 100}%` }} />
                         <span className="text-red-400 relative z-10">42,{(950 + i * 10)}</span>
                         <span className="text-textGray relative z-10">{(vol * 2).toFixed(4)}</span>
                       </div>
                     );
                   })}
                </div>
                
                {/* Spread */}
                <div className="py-1 my-1 border-y border-white/10 text-center text-lg font-bold text-white bg-[#13172A]">
                   42,950.00
                </div>

                {/* Buys */}
                <div className="flex-1 overflow-hidden">
                   {[...Array(8)].map((_, i) => {
                     const vol = Math.random();
                     return (
                       <div key={`bid-${i}`} className="flex justify-between items-center px-2 py-0.5 relative group cursor-pointer hover:bg-white/5">
                         <div className="absolute top-0 right-0 bottom-0 bg-success/10 transition-all duration-500" style={{ width: `${vol * 100}%` }} />
                         <span className="text-success relative z-10">42,{(940 - i * 10)}</span>
                         <span className="text-textGray relative z-10">{(vol * 2).toFixed(4)}</span>
                       </div>
                     );
                   })}
                </div>
             </div>
          </div>

       </div>
    </div>
  );
};

// --- Main Component ---

const FeatureCard = ({ 
  children, 
  className = "",
  title,
  description,
  icon: Icon,
  color = "primary",
  index = 0,
}: { 
  children: React.ReactNode; 
  className?: string;
  title: string;
  description: string;
  icon: any;
  color?: "primary" | "secondary" | "accent";
  index?: number;
}) => {
  const colorClasses = {
    primary: "text-primary group-hover:text-white bg-primary/10 group-hover:bg-primary",
    secondary: "text-secondary group-hover:text-white bg-secondary/10 group-hover:bg-secondary",
    accent: "text-accent group-hover:text-white bg-accent/10 group-hover:bg-accent",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col group overflow-hidden bg-[#13172A]/80 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors duration-500 ${className}`}
    >
      <CornerAccents />
      
      {/* Text Content Area */}
      <div className="p-8 flex flex-col relative z-20 md:min-w-[35%] justify-between">
        <div>
            <div className="mb-6 flex items-start justify-between">
               <div className={`w-12 h-12 rounded-sm flex items-center justify-center transition-colors duration-300 border border-white/5 ${colorClasses[color]}`}>
                 <Icon size={24} />
               </div>
               <div className="font-mono text-xs text-white/20 group-hover:text-white/50 transition-colors">
                 0{index + 1}
               </div>
            </div>
            
            <h3 className="text-2xl font-bold font-display text-white mb-3 tracking-tight">{title}</h3>
            <p className="text-textGray leading-relaxed text-sm">{description}</p>
        </div>
        
        <div className="mt-8 flex items-center gap-2 text-sm font-medium text-white/40 group-hover:text-primary transition-colors cursor-pointer w-fit">
           <span>Explore Feature</span>
           <ArrowUpRight size={16} />
        </div>
      </div>

      {/* Graphic Container */}
      <div className="flex-1 relative z-0 min-h-[240px] border-t md:border-t-0 md:border-l border-white/5 bg-[#0C0F1A]/50">
        {children}
      </div>
    </motion.div>
  );
};

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-32 relative bg-[#0C0F1A]">
       
       {/* Tech Background Elements */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
           <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] border border-white/5 rounded-full opacity-20" />
           <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] border border-white/5 rounded-full opacity-20 dashed-border" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0C0F1A_100%)]" />
       </div>

       <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
             <div className="max-w-2xl">
                 <motion.div 
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   className="flex items-center gap-2 text-primary font-mono text-sm mb-4 tracking-wider uppercase"
                 >
                   <Terminal size={14} />
                   <span>System Modules</span>
                 </motion.div>
                 <motion.h2 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   className="text-4xl md:text-5xl font-bold font-display text-white leading-tight"
                 >
                   Institutional-Grade <br />
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Trading Infrastructure</span>
                 </motion.h2>
             </div>
             <motion.p 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="text-textGray max-w-md border-l border-white/10 pl-6 text-sm leading-relaxed"
             >
               Designed for high-frequency traders and institutions. Experience microsecond latency, deep liquidity, and unmatched reliability.
             </motion.p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             
             {/* Card 1: Security (Large) */}
             <FeatureCard 
               index={0}
               title="Vault Security"
               description="Our multi-layer security protocol utilizes geographically distributed cold storage wallets with multi-signature authorization. All sensitive data is protected by AES-256 encryption, and our infrastructure undergoes rigorous third-party penetration testing to guarantee the safety of your digital assets."
               icon={Shield}
               color="primary"
               className="md:col-span-2"
             >
               <SecurityGraphic />
             </FeatureCard>

             {/* Card 2: Speed (Vertical) */}
             <FeatureCard 
               index={1}
               title="Low Latency"
               description="Built on a custom-engineered matching engine capable of processing over 1.5 million transactions per second with sub-50 microsecond latency. Whether you are high-frequency trading or executing large block orders, our system ensures zero downtime."
               icon={Zap}
               color="secondary"
               className="md:col-span-1"
             >
               <SpeedGraphic />
             </FeatureCard>

             {/* Card 3: Analytics (Wide) */}
             <FeatureCard 
               index={2}
               title="Pro Analytics"
               description="Gain a competitive edge with our comprehensive suite of institutional-grade analysis tools. Access real-time Level 2 market data, customizable technical indicators, depth charts, and algorithmic sentiment analysis—all integrated directly into your trading dashboard for precision decision-making."
               icon={BarChart3}
               color="accent"
               className="md:col-span-3 md:flex-row"
             >
               <AnalyticsGraphic />
             </FeatureCard>

          </div>
       </div>
    </section>
  );
};
