'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, ChevronRight, Terminal } from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = ['Products', 'Markets', 'Learn', 'Pricing'];

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled || isOpen 
            ? 'bg-[#0C0F1A]/90 backdrop-blur-md border-b border-white/5' 
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center relative">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 z-50">
            <div className="relative group">
               {/* Glow backdrop - creates depth */}
               <div className="absolute inset-0 rounded bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
               <div className="absolute inset-0 rounded bg-primary/20 blur-md opacity-50 -z-10" />
               
               {/* Main logo container with enhanced shadows */}
               <div className="relative w-10 h-10 bg-primary/20 rounded flex items-center justify-center border border-primary/50 overflow-hidden group-hover:border-primary transition-all duration-300 shadow-[0_0_15px_rgba(61,126,255,0.3),0_0_30px_rgba(61,126,255,0.1),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(61,126,255,0.5),0_0_40px_rgba(61,126,255,0.2),inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <Zap className="text-primary group-hover:text-white transition-colors relative z-10 drop-shadow-[0_0_8px_rgba(61,126,255,0.6)]" size={20} />
                  {/* Scan line effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-700" />
               </div>
               
               {/* Tech bits with glow */}
               <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
            </div>
            <div className="flex flex-col relative">
               {/* Subtle text shadow for depth */}
               <span className="text-xl font-bold font-display tracking-tight text-white leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">Stellar</span>
               <span className="text-[10px] text-primary font-mono tracking-widest opacity-80 drop-shadow-[0_0_4px_rgba(61,126,255,0.4)]">EXCHANGE_V2</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="relative px-5 py-2 group overflow-hidden"
              >
                <span className="relative z-10 text-sm font-mono text-textGray group-hover:text-white transition-colors">
                  <span className="opacity-0 group-hover:opacity-100 mr-1 text-primary transition-opacity duration-300">[</span>
                  {item}
                  <span className="opacity-0 group-hover:opacity-100 ml-1 text-primary transition-opacity duration-300">]</span>
                </span>
                {/* Hover Background */}
                <span className="absolute inset-0 bg-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm" className="font-mono text-sm">
              Log In
            </Button>
            <Button size="sm" className="font-mono tracking-wide relative overflow-hidden group">
              <span className="relative z-10">Sign Up</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden z-50 w-10 h-10 flex items-center justify-center rounded border border-white/10 bg-white/5 text-white active:scale-95 transition-all"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0C0F1A] md:hidden flex flex-col pt-24 px-6 overflow-hidden"
          >
            {/* Background Grid */}
            <div 
                className="absolute inset-0 opacity-[0.05] pointer-events-none" 
                style={{ 
                backgroundImage: 'linear-gradient(#3D7EFF 1px, transparent 1px), linear-gradient(90deg, #3D7EFF 1px, transparent 1px)', 
                backgroundSize: '40px 40px' 
                }} 
            />

            <div className="flex flex-col gap-6 relative z-10">
              {navLinks.map((item, i) => (
                <motion.a 
                  key={item} 
                  href="#" 
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center justify-between p-4 border-b border-white/5 hover:border-primary/50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors">
                    {item}
                  </span>
                  <ChevronRight className="text-white/20 group-hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-auto mb-10 flex flex-col gap-4 relative z-10"
            >
               <div className="flex items-center gap-2 text-xs font-mono text-primary mb-2">
                  <Terminal size={12} />
                  <span>SYSTEM_ACCESS</span>
               </div>
               <Button variant="outline" className="w-full justify-between font-mono border-white/10">
                  <span>LOG_IN</span>
                  <ChevronRight size={16} />
               </Button>
               <Button className="w-full justify-between font-mono">
                  <span>CREATE_ACCOUNT</span>
                  <Zap size={16} />
               </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
