import React from 'react';
import { ArrowUp, Heart, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-zinc-500 text-xs py-16 border-t border-netflix-border/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-12 border-b border-netflix-border/60">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-5 h-5 rounded bg-netflix-red text-white flex items-center justify-center font-bebas text-xs">
                B
              </span>
              <span className="font-bebas text-2xl text-white tracking-widest">
                BALAJI — THE ENGINEERING SERIES
              </span>
            </div>
            <p className="text-zinc-400 font-light max-w-md">
              A cinematic developer portfolio experience inspired by streaming platforms. Designed and architected for Balaji Jyotiram Mali.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-netflix-card border border-netflix-border hover:border-zinc-400 text-zinc-300 hover:text-white transition-colors"
            aria-label="Back to top"
          >
            <span>TOP OF SERIES</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Streaming Platform Credits Style Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-mono">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Balaji Jyotiram Mali.</span>
            <span>•</span>
            <span>RV University, Bengaluru (2023–2027)</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#hero" className="hover:text-zinc-300 transition-colors">Home</a>
            <a href="#projects" className="hover:text-zinc-300 transition-colors">Projects</a>
            <a href="#journey" className="hover:text-zinc-300 transition-colors">Journey</a>
            <a href="#experience" className="hover:text-zinc-300 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-zinc-300 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
