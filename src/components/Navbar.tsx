import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Sparkles, Volume2, VolumeX, ArrowUpRight, Award, Briefcase, Code2, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { ThemeType } from '../context/ThemeContext';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommand: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const { theme, setTheme, soundEnabled, setSoundEnabled, playClickSound } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#hero', icon: User },
    { name: 'About', href: '#about', icon: User },
    { name: 'Projects', href: '#projects', icon: Briefcase },
    { name: 'Certifications', href: '#certifications', icon: Award },
    { name: 'Stack', href: '#skills', icon: Code2 },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Contact', href: '#contact', icon: ArrowUpRight },
  ];

  const themes: { id: ThemeType; name: string; color: string }[] = [
    { id: 'indigo', name: 'Indigo Aura', color: '#6366f1' },
    { id: 'emerald', name: 'Cyber Emerald', color: '#10b981' },
    { id: 'violet', name: 'Neon Violet', color: '#a855f7' },
    { id: 'amber', name: 'Sunset Amber', color: '#f59e0b' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playClickSound();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#07070b]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-600/40 to-white/10 border border-white/15 backdrop-blur-md shadow-inner group-hover:border-accent-400/60 transition-all">
              <span className="font-display font-black text-lg bg-gradient-to-r from-white via-zinc-200 to-accent-400 bg-clip-text text-transparent">
                AR
              </span>
              <div className="absolute -inset-0.5 rounded-xl bg-accent-500/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-wide text-white group-hover:text-accent-300 transition-colors flex items-center gap-1.5">
                {PERSONAL_INFO.name}
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </span>
              <span className="text-[11px] font-mono text-zinc-400">Quant & Data Scientist</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-white rounded-full hover:bg-white/[0.08] transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Hub & Utilities */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Command Palette Trigger */}
            <button
              id="cmd-palette-btn"
              onClick={() => {
                playClickSound();
                onOpenCommand();
              }}
              className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-xl bg-white/[0.04] border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all shadow-sm"
              title="Press Ctrl+K or Cmd+K"
            >
              <Search className="h-3.5 w-3.5 text-accent-400" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white/10 text-zinc-300 rounded">
                ⌘K
              </kbd>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                playClickSound();
              }}
              className={`p-2 rounded-xl border transition-all ${
                soundEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                  : 'border-white/10 bg-white/[0.04] text-zinc-500 hover:text-zinc-300'
              }`}
              title={soundEnabled ? 'Disable audio cues' : 'Enable interactive audio cues'}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            {/* Theme Selector Popover */}
            <div className="relative">
              <button
                onClick={() => {
                  playClickSound();
                  setThemeDropdownOpen(!themeDropdownOpen);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 transition-all"
                title="Switch Theme"
              >
                <Sparkles className="h-3.5 w-3.5 text-accent-400 animate-pulse" />
                <span className="capitalize">{theme}</span>
              </button>

              <AnimatePresence>
                {themeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 8 }}
                    className="absolute right-0 mt-2 w-44 rounded-xl border border-white/10 bg-[#0f0f18]/95 p-1.5 shadow-2xl backdrop-blur-xl z-50 space-y-1"
                  >
                    <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Color Palette
                    </div>
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTheme(t.id);
                          setThemeDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg transition-all ${
                          theme === t.id
                            ? 'bg-accent-500/20 text-white font-medium'
                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: t.color }}
                          />
                          <span>{t.name}</span>
                        </div>
                        {theme === t.id && (
                          <div className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Direct Get in Touch CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="group relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-accent-600 to-accent-500 text-white text-xs font-semibold shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all hover:scale-[1.02]"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => {
                playClickSound();
                onOpenCommand();
              }}
              className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-300"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-300"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[65px] z-30 bg-[#090910]/95 border-b border-white/10 backdrop-blur-2xl px-6 py-6 md:hidden shadow-2xl"
          >
            <div className="space-y-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all"
                  >
                    <Icon className="h-4 w-4 text-accent-400" />
                    <span>{link.name}</span>
                  </a>
                );
              })}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-zinc-400 font-mono">Accent Theme</span>
                <div className="flex gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`w-6 h-6 rounded-full border-2 transition-all ${
                        theme === t.id ? 'border-white scale-110' : 'border-transparent opacity-60'
                      }`}
                      style={{ backgroundColor: t.color }}
                      title={t.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
