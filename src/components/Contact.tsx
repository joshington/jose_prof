import React from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Twitter, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto rounded-[3rem] p-12 md:p-20 bg-gradient-to-br from-blue-600/20 to-indigo-900/40 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[100px] -z-10" />
        
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Let's build the next <br/> decentralized innovation.</h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl">
            Always open to discussing high-impact Web3 infrastructure, smart contract security, 
            or backend scalability challenges.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="mailto:bbosalj@gmail.com" className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-zinc-200 transition-all">
              <Mail size={18} /> bbosalj@gmail.com
            </a>
            <div className="flex items-center gap-2">
               <a href="https://github.com/joshington" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all text-white">
                 <Github size={20} />
               </a>
               <a href="https://linkedin.com/in/lutalo-josh" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all text-white">
                 <Linkedin size={20} />
               </a>
               <a href="https://x.com/bosa_josh" target="_blank" rel="noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all text-white">
                 <Twitter size={20} />
               </a>
            </div>
          </div>

          <div className="text-zinc-500 text-xs font-mono uppercase tracking-[0.2em]">
            Based in Kampala, Uganda · Available Worldwide
          </div>
        </div>
      </div>
    </section>
  );
};
