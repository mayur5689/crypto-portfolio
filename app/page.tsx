'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Zap, ArrowRight } from 'lucide-react';

import { Button } from '../components/ui/Button';
import { HeroDashboard } from '../components/HeroDashboard';
import { FeaturesSection } from '../components/FeaturesSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { SecuritySection } from '../components/SecuritySection';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

// --- Metrics Strip Component ---

const MetricsStrip: React.FC = () => {
  const metrics = [
    { label: "Quarterly Volume", value: "$42B+" },
    { label: "Verified Users", value: "2M+" },
    { label: "Countries Supported", value: "100+" },
    { label: "Assets Listed", value: "350+" },
  ];

  return (
    <div className="border-y border-white/5 bg-[#0C0F1A]/50 backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {metrics.map((m, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-1">{m.value}</h3>
            <p className="text-sm text-textGray uppercase tracking-wider font-mono">{m.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Main Page Component ---

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  
  return (
    <div className="min-h-screen font-sans bg-background text-textGray selection:bg-primary/30 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
        {/* Background Blobs */}
        <motion.div style={{ y: y1 }} className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10" />
        <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-6 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-success animate-pulse"></span>
              <span className="text-xs font-mono text-white uppercase tracking-wide">System_Status: Online</span>
              <ChevronRight size={14} />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-6 leading-tight">
              Trade Crypto With <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">Confidence</span>
            </h1>
            
            <p className="text-lg md:text-xl text-textGray max-w-2xl mx-auto mb-10 leading-relaxed">
              Buy, sell, and manage your crypto portfolio with the most advanced and secure trading platform. Zero fees on your first deposit.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Button size="lg" icon={<ArrowRight size={18} />}>Start Trading Now</Button>
              <Button size="lg" variant="ghost" icon={<Zap size={18} />}>View Demo</Button>
            </div>
          </motion.div>

          <HeroDashboard />
        </div>
      </section>

      <MetricsStrip />

      {/* Features Section */}
      <FeaturesSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Security Section */}
      <SecuritySection />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  );
}

