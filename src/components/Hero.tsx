import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles, TrendingUp, Cpu, Award, ShieldCheck, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export const Hero: React.FC = () => {
  const { playClickSound } = useTheme();

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Status pill badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-zinc-300">
                {PERSONAL_INFO.availability}
              </span>
              <span className="text-zinc-600">|</span>
              <span className="text-[11px] font-mono text-accent-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> ISO 9001:2015 Accredited
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
              Architecting{' '}
              <span className="bg-gradient-to-r from-accent-400 via-indigo-200 to-accent-500 bg-clip-text text-transparent underline decoration-accent-500/30 decoration-wavy decoration-1 underline-offset-8">
                Quant Engines
              </span>{' '}
              & Autonomous AI Forecasting.
            </h1>

            {/* Subheading / Bio */}
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl font-light">
              Hi, I'm <strong className="text-white font-semibold">{PERSONAL_INFO.name}</strong>. I design high-precision{' '}
              <span className="text-accent-300 font-medium">Temporal Graph Neural Networks</span>,{' '}
              <span className="text-accent-300 font-medium">Bayesian Market Regime Detectors</span>, and production-ready machine learning pipelines for complex stochastic datasets.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={playClickSound}
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-600 via-accent-500 to-indigo-600 text-white text-sm font-semibold shadow-xl shadow-accent-500/25 hover:shadow-accent-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all w-full sm:w-auto text-center"
              >
                <Sparkles className="h-4 w-4 text-white/90" />
                <span>Explore Selected Projects</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#certifications"
                onClick={playClickSound}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-white/25 hover:bg-white/[0.08] text-white text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center backdrop-blur-md"
              >
                <Award className="h-4 w-4 text-accent-400" />
                <span>Verified Credentials</span>
              </a>

              <a
                href="#contact"
                onClick={playClickSound}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-zinc-400 hover:text-white text-sm font-medium hover:bg-white/5 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Get In Touch</span>
              </a>
            </div>

            {/* Live Micro-ticker Highlights */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500">Core Focus:</span>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/5 text-zinc-300">
                PyTorch & Temporal GNNs
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/5 text-zinc-300">
                Bayesian HMMs
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/5 text-zinc-300">
                Predictive Financial ML
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quant Dashboard / Visual Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative group">
              {/* Outer decorative glowing halo */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-accent-500/30 via-cyan-500/20 to-purple-500/30 blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />

              {/* Glass Terminal Card */}
              <div className="relative rounded-2xl border border-white/15 bg-[#0d0d16]/90 backdrop-blur-2xl shadow-2xl overflow-hidden">
                {/* Header bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                    <Terminal className="h-3.5 w-3.5 text-accent-400" />
                    <span>quant_regime_monitor.py</span>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    LIVE
                  </div>
                </div>

                {/* Body Content: Simulated Live Quant Telemetry */}
                <div className="p-5 space-y-4 font-mono text-xs">
                  {/* Active Engine Card */}
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 flex items-center gap-1.5">
                        <Cpu className="h-3.5 w-3.5 text-accent-400" /> Active Architecture
                      </span>
                      <span className="text-accent-300 font-semibold">Temporal GNN + HMM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Target Asset Universe</span>
                      <span className="text-zinc-300">11 Equities & Commodities</span>
                    </div>
                  </div>

                  {/* Bayesian Regime State Gauge */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-zinc-300">
                      <span className="flex items-center gap-1.5">
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                        Probabilistic Macro Regime
                      </span>
                      <span className="text-emerald-400 font-bold">Expansion (94.2%)</span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden p-0.5 border border-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '94.2%' }}
                        transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-500 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]"
                      />
                    </div>
                  </div>

                  {/* Matrix metrics grid */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] text-zinc-500">Simulated Alpha</p>
                      <p className="text-sm font-bold text-emerald-400 font-sans">+24.8%</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] text-zinc-500">False-Signal Cut</p>
                      <p className="text-sm font-bold text-accent-300 font-sans">-38.0%</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] text-zinc-500">Inference Latency</p>
                      <p className="text-sm font-bold text-cyan-300 font-sans">180 ms</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] text-zinc-500">Graph Adjacency</p>
                      <p className="text-sm font-bold text-purple-300 font-sans">Dynamic</p>
                    </div>
                  </div>

                  {/* Interactive Terminal Output Log snippet */}
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-[11px] text-zinc-400 space-y-1">
                    <p className="text-zinc-500">&gt; ZeTheta_TGSRN.backtest(epochs=100)</p>
                    <p className="text-emerald-400">&gt; [OK] Posterior converged. Sharpe=2.14</p>
                    <p className="text-zinc-300">&gt; Model readiness: <span className="text-accent-400">Production</span></p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Global Key Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-xl"
        >
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center p-2 text-center group">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold bg-gradient-to-br from-white via-zinc-100 to-accent-300 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-zinc-400 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
