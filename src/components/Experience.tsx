import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: "Pesasa",
    role: "Founder, CEO & CTO",
    period: "2026 - Present",
    location: "Remote",
    description: "Financial infrastructure platform enabling controlled digital spending and programmable payments.",
    achievements: [
      "Solo founder leading end-to-end business strategy, product vision, and technical execution.",
      "Architected and built the entire platform across backend systems, frontend infrastructure, and payments.",
      "Built blockchain-integrated financial infrastructure supporting automated stablecoin merchant settlements.",
      "Developed internal settlement tooling for automated treasury and payout workflows."
    ]
  },
  {
    company: "Warren Pro Beats",
    role: "Technical Co-Founder & Lead Engineer",
    period: "Jan 2026 - Present",
    location: "Remote",
    description: "Global digital marketplace using Python (Django) and modern backend architecture.",
    achievements: [
      "Designed scalable REST APIs and secure backend systems.",
      "Integrated cross-border payment infrastructure using Flutterwave.",
      "Acquired active paying users and managed platform growth from launch."
    ]
  },
  {
    company: "SwiftRamp",
    role: "Team Lead",
    period: "Feb 2025 - Dec 2025",
    location: "Remote",
    description: "Crypto on/off-ramp infrastructure platform.",
    achievements: [
      "Led engineering efforts for crypto payment and on/off-ramp infrastructure.",
      "Enabling Starknet USDC, CELO USDC and Base USDC.",
      "Implemented CI/CD workflows and deployment automation."
    ]
  },
  {
    company: "Starknet Uganda",
    role: "Lead Technical Instructor",
    period: "2024 - 2025",
    location: "Starknet Basecamp",
    description: "Empowering next-gen blockchain developers in East Africa.",
    achievements: [
      "Organized and led Starknet blockchain bootcamps over multiple cohorts.",
      "Mentored aspiring developers in Cairo smart contract development.",
      "Delivered hands-on instruction on Starknet architecture and STARK proofs."
    ]
  },
  {
    company: "Reckon Digital",
    role: "Software Engineer",
    period: "Jan 2024 - Oct 2024",
    location: "Remote (London)",
    description: "Digital transformation and data processing systems.",
    achievements: [
      "Developed reconciliation and financial processing systems for the World Food Program.",
      "Built AWS Lambda services for SAP data extraction workflows.",
      "Designed ETL pipelines using Python and Pandas."
    ]
  },
  {
    company: "Oneramp",
    role: "Smart Contract Developer",
    period: "Jan 2023 - Dec 2023",
    location: "Remote",
    description: "Decentralized off-ramping infrastructure.",
    achievements: [
      "Developed secure smart contracts for decentralized off-ramping.",
      "Built backend services and blockchain integrations using TypeScript.",
      "Contributed to DeFi payment workflows and transaction systems."
    ]
  },
  {
    company: "Freelance",
    role: "Full-Stack Engineer",
    period: "2019 - 2022",
    location: "Remote",
    description: "Independent projects across web and mobile development.",
    achievements: [
      "Built production-ready web and mobile applications for multiple clients.",
      "Developed scalable REST APIs using Django and Flask.",
      "Managed deployments and application integrations independently."
    ]
  },
  {
    company: "Kyambogo University",
    role: "BSc Chemical Engineering",
    period: "2015 - 2019",
    location: "Kampala",
    description: "Academic foundation in engineering principles and systems thinking.",
    achievements: [
      "Graduated with a Bachelor of Science in Chemical Engineering.",
      "Developed strong analytical and problem-solving skills applied to software logic."
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-zinc-950/50">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Professional Path</h2>
          <div className="h-1 w-20 bg-blue-600 rounded-full" />
        </div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 border-l border-white/10"
            >
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">{exp.role}</h3>
                  <p className="text-blue-500 font-medium">{exp.company}</p>
                </div>
                <div className="flex flex-col md:items-end text-sm text-zinc-500">
                  <div className="flex items-center gap-1"><Calendar size={14} /> {exp.period}</div>
                  <div className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</div>
                </div>
              </div>
              
              <p className="text-zinc-400 mb-6 leading-relaxed italic">
                {exp.description}
              </p>
              
              <ul className="space-y-3">
                {exp.achievements.map((ach, aIdx) => (
                  <li key={aIdx} className="text-zinc-300 text-sm flex gap-3">
                    <span className="text-blue-500 mt-1">▹</span>
                    {ach}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
