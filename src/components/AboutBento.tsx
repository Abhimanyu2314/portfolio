import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sparkles, BookOpen, Layers, ShieldCheck, ArrowUpRight, BrainCircuit, Activity } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutBento: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTimeStr(new Intl.DateTimeFormat('en-US', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Architecture & Blueprint</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Engineering Precision from Stochastic Data
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl mt-2 font-light">
            A look into the methodologies, foundational tools, and analytical principles behind my work in quantitative finance and predictive AI.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1: Core Bio & Narrative (2 cols span) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 lg:col-span-2 rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e0e17]/80 backdrop-blur-xl flex flex-col justify-between relative overflow-hidden group hover:border-accent-500/40 transition-all shadow-xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-500/20 transition-colors" />

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-accent-500/10 border border-accent-500/20 text-accent-400">
                  <BrainCircuit className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Quantitative & AI Vision</h3>
                  <p className="text-xs text-zinc-400">Transforming Market Uncertainty into Signal</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                Financial markets and large enterprise datasets are intrinsically non-stationary and heavy-tailed. My focus lies in architecting <span className="text-white font-medium">probabilistic state-space models</span> and <span className="text-white font-medium">spatial-temporal graph representations</span> that preserve structural relationships even across severe volatility shocks.
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                With verified project externships and internships across <strong className="text-zinc-200">ZeTheta Algorithms</strong>, <strong className="text-zinc-200">Glowlogics Solutions</strong>, and <strong className="text-zinc-200">Unified Mentor</strong>, I bridge mathematical theory with production-grade execution.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400">Key Focus: GNNs • HMMs • Time Series</span>
              <a 
                href="#projects" 
                className="text-xs font-semibold text-accent-400 hover:text-accent-300 inline-flex items-center gap-1 group/link"
              >
                <span>View Case Studies</span>
                <ArrowUpRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Card 2: Live Clock & Location Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl p-6 border border-white/10 bg-[#0e0e17]/80 backdrop-blur-xl flex flex-col justify-between hover:border-white/20 transition-all shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider font-mono">
                Time & Location
              </span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ONLINE
              </div>
            </div>

            <div className="my-6 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-wider">
                {timeStr || '12:00:00 PM'}
              </div>
              <p className="text-xs text-zinc-400 flex items-center justify-center gap-1 mt-2">
                <MapPin className="h-3.5 w-3.5 text-accent-400" />
                {PERSONAL_INFO.location}
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 text-[11px] text-zinc-500 text-center">
              Coordinated Universal Time (UTC+5:30)
            </div>
          </motion.div>

          {/* Card 3: Quality & ISO Accreditation Rigor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl p-6 border border-white/10 bg-[#0e0e17]/80 backdrop-blur-xl flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono uppercase bg-white/5 px-2 py-0.5 rounded text-zinc-400">
                Certified
              </span>
            </div>

            <div className="my-3 space-y-1.5">
              <h4 className="text-base font-bold text-white">ISO 9001:2015 Framework</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Project delivery and machine learning pipelines developed with standardized reproducibility and strict quality audits.
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-emerald-400 font-mono">
              <span>#StartupIndia Recognized</span>
              <span>100% Validated</span>
            </div>
          </motion.div>

          {/* Card 4: Methodological Stack Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 lg:col-span-2 rounded-2xl p-6 border border-white/10 bg-[#0e0e17]/80 backdrop-blur-xl flex flex-col justify-between hover:border-white/20 transition-all shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-accent-400" />
                <h4 className="text-sm font-bold text-white">Core Quantitative & Modeling Pillars</h4>
              </div>
              <span className="text-[11px] font-mono text-zinc-500">Methodologies</span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-xs font-semibold text-accent-300">
                  <Activity className="h-3.5 w-3.5" />
                  <span>Temporal GNNs</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">Cross-sector dynamic adjacency & lead-lag topology.</p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <BrainCircuit className="h-3.5 w-3.5" />
                  <span>Bayesian HMMs</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">Markov-switching state transitions for regime shift detection.</p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Autonomous Agents</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">Multi-source news sentiment + deep regression pipelines.</p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Statistical Testing</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">Monte Carlo backtesting, Sharpe tuning, drawdown controls.</p>
              </div>
            </div>
          </motion.div>

          {/* Card 5: Currently Reading / Research Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-1 lg:col-span-2 rounded-2xl p-6 border border-white/10 bg-[#0e0e17]/80 backdrop-blur-xl flex flex-col justify-between hover:border-accent-400/40 transition-all shadow-xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent-400" />
                <h4 className="text-sm font-bold text-white">Current Research & Explorations</h4>
              </div>
              <span className="text-[10px] font-mono text-accent-300 bg-accent-500/10 px-2 py-0.5 rounded border border-accent-500/20">
                ACTIVE LAB
              </span>
            </div>

            <div className="space-y-2.5 my-2">
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400 mt-1.5" />
                <div>
                  <p className="text-xs font-medium text-zinc-200">
                    Continuous-Time Graph Neural ODEs for High-Frequency Order Books
                  </p>
                  <p className="text-[11px] text-zinc-500">Investigating irregular sampling time dynamics</p>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
                <div>
                  <p className="text-xs font-medium text-zinc-200">
                    Causal Inference & Synthetic Controls in Macroeconomic Shocks
                  </p>
                  <p className="text-[11px] text-zinc-500">Isolating geopolitical risk factors in commodity curves</p>
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-zinc-500 font-mono">
              Open to collaborative research & quant discussions.
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
