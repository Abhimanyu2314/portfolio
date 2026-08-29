import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Building2, Layers, Activity } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { useTheme } from '../context/ThemeContext';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { playClickSound } = useTheme();

  const categories = ['All', 'Quant & AI', 'Forecasting & ML', 'Systems & Engineering', 'Data Analytics'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Selected Portfolio Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Featured Quantitative & AI Systems
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-2 font-light">
              Real-world systems, graph architectures, and stochastic algorithms engineered for financial markets and predictive data science.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playClickSound();
                  setActiveCategory(cat);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-accent-600 text-white shadow-lg shadow-accent-500/30 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => {
                  playClickSound();
                  setSelectedProject(project);
                }}
                className="group relative rounded-2xl border border-white/10 bg-[#0e0e17]/80 hover:border-accent-500/40 p-6 sm:p-7 backdrop-blur-xl flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-accent-500/10 overflow-hidden"
              >
                {/* Ambient Top Glow on Hover */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent-500/5 rounded-full blur-2xl group-hover:bg-accent-500/15 transition-all duration-500" />

                <div className="space-y-4 relative z-10">
                  {/* Top Bar: Category & Organization */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-accent-500/10 border border-accent-500/20 text-accent-300 text-[11px] font-mono font-medium">
                      {project.category}
                    </span>
                    {project.organization && (
                      <span className="text-[11px] font-medium text-zinc-400 flex items-center gap-1">
                        <Building2 className="h-3 w-3 text-accent-400" />
                        {project.organization.split(' ')[0]}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-accent-300 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 font-light line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Primary Metric Pill */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                      <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                        <Activity className="h-3.5 w-3.5 text-accent-400" />
                        {project.metrics[0].label}
                      </span>
                      <span className="text-sm font-bold text-emerald-400 font-sans">
                        {project.metrics[0].value}
                      </span>
                    </div>
                  )}

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-[11px] font-mono text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.03] text-[10px] font-mono text-zinc-500">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer: Action */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between relative z-10">
                  <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                    <Layers className="h-3 w-3" /> Case Study
                  </span>
                  <span className="text-xs font-semibold text-accent-400 group-hover:text-accent-300 inline-flex items-center gap-1 transition-all">
                    <span>Inspect Architecture</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Deep-dive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
