import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Pesasa",
    subtitle: "CEO & CTO · Founder",
    description: "Leading product engineering and business strategy for a stablecoin settlement platform on Starknet and Celo.",
    link: "https://pesasa.xyz",
    tech: ["Starknet", "Cairo", "Python", "TypeScript"]
  },
  {
    title: "Oneramp",
    subtitle: "Crypto On/Off-ramp",
    description: "Worked on secure smart contracts for decentralized off-ramping infrastructure across multiple chains.",
    link: "https://oneramp.io",
    tech: ["Solidity", "TypeScript", "DeFi"]
  },
  {
    title: "Warren Pro Beats",
    subtitle: "Digital Marketplace",
    description: "Technical co-founder of a global marketplace for digital assets with integrated cross-border payments.",
    link: "https://warrenprobeats.online",
    tech: ["Django", "Python", "Flutterwave"]
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Selected Work</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group relative rounded-3xl overflow-hidden bg-zinc-900/50 border border-white/5 hover:border-blue-500/30 transition-all"
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400">
                  <ExternalLink size={24} />
                </div>
                <div className="flex gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded text-zinc-500 uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-blue-500/80 text-sm font-medium mb-4 uppercase tracking-widest">{project.subtitle}</p>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                {project.description}
              </p>
              <a 
                href={project.link} 
                className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all"
                target="_blank" 
                rel="noreferrer"
              >
                Launch Project <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
