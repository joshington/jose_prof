import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Server, Cpu } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-sm font-mono text-blue-500 uppercase tracking-widest mb-4">The Mission</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
            Bridging Traditional Finance with <span className="text-blue-500">Autonomous Protocols</span>.
          </h3>
          <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
            <p>
              I am a blockchain and backend-focused software engineer with over 6 years of engineering experience, 
              the last 3+ years dedicated to pushing the boundaries of decentralization.
            </p>
            <p>
              My expertise lies in building secure, production-grade systems using Cairo, Solidity, Rust, and Python. 
              I've spent significant time designing blockchain infrastructure, smart contracts, and high-throughput payment systems.
            </p>
            <p>
              Beyond coding, I'm passionate about community growth. Through Starknet Uganda and multiple East African bootcamps, 
              I've mentored dozens of engineers, helping them transition into the Web3 ecosystem.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 space-y-4">
            <ShieldAlert className="text-amber-500" size={32} />
            <h4 className="text-white font-bold text-xl">Security First</h4>
            <p className="text-zinc-500 text-sm">Experience in building audited smart contracts and secure financial infrastructure.</p>
          </div>
          <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 space-y-4 mt-8">
            <Server className="text-blue-500" size={32} />
            <h4 className="text-white font-bold text-xl">Scalable Infra</h4>
            <p className="text-zinc-500 text-sm">Designing systems that handle millions in volume with reliability and low latency.</p>
          </div>
          <div className="p-8 rounded-3xl bg-zinc-900 border border-white/5 space-y-4">
            <Cpu className="text-emerald-500" size={32} />
            <h4 className="text-white font-bold text-xl">Starknet Power</h4>
            <p className="text-zinc-500 text-sm">Deep technical knowledge of ZK-Rollups and the Cairo programming language.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
