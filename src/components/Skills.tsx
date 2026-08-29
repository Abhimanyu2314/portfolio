import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, Cpu, Database, BarChart3, Search, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const { playClickSound } = useTheme();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="h-5 w-5" />;
      case 'Cpu':
        return <Cpu className="h-5 w-5" />;
      case 'Database':
        return <Database className="h-5 w-5" />;
      case 'BarChart3':
        return <BarChart3 className="h-5 w-5" />;
      default:
        return <Terminal className="h-5 w-5" />;
    }
  };

  const filteredCategories = SKILL_CATEGORIES.map(category => ({
    ...category,
    skills: category.skills.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => searchQuery === '' || category.skills.length > 0);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Technical Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Quantitative & AI Engineering Matrix
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-2 font-light">
              A comprehensive breakdown of algorithmic frameworks, deep learning libraries, data infrastructures, and analytics tooling.
            </p>
          </div>

          {/* Search Filter input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. PyTorch, GNN, SQL)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-accent-500/50 backdrop-blur-xl transition-all"
            />
          </div>
        </div>

        {searchQuery === '' ? (
          /* Tabbed View */
          <div className="space-y-8">
            {/* Tab navigation pills */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.category}
                  onClick={() => {
                    playClickSound();
                    setActiveTab(idx);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                    activeTab === idx
                      ? 'bg-accent-500/10 border-accent-500/40 shadow-lg shadow-accent-500/10'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl ${activeTab === idx ? 'bg-accent-500 text-white' : 'bg-white/5 text-accent-400'}`}>
                    {getIcon(cat.icon)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">{cat.category}</h4>
                    <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{cat.description}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Tab Skills Grid */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#0e0e17]/80 backdrop-blur-xl shadow-xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    {getIcon(SKILL_CATEGORIES[activeTab].icon)}
                    <span>{SKILL_CATEGORIES[activeTab].category}</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{SKILL_CATEGORIES[activeTab].description}</p>
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  {SKILL_CATEGORIES[activeTab].skills.length} Competencies
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SKILL_CATEGORIES[activeTab].skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 group hover:border-accent-500/30 transition-colors"
                  >
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-zinc-200 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-accent-300 font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-500 to-cyan-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          /* Search Results Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCategories.flatMap(c => c.skills).map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-xl bg-[#0e0e17]/80 border border-white/10 space-y-2 backdrop-blur-xl"
              >
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-white">{skill.name}</span>
                  <span className="text-xs font-mono text-accent-300">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                  <div
                    style={{ width: `${skill.level}%` }}
                    className="h-full rounded-full bg-accent-500"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
