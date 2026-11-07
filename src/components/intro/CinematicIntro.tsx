import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward, Play } from 'lucide-react';
import { prefersReducedMotion } from '../../utils';

interface CinematicIntroProps {
  onComplete: () => void;
  forceShow?: boolean;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete, forceShow = false }) => {
  const [phase, setPhase] = useState<'black' | 'letter' | 'title' | 'fade'>('black');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // If user previously completed intro in this session and not forceShow, skip immediately
    const hasSeenIntro = sessionStorage.getItem('balaji_intro_completed');
    if (hasSeenIntro && !forceShow) {
      onComplete();
      setIsVisible(false);
      return;
    }

    if (prefersReducedMotion()) {
      sessionStorage.setItem('balaji_intro_completed', 'true');
      onComplete();
      setIsVisible(false);
      return;
    }

    // Sequence timing
    const t1 = setTimeout(() => setPhase('letter'), 400);
    const t2 = setTimeout(() => setPhase('title'), 1600);
    const t3 = setTimeout(() => setPhase('fade'), 3200);
    const t4 = setTimeout(() => {
      sessionStorage.setItem('balaji_intro_completed', 'true');
      setIsVisible(false);
      onComplete();
    }, 3900);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [forceShow, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('balaji_intro_completed', 'true');
    setIsVisible(false);
    onComplete();
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'fade' ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] text-white overflow-hidden select-none"
      >
        {/* Subtle Ambient Red Glow in Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: phase === 'title' ? 1.4 : 1,
              opacity: phase === 'letter' ? 0.35 : phase === 'title' ? 0.5 : 0
            }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="w-[450px] h-[450px] md:w-[650px] md:h-[650px] rounded-full bg-netflix-red/30 blur-[130px]"
          />
        </div>

        {/* Central Monogram / Title */}
        <div className="relative z-10 flex flex-col items-center text-center px-4">
          {/* Crimson Ribbon Iconic Symbol */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{
              scaleY: phase !== 'black' ? 1 : 0,
              opacity: phase !== 'black' ? 1 : 0
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-1.5 h-16 md:h-24 bg-gradient-to-b from-netflix-red via-netflix-redDark to-transparent mb-6 rounded-full shadow-[0_0_30px_#e50914]"
          />

          {/* Main Title: BALAJI */}
          <motion.h1
            initial={{ letterSpacing: '0.6em', opacity: 0, scale: 0.92 }}
            animate={{
              letterSpacing: phase === 'title' ? '0.22em' : '0.4em',
              opacity: phase !== 'black' ? 1 : 0,
              scale: phase === 'title' ? 1 : 0.96
            }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-bebas text-6xl md:text-8xl lg:text-9xl text-white tracking-[0.25em] drop-shadow-[0_4px_25px_rgba(229,9,20,0.6)]"
          >
            BALAJI
          </motion.h1>

          {/* Subtitle: THE ENGINEERING SERIES */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: phase === 'title' ? 1 : 0,
              y: phase === 'title' ? 0 : 15
            }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="flex items-center gap-3 mt-3"
          >
            <span className="h-[1px] w-6 md:w-12 bg-netflix-red" />
            <span className="font-display tracking-[0.35em] text-xs md:text-sm text-netflix-textMuted uppercase font-semibold">
              The Engineering Series
            </span>
            <span className="h-[1px] w-6 md:w-12 bg-netflix-red" />
          </motion.div>

          {/* Season 4 Premiering Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'title' ? 0.8 : 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 inline-flex items-center gap-2 px-3 py-1 rounded bg-netflix-card/80 border border-netflix-border text-[11px] text-zinc-400 font-mono tracking-wider uppercase"
          >
            <Play className="w-3 h-3 text-netflix-red fill-netflix-red" />
            An Original Portfolio Production • 2026
          </motion.div>
        </div>

        {/* Skip Intro CTA in Bottom Right */}
        <motion.button
          onClick={handleSkip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 right-8 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-netflix-card/90 hover:bg-white hover:text-black border border-netflix-border text-xs font-semibold text-zinc-300 transition-all duration-200 group shadow-lg"
          aria-label="Skip Cinematic Intro"
        >
          <span>SKIP INTRO</span>
          <FastForward className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};
