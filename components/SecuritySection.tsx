
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Server, Eye, Globe, CheckCircle2, Cpu, Scan } from 'lucide-react';

const SecurityFeature = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="relative group"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
    <div className="relative p-6 rounded-2xl border border-white/5 bg-[#13172A]/50 backdrop-blur-sm hover:border-primary/50 transition-colors h-full flex flex-col">
      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-textGray text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const SecurityCore = () => {
  return (
    <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] mx-auto flex items-center justify-center perspective-1000">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-primary/5 rounded-full blur-[80px]" />

      {/* Outer Ring */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-white/5 border-dashed"
      />
      
      {/* Middle Ring */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-12 md:inset-20 rounded-full border border-primary/20 border-dotted"
      >
         <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1.5 w-3 h-3 bg-[#0C0F1A] border border-primary rounded-full" />
         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1.5 w-3 h-3 bg-[#0C0F1A] border border-primary rounded-full" />
      </motion.div>

      {/* Inner Ring */}
      <motion.div 
        animate={{ rotate: 180 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-24 md:inset-36 rounded-full border border-white/10"
      />
      
      {/* Central Shield Core */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-[#0C0F1A] p-8 md:p-12 rounded-full border border-primary/50 shadow-[0_0_60px_rgba(106,92,255,0.15)] flex items-center justify-center group"
      >
        <Shield size={48} className="text-primary md:w-16 md:h-16 relative z-10" />
        <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full -z-10 animate-pulse" />
        
        {/* Scanning Effect inside Shield */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
            <motion.div 
                animate={{ top: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute w-full h-[50%] bg-gradient-to-b from-transparent via-primary/20 to-transparent"
            />
        </div>
      </motion.div>

      {/* Floating Status Badges */}
      <motion.div 
        animate={{ y: [-10, 10, -10] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-10 md:right-20 bg-[#13172A]/90 backdrop-blur px-4 py-2 rounded-full border border-success/30 text-success text-xs font-mono flex items-center gap-2 shadow-lg z-20"
      >
        <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
        SYSTEM_SECURE
      </motion.div>

      <motion.div 
        animate={{ y: [10, -10, 10] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 left-4 md:left-10 bg-[#13172A]/90 backdrop-blur px-4 py-2 rounded-full border border-primary/30 text-primary text-xs font-mono flex items-center gap-2 shadow-lg z-20"
      >
        <Lock size={12} />
        AES-256 ENCRYPTION
      </motion.div>

       <motion.div 
        animate={{ x: [-5, 5, -5] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-1/2 -right-4 md:-right-8 -translate-y-1/2 bg-[#13172A]/90 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-textGray text-xs font-mono flex items-center gap-2 shadow-lg z-20"
      >
        <Server size={12} />
        COLD_STORAGE: ACTIVE
      </motion.div>
    </div>
  );
}

export const SecuritySection = () => {
  const features = [
    {
      icon: Lock,
      title: "Cold Storage Wallets",
      description: "98% of customer assets are stored offline in geographically distributed cold wallets, isolated from online threats."
    },
    {
      icon: CheckCircle2,
      title: "Global Compliance",
      description: "Fully licensed and regulated in major jurisdictions including US, EU, and Asia, ensuring your funds are legally protected."
    },
    {
      icon: Scan,
      title: "Real-time Monitoring",
      description: "AI-driven threat detection systems monitor transactions 24/7, blocking suspicious activity before it happens."
    },
    {
      icon: Cpu,
      title: "Proof of Reserves",
      description: "Verifiable 1:1 on-chain reserves. We believe in complete transparency, allowing anyone to verify our solvency."
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-success/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Content */}
            <div>
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 text-primary font-mono text-sm mb-6 tracking-wider uppercase"
                >
                    <Shield size={16} />
                    <span>Fortress-Level Protection</span>
                </motion.div>
                
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold font-display text-white mb-6 leading-tight"
                >
                    Security is our <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Highest Priority</span>
                </motion.h2>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-textGray text-lg mb-12 max-w-xl leading-relaxed"
                >
                    We employ military-grade encryption and strict operational security protocols to ensure your funds and personal information are never compromised.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, i) => (
                        <SecurityFeature 
                            key={i} 
                            {...feature} 
                            delay={i * 0.1}
                        />
                    ))}
                </div>
            </div>

            {/* Right: Visual */}
            <div className="relative">
                <SecurityCore />
            </div>

        </div>
      </div>
    </section>
  );
};
