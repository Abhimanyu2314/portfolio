import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle, ExternalLink, UserCheck, Copy, Check, Sparkles, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { Certificate } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { playClickSound } = useTheme();

  const copyCredentialId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    playClickSound();
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Institutional Rigor & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Verified Certifications & Project Externships
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-2 font-light">
            Formally accredited internships and project certificates across quantitative algorithms, Bayesian systems, data science, and ISO 9001:2015 frameworks.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => {
                playClickSound();
                setSelectedCert(cert);
              }}
              className="group relative rounded-2xl border border-white/10 bg-[#0e0e17]/80 hover:border-accent-500/40 p-6 backdrop-blur-xl flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-accent-500/10 overflow-hidden"
            >
              {/* Corner Watermark Glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-500/10 rounded-full blur-2xl group-hover:bg-accent-500/20 transition-all duration-500" />

              <div className="space-y-4 relative z-10">
                {/* Top Badge & Issuer */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-accent-500/10 border border-accent-500/20 text-accent-300 text-[11px] font-mono font-medium">
                    {cert.badge}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    <ShieldCheck className="h-3 w-3" />
                    <span>VERIFIED</span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-accent-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-medium flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-accent-400" />
                    <span>{cert.issuer}</span>
                  </p>
                </div>

                {/* Metadata details */}
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-zinc-400">
                    <span className="text-zinc-500">Role / Scope</span>
                    <span className="text-zinc-200">{cert.role}</span>
                  </div>
                  {cert.duration && (
                    <div className="flex justify-between text-zinc-400">
                      <span className="text-zinc-500">Duration</span>
                      <span className="text-zinc-300">{cert.duration}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400">
                    <span className="text-zinc-500">Issue Date</span>
                    <span className="text-zinc-300">{cert.issueDate}</span>
                  </div>
                  {cert.credentialId && (
                    <div className="flex items-center justify-between text-zinc-400 pt-1 border-t border-white/5">
                      <span className="text-zinc-500">Cert ID</span>
                      <button
                        onClick={(e) => copyCredentialId(cert.credentialId!, e)}
                        className="flex items-center gap-1 text-accent-300 hover:text-accent-200 transition-colors"
                        title="Click to copy credential ID"
                      >
                        <span className="underline decoration-dotted">{cert.credentialId}</span>
                        {copiedId === cert.credentialId ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3 text-zinc-500" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded bg-white/[0.03] text-[10px] font-mono text-zinc-400 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action link */}
              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between relative z-10 text-xs">
                <span className="text-zinc-500 font-mono">100% Authentic</span>
                <span className="text-accent-400 group-hover:text-accent-300 inline-flex items-center gap-1 font-medium transition-all">
                  <span>View Details</span>
                  <ExternalLink className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playClickSound();
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0e0e17]/95 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl z-10 space-y-6"
            >
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-300 text-xs font-mono font-medium">
                      {selectedCert.badge}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight mt-1">
                    {selectedCert.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{selectedCert.issuer}</p>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    setSelectedCert(null);
                  }}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-accent-400" />
                  Accreditation Overview
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {selectedCert.description}
                </p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs font-mono">
                <div>
                  <span className="text-zinc-500 block">Role & Scope:</span>
                  <span className="text-zinc-200 font-semibold">{selectedCert.role}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">Issue Date:</span>
                  <span className="text-zinc-200 font-semibold">{selectedCert.issueDate}</span>
                </div>
                {selectedCert.duration && (
                  <div>
                    <span className="text-zinc-500 block">Work Equivalent:</span>
                    <span className="text-zinc-200">{selectedCert.duration}</span>
                  </div>
                )}
                {selectedCert.credentialId && (
                  <div>
                    <span className="text-zinc-500 block">Credential ID:</span>
                    <span className="text-accent-300 font-semibold">{selectedCert.credentialId}</span>
                  </div>
                )}
              </div>

              {/* Skills covered */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Verified Skills & Competencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200 flex items-center gap-1.5"
                    >
                      <CheckCircle className="h-3 w-3 text-emerald-400" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Close / Action */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5 text-accent-400" /> Awarded to Abhimanyu Rai
                </span>
                <button
                  onClick={() => {
                    playClickSound();
                    setSelectedCert(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-all"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
