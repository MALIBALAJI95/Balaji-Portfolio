import React from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Info,
  MapPin,
  Sparkles,
  ExternalLink,
  Award,
  Layers,
  FileText
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { ViewerProfile } from '../../types';

interface HeroBillboardProps {
  activeProfile: ViewerProfile;
  onExploreProjects: () => void;
  onOpenResume: () => void;
  onOpenProfilePicker: () => void;
}

export const HeroBillboard: React.FC<HeroBillboardProps> = ({
  activeProfile,
  onExploreProjects,
  onOpenResume,
  onOpenProfilePicker,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-netflix-black"
    >
      {/* Background Layer with Cinematic Lighting and Gradient Fades */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Subtle Ambient Red Glows */}
        <div className="absolute top-1/4 right-5 md:right-1/4 w-[500px] h-[500px] bg-netflix-red/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-5 md:left-1/6 w-[400px] h-[400px] bg-netflix-redDark/10 rounded-full blur-[120px]" />

        {/* Cinematic Film Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/75 to-transparent" />

        {/* Subtle Grid Lines Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '4rem 4rem',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Billboard Text & Actions */}
        <div className="lg:col-span-8 flex flex-col items-start text-left">
          {/* Streaming Series Badge Bar */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-2.5 mb-4"
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-netflix-red/90 text-white font-bebas text-xs tracking-widest uppercase shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              ORIGINAL SERIES
            </span>

            <span className="px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700/60 text-[11px] font-mono font-semibold text-emerald-400">
              99% MATCH
            </span>

            <span className="px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700/60 text-[11px] font-mono text-zinc-300">
              4 SEASONS
            </span>

            <span className="px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700/60 text-[11px] font-mono text-zinc-300">
              4K ULTRA HD
            </span>

            <div className="hidden sm:flex items-center gap-1 text-xs text-zinc-400 font-medium pl-1">
              <MapPin className="w-3.5 h-3.5 text-netflix-red" />
              <span>Bengaluru, India</span>
            </div>
          </motion.div>

          {/* Main Cinematic Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.06em] text-white leading-none mb-3 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          >
            BALAJI JYOTIRAM MALI
          </motion.h1>

          {/* Professional Identity Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base md:text-lg font-display font-semibold tracking-wider text-zinc-200 mb-4"
          >
            <span className="text-netflix-red">AI ENGINEER</span>
            <span className="text-zinc-600">•</span>
            <span>APPLIED MACHINE LEARNING</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-300">SOFTWARE DEVELOPER</span>
          </motion.div>

          {/* Bio Quote */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-zinc-300 max-w-2xl font-light leading-relaxed mb-6 italic"
          >
            "Building intelligent systems and engineering solutions for real-world problems."
          </motion.p>

          {/* Academic & Professional Context Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-xs sm:text-sm text-zinc-400 mb-8 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-l-2 border-netflix-red pl-3 py-0.5"
          >
            <span className="text-zinc-200 font-medium">
              B.Sc. (Hons.) Data Science, RV University (2023–2027)
            </span>
            <span className="hidden sm:inline text-zinc-600">|</span>
            <span className="text-zinc-400">
              Backend Engineer Intern @ PropSeekr
            </span>
          </motion.div>

          {/* Action CTAs: Play / Explore Projects + More Info / Resume */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            {/* Primary Play Button */}
            <button
              onClick={onExploreProjects}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-md bg-white hover:bg-zinc-200 text-black font-semibold text-sm tracking-wide transition-all duration-200 shadow-xl group hover:scale-[1.02]"
            >
              <Play className="w-4 h-4 fill-black text-black group-hover:scale-110 transition-transform" />
              <span>EXPLORE PROJECTS</span>
            </button>

            {/* Secondary More Info / Resume Button */}
            <button
              onClick={onOpenResume}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-md bg-zinc-800/80 hover:bg-zinc-700/90 text-white font-semibold text-sm tracking-wide border border-zinc-700/80 transition-all duration-200 shadow-lg backdrop-blur-sm"
            >
              <Info className="w-4 h-4 text-zinc-300" />
              <span>VIEW RESUME</span>
            </button>

            {/* Change Profile CTA */}
            <button
              onClick={onOpenProfilePicker}
              className="px-4 py-3.5 rounded-md bg-transparent hover:bg-white/5 text-zinc-400 hover:text-white text-xs font-medium tracking-wider uppercase transition-colors"
            >
              Perspective: <span className="text-white font-semibold capitalize">{activeProfile}</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: High-Production Card Preview / Live Metrics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="lg:col-span-4 hidden lg:flex flex-col gap-4"
        >
          {/* Hero Feature Box */}
          <div className="relative rounded-2xl overflow-hidden border border-netflix-border/80 bg-gradient-to-b from-netflix-card/90 via-netflix-card/60 to-netflix-black/90 p-6 backdrop-blur-xl shadow-2xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-netflix-border/80 mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-netflix-red" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                  SYSTEM OVERVIEW
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-netflix-red/20 text-netflix-red font-semibold border border-netflix-red/30">
                ACTIVE COHORT
              </span>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {PERSONAL_INFO.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-netflix-black/60 border border-netflix-border/60 flex flex-col"
                >
                  <span className="font-bebas text-3xl text-white tracking-wide">
                    {metric.value}
                  </span>
                  <span className="text-[11px] text-zinc-400 font-medium leading-tight">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Tech Stack Micro Bar */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Flagship Deployments
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['VeriWeave RAG', 'ClinicalBERT', 'PropSeekr Engine', 'CropRadar AI', 'Ganit-Mitra'].map(
                  (project, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-[11px] font-medium text-zinc-300 hover:border-netflix-red/60 transition-colors"
                    >
                      {project}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Direct Connect Link */}
            <div className="mt-6 pt-4 border-t border-netflix-border/80 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Bengaluru Technology Hub</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-netflix-red hover:underline font-semibold"
              >
                <span>github/MALIBALAJI95</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
