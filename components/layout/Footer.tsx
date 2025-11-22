
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Hexagon, Circle } from 'lucide-react';

const FooterLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <li>
    <a 
      href={href} 
      className="group flex items-center gap-2 text-sm text-textGray hover:text-white transition-colors font-mono"
    >
      <span className="text-primary opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">
        &gt;
      </span>
      {children}
    </a>
  </li>
);

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#0B0E18] pt-20 pb-10 overflow-hidden border-t border-white/5">
        {/* Continuous Matrix Grid */}
        <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ 
            backgroundImage: 'linear-gradient(#19E38A 1px, transparent 1px), linear-gradient(90deg, #19E38A 1px, transparent 1px)', 
            backgroundSize: '40px 40px',
            backgroundPosition: '0 -1px' // Align with section above
            }} 
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                
                {/* Brand Column */}
                <div className="md:col-span-4">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center relative overflow-hidden">
                            <Zap className="text-white relative z-10" size={20} />
                            <div className="absolute inset-0 bg-white/20 skew-x-12 -translate-x-full animate-[shimmer_2s_infinite]" />
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-white font-display block leading-none">Stellar</span>
                            <span className="text-[10px] text-textGray font-mono tracking-widest">SYSTEM_ONLINE</span>
                        </div>
                    </div>
                    <p className="text-textGray mb-8 max-w-sm leading-relaxed text-sm">
                        The next generation of digital asset trading. Engineered for speed, secured by cryptography, designed for humans.
                    </p>
                    
                    {/* System Status Widget */}
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#13172A] border border-white/10 rounded-full">
                        <div className="relative">
                            <div className="w-2 h-2 bg-success rounded-full" />
                            <div className="absolute inset-0 bg-success rounded-full animate-ping opacity-75" />
                        </div>
                        <span className="text-xs font-mono text-white/80">
                            ALL_SYSTEMS_OPERATIONAL
                        </span>
                    </div>
                </div>
                
                {/* Links Columns */}
                <div className="md:col-span-2 md:col-start-6">
                    <h4 className="text-white font-bold mb-6 flex items-center gap-2 font-display">
                        <Hexagon size={12} className="text-primary" /> Platform
                    </h4>
                    <ul className="space-y-3">
                        {['Markets', 'Exchange', 'Earn', 'Institutional', 'API'].map(item => (
                            <FooterLink key={item} href="#">{item}</FooterLink>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-2">
                    <h4 className="text-white font-bold mb-6 flex items-center gap-2 font-display">
                         <Hexagon size={12} className="text-primary" /> Support
                    </h4>
                    <ul className="space-y-3">
                        {['Help Center', 'API Docs', 'Fees', 'Security', 'Contact'].map(item => (
                            <FooterLink key={item} href="#">{item}</FooterLink>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-2">
                    <h4 className="text-white font-bold mb-6 flex items-center gap-2 font-display">
                         <Hexagon size={12} className="text-primary" /> Company
                    </h4>
                    <ul className="space-y-3">
                        {['About', 'Careers', 'Blog', 'Press', 'Legal'].map(item => (
                            <FooterLink key={item} href="#">{item}</FooterLink>
                        ))}
                    </ul>
                </div>
            </div>
            
            {/* Footer Bottom */}
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-textGray font-mono">
                <div className="flex items-center gap-2">
                    <span>&copy; 2024 STELLAR_EXCHANGE_LTD</span>
                    <span className="text-white/20">|</span>
                    <span>EST_BLK_2024</span>
                </div>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-primary transition-colors">PRIVACY_PROTOCOL</a>
                    <a href="#" className="hover:text-primary transition-colors">TERMS_OF_SERVICE</a>
                </div>
            </div>
        </div>

        {/* Decorative corner pieces */}
        <div className="absolute bottom-0 left-0 w-4 h-4 border-l border-b border-white/10" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-white/10" />
    </footer>
  );
};
