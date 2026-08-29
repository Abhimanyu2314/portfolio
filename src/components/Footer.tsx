import React from 'react';
import { ArrowUp, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export const Footer: React.FC = () => {
  const { playClickSound } = useTheme();

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#060609] py-12 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Monogram / Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent-500/10 border border-accent-500/20 text-accent-400 font-display font-bold text-sm">
              AR
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{PERSONAL_INFO.name}</p>
              <p className="text-xs text-zinc-400 font-mono">Data Scientist & Quantitative Analyst</p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-zinc-400 font-medium">
            <a href="#hero" className="hover:text-white transition-colors">Overview</a>
            <a href="#about" className="hover:text-white transition-colors">Blueprint</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-white transition-colors">Credentials</a>
            <a href="#skills" className="hover:text-white transition-colors">Stack</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white transition-all hover:scale-105"
            title="Scroll to Top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>ISO 9001:2015 Accredited Engineering Standards</span>
          </div>

          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
