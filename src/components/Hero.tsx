import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Terminal, Shield, Zap } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-10 relative"
      >
        <div className="w-32 h-32 md:w-44 md:h-44 rounded-full border-2 border-blue-500/30 p-1.5 bg-gradient-to-br from-blue-500/20 to-transparent">
          <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 border border-white/10">
            <img 
              src="/profile.png" 
              alt="Joseph Bbosa Lutalo" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              onError={(e) => {
                // Fallback if image not found
                (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Joseph+Lutalo&background=0066FF&color=fff&size=200";
              }}
            />
          </div>
        </div>
        <div className="absolute -bottom-2 -right-2 bg-zinc-950 border border-white/10 p-2 rounded-xl shadow-xl">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col items-center text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6">
          <Terminal size={14} />
          <span>Founder · Senior Blockchain Engineer</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-6 leading-[1.1]">
          Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Secure</span> Decentralized Systems
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed font-sans">
          Building the future of finance with Starknet, Solidity, and high-performance 
          backend infrastructure. 6+ years of engineering excellence.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a href="#experience" className="group bg-white text-black px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-zinc-200 transition-all cursor-pointer">
            View Experience
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full font-semibold border border-white/10 hover:bg-white/5 transition-all text-white cursor-pointer">
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* Trust Badges */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500 text-zinc-500"
      >
        <div className="flex items-center gap-2 font-display font-bold text-lg md:text-xl">
          <Shield className="text-blue-500" /> STARKNET
        </div>
        <div className="flex items-center gap-2 font-display font-bold text-lg md:text-xl">
          <Zap className="text-blue-500" /> ETHEREUM
        </div>
        <div className="flex items-center gap-2 font-display font-bold text-lg md:text-xl px-4">
           SOLIDITY
        </div>
        <div className="flex items-center gap-2 font-display font-bold text-lg md:text-xl">
          CAIRO
        </div>
      </motion.div>
    </section>
  );
};

