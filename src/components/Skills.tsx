import React from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Globe2, Layers, Cpu, Blocks } from 'lucide-react';

const skillCategories = [
  {
    title: "Blockchain & Web3",
    icon: <Blocks className="text-blue-500" />,
    skills: ["Solidity", "Starknet / Cairo", "Ethereum Ecosystem", "DeFi Infra", "ethers.js", "Account Abstraction", "ZK Fundamentals"]
  },
  {
    title: "Languages",
    icon: <Code2 className="text-blue-500" />,
    skills: ["TypeScript", "JavaScript", "Python", "Rust", "Cairo", "Solidity"]
  },
  {
    title: "Frameworks & Tools",
    icon: <Layers className="text-blue-500" />,
    skills: ["Next.js", "React", "Hardhat", "Foundry", "Django", "Flask", "React Native"]
  },
  {
    title: "Infrastructure & Cloud",
    icon: <Database className="text-blue-500" />,
    skills: ["AWS (Lambda, EC2, S3)", "CI/CD Pipelines", "REST API Architecture", "Performance Optimization", "Cloud Deployment"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Core Expertise</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all group"
          >
            <div className="mb-6 p-4 rounded-2xl bg-blue-500/10 w-fit">
              {category.icon}
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-6 group-hover:text-blue-400 transition-colors">
              {category.title}
            </h3>
            <ul className="space-y-3">
              {category.skills.map((skill, sIdx) => (
                <li key={sIdx} className="text-zinc-400 text-sm flex items-center gap-2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
