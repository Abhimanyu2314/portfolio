import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, Building2, Calendar, Layers, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { playClickSound } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            playClickSound();
            onClose();
          }}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0e17]/95 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl z-10 space-y-6"
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-300 text-xs font-mono font-medium">
                  {project.category}
                </span>
                {project.organization && (
                  <span className="flex items-center gap-1 text-xs text-zinc-400 font-medium">
                    <Building2 className="h-3.5 w-3.5 text-accent-400" />
                    {project.organization}
                  </span>
                )}
                {project.date && (
                  <span className="flex items-center gap-1 text-xs text-zinc-500 font-mono">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.date}
                  </span>
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-1">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-400 font-light">{project.subtitle}</p>
            </div>

            <button
              onClick={() => {
                playClickSound();
                onClose();
              }}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Key Metrics Banner */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-xl sm:text-2xl font-bold font-display text-accent-300">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-zinc-400 font-medium">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Detailed Overview */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-accent-400" />
              Executive Case Summary
            </h4>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          {/* Architecture & Engineering Highlights */}
          {project.architecturePoints && project.architecturePoints.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-accent-400" />
                Technical Architecture Highlights
              </h4>
              <ul className="space-y-2">
                {project.architecturePoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-zinc-500 font-mono">Role: {project.role}</span>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={() => {
                  playClickSound();
                  onClose();
                }}
                className="px-4 py-2 rounded-xl bg-accent-600 hover:bg-accent-500 text-white text-xs font-semibold shadow-lg transition-all flex items-center gap-1.5"
              >
                <span>Discuss Project Architecture</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
