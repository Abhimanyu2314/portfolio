import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Briefcase, Award, Code2, Mail, Sparkles, X, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { ThemeType } from '../context/ThemeContext';
import { PERSONAL_INFO } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { theme, setTheme, soundEnabled, setSoundEnabled, playClickSound } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          setQuery('');
          // open command palette
          const btn = document.getElementById('cmd-palette-btn');
          if (btn) btn.click();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const navActions = [
    { name: 'Go to Hero & Overview', icon: Compass, action: () => scrollToSection('hero') },
    { name: 'Explore Featured Projects', icon: Briefcase, action: () => scrollToSection('projects') },
    { name: 'View Verified Certifications', icon: Award, action: () => scrollToSection('certifications') },
    { name: 'Inspect Skills & Quant Tech Stack', icon: Code2, action: () => scrollToSection('skills') },
    { name: 'Read Career Experience', icon: Briefcase, action: () => scrollToSection('experience') },
    { name: 'Contact & Hire Abhimanyu', icon: Mail, action: () => scrollToSection('contact') },
  ];

  const themeActions: { name: string; themeKey: ThemeType; color: string }[] = [
    { name: 'Theme: Electric Indigo', themeKey: 'indigo', color: '#6366f1' },
    { name: 'Theme: Cyber Emerald', themeKey: 'emerald', color: '#10b981' },
    { name: 'Theme: Neon Violet', themeKey: 'violet', color: '#a855f7' },
    { name: 'Theme: Sunset Amber', themeKey: 'amber', color: '#f59e0b' },
  ];

  const scrollToSection = (id: string) => {
    playClickSound();
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    playClickSound();
    onClose();
  };

  const filteredNav = navActions.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredThemes = themeActions.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e17]/95 p-4 shadow-2xl backdrop-blur-2xl"
          >
            {/* Search Input Bar */}
            <div className="relative flex items-center border-b border-white/10 pb-3">
              <Search className="h-5 w-5 text-accent-400 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, jump to section, or switch theme..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                autoFocus
              />
              <button 
                onClick={onClose}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Actions List */}
            <div className="max-h-[360px] overflow-y-auto pt-3 space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 px-2 mb-1.5">
                  Navigation
                </p>
                <div className="space-y-1">
                  {filteredNav.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={index}
                        onClick={item.action}
                        className="w-full flex items-center justify-between px-3 py-2 text-sm text-zinc-300 hover:text-white rounded-xl hover:bg-white/[0.08] transition-all group text-left"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-accent-400 group-hover:scale-110 transition-transform" />
                          <span>{item.name}</span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-accent-400" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 px-2 mb-1.5">
                  Theme & Accent
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {filteredThemes.map((item) => (
                    <button
                      key={item.themeKey}
                      onClick={() => {
                        setTheme(item.themeKey);
                        onClose();
                      }}
                      className={`flex items-center justify-between px-3 py-2 text-xs rounded-xl border transition-all ${
                        theme === item.themeKey
                          ? 'border-accent-500/50 bg-accent-500/10 text-white font-medium'
                          : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:text-white hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span 
                          className="h-2.5 w-2.5 rounded-full" 
                          style={{ backgroundColor: item.color }} 
                        />
                        <span>{item.name.replace('Theme: ', '')}</span>
                      </div>
                      {theme === item.themeKey && <Sparkles className="h-3 w-3 text-accent-400" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 px-2 mb-1.5">
                  Preferences & Contact
                </p>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setSoundEnabled(!soundEnabled);
                      playClickSound();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-zinc-300 hover:text-white rounded-xl hover:bg-white/[0.08] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      {soundEnabled ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4 text-zinc-500" />}
                      <span>Interactive UI Audio Feedback</span>
                    </div>
                    <span className="text-xs text-zinc-500">{soundEnabled ? 'Enabled' : 'Disabled'}</span>
                  </button>

                  <button
                    onClick={copyEmail}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-zinc-300 hover:text-white rounded-xl hover:bg-white/[0.08] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-accent-400" />
                      <span>Copy Email to Clipboard</span>
                    </div>
                    <span className="text-xs text-zinc-500">{PERSONAL_INFO.email}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer helper */}
            <div className="mt-3 border-t border-white/10 pt-2 flex items-center justify-between text-[11px] text-zinc-500">
              <span>Navigation shortcut</span>
              <div className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-300 font-mono text-[10px]">ESC</kbd>
                <span>to close</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
