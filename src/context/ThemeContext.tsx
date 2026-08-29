import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeType = 'indigo' | 'emerald' | 'violet' | 'amber';

interface ThemeContextProps {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  playClickSound: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeType>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return (saved as ThemeType) || 'indigo';
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem('portfolio_sound') === 'true';
  });

  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
    if (theme !== 'indigo') {
      document.documentElement.setAttribute('data-theme', theme);
    }
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('portfolio_sound', soundEnabled ? 'true' : 'false');
  }, [soundEnabled]);

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch {
      // Audio context might be restricted before interaction
    }
  };

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
    playClickSound();
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, soundEnabled, setSoundEnabled, playClickSound }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
