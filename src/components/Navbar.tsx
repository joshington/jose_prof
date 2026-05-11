import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md border-b border-white/5 bg-black/20"
    >
      <div className="flex items-center gap-2">
        <span className="text-xl font-display font-bold tracking-tighter text-white">
          JOSEPH <span className="text-blue-500">BBOSA LUTALO</span>
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#experience" className="hover:text-white transition-colors">Experience</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>

      <div className="flex items-center gap-4">
        <a href="https://github.com/joshington" target="_blank" rel="noreferrer" className="p-2 text-zinc-400 hover:text-white transition-colors">
          <Github size={20} />
        </a>
        <a href="https://linkedin.com/in/lutalo-josh" target="_blank" rel="noreferrer" className="p-2 text-zinc-400 hover:text-white transition-colors">
          <Linkedin size={20} />
        </a>
        <a href="mailto:bbosalj@gmail.com" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all">
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
};
