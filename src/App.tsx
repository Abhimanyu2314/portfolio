import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import confetti from 'canvas-confetti';
import daredevilBg from './assets/daredevil.png';
import nmamitLogo from './assets/nmamit_logo.png';
import nmamitCampus from './assets/nmamit_campus_main.png';
import nmamitRamanujan from './assets/nmamit_ramanujan_block.png';
import {
  PERSONAL_INFO,
  EDUCATION,
  PROJECTS,
  CERTIFICATIONS,
  SKILL_CATEGORIES,
  EXPERIENCES,
  GITHUB_REPOSITORIES,
} from './data/portfolioData';
import type { Project, Certificate } from './data/portfolioData';

// Custom useTypewriter Hook with instant reset on page revisit
function useTypewriter(text: string, speed = 35, startDelay = 400) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timeoutId: number;
    let intervalId: number;
    let index = 0;
    setDisplayed('');
    setDone(false);

    timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index++;
        if (index <= text.length) {
          setDisplayed(text.slice(0, index));
        }
        if (index >= text.length) {
          setDone(true);
          clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}

type Page = 'home' | 'projects' | 'credentials' | 'skills' | 'experience' | 'blueprint' | 'github' | 'resume' | 'contact';

// Butter-Smooth Luxurious Page Transition Variants (Slower, Silky-Smooth Pop-Up)
const pageVariants: Variants = {
  initial: { opacity: 0, y: 36, scale: 0.975 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { 
      duration: 0.85, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  },
  exit: { 
    opacity: 0, 
    y: -24, 
    scale: 0.98, 
    transition: { 
      duration: 0.38, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  }
};

// Slower, Silky-Smooth Cascading Pop Animations
const popContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08
    }
  }
};

const popItemVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.78,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

interface RadarPing {
  id: number;
  x: number;
  y: number;
}

// =========================================================================
// ULTRA-PREMIUM 3D POP-UP CARD (ELEVATED 3D POP PHYSICS - SLOW & SILKY)
// =========================================================================
interface PremiumPopCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

function PremiumPopCard({ children, className = '', onClick }: PremiumPopCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{
        y: -8,
        scale: 1.018,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
      }}
      whileTap={{ scale: 0.99, y: -2 }}
      className={`relative h-full rounded-3xl transition-shadow duration-500 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// =========================================================================
// HIGH-PERFORMANCE 120 FPS FLOATING PARTICLES UNIVERSE (ZERO-STALL CANVAS)
// =========================================================================
function Floating3DParticlesUniverse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const numParticles = 65;
    const colors = [
      'rgba(239, 68, 68, ',   // Crimson
      'rgba(244, 63, 94, ',   // Rose
      'rgba(220, 38, 38, ',   // Ruby
      'rgba(245, 158, 11, ',  // Amber Gold
      'rgba(255, 255, 255, ', // Diamond White
    ];

    interface Particle3D {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      baseSize: number;
      color: string;
      pulsePhase: number;
    }

    const particles: Particle3D[] = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.3,
        y: (Math.random() - 0.5) * height * 1.3,
        z: Math.random() * 700 + 100,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.3 - 0.1,
        vz: (Math.random() - 0.5) * 0.25,
        baseSize: Math.random() * 2 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const fov = 600;
    const maxDistSq = 120 * 120;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const projected: { px: number; py: number; size: number; alpha: number; color: string }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.pulsePhase += 0.02;

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.x < -width * 0.65) p.x = width * 0.65;
        if (p.x > width * 0.65) p.x = -width * 0.65;
        if (p.y < -height * 0.65) p.y = height * 0.65;
        if (p.y > height * 0.65) p.y = -height * 0.65;
        if (p.z < 50) p.z = 800;
        if (p.z > 800) p.z = 50;

        const scale = fov / (fov + p.z);
        const px = p.x * scale + width / 2;
        const py = p.y * scale + height / 2;

        const dynamicPulse = 0.8 + Math.sin(p.pulsePhase) * 0.25;
        const alpha = Math.max(0.1, Math.min(0.7, (1 - p.z / 1000) * dynamicPulse * 0.65));
        const size = Math.max(0.6, p.baseSize * scale * dynamicPulse);

        projected.push({ px, py, size, alpha, color: p.color });

        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${alpha})`;
        ctx.fill();
      }

      ctx.lineWidth = 0.6;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const edgeAlpha = (1 - dist / 120) * Math.min(p1.alpha, p2.alpha) * 0.5;
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.strokeStyle = `rgba(239, 68, 68, ${edgeAlpha})`;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-75 z-0 mix-blend-screen"
    />
  );
}

// =========================================================================
// STATIC SECTOR NEURAL NETWORK LATTICE (NO ROTATION - PURE 3D GLOW & REGIME EDGES)
// =========================================================================
function Interactive3DSectorGraph({ simRegime }: { simRegime: 'Normal' | 'Volatile' | 'Crisis' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 230);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 230;
    };
    window.addEventListener('resize', handleResize);

    const sectors = [
      'BANK', 'IT', 'AUTO', 'METAL', 'ENERGY',
      'PHARMA', 'FMCG', 'REALTY', 'FIN_SERV', 'MEDIA',
      'INFRA', 'PSE', 'COMMODITY', 'HEALTH'
    ];

    let pulse = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      pulse += 0.03;

      const centerX = width / 2;
      const centerY = height / 2;
      const radiusX = Math.min(width * 0.38, 220);
      const radiusY = 70;

      const nodes: { x: number; y: number; label: string }[] = [];

      for (let i = 0; i < sectors.length; i++) {
        const theta = (i / sectors.length) * Math.PI * 2;
        const x = centerX + Math.cos(theta) * radiusX;
        const y = centerY + Math.sin(theta) * radiusY;
        nodes.push({ x, y, label: sectors[i] });
      }

      const maxDist = simRegime === 'Crisis' ? 240 : simRegime === 'Volatile' ? 170 : 120;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const dynamicWave = (Math.sin(pulse + i * 0.5) + 1) * 0.2;
            const alpha = Math.min(0.8, (1 - dist / maxDist) * (simRegime === 'Crisis' ? 0.75 : 0.35) + dynamicWave);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = simRegime === 'Crisis' ? `rgba(239, 68, 68, ${alpha})` : `rgba(244, 63, 94, ${alpha})`;
            ctx.lineWidth = simRegime === 'Crisis' ? 1.5 : 0.9;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dynamicRadius = 4.5 + Math.sin(pulse + i) * 1.2;

        ctx.beginPath();
        ctx.arc(n.x, n.y, dynamicRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '10px monospace';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y - 8);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [simRegime]);

  return (
    <div className="w-full h-[230px] relative rounded-2xl bg-black/40 border border-white/5 overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-2 left-3 text-[10px] font-mono uppercase text-zinc-500">
        TGSRN Multi-Sector Spatial Lattice (14 Sector Indices)
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [dossierOpen, setDossierOpen] = useState(false);
  
  // Interactive Radar Pings on Click
  const [radarPings, setRadarPings] = useState<RadarPing[]>([]);

  // Selection states for deep dive modals
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeProjectCat, setActiveProjectCat] = useState<string>('All');
  const [activeRepoLang, setActiveRepoLang] = useState<string>('All');
  const [skillSearch, setSkillSearch] = useState<string>('');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [timeStr, setTimeStr] = useState<string>('');

  // Interactive Quantitative Regime Simulation State (for Blueprint page)
  const [simRegime, setSimRegime] = useState<'Normal' | 'Volatile' | 'Crisis'>('Normal');
  const [simAlpha, setSimAlpha] = useState<number>(24.8);
  const [simDrawdown, setSimDrawdown] = useState<number>(-31.2);

  // Parallax & Spotlight ref for direct 120 FPS GPU transforms
  const bgImageRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  // Contact form state
  const [formState, setFormState] = useState({ name: '', email: '', subject: 'Quantitative Collaboration', message: '' });
  const [formSent, setFormSent] = useState(false);

  // High-fidelity UI Audio Synthesizer
  const playSound = (freq = 520, duration = 0.05, type: OscillatorType = 'sine') => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // AudioContext might be restricted prior to user gesture
    }
  };

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Page;
      if (['home', 'projects', 'credentials', 'skills', 'experience', 'blueprint', 'github', 'resume', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page) => {
    playSound(440, 0.06);
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    setMobileMenuOpen(false);
    setCmdOpen(false);
    setDossierOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Click anywhere to spawn Daredevil Sonar Radar Ping
  const handleScreenClick = (e: React.MouseEvent) => {
    const newPing = { id: Date.now(), x: e.clientX, y: e.clientY };
    setRadarPings((prev) => [...prev.slice(-4), newPing]);
    playSound(780, 0.04);
  };

  // Live IST Clock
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

  // 120 FPS High-Performance Parallax & Dynamic Spotlight
  useEffect(() => {
    let reqId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 18;
      targetY = (e.clientY / window.innerHeight - 0.5) * 18;
      if (spotlightRef.current) {
        spotlightRef.current.style.left = `${e.clientX}px`;
        spotlightRef.current.style.top = `${e.clientY}px`;
      }
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (bgImageRef.current) {
        bgImageRef.current.style.transform = `scale(1.06) translate3d(${-currentX}px, ${-currentY}px, 0)`;
      }
      reqId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    reqId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(reqId);
    };
  }, []);

  // Keyboard Shortcuts: Cmd+K / Ctrl+K, D for Dossier, and 1-9 Page Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K for Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        playSound(600, 0.04);
        return;
      }

      if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false);
        else if (dossierOpen) setDossierOpen(false);
        else if (selectedProject) setSelectedProject(null);
        else if (selectedCert) setSelectedCert(null);
        else if (currentPage !== 'home') navigateTo('home');
      }

      // Quick numbers navigation when not typing in an input
      if (
        !cmdOpen &&
        !dossierOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !selectedProject &&
        !selectedCert
      ) {
        if (e.key === '1') navigateTo('home');
        if (e.key === '2') navigateTo('resume');
        if (e.key === '3') navigateTo('projects');
        if (e.key === '4') navigateTo('github');
        if (e.key === '5') navigateTo('credentials');
        if (e.key === '6') navigateTo('skills');
        if (e.key === '7') navigateTo('experience');
        if (e.key === '8') navigateTo('blueprint');
        if (e.key === '9') navigateTo('contact');
        if (e.key.toLowerCase() === 'd') {
          setDossierOpen(true);
          playSound(620, 0.05);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cmdOpen, dossierOpen, selectedProject, selectedCert, currentPage]);

  // Typewriter text
  const typewriterText = "The devil of Hell's Kitchen meets quantitative engineering. Glad you stopped in. Now, what are we building?";
  const { displayed, done } = useTypewriter(typewriterText, 35, 450);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    playSound(680, 0.08);
    setCopyFeedback('Email copied to clipboard!');
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#ef4444', '#dc2626', '#ffffff']
    });
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const copyPhone = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    playSound(680, 0.08);
    setCopyFeedback(`Phone copied: ${PERSONAL_INFO.phone}`);
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const copyCloneCmd = (repoUrl: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const cmd = `git clone ${repoUrl}.git`;
    navigator.clipboard.writeText(cmd);
    playSound(720, 0.06);
    setCopyFeedback(`Copied clone command!`);
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const copyCredentialId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    playSound(720, 0.06);
    setCopyFeedback(`Copied ID: ${id}`);
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const handleSimulateShock = (regime: 'Normal' | 'Volatile' | 'Crisis') => {
    playSound(regime === 'Crisis' ? 320 : 640, 0.08);
    setSimRegime(regime);
    if (regime === 'Normal') {
      setSimAlpha(24.8);
      setSimDrawdown(-31.2);
    } else if (regime === 'Volatile') {
      setSimAlpha(38.4);
      setSimDrawdown(-18.5);
    } else {
      setSimAlpha(52.1);
      setSimDrawdown(-12.4);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    playSound(880, 0.12);
    setFormSent(true);
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ef4444', '#b91c1c', '#ffffff']
    });
  };

  const projectCategories = [
    'All',
    'Quant & AI',
    'Fixed Income & Bonds',
    'FX & Trading Systems',
    'Macro & Commodities',
    'Systems & Engineering',
    'Forecasting & ML',
    'Data Analytics'
  ];
  const filteredProjects = activeProjectCat === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeProjectCat);

  const repoFilters = [
    'All',
    'Private Enterprise IP',
    'Public Open Source',
    'Python',
    'JavaScript',
    'HTML / JS'
  ];
  const filteredRepos = GITHUB_REPOSITORIES.filter(r => {
    if (activeRepoLang === 'All') return true;
    if (activeRepoLang === 'Private Enterprise IP') return r.isPrivate;
    if (activeRepoLang === 'Public Open Source') return !r.isPrivate;
    return r.language.toLowerCase().includes(activeRepoLang.toLowerCase());
  });

  // Command palette search results
  const cmdResults = [
    { type: 'Page', title: 'Resume & Education (NMAMIT)', subtitle: 'B.Tech Information Science, coursework, technical skills & experience', action: () => navigateTo('resume') },
    ...PROJECTS.map((p) => ({ type: 'Project', title: p.title, subtitle: p.subtitle, action: () => { setSelectedProject(p); navigateTo('projects'); } })),
    ...GITHUB_REPOSITORIES.map((r) => ({ type: 'GitHub Repo', title: r.name, subtitle: r.description, action: () => { window.open(r.repoUrl, '_blank'); } })),
    ...CERTIFICATIONS.map((c) => ({ type: 'Credential', title: c.title, subtitle: c.issuer, action: () => { setSelectedCert(c); navigateTo('credentials'); } })),
  ].filter(item => item.title.toLowerCase().includes(cmdQuery.toLowerCase()) || item.subtitle.toLowerCase().includes(cmdQuery.toLowerCase()));

  // Navigation Items Config for the Luxury Dynamic Pill Navbar
  const navItems: { key: Page; label: string; badge?: string }[] = [
    { key: 'projects', label: 'Projects' },
    { key: 'resume', label: 'Resume & Education' },
    { key: 'credentials', label: 'Credentials' },
    { key: 'skills', label: 'Stack' },
    { key: 'experience', label: 'Experience' },
    { key: 'blueprint', label: 'Blueprint' },
    { key: 'github', label: 'GitHub', badge: `${GITHUB_REPOSITORIES.length}` },
  ];

  return (
    <div
      onClick={handleScreenClick}
      className="relative min-h-screen bg-[#050203] text-white selection:bg-red-600/40 selection:text-red-100 font-body overflow-x-hidden"
    >
      {/* =========================================================================
          DAREDEVIL FULLSCREEN PARALLAX BACKGROUND + TRUE 3D PARTICLES UNIVERSE
         ========================================================================= */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Fullscreen Daredevil Artwork */}
        <div
          ref={bgImageRef}
          className="absolute inset-0 w-full h-full bg-cover bg-center gpu-layer scale-105"
          style={{
            backgroundImage: `url(${daredevilBg})`,
            backgroundPosition: 'center 15%',
          }}
        />

        {/* 160+ 3D Depth Floating Particles Universe */}
        <Floating3DParticlesUniverse />

        {/* Dynamic Interactive Spotlight Glow */}
        <div
          ref={spotlightRef}
          className="absolute w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none opacity-40 mix-blend-screen transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle, rgba(239, 68, 68, 0.18) 0%, rgba(220, 38, 38, 0.05) 50%, transparent 75%)',
          }}
        />

        {/* Interactive Click Sonar Radar Rings */}
        {radarPings.map((ping) => (
          <div
            key={ping.id}
            className="absolute rounded-full border-2 border-red-500/40 pointer-events-none animate-ping"
            style={{
              left: ping.x - 75,
              top: ping.y - 75,
              width: 150,
              height: 150,
              animationDuration: '1.2s',
            }}
          />
        ))}

        {/* Hell's Kitchen Dark Vignette & Atmospheric Overlays */}
        <div className="absolute inset-0 bg-[#050203]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050203] via-[#050203]/40 to-[#050203]/80" />
        <div className="absolute inset-0 bg-radial-vignette opacity-95" />

        {/* Ambient Daredevil Red Radar Glows */}
        <div className="absolute top-1/4 right-1/4 w-[550px] h-[550px] rounded-full bg-red-600/20 blur-[160px] animate-pulse-slow" />
        <div className="absolute bottom-10 left-1/4 w-[450px] h-[450px] rounded-full bg-red-900/25 blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full border border-red-500/10 opacity-20 animate-ping pointer-events-none" />
      </div>

      {/* Copy notification toast */}
      <AnimatePresence>
        {copyFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-red-950/95 text-red-200 text-xs font-mono shadow-2xl border border-red-500/50 backdrop-blur-2xl flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span>{copyFeedback}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          COMMAND PALETTE MODAL (CMD+K / CTRL+K)
         ========================================================================= */}
      <AnimatePresence>
        {cmdOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCmdOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: -30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: -30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 360 }}
              className="relative w-full max-w-xl bg-[#0e0508] border border-red-500/50 rounded-3xl shadow-[0_0_80px_rgba(220,38,38,0.4)] overflow-hidden z-10"
            >
              <div className="p-4 border-b border-white/10 flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-400">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Quick Search: Type resume, education, project, repo, or skill..."
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-mono"
                />
                <kbd className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-zinc-400 border border-white/10">ESC</kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {cmdResults.length === 0 ? (
                  <div className="py-8 text-center text-xs text-zinc-500 font-mono">No matching records found.</div>
                ) : (
                  cmdResults.slice(0, 8).map((res, i) => (
                    <button
                      key={i}
                      onClick={() => { res.action(); setCmdOpen(false); }}
                      className="w-full p-3 rounded-2xl flex items-center justify-between text-left hover:bg-red-950/40 hover:border-red-500/30 border border-transparent transition-all cursor-pointer group"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white group-hover:text-red-300 transition-colors flex items-center gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-white/5 border border-white/10 text-red-400">
                            {res.type}
                          </span>
                          <span>{res.title}</span>
                        </div>
                        <p className="text-[11px] text-zinc-400 font-light truncate max-w-md mt-0.5">{res.subtitle}</p>
                      </div>
                      <span className="text-xs text-zinc-500 group-hover:text-red-400 font-mono">Enter ↵</span>
                    </button>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-white/5 bg-black/40 flex items-center justify-between text-[11px] font-mono text-zinc-500 px-4">
                <span>Navigate: [1-9] Page Keys • [D] Dossier</span>
                <span>Abhimanyu Rai Quantitative Terminal</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          EXECUTIVE QUANT DOSSIER / RESUME MODAL
         ========================================================================= */}
      <AnimatePresence>
        {dossierOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDossierOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 20, stiffness: 320 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-[#0c0507] text-white rounded-3xl border border-red-500/40 shadow-[0_0_80px_rgba(220,38,38,0.35)] p-6 sm:p-9 z-10 overflow-y-auto space-y-6 select-text"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="text-xs font-mono uppercase text-red-400 tracking-widest">
                    Executive Quantitative Dossier
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-medium text-white mt-1">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light mt-0.5">
                    {PERSONAL_INFO.title} • {PERSONAL_INFO.email} • {PERSONAL_INFO.phone}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 6 2 18 2 18 9" />
                      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                      <rect x="6" y="14" width="12" height="8" />
                    </svg>
                    <span>Print / PDF</span>
                  </button>
                  <button
                    onClick={() => setDossierOpen(false)}
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Education Block with NMAMIT Logo */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-red-400 font-semibold">Academic Rigor & Engineering Degree</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-950/60 border border-red-500/30 text-red-300">
                    {EDUCATION.period}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-white p-0.5 shrink-0 border border-amber-500/40 flex items-center justify-center shadow-md">
                    <img
                      src={nmamitLogo}
                      alt="Nitte NMAMIT"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h5 className="font-semibold text-white text-sm">{EDUCATION.institution}</h5>
                    <p className="text-xs text-red-300">{EDUCATION.degree}</p>
                    <p className="text-[11px] text-zinc-400">{EDUCATION.university} • {EDUCATION.location}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {EDUCATION.coreCoursework.map((c) => (
                    <span key={c} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-zinc-300">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio & Philosophy */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-red-400">Professional Summary</h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                  {PERSONAL_INFO.resumeSummary}
                </p>
              </div>

              {/* Top Verified Qualifications */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-red-400">Accredited Credentials & Tenures</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  {CERTIFICATIONS.slice(0, 6).map((c) => (
                    <div key={c.id} className="p-3 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                      <div className="flex justify-between text-zinc-300 font-semibold">
                        <span>{c.title}</span>
                      </div>
                      <p className="text-red-300 text-[11px]">{c.issuer} ({c.issueDate})</p>
                      {c.credentialId && <p className="text-[10px] text-zinc-400">ID: {c.credentialId}</p>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Algorithmic Systems */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-red-400">Featured Quantitative Architectures</h4>
                <div className="space-y-2 text-xs font-mono">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <div key={p.id} className="p-3 rounded-2xl bg-red-950/20 border border-red-500/20 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-white">{p.title}</span>
                        <p className="text-[11px] text-zinc-400">{p.subtitle}</p>
                      </div>
                      {p.metrics?.[0] && (
                        <span className="text-sm font-bold text-red-300">{p.metrics[0].value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>Direct Contact: {PERSONAL_INFO.email}</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Audited Institutional Portfolio</span>
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          ULTRA-LUXURY REDESIGNED NAVBAR (APPLE PRO / LINEAR FLOATING GLASS ISLAND)
         ========================================================================= */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3.5 sm:py-4 flex justify-between items-center w-full transition-all duration-300">
        <div className="absolute inset-x-3 sm:inset-x-6 inset-y-2 bg-[#090305]/85 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_15px_50px_rgba(0,0,0,0.85)] pointer-events-none" />

        {/* Logo (left) */}
        <div
          onClick={() => navigateTo('home')}
          className="relative z-10 flex items-center gap-2.5 sm:gap-3 cursor-pointer group pl-2 sm:pl-3"
        >
          <span
            className="text-[19px] sm:text-[23px] tracking-tight text-white font-heading leading-none group-hover:text-red-400 transition-colors"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {PERSONAL_INFO.name}®
          </span>
          <span
            className="text-[22px] sm:text-[26px] text-red-500 select-none leading-none group-hover:rotate-180 group-hover:scale-125 transition-all duration-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.9)]"
            style={{ letterSpacing: '-0.02em' }}
          >
            ✳︎
          </span>
        </div>

        {/* Center Pill Nav (Desktop, hidden below xl) */}
        <nav className="relative z-10 hidden xl:flex items-center bg-black/40 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = currentPage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => navigateTo(item.key)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white font-semibold shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-700 to-rose-700 rounded-full -z-10 shadow-lg"
                    transition={{ type: 'spring', damping: 26, stiffness: 350 }}
                  />
                )}
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-black/40 text-red-200 border border-white/20' : 'bg-red-600/30 text-red-300 border border-red-500/40'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA, Command Palette & Sound Toggle */}
        <div className="relative z-10 hidden md:flex items-center gap-2.5 pr-2 sm:pr-3">
          <button
            onClick={() => { setCmdOpen(true); playSound(600, 0.04); }}
            className="px-3 py-1.5 rounded-full text-xs font-mono border border-white/10 hover:border-red-500/50 bg-white/5 hover:bg-red-950/30 text-zinc-300 flex items-center gap-1.5 cursor-pointer transition-all shadow-inner"
            title="Open Command Launcher"
          >
            <span>Search</span>
            <kbd className="px-1.5 py-0.2 rounded bg-white/10 text-[10px] text-zinc-400">⌘K</kbd>
          </button>

          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playSound(600, 0.05);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer flex items-center gap-2 shadow-inner ${
              soundEnabled ? 'border-red-500/50 bg-red-950/50 text-red-200' : 'border-white/10 text-zinc-500 hover:text-zinc-300'
            }`}
            title="Toggle Audio Feedback"
          >
            <div className="flex items-end gap-[2.5px] h-3.5">
              <span className={`w-[2.5px] bg-red-400 rounded-full transition-all ${soundEnabled ? 'h-3.5 animate-pulse' : 'h-1'}`} />
              <span className={`w-[2.5px] bg-red-400 rounded-full transition-all ${soundEnabled ? 'h-2 animate-pulse delay-75' : 'h-1'}`} />
              <span className={`w-[2.5px] bg-red-400 rounded-full transition-all ${soundEnabled ? 'h-3 animate-pulse delay-150' : 'h-1'}`} />
              <span className={`w-[2.5px] bg-red-400 rounded-full transition-all ${soundEnabled ? 'h-2 animate-pulse delay-100' : 'h-1'}`} />
            </div>
            <span>{soundEnabled ? 'Audio ON' : 'Audio OFF'}</span>
          </button>

          <button
            onClick={() => navigateTo('contact')}
            className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
              currentPage === 'contact'
                ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.8)] scale-105'
                : 'bg-gradient-to-r from-red-600 via-red-700 to-rose-700 text-white hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] hover:scale-105 border border-red-400/40'
            }`}
          >
            <span>Get in touch</span>
            <span className="text-xs">→</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => {
            playSound(480, 0.04);
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="relative z-10 xl:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 focus:outline-none cursor-pointer pr-2"
        >
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-[7px] bg-red-500' : 'rotate-0 translate-y-0'
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-[7px] bg-red-500' : 'rotate-0 translate-y-0'
            }`}
          />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#090305]/98 backdrop-blur-2xl z-30 flex flex-col justify-center px-8 gap-4 xl:hidden"
          >
            <button
              onClick={() => navigateTo('home')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'home' ? 'text-red-400' : 'text-white'}`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('resume')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'resume' ? 'text-red-400' : 'text-white'}`}
            >
              Resume & Education (NMAMIT)
            </button>
            <button
              onClick={() => navigateTo('projects')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'projects' ? 'text-red-400' : 'text-white'}`}
            >
              Projects ({PROJECTS.length})
            </button>
            <button
              onClick={() => navigateTo('github')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'github' ? 'text-red-400' : 'text-white'}`}
            >
              GitHub Showcase ({GITHUB_REPOSITORIES.length})
            </button>
            <button
              onClick={() => navigateTo('credentials')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'credentials' ? 'text-red-400' : 'text-white'}`}
            >
              Credentials ({CERTIFICATIONS.length})
            </button>
            <button
              onClick={() => navigateTo('skills')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'skills' ? 'text-red-400' : 'text-white'}`}
            >
              Quant Tech Matrix
            </button>
            <button
              onClick={() => navigateTo('experience')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'experience' ? 'text-red-400' : 'text-white'}`}
            >
              Experience Timeline
            </button>
            <button
              onClick={() => navigateTo('blueprint')}
              className={`text-[24px] font-medium text-left transition-colors cursor-pointer ${currentPage === 'blueprint' ? 'text-red-400' : 'text-white'}`}
            >
              Blueprint & Live Clock
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="text-[24px] font-medium text-red-400 text-left underline underline-offset-4 hover:text-red-300 transition-colors cursor-pointer"
            >
              Get in touch
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Return Button for Subpages */}
      {currentPage !== 'home' && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => navigateTo('home')}
          className="fixed bottom-12 left-6 z-40 px-4 py-2 rounded-full bg-black/80 hover:bg-red-600 text-white text-xs font-mono border border-red-500/40 shadow-2xl backdrop-blur-xl transition-all duration-300 flex items-center gap-2 hover:scale-105 cursor-pointer group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>Return to HQ</span>
        </motion.button>
      )}

      {/* =========================================================================
          ANIMATED FULL-PAGE ROUTER WITH SATISFYING SPRING POP ANIMATIONS
         ========================================================================= */}
      <AnimatePresence mode="wait">
        {/* 1. HOME / HERO PAGE WITH SPRING POPPING ELEMENTS */}
        {currentPage === 'home' && (
          <motion.main
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-screen w-full flex flex-col px-5 sm:px-8 md:px-12 justify-end pb-20 md:justify-center md:pb-0 relative z-10 pt-24"
          >
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="max-w-4xl relative z-10 space-y-6"
            >
              {/* 1. Unified Multi-Indicator Telemetry Capsule */}
              <motion.div variants={popItemVariants}>
                <div className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#12070a]/90 border border-red-500/30 backdrop-blur-2xl shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_25px_rgba(239,68,68,0.18)]">
                  <span className="px-3.5 py-1 rounded-full bg-red-950/70 border border-red-500/40 text-red-200 text-xs font-mono flex items-center gap-2 shadow-inner">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                    <span>NMAMIT B.Tech (2023–2027)</span>
                  </span>

                  <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-zinc-300 text-xs font-mono flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    <span>Alpha Foundry Titan Active</span>
                  </span>

                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>6 ZeTheta Enterprise IP Suites</span>
                  </span>
                </div>
              </motion.div>

              {/* 2. Intro Meta Subhead */}
              <motion.div variants={popItemVariants} className="space-y-1 select-text">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>AI/ML Engineer · Data & Quantitative Analyst</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-medium text-zinc-200 tracking-tight">
                  Meet <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>
                </h2>
              </motion.div>

              {/* 3. Bold Typewriter Statement */}
              <motion.p
                variants={popItemVariants}
                className="text-2xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-white leading-[1.22] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)] max-w-3xl pt-1 select-text"
              >
                {displayed}
                {!done && (
                  <span className="inline-block w-[3px] h-[0.9em] bg-red-500 align-middle ml-1.5 animate-blink shadow-[0_0_12px_#ef4444]" />
                )}
              </motion.p>

              {/* 4. Two-Tier Bento Interactive Action Hub */}
              <motion.div variants={popItemVariants} className="space-y-3 pt-2">
                {/* Primary Core Gateways */}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('resume')}
                    className="inline-flex items-center justify-center bg-gradient-to-r from-red-600 via-red-700 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white rounded-full text-[13px] sm:text-[14px] px-5 py-2.5 font-medium transition-all duration-300 cursor-pointer shadow-[0_0_25px_rgba(239,68,68,0.45)] hover:shadow-[0_0_35px_rgba(239,68,68,0.7)] hover:scale-105 gap-2 border border-red-400/40"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <span>Resume & Education</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="inline-flex items-center justify-center bg-black/60 hover:bg-red-950/40 text-white border border-white/15 hover:border-red-500/60 rounded-full text-[13px] sm:text-[14px] px-5 py-2.5 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-red-600/30 hover:scale-105 backdrop-blur-xl gap-2 font-medium"
                  >
                    <span>Selected Projects</span>
                    <span className="px-2 py-0.2 rounded-full bg-red-600/30 text-red-300 text-[11px] font-mono border border-red-500/30">
                      {PROJECTS.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('github')}
                    className="inline-flex items-center justify-center bg-black/60 hover:bg-red-950/40 text-white border border-white/15 hover:border-red-500/60 rounded-full text-[13px] sm:text-[14px] px-5 py-2.5 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-red-600/30 hover:scale-105 backdrop-blur-xl gap-2 font-medium"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>GitHub Repos</span>
                    <span className="px-2 py-0.2 rounded-full bg-red-600/30 text-red-300 text-[11px] font-mono border border-red-500/30">
                      {GITHUB_REPOSITORIES.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('credentials')}
                    className="inline-flex items-center justify-center bg-black/60 hover:bg-red-950/40 text-white border border-white/15 hover:border-red-500/60 rounded-full text-[13px] sm:text-[14px] px-5 py-2.5 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-red-600/30 hover:scale-105 backdrop-blur-xl gap-2 font-medium"
                  >
                    <span>Verified Credentials</span>
                    <span className="px-2 py-0.2 rounded-full bg-white/10 text-zinc-300 text-[11px] font-mono border border-white/10">
                      {CERTIFICATIONS.length}
                    </span>
                  </button>
                </div>

                {/* Secondary Navigation & Direct Reach Pill */}
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={() => navigateTo('skills')}
                    className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white border border-white/10 transition-all duration-200 cursor-pointer hover:scale-105"
                  >
                    Quant Tech Matrix
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('experience')}
                    className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white border border-white/10 transition-all duration-200 cursor-pointer hover:scale-105"
                  >
                    Career Milestones
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('blueprint')}
                    className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white border border-white/10 transition-all duration-200 cursor-pointer hover:scale-105"
                  >
                    Live Blueprint & IST Clock
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#15070a]/90 border border-red-500/50 text-white hover:bg-red-600/30 transition-all duration-200 cursor-pointer shadow-md hover:scale-105 font-mono"
                    title="Click to copy email address"
                  >
                    <span className="text-zinc-400">Reach:</span>
                    <span className="underline underline-offset-2 text-red-300 font-semibold">{PERSONAL_INFO.email}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </motion.main>
        )}

        {/* 2. DEDICATED RESUME & EDUCATION PAGE WITH SPRING POP ANIMATIONS & LUXURY STYLING */}
        {currentPage === 'resume' && (
          <motion.section
            key="resume"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-6xl mx-auto"
          >
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="space-y-10"
            >
              {/* 1. Resume Header Card with 3D Tilt & POP */}
              <motion.div variants={popItemVariants}>
                <PremiumPopCard>
                  <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl border border-red-500/40 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(239,68,68,0.18)] space-y-6">
                    {/* Animated Light Sweep Beam */}
                    <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-red-500/10 to-transparent skew-x-12 animate-shimmer-sweep" />
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                          <span className="text-xs uppercase font-mono tracking-widest text-red-400 font-semibold">
                            Official Resume & Academic Transcript Summary
                          </span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-heading font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-red-100 to-rose-300">
                          {PERSONAL_INFO.name}
                        </h1>
                        <p className="text-base sm:text-lg text-red-300 font-medium mt-1">
                          {PERSONAL_INFO.title}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => window.print()}
                          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-rose-700 hover:scale-105 text-white text-xs font-mono font-medium transition-all shadow-[0_0_20px_rgba(239,68,68,0.5)] border border-red-400/40 cursor-pointer flex items-center gap-2"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 6 2 18 2 18 9" />
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                            <rect x="6" y="14" width="12" height="8" />
                          </svg>
                          <span>Download / Print PDF</span>
                        </button>
                        <button
                          onClick={() => navigateTo('contact')}
                          className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-all border border-white/15 cursor-pointer hover:scale-105 flex items-center gap-2"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                          <span>Inquire / Hire</span>
                        </button>
                      </div>
                    </div>

                    {/* Contact Meta Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
                      <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1 shadow-inner hover:border-red-500/50 hover:bg-red-950/20 transition-all">
                        <div className="flex items-center justify-between text-zinc-400">
                          <span className="uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            <span>Location</span>
                          </span>
                          <span className="text-[10px] text-emerald-400 font-semibold">Active</span>
                        </div>
                        <p className="text-zinc-100 font-semibold text-sm">{PERSONAL_INFO.location}</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1 shadow-inner hover:border-red-500/50 hover:bg-red-950/20 transition-all">
                        <div className="flex items-center justify-between text-zinc-400">
                          <span className="uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <span>Telephone</span>
                          </span>
                          <span className="text-[10px] text-red-400 font-semibold">Verified</span>
                        </div>
                        <button onClick={copyPhone} className="text-red-300 font-semibold hover:underline block text-left cursor-pointer text-sm">
                          {PERSONAL_INFO.phone} (Copy)
                        </button>
                      </div>

                      <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1 shadow-inner hover:border-red-500/50 hover:bg-red-950/20 transition-all">
                        <div className="flex items-center justify-between text-zinc-400">
                          <span className="uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                              <polyline points="22,6 12,13 2,6" />
                            </svg>
                            <span>Primary Email</span>
                          </span>
                          <span className="text-[10px] text-red-400 font-semibold">Direct</span>
                        </div>
                        <button onClick={handleCopyEmail} className="text-red-300 font-semibold hover:underline block text-left truncate max-w-full cursor-pointer text-sm">
                          {PERSONAL_INFO.resumeEmail}
                        </button>
                      </div>

                      <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1 shadow-inner hover:border-red-500/50 hover:bg-red-950/20 transition-all">
                        <div className="flex items-center justify-between text-zinc-400">
                          <span className="uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400">
                              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            </svg>
                            <span>Profiles</span>
                          </span>
                          <span className="text-[10px] text-zinc-400 font-mono">12+ Repos</span>
                        </div>
                        <div className="flex gap-2 text-sm pt-0.5">
                          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-red-300 underline font-semibold">
                            LinkedIn ↗
                          </a>
                          <span className="text-zinc-600">•</span>
                          <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-red-300 underline font-semibold">
                            GitHub ↗
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Professional Summary */}
                    <div className="space-y-2 pt-3 border-t border-white/10">
                      <span className="text-xs font-mono uppercase text-red-400 font-semibold">Professional Summary</span>
                      <p className="text-sm text-zinc-300 font-light leading-relaxed">
                        {PERSONAL_INFO.resumeSummary}
                      </p>
                    </div>
                  </div>
                </PremiumPopCard>
              </motion.div>

              {/* 2. EDUCATION & ACADEMIC CREDENTIALS (NMAMIT) WITH CAMPUS GALLERY */}
              <motion.div variants={popItemVariants}>
                <PremiumPopCard>
                  <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(239,68,68,0.14)] space-y-7">
                    {/* Animated Light Sweep Beam */}
                    <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-red-500/10 to-transparent skew-x-12 animate-shimmer-sweep" />
                    </div>

                    {/* Institution Header with Official Logo */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
                      <div className="flex items-start sm:items-center gap-4">
                        {/* Official NMAMIT / Nitte University Seal */}
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white p-1 shrink-0 border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.25)] flex items-center justify-center">
                          <img
                            src={nmamitLogo}
                            alt="Nitte NMAM Institute of Technology"
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-0.5 rounded-full bg-red-600/20 border border-red-500/40 text-[10px] font-mono text-red-300 uppercase flex items-center gap-1.5 shadow-sm">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                                <path d="M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M15 10v11M12 3l9 7H3z" />
                              </svg>
                              <span>{EDUCATION.university}</span>
                            </span>
                            <span className="px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono text-amber-300 uppercase flex items-center gap-1.5">
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
                                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                <path d="M6 12v5c3 3 9 3 12 0v-5" />
                              </svg>
                              <span>Quantitative Engineering Track</span>
                            </span>
                          </div>
                          <h2 className="text-2xl sm:text-3xl font-heading font-medium text-white">
                            {EDUCATION.institution}
                          </h2>
                          <p className="text-base text-red-300 font-medium">{EDUCATION.degree}</p>
                        </div>
                      </div>

                      <div className="text-xs font-mono text-zinc-400 lg:text-right space-y-1 shrink-0">
                        <p className="font-semibold text-white text-sm bg-red-950/40 border border-red-500/30 px-3 py-1 rounded-full inline-block">
                          {EDUCATION.period}
                        </p>
                        <p className="text-zinc-400">{EDUCATION.location}</p>
                      </div>
                    </div>

                    {/* Campus Architecture & Academic Infrastructure Gallery */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase text-zinc-400 font-semibold tracking-wider flex items-center gap-1.5">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                          <span>Campus Architecture & Research Infrastructure</span>
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500">Nitte, Karnataka</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Main Campus Complex */}
                        <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-black/60 shadow-lg">
                          <div className="aspect-[16/9] w-full overflow-hidden">
                            <img
                              src={nmamitCampus}
                              alt="NMAMIT Main Campus Infrastructure"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                            <span className="text-zinc-200 font-semibold drop-shadow-md">Main Academic Infrastructure</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-950/80 border border-red-500/40 text-red-300">
                              NMAMIT Nitte
                            </span>
                          </div>
                        </div>

                        {/* Ramanujan Block */}
                        <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-black/60 shadow-lg">
                          <div className="aspect-[16/9] w-full overflow-hidden">
                            <img
                              src={nmamitRamanujan}
                              alt="NMAMIT Ramanujan Computational Block"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                            <span className="text-zinc-200 font-semibold drop-shadow-md">Srinivasa Ramanujan Block</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300">
                              Computational Sciences
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Core Academic Coursework */}
                    <div className="space-y-3 pt-2">
                      <span className="text-xs font-mono uppercase text-zinc-400 font-semibold tracking-wider">Core Academic Coursework & Engineering Rigor</span>
                      <div className="flex flex-wrap gap-2.5">
                        {EDUCATION.coreCoursework.map((course) => (
                          <motion.span
                            key={course}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className="px-3.5 py-1.5 rounded-2xl bg-red-950/40 border border-red-500/40 text-xs font-mono text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.15)] backdrop-blur-md cursor-default"
                          >
                            {course}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
                      <div className="p-5 rounded-2xl bg-black/60 border border-white/10 space-y-2 shadow-inner">
                        <span className="text-xs font-mono uppercase text-red-400 font-semibold">Accredited Industry Simulations</span>
                        <ul className="space-y-1.5 text-xs font-mono text-zinc-300 list-disc list-inside">
                          {EDUCATION.certificationsSummary.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 rounded-2xl bg-black/60 border border-white/10 space-y-2 shadow-inner">
                        <span className="text-xs font-mono uppercase text-red-400 font-semibold">Open Source & Version Control</span>
                        <p className="text-xs font-mono text-zinc-300 leading-relaxed">
                          {EDUCATION.portfolioSummary}
                        </p>
                        <button
                          onClick={() => navigateTo('github')}
                          className="text-xs font-mono text-red-400 hover:text-red-300 underline block pt-1 cursor-pointer font-semibold"
                        >
                          View All {GITHUB_REPOSITORIES.length} Repositories →
                        </button>
                      </div>
                    </div>
                  </div>
                </PremiumPopCard>
              </motion.div>

              {/* 3. 🛠️ TECHNICAL SKILLS MATRIX WITH POP */}
              <motion.div variants={popItemVariants}>
                <div className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <span className="text-xs font-mono uppercase text-red-400 font-semibold">Technical Competencies</span>
                    <h2 className="text-2xl font-heading font-medium text-white mt-1">Technical Skills & Tooling</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-2 shadow-inner hover:border-red-500/40 transition-colors">
                      <h4 className="text-xs font-mono uppercase text-red-300 font-semibold">• Languages & Querying</h4>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        Python (NumPy, SciPy, Pandas, Polars), SQL (PostgreSQL), Modern C++ (C++17/20), Java, Bash
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-2 shadow-inner hover:border-red-500/40 transition-colors">
                      <h4 className="text-xs font-mono uppercase text-red-300 font-semibold">• AI & Machine Learning</h4>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        Deep Learning (PyTorch), Scikit-Learn, XGBoost, NLP, Computer Vision (OpenCV), Time-Series Forecasting (ARIMA/GARCH), Ensemble Modeling, Feature Engineering
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-2 shadow-inner hover:border-red-500/40 transition-colors">
                      <h4 className="text-xs font-mono uppercase text-red-300 font-semibold">• Data Analytics & BI</h4>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        ETL Pipelines, Data Mart Architecture, KPI Dashboarding, Streamlit, Exploratory Data Analysis (EDA), Statistical Hypothesis Testing, Advanced Excel
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-2 shadow-inner hover:border-red-500/40 transition-colors">
                      <h4 className="text-xs font-mono uppercase text-red-300 font-semibold">• Systems & Infrastructure</h4>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        Docker, REST APIs, FastAPI, Flask, Linux/UNIX, CI/CD, Git, GitHub, VS Code
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 4. 💼 PROFESSIONAL EXPERIENCE TIMELINE WITH POP */}
              <motion.div variants={popItemVariants}>
                <div className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <span className="text-xs font-mono uppercase text-red-400 font-semibold">Career History</span>
                    <h2 className="text-2xl font-heading font-medium text-white mt-1">Professional Experience</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-3 shadow-inner hover:border-red-500/40 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:justify-between text-xs font-mono gap-1 border-b border-white/5 pb-2">
                        <div>
                          <span className="text-base font-heading font-medium text-white">SmartED Innovations</span>
                          <span className="text-red-400 ml-2 font-semibold">— Machine Learning Intern</span>
                        </div>
                        <span className="text-zinc-400">May 2026 – Jul 2026 • Remote</span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 font-light list-disc list-inside leading-relaxed">
                        <li>Optimized gradient-boosted decision trees and ensemble architectures using Recursive Feature Elimination (RFE) and Bayesian hyperparameter tuning, reducing generalization error by 16%.</li>
                        <li>Containerized model inference pipelines using Docker and developed asynchronous REST endpoints in Flask, sustaining sub-85ms p99 response times under peak throughput loads.</li>
                        <li>Established robust cross-validation frameworks to eliminate data leakage and minimize localized prediction variance across evaluation sets.</li>
                      </ul>
                    </div>

                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-3 shadow-inner hover:border-red-500/40 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:justify-between text-xs font-mono gap-1 border-b border-white/5 pb-2">
                        <div>
                          <span className="text-base font-heading font-medium text-white">Unified Mentor Pvt Ltd</span>
                          <span className="text-red-400 ml-2 font-semibold">— Data Analyst Intern</span>
                        </div>
                        <span className="text-zinc-400">Jun 2026 – Aug 2026 • Remote</span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 font-light list-disc list-inside leading-relaxed">
                        <li>Built automated ETL and business intelligence pipelines using Python and SQL to aggregate multi-source operational metrics into structured data marts.</li>
                        <li>Transformed complex transaction records into interactive executive dashboards and KPI visualization suites, accelerating cross-functional decision-making.</li>
                        <li>Conducted exploratory data analysis and statistical variance testing on commercial product datasets to isolate performance bottlenecks and identify revenue trends.</li>
                      </ul>
                    </div>

                    <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-3 shadow-inner hover:border-red-500/40 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:justify-between text-xs font-mono gap-1 border-b border-white/5 pb-2">
                        <div>
                          <span className="text-base font-heading font-medium text-white">GlowLogics Solutions</span>
                          <span className="text-red-400 ml-2 font-semibold">— Data Science Intern</span>
                        </div>
                        <span className="text-zinc-400">Jun 2025 – Aug 2025 • Remote</span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 font-light list-disc list-inside leading-relaxed">
                        <li>Architected automated data preprocessing and feature extraction pipelines handling multi-gigabyte datasets, reducing end-to-end data processing latency by 35%.</li>
                        <li>Trained predictive time-series regression models with purged cross-validation, improving live production forecasting precision by 14%.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 5. 🚀 KEY ENGINEERING PROJECTS WITH POP */}
              <motion.div variants={popItemVariants}>
                <div className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <span className="text-xs font-mono uppercase text-red-400 font-semibold">Project Highlights</span>
                    <h2 className="text-2xl font-heading font-medium text-white mt-1">Key Projects & Engineering</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <PremiumPopCard>
                      <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-3 h-full shadow-lg">
                        <div className="flex justify-between items-baseline text-xs font-mono">
                          <span className="font-semibold text-white">ClarityAI Terminal & Fixed-Income Risk</span>
                          <span className="text-zinc-400">2026</span>
                        </div>
                        <p className="text-[11px] text-red-300 font-mono">Python, Streamlit, SciPy, REST APIs</p>
                        <ul className="space-y-1 text-xs text-zinc-300 font-light list-disc list-inside leading-relaxed">
                          <li>Yield curve calibration, key-rate duration, and convexity stress-testing.</li>
                          <li>Vectorized Monte Carlo VaR simulation processing 10,000+ paths in &lt;1.2s via NumPy and Numba.</li>
                        </ul>
                      </div>
                    </PremiumPopCard>

                    <PremiumPopCard>
                      <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-3 h-full shadow-lg">
                        <div className="flex justify-between items-baseline text-xs font-mono">
                          <span className="font-semibold text-white">Nassau Candy Enterprise Logistics</span>
                          <span className="text-zinc-400">2026</span>
                        </div>
                        <p className="text-[11px] text-red-300 font-mono">Python, Streamlit, Pandas</p>
                        <ul className="space-y-1 text-xs text-zinc-300 font-light list-disc list-inside leading-relaxed">
                          <li>Supply chain intelligence tracking fleet routing, shipment status, and SKU margins.</li>
                          <li>Dynamic visualization layers converting raw operational logs into executive dashboards.</li>
                        </ul>
                      </div>
                    </PremiumPopCard>

                    <PremiumPopCard>
                      <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-3 h-full shadow-lg">
                        <div className="flex justify-between items-baseline text-xs font-mono">
                          <span className="font-semibold text-white">Intelligent Forecasting Agents & Trading</span>
                          <span className="text-zinc-400">2025 – 2026</span>
                        </div>
                        <p className="text-[11px] text-red-300 font-mono">Python, PyTorch, Scikit-Learn</p>
                        <ul className="space-y-1 text-xs text-zinc-300 font-light list-disc list-inside leading-relaxed">
                          <li>Multi-agent commodity forecasting and Forex signal generation engines.</li>
                          <li>Rolling-window volatility filters and statistical momentum indicators eliminating lookahead bias.</li>
                        </ul>
                      </div>
                    </PremiumPopCard>

                    <PremiumPopCard>
                      <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-3 h-full shadow-lg">
                        <div className="flex justify-between items-baseline text-xs font-mono">
                          <span className="font-semibold text-white">Transformer NLP Microservice & CV</span>
                          <span className="text-zinc-400">2025 – 2026</span>
                        </div>
                        <p className="text-[11px] text-red-300 font-mono">OpenCV, PyTorch, Flask, Docker</p>
                        <ul className="space-y-1 text-xs text-zinc-300 font-light list-disc list-inside leading-relaxed">
                          <li>Transformer sentiment pipeline served via asynchronous Flask containerized in Docker.</li>
                          <li>Homomorphic Filtering in OpenCV normalizing non-uniform lighting in high-framerate streams.</li>
                        </ul>
                      </div>
                    </PremiumPopCard>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.section>
        )}

        {/* 3. COMPLETE PROJECTS PAGE WITH SPRING POP ANIMATIONS */}
        {currentPage === 'projects' && (
          <motion.section
            key="projects"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8"
            >
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  System Architecture & Modeling
                </span>
                <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight">
                  Featured Projects & Systems
                </h1>
                <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                  Dynamic graph neural networks, event-driven streaming feeds, Bayesian regime engines, fixed-income terminals, and quantitative trading systems.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {projectCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      playSound(500, 0.04);
                      setActiveProjectCat(cat);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      activeProjectCat === cat
                        ? 'bg-red-600 text-white border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-105'
                        : 'bg-black/60 text-zinc-300 border-white/15 hover:border-red-500/50 hover:bg-black/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Project Grid with Spring POP Cards */}
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((p) => (
                <motion.div key={p.id} variants={popItemVariants}>
                  <PremiumPopCard
                    onClick={() => {
                      playSound(580, 0.05);
                      setSelectedProject(p);
                    }}
                  >
                    <div className="p-6 sm:p-7 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 hover:border-red-500/70 hover:shadow-[0_20px_50px_rgba(220,38,38,0.25)] transition-all duration-300 cursor-pointer flex flex-col justify-between group shadow-xl backdrop-blur-2xl h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="bg-red-500/15 text-red-300 border border-red-500/30 px-3 py-0.5 rounded-full">
                            {p.category}
                          </span>
                          <span className="text-zinc-400">{p.date}</span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            {p.isPrivate && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[10px] uppercase tracking-wider shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
                                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>Private IP</span>
                              </span>
                            )}
                            <h3 className="text-xl font-heading font-medium text-white group-hover:text-red-300 transition-colors leading-snug">
                              {p.title}
                            </h3>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1 font-light">{p.subtitle}</p>
                        </div>

                        <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed line-clamp-3">
                          {p.summary}
                        </p>

                        {/* Primary Metric Badge */}
                        {p.metrics?.[0] && (
                          <div className="p-3 rounded-2xl bg-red-950/30 border border-red-500/30 flex items-center justify-between shadow-inner">
                            <span className="text-xs text-zinc-400 font-mono">{p.metrics[0].label}</span>
                            <span className="text-sm font-bold text-red-300 font-mono">{p.metrics[0].value}</span>
                          </div>
                        )}

                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {p.tags.slice(0, 4).map((t) => (
                            <span key={t} className="px-2.5 py-0.5 rounded-md bg-white/5 text-[11px] font-mono text-zinc-300 border border-white/5">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                        <span className="text-zinc-500">Role: {p.role}</span>
                        <span className="text-red-400 group-hover:text-red-300 font-medium underline underline-offset-2 flex items-center gap-1">
                          Inspect Architecture →
                        </span>
                      </div>
                    </div>
                  </PremiumPopCard>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}

        {/* 4. DEDICATED GITHUB SHOWCASE PAGE WITH SPRING POP */}
        {currentPage === 'github' && (
          <motion.section
            key="github"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            {/* Header with GitHub Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12 border-b border-white/10 pb-8"
            >
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  GitHub Repositories & Open Source Suite
                </span>
                <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight flex items-center gap-3">
                  <span>github.com/{PERSONAL_INFO.githubUsername}</span>
                </h1>
                <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                  {GITHUB_REPOSITORIES.length} public and private institutional repositories covering factor ranking engines, Bayesian regime filters, fixed-income terminals, streaming anomaly surveillance, and developer tooling.
                </p>
              </div>

              {/* GitHub Profile Action Card */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-white text-black hover:bg-red-600 hover:text-white font-medium text-xs font-mono transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-red-600/40 hover:scale-105"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>Visit GitHub Profile ↗</span>
                </a>

                <div className="px-4 py-2 rounded-full bg-red-950/40 border border-red-500/40 text-xs font-mono text-zinc-300">
                  Total Repos: <strong className="text-white">{GITHUB_REPOSITORIES.length}</strong>
                </div>
              </div>
            </motion.div>

            {/* Repository Privacy & Language Filters */}
            <div className="flex flex-wrap gap-2 mb-8">
              {repoFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => {
                    playSound(500, 0.04);
                    setActiveRepoLang(filter);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    activeRepoLang === filter
                      ? 'bg-red-600 text-white border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-105'
                      : 'bg-black/60 text-zinc-300 border-white/15 hover:border-red-500/50 hover:bg-black/80'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Repository Cards Grid with POP */}
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredRepos.map((repo) => (
                <motion.div key={repo.name} variants={popItemVariants}>
                  <PremiumPopCard>
                    <div className="p-6 sm:p-7 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 hover:border-red-500/70 hover:shadow-[0_20px_50px_rgba(220,38,38,0.25)] transition-all duration-300 flex flex-col justify-between group shadow-xl backdrop-blur-2xl h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: repo.languageColor }}
                            />
                            <span className="text-zinc-300">{repo.language}</span>
                          </div>
                          <span className="text-zinc-400">Branch: {repo.branch}</span>
                        </div>

                        <div>
                          <a
                            href={repo.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg font-heading font-medium text-white group-hover:text-red-300 transition-colors leading-snug flex items-center gap-1.5 hover:underline"
                          >
                            <span>{repo.name}</span>
                            <span className="text-xs text-red-400">↗</span>
                          </a>
                        </div>

                        <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                          {repo.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {repo.tags.map((t) => (
                            <span key={t} className="px-2.5 py-0.5 rounded-md bg-white/5 text-[11px] font-mono text-zinc-300 border border-white/5">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                        {repo.isPrivate ? (
                          <span className="text-amber-400/90 flex items-center gap-1">
                            🔒 Private Enterprise IP
                          </span>
                        ) : (
                          <button
                            onClick={(e) => copyCloneCmd(repo.repoUrl, e)}
                            className="text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
                            title="Copy git clone command"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            <span>Copy Clone</span>
                          </button>
                        )}

                        <a
                          href={repo.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-400 group-hover:text-red-300 font-medium underline underline-offset-2 flex items-center gap-1"
                        >
                          {repo.isPrivate ? 'ZeTheta Repo ↗' : 'View Source ↗'}
                        </a>
                      </div>
                    </div>
                  </PremiumPopCard>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}

        {/* 5. COMPLETE CREDENTIALS PAGE WITH SPRING POP */}
        {currentPage === 'credentials' && (
          <motion.section
            key="credentials"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8"
            >
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Institutional Accreditation & Audited Rigor
                </span>
                <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight">
                  Verified Credentials & Externships
                </h1>
                <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                  Accredited qualifications across JPMorgan Chase, ZeTheta Algorithms, SmartED STEM.org, Glowlogics (ISO 9001:2015), and InAmigos Foundation.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-400 bg-red-950/30 border border-red-500/30 px-4 py-2 rounded-2xl shadow-lg">
                Total Validated Credentials: <strong className="text-white">{CERTIFICATIONS.length}</strong>
              </div>
            </motion.div>

            {/* Credentials Grid with POP */}
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {CERTIFICATIONS.map((cert) => (
                <motion.div key={cert.id} variants={popItemVariants}>
                  <PremiumPopCard
                    onClick={() => {
                      playSound(580, 0.05);
                      setSelectedCert(cert);
                    }}
                  >
                    <div className="p-6 sm:p-7 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 hover:border-red-500/70 hover:shadow-[0_20px_50px_rgba(220,38,38,0.25)] transition-all duration-300 cursor-pointer flex flex-col justify-between group shadow-xl backdrop-blur-2xl h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="bg-red-500/15 text-red-300 border border-red-500/30 px-3 py-0.5 rounded-full">
                            {cert.badge}
                          </span>
                          <span className="text-zinc-400">{cert.issueDate}</span>
                        </div>

                        <div>
                          <h3 className="text-lg font-heading font-medium text-white group-hover:text-red-300 transition-colors leading-snug">
                            {cert.title}
                          </h3>
                          <p className="text-xs text-zinc-400 mt-1 font-medium">{cert.issuer}</p>
                        </div>

                        <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed line-clamp-3">
                          {cert.description}
                        </p>

                        {/* Metadata pill */}
                        <div className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1 text-xs font-mono">
                          <div className="flex justify-between text-zinc-400">
                            <span>Role / Scope:</span>
                            <span className="text-zinc-200">{cert.role}</span>
                          </div>
                          {cert.duration && (
                            <div className="flex justify-between text-zinc-400">
                              <span>Work Period:</span>
                              <span className="text-zinc-200">{cert.duration}</span>
                            </div>
                          )}
                          {cert.credentialId && (
                            <div className="flex items-center justify-between text-zinc-400 pt-1 border-t border-white/5">
                              <span>Cert ID:</span>
                              <button
                                onClick={(e) => copyCredentialId(cert.credentialId!, e)}
                                className="text-red-400 hover:text-red-300 underline underline-offset-2 cursor-pointer"
                              >
                                {cert.credentialId.split('/')[0]} (Copy)
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                        <span className="text-emerald-400 flex items-center gap-1">
                          ✓ Verified Authenticity
                        </span>
                        <span className="text-red-400 group-hover:text-red-300 underline underline-offset-2">
                          View Details →
                        </span>
                      </div>
                    </div>
                  </PremiumPopCard>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}

        {/* 6. COMPLETE SKILLS PAGE WITH SPRING POP */}
        {currentPage === 'skills' && (
          <motion.section
            key="skills"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8"
            >
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Technical Capabilities
                </span>
                <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight">
                  Quantitative & AI Engineering Matrix
                </h1>
                <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                  Breakdown of algorithmic models, deep learning frameworks, high-throughput distributed pipelines, and business intelligence tooling.
                </p>
              </div>

              <div className="w-full md:w-80">
                <input
                  type="text"
                  value={skillSearch}
                  onChange={(e) => setSkillSearch(e.target.value)}
                  placeholder="Search skill (e.g. PyTorch, GNN, Kafka, SQL)..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-white/15 bg-black/60 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 backdrop-blur-md"
                />
              </div>
            </motion.div>

            {/* Skill Categories Grid with POP */}
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {SKILL_CATEGORIES.map((cat) => {
                const filtered = cat.skills.filter(s =>
                  s.name.toLowerCase().includes(skillSearch.toLowerCase())
                );
                if (skillSearch && filtered.length === 0) return null;
                return (
                  <motion.div key={cat.category} variants={popItemVariants}>
                    <PremiumPopCard>
                      <div className="p-7 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-5 h-full">
                        <div className="border-b border-white/10 pb-3 flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-heading font-medium text-white">
                              {cat.category}
                            </h3>
                            <p className="text-xs text-zinc-400 font-light mt-0.5">{cat.description}</p>
                          </div>
                          <span className="text-xs font-mono text-red-400">{filtered.length} Skills</span>
                        </div>

                        <div className="space-y-4">
                          {filtered.map((s) => (
                            <div key={s.name} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-mono">
                                <span className="text-zinc-200">{s.name}</span>
                                <span className="font-semibold text-red-400">{s.level}%</span>
                              </div>
                              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${s.level}%` }}
                                  transition={{ duration: 1.2, ease: 'easeOut' }}
                                  className="h-full bg-gradient-to-r from-red-600 via-red-500 to-rose-400 rounded-full shadow-[0_0_12px_rgba(239,68,68,0.6)]"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </PremiumPopCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.section>
        )}

        {/* 7. COMPLETE EXPERIENCE PAGE WITH SPRING POP */}
        {currentPage === 'experience' && (
          <motion.section
            key="experience"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12 border-b border-white/10 pb-8"
            >
              <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Chronological Career Track
              </span>
              <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight">
                Work Experience & Research Roles
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                Professional tenures across JPMorgan Chase engineering simulations, ZeTheta Algorithms quant research, SmartED Innovations, and ISO-accredited analytics programs.
              </p>
            </motion.div>

            {/* Timeline with POP */}
            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="border-l-2 border-red-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12"
            >
              {EXPERIENCES.map((exp) => (
                <motion.div
                  key={exp.id}
                  variants={popItemVariants}
                  className="relative space-y-4 group"
                >
                  <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-[#050203] border-2 border-red-500 shadow-[0_0_12px_#ef4444] group-hover:scale-125 transition-transform" />
                  
                  <PremiumPopCard>
                    <div className="p-6 sm:p-8 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 hover:border-red-500/60 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-4 transition-all">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/5 pb-4">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-heading font-medium text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-red-400 mt-0.5">{exp.company}</p>
                        </div>
                        <div className="text-xs font-mono text-zinc-400 flex items-center gap-3">
                          <span>{exp.period}</span>
                          <span>•</span>
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 font-light list-disc list-inside leading-relaxed">
                        {exp.description.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                        {exp.skills.map((s) => (
                          <span key={s} className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[11px] font-mono text-zinc-300">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </PremiumPopCard>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}

        {/* 8. COMPLETE BLUEPRINT & INTERACTIVE QUANT TERMINAL PAGE WITH SPRING POP */}
        {currentPage === 'blueprint' && (
          <motion.section
            key="blueprint"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12 border-b border-white/10 pb-8"
            >
              <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Philosophy, Telemetry & Real-Time Simulation
              </span>
              <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight">
                Architectural Blueprint & Terminal
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                Core mathematical foundations, live timezone telemetry, institutional statistics, and interactive stochastic regime shock simulator.
              </p>
            </motion.div>

            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Live Clock Card */}
              <motion.div variants={popItemVariants}>
                <PremiumPopCard>
                  <div className="p-7 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between space-y-4 h-full">
                    <div>
                      <span className="text-[11px] font-mono uppercase text-red-400 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        Live Indian Standard Time
                      </span>
                      <div className="text-4xl sm:text-5xl font-mono font-medium text-white tracking-wider mt-4">
                        {timeStr || '12:00:00 PM'}
                      </div>
                      <p className="text-xs text-zinc-400 mt-2 font-mono">Asia/Kolkata (UTC+5:30) • Active Status: Online</p>
                    </div>
                    <div className="pt-4 border-t border-white/5 text-[11px] font-mono text-zinc-500">
                      Coordinated Universal Time Synchronized
                    </div>
                  </div>
                </PremiumPopCard>
              </motion.div>

              {/* Key Metrics Card */}
              <motion.div variants={popItemVariants} className="md:col-span-2">
                <PremiumPopCard>
                  <div className="p-7 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-4 h-full">
                    <span className="text-[11px] font-mono uppercase text-red-400">Institutional Rigor Summary</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-2">
                      {PERSONAL_INFO.stats.map((st) => (
                        <div key={st.label} className="p-4 rounded-2xl bg-black/50 border border-white/10 shadow-inner">
                          <p className="text-2xl sm:text-3xl font-heading font-bold text-red-300">{st.value}</p>
                          <p className="text-[11px] text-zinc-400 font-mono mt-1">{st.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </PremiumPopCard>
              </motion.div>

              {/* Interactive Stochastic Regime Shock Simulator */}
              <motion.div variants={popItemVariants} className="md:col-span-3">
                <PremiumPopCard>
                  <div className="p-7 rounded-3xl border border-red-500/40 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_0_60px_rgba(220,38,38,0.25)] space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="text-[11px] font-mono uppercase text-red-400 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          Live Interactive Simulation Sandbox
                        </span>
                        <h3 className="text-xl font-heading font-medium text-white mt-1">
                          TGSRN Spatio-Temporal Market Shock Response
                        </h3>
                      </div>

                      {/* Simulator Trigger Buttons */}
                      <div className="flex items-center gap-2 bg-black/60 p-1.5 rounded-2xl border border-white/10">
                        {(['Normal', 'Volatile', 'Crisis'] as const).map((r) => (
                          <button
                            key={r}
                            onClick={() => handleSimulateShock(r)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                              simRegime === r
                                ? 'bg-red-600 text-white font-semibold shadow-[0_0_12px_rgba(239,68,68,0.6)]'
                                : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            {r} Regime
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 3D Rotating Sector Spatial Graph Canvas */}
                    <Interactive3DSectorGraph simRegime={simRegime} />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1 shadow-inner">
                        <span className="text-[11px] font-mono text-zinc-400">Simulated Regime Alpha Uplift</span>
                        <p className="text-3xl font-heading font-bold text-emerald-400 font-mono">+{simAlpha}%</p>
                        <span className="text-[10px] font-mono text-zinc-500">Benchmark vs Buy & Hold</span>
                      </div>

                      <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1 shadow-inner">
                        <span className="text-[11px] font-mono text-zinc-400">Max Drawdown Dampening</span>
                        <p className="text-3xl font-heading font-bold text-red-300 font-mono">{simDrawdown}%</p>
                        <span className="text-[10px] font-mono text-zinc-500">Tail-risk preservation</span>
                      </div>

                      <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1 shadow-inner">
                        <span className="text-[11px] font-mono text-zinc-400">Dynamic Graph Density</span>
                        <p className="text-3xl font-heading font-bold text-white font-mono">
                          {simRegime === 'Crisis' ? '0.88 (High Coup)' : simRegime === 'Volatile' ? '0.64 (Decoupling)' : '0.41 (Sparse)'}
                        </p>
                        <span className="text-[10px] font-mono text-zinc-500">Continuous edge weight matrix</span>
                      </div>
                    </div>
                  </div>
                </PremiumPopCard>
              </motion.div>

              {/* Vision narrative */}
              <motion.div variants={popItemVariants} className="md:col-span-2">
                <PremiumPopCard>
                  <div className="p-7 rounded-3xl border border-white/10 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-3 h-full">
                    <h3 className="text-lg font-heading font-medium text-white">Quantitative & AI Vision</h3>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">
                      {PERSONAL_INFO.bio}
                    </p>
                  </div>
                </PremiumPopCard>
              </motion.div>

              {/* Active Lab Card */}
              <motion.div variants={popItemVariants}>
                <PremiumPopCard>
                  <div className="p-7 rounded-3xl border border-white/10 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-3 h-full">
                    <span className="text-[11px] font-mono uppercase text-red-400">Active Research Lab</span>
                    <div className="space-y-3 pt-2 text-xs text-zinc-300 font-light">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <p className="font-semibold text-white">Continuous Graph Neural ODEs</p>
                        <p className="text-zinc-400 mt-0.5">High-frequency order-book dynamics</p>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <p className="font-semibold text-white">Causal Macro Econometrics</p>
                        <p className="text-zinc-400 mt-0.5">Disentangling geopolitical commodity shocks</p>
                      </div>
                    </div>
                  </div>
                </PremiumPopCard>
              </motion.div>
            </motion.div>
          </motion.section>
        )}

        {/* 9. COMPLETE CONTACT PAGE WITH SPRING POP */}
        {currentPage === 'contact' && (
          <motion.section
            key="contact"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 min-h-screen pt-28 pb-32 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12 border-b border-white/10 pb-8"
            >
              <span className="text-xs uppercase font-mono tracking-widest text-red-400 flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Direct Communication Channel
              </span>
              <h1 className="text-4xl sm:text-6xl font-heading font-medium text-white tracking-tight">
                Get in Touch
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 font-light mt-2 max-w-2xl">
                Open for full-time quantitative roles, AI research engineering, and high-alpha algorithmic systems.
              </p>
            </motion.div>

            <motion.div
              variants={popContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Direct Info (5 cols) */}
              <motion.div
                variants={popItemVariants}
                className="lg:col-span-5 p-8 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6"
              >
                <h3 className="text-xl font-heading font-medium text-white">Direct Inquiries</h3>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  Whether you have questions about my temporal graph networks, Bayesian regime detection models, or wish to explore code on GitHub, feel free to dispatch a message.
                </p>

                {/* Email Copy Card */}
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1.5 shadow-inner">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">Primary Email</span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-mono text-red-300 font-semibold truncate">
                      {PERSONAL_INFO.email}
                    </span>
                    <button
                      onClick={handleCopyEmail}
                      className="px-3 py-1.5 rounded-full bg-red-600/20 hover:bg-red-600/40 text-red-300 border border-red-500/40 text-xs font-mono cursor-pointer transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {/* Telephone Card */}
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1.5 shadow-inner">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">Direct Telephone</span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-mono text-zinc-200 truncate">
                      {PERSONAL_INFO.phone}
                    </span>
                    <button
                      onClick={copyPhone}
                      className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-mono cursor-pointer transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {/* GitHub Direct Link Card */}
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-1.5 shadow-inner">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">GitHub Profile</span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-mono text-zinc-200 truncate">
                      github.com/{PERSONAL_INFO.githubUsername}
                    </span>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-red-600 text-white border border-white/20 text-xs font-mono transition-colors"
                    >
                      Open ↗
                    </a>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-zinc-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>Location: {PERSONAL_INFO.location}</span>
                  </div>
                  <div className="text-emerald-400 flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    <span>Fast Response Guarantee (Within 24 Hours)</span>
                  </div>
                </div>
              </motion.div>

              {/* Form (7 cols) */}
              <motion.div
                variants={popItemVariants}
                className="lg:col-span-7 p-8 rounded-3xl border border-red-500/30 bg-gradient-to-b from-[#13070a]/95 via-[#0e0407]/95 to-[#080204]/98 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              >
                {formSent ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500 text-red-400 flex items-center justify-center mx-auto animate-bounce">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-heading font-medium text-white">Message Transmitted</h3>
                    <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto font-light">
                      Thank you for reaching out. I'll review your dispatch and get back to you promptly.
                    </p>
                    <button
                      onClick={() => setFormSent(false)}
                      className="px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-medium cursor-pointer transition-colors mt-2"
                    >
                      Send Another Dispatch
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-zinc-400">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. Dr. Alex Morgan"
                          className="w-full px-4 py-2.5 rounded-2xl border border-white/15 bg-black/40 text-xs text-white focus:outline-none focus:border-red-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-zinc-400">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="alex@fund.com or company.com"
                          className="w-full px-4 py-2.5 rounded-2xl border border-white/15 bg-black/40 text-xs text-white focus:outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-400">Inquiry Topic</label>
                      <select
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-2xl border border-white/15 bg-[#120609] text-xs text-white focus:outline-none focus:border-red-500"
                      >
                        <option value="Quantitative Collaboration">Quantitative & AI Engineering Collaboration</option>
                        <option value="Full-Time Role Opportunity">Full-Time Career Opportunity</option>
                        <option value="Research Consultation">Stochastic & Bayesian Research</option>
                        <option value="Data Science Pipeline">Data Science & ML Pipeline Project</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-400">Message</label>
                      <textarea
                        rows={5}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Outline the objectives, project specifications, or collaboration details..."
                        className="w-full px-4 py-2.5 rounded-2xl border border-white/15 bg-black/40 text-xs text-white focus:outline-none focus:border-red-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-rose-700 hover:scale-[1.01] text-white text-xs sm:text-sm font-medium transition-all cursor-pointer shadow-[0_0_25px_rgba(239,68,68,0.4)] hover:shadow-[0_0_35px_rgba(239,68,68,0.7)] border border-red-400/40"
                    >
                      Transmit Dispatch to Abhimanyu
                    </button>
                  </form>
                )}
              </motion.div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* =========================================================================
          LIVE TELEMETRY HUD TICKER (Bottom Luxury Status Bar)
         ========================================================================= */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 bg-[#050203]/90 backdrop-blur-md border-t border-white/5 py-2 px-5 text-[11px] font-mono text-zinc-400 flex items-center justify-between pointer-events-none sm:pointer-events-auto">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            LIVE TELEMETRY
          </span>
          <span className="hidden sm:inline text-zinc-600">|</span>
          <span className="hidden sm:inline truncate">
            IST {timeStr || '14:35'} • NMAMIT B.TECH (2023-2027) • {GITHUB_REPOSITORIES.length} REPOSITORIES • TGSRN & JPMC ENGINE ACTIVE
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden md:inline text-zinc-500">Shortcuts: [1-9] Jump • [⌘K] Search • [D] Dossier</span>
          <span className="text-red-400 font-semibold">{PERSONAL_INFO.name}®</span>
        </div>
      </footer>

      {/* =========================================================================
          INDIVIDUAL PROJECT DEEP-DIVE POPUP
         ========================================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playSound(440, 0.04);
                setSelectedProject(null);
              }}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 20, stiffness: 340 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-[#0d0608] text-white rounded-3xl border border-red-500/40 shadow-[0_0_60px_rgba(220,38,38,0.35)] p-6 sm:p-8 z-10 overflow-y-auto space-y-5 select-text"
            >
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase text-red-400">{selectedProject.category} • {selectedProject.date}</span>
                  <h3 className="text-xl sm:text-2xl font-heading font-medium text-white mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{selectedProject.subtitle}</p>
                </div>
                <button
                  onClick={() => {
                    playSound(440, 0.04);
                    setSelectedProject(null);
                  }}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-red-950/30 border border-red-500/30 text-center">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-base font-heading font-bold text-red-300">{m.value}</p>
                      <p className="text-[10px] font-mono text-zinc-400">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-red-400">Executive Overview</h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">{selectedProject.description}</p>
              </div>

              {selectedProject.isPrivate && (
                <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-mono text-xs font-semibold">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>Institutional Private Enterprise Repository</span>
                  </div>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {selectedProject.accessNote || 'Proprietary enterprise IP. Code architecture and components authored by Abhimanyu Rai.'}
                  </p>
                  {selectedProject.authorCommits && selectedProject.authorCommits.length > 0 && (
                    <div className="pt-2 border-t border-amber-500/20 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-amber-400">Verified Author Commits (@Abhimanyu2314):</span>
                      <div className="space-y-1 max-h-36 overflow-y-auto">
                        {selectedProject.authorCommits.map((c) => (
                          <div key={c.hash} className="text-[11px] font-mono text-zinc-300 flex items-baseline justify-between gap-2 p-1.5 rounded-lg bg-black/40 border border-white/5">
                            <span className="truncate text-zinc-200"><code>[{c.hash}]</code> {c.message}</span>
                            <span className="text-zinc-500 shrink-0">{c.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedProject.architecturePoints && selectedProject.architecturePoints.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase text-red-400">Architecture Highlights</h4>
                  <ul className="space-y-1 text-xs text-zinc-300 list-disc list-inside font-light">
                    {selectedProject.architecturePoints.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedProject.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Role: {selectedProject.role}</span>
                <button
                  onClick={() => { setSelectedProject(null); navigateTo('contact'); }}
                  className="underline underline-offset-2 font-medium text-red-400 hover:text-red-300 cursor-pointer"
                >
                  Discuss this system →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          INDIVIDUAL CERTIFICATE DEEP-DIVE POPUP
         ========================================================================= */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playSound(440, 0.04);
                setSelectedCert(null);
              }}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 20, stiffness: 340 }}
              className="relative w-full max-w-xl max-h-[85vh] bg-[#0d0608] text-white rounded-3xl border border-red-500/40 shadow-[0_0_60px_rgba(220,38,38,0.35)] p-6 sm:p-8 z-10 overflow-y-auto space-y-5 select-text"
            >
              <div className="flex items-start justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase text-red-400">{selectedCert.badge} • Verified</span>
                  <h3 className="text-xl font-heading font-medium text-white mt-1">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{selectedCert.issuer}</p>
                </div>
                <button
                  onClick={() => {
                    playSound(440, 0.04);
                    setSelectedCert(null);
                  }}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">{selectedCert.description}</p>

              <div className="p-4 rounded-2xl bg-red-950/30 border border-red-500/30 space-y-2 text-xs font-mono shadow-inner">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Role / Scope:</span>
                  <span className="font-semibold text-white">{selectedCert.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Issue Date:</span>
                  <span className="text-zinc-200">{selectedCert.issueDate}</span>
                </div>
                {selectedCert.duration && (
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Work Period:</span>
                    <span className="text-zinc-200">{selectedCert.duration}</span>
                  </div>
                )}
                {selectedCert.credentialId && (
                  <div className="flex justify-between items-center pt-1 border-t border-white/10">
                    <span className="text-zinc-400">Credential ID:</span>
                    <button
                      onClick={(e) => copyCredentialId(selectedCert.credentialId!, e)}
                      className="underline underline-offset-2 font-semibold text-red-400 hover:text-red-300 cursor-pointer"
                    >
                      {selectedCert.credentialId} (Copy)
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-mono uppercase text-red-400">Verified Competencies</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Awarded to {PERSONAL_INFO.name}</span>
                <button
                  onClick={() => {
                    playSound(440, 0.04);
                    setSelectedCert(null);
                  }}
                  className="underline underline-offset-2 text-white hover:text-red-400 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
