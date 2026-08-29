import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Peer & Leadership Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Industry Feedback & Recommendations
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-2 font-light">
            Insights and references from directors, academic leads, and hiring supervisors.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl border border-white/10 bg-[#0e0e17]/80 hover:border-accent-500/40 p-6 sm:p-8 backdrop-blur-xl flex flex-col justify-between shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-all"
            >
              {/* Corner Quote Icon */}
              <div className="absolute top-4 right-4 text-white/5 group-hover:text-accent-500/10 transition-colors">
                <Quote className="h-16 w-16 -scale-x-100" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* 5-star indicator */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed italic">
                  "{test.content}"
                </p>
              </div>

              {/* Author Profile */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center text-accent-300 font-bold text-sm">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">{test.name}</h4>
                  <p className="text-[11px] text-zinc-400 mt-0.5 font-medium">
                    {test.role}, <span className="text-zinc-500">{test.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
