import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Hexagon } from 'lucide-react';
import { Button } from './ui/Button';

export const CTASection = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-[#0B0E18]">
      {/* Background Matrix Grid */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none" 
        style={{ 
          // Updated to fixed attachment to ensure seamless grid alignment with FAQSection
          backgroundImage: 'linear-gradient(#3D7EFF 1px, transparent 1px), linear-gradient(90deg, #3D7EFF 1px, transparent 1px)', 
          backgroundSize: '40px 40px',
          backgroundAttachment: 'fixed'
        }} 
      />
      
      {/* Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-2xl bg-[#13172A] border border-white/10"
        >
           {/* Cyberpunk Border accents */}
           <div className="absolute top-0 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
           <div className="absolute bottom-0 right-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-success to-transparent opacity-50" />
           
           {/* Corner Markers */}
           <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/50" />
           <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/50" />
           <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/50" />
           <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/50" />

           {/* Content Container */}
           <div className="px-8 py-20 md:p-24 text-center relative z-20">
              
              <div className="inline-flex items-center gap-2 mb-8 px-3 py-1 rounded border border-primary/30 bg-primary/10 text-primary text-xs font-mono tracking-widest">
                <Terminal size={12} />
                <span>INITIALIZE_SEQUENCE</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6 leading-tight">
                Ready to Launch? <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-secondary">Start Trading Today.</span>
              </h2>

              <p className="text-textGray text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                Join 2 million+ users on the most advanced crypto exchange platform. 
                Secure, fast, and built for the future.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <Button size="lg" className="w-full sm:w-auto group" icon={<ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />}>
                   Create Free Account
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/10 hover:bg-white/5">
                   View Documentation
                </Button>
              </div>
           </div>

           {/* Decorative Background Shapes */}
           <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none rotate-12">
              <Hexagon size={200} strokeWidth={1} />
           </div>
           <div className="absolute bottom-0 left-0 p-10 opacity-5 pointer-events-none -rotate-12">
              <Hexagon size={150} strokeWidth={1} />
           </div>
        </motion.div>
      </div>
    </section>
  );
};