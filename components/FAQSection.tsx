'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Terminal, Hash, Cpu } from 'lucide-react';

const faqs = [
  { 
    q: "Is Stellar regulated?", 
    a: "Yes, Stellar is a fully regulated financial institution compliant with local laws in over 100 countries. We maintain strict adherence to KYC/AML protocols to ensure a secure trading environment." 
  },
  { 
    q: "What are the trading fees?", 
    a: "We offer a tiered fee structure starting at 0.1% for maker/taker orders. High-volume traders can qualify for discounts up to 50%. Holding Stellar Token (STR) further reduces fees." 
  },
  { 
    q: "How secure is my data?", 
    a: "We employ military-grade AES-256 encryption for all user data. Additionally, 98% of funds are stored in cold wallets, and we enforce mandatory 2FA for all withdrawals and API key generation." 
  },
  { 
    q: "Can I buy crypto with a credit card?", 
    a: "Absolutely. We support instant buy/sell via Visa, Mastercard, and Apple Pay. Funds are credited immediately to your spot wallet." 
  },
  { 
    q: "Do you offer API access?", 
    a: "Yes, our high-performance REST and WebSocket APIs are designed for algorithmic traders, offering low-latency access to market data and order execution." 
  }
];

const MatrixBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Digital Grid */}
    <div 
      className="absolute inset-0 opacity-[0.03]" 
      style={{ 
        backgroundImage: 'linear-gradient(#19E38A 1px, transparent 1px), linear-gradient(90deg, #19E38A 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }} 
    />
    
    {/* Floating Binary Bits */}
    {[...Array(10)].map((_, i) => (
       <motion.div
          key={i}
          className="absolute text-[10px] text-success/20 font-mono"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: '100vh', opacity: [0, 0.5, 0] }}
          transition={{ 
            duration: 10 + Math.random() * 10, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          style={{ left: `${Math.random() * 100}%` }}
       >
          {Math.random() > 0.5 ? '1' : '0'}
       </motion.div>
    ))}

    {/* Glowing Orbs */}
    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-success/5 rounded-full blur-[80px]" />
  </div>
);

const FAQItem = ({ question, answer, index, isOpen, onClick }: { question: string, answer: string, index: number, isOpen: boolean, onClick: () => void }) => {
  return (
    <motion.div 
      initial={false}
      animate={{ 
        borderColor: isOpen ? 'rgba(25, 227, 138, 0.3)' : 'rgba(255, 255, 255, 0.05)',
        backgroundColor: isOpen ? 'rgba(25, 227, 138, 0.02)' : 'rgba(19, 23, 42, 0.4)'
      }}
      // Removed mb-4 to allow parent gap to control spacing uniformly
      className="border rounded-sm overflow-hidden relative group backdrop-blur-sm transition-colors duration-300"
    >
        {/* Corner Tech Accents */}
        <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l transition-colors duration-300 ${isOpen ? 'border-success' : 'border-white/20'}`} />
        <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r transition-colors duration-300 ${isOpen ? 'border-success' : 'border-white/20'}`} />
        <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l transition-colors duration-300 ${isOpen ? 'border-success' : 'border-white/20'}`} />
        <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-colors duration-300 ${isOpen ? 'border-success' : 'border-white/20'}`} />

        <button 
            onClick={onClick} 
            className="w-full p-6 flex items-center justify-between text-left relative z-10 focus:outline-none"
        >
            <div className="flex items-center gap-4 sm:gap-6">
                <div className={`font-mono text-xs sm:text-sm px-2 py-1 rounded border transition-colors duration-300 ${isOpen ? 'border-success text-success bg-success/10' : 'border-white/10 text-white/30 bg-white/5'}`}>
                    {index < 9 ? `0${index + 1}` : index + 1}
                </div>
                <span className={`text-base sm:text-lg font-medium font-display transition-colors duration-300 ${isOpen ? 'text-white' : 'text-textGray group-hover:text-white'}`}>
                    {question}
                </span>
            </div>
            <div className={`w-8 h-8 flex items-center justify-center rounded transition-all duration-300 ${isOpen ? 'bg-success text-background rotate-180' : 'bg-white/5 text-textGray hover:text-white'}`}>
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
            </div>
        </button>

        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    <div className="px-6 pb-6 pl-[4.5rem] sm:pl-20 relative">
                        {/* Connector Line */}
                        <div className="absolute left-[2.2rem] sm:left-[3.2rem] top-0 bottom-6 w-px bg-gradient-to-b from-success/50 to-transparent" />
                        
                        <p className="text-textGray text-sm sm:text-base leading-relaxed">
                            {answer}
                        </p>
                        
                        {/* Footer decoration */}
                        <div className="mt-4 flex items-center gap-2 text-[10px] text-success/40 font-mono uppercase">
                            <Hash size={10} />
                            <span>End_Response</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </motion.div>
  );
};

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#0B0E18] relative overflow-hidden">
        <MatrixBackground />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="mb-12 text-center">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-success mb-4"
                >
                    <Terminal size={12} />
                    <span>SYSTEM_KNOWLEDGE_BASE</span>
                </motion.div>
                
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-4xl font-bold font-display text-white mb-4"
                >
                    Frequently Asked Questions
                </motion.h2>
                
                <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-textGray"
                >
                    Decoding the complexities of the Stellar ecosystem.
                </motion.p>
            </div>

            {/* Changed to flex-col with gap-4 for uniform spacing */}
            <div className="flex flex-col gap-4">
                {faqs.map((faq, i) => (
                    <FAQItem 
                        key={i}
                        index={i}
                        question={faq.q}
                        answer={faq.a}
                        isOpen={openIndex === i}
                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    />
                ))}
            </div>
        </div>
    </section>
  );
};