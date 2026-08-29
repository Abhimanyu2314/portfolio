import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export const BackgroundEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes for subtle network graph effect
    const nodeCount = Math.min(Math.floor(window.innerWidth / 28), 50);
    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.4 + 0.15,
      });
    }

    const getThemeColor = () => {
      switch (theme) {
        case 'emerald':
          return '52, 211, 153';
        case 'violet':
          return '192, 132, 252';
        case 'amber':
          return '251, 191, 36';
        default:
          return '129, 140, 248';
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const colorStr = getThemeColor();

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            const lineAlpha = (1 - dist / 140) * 0.12;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(${colorStr}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorStr}, ${node.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic ambient radial gradients */}
      <div 
        className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 transition-all duration-1000"
        style={{ background: 'var(--accent-500)' }}
      />
      <div 
        className="absolute top-[40%] -right-[15%] w-[700px] h-[700px] rounded-full blur-[160px] opacity-20 transition-all duration-1000"
        style={{ background: 'var(--accent-600)' }}
      />
      <div 
        className="absolute -bottom-[20%] left-[20%] w-[500px] h-[500px] rounded-full blur-[140px] opacity-15 transition-all duration-1000"
        style={{ background: 'var(--accent-400)' }}
      />
      
      {/* Interactive canvas graph */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-noise opacity-40" />
    </div>
  );
};
