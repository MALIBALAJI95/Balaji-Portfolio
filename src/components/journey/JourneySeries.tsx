import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Calendar, Building, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { JOURNEY_SEASONS } from '../../data/portfolio';
import { JourneyEpisode } from '../../types';

export const JourneySeries: React.FC = () => {
  const [activeSeasonNumber, setActiveSeasonNumber] = useState<number>(1);
  const [selectedEpisode, setSelectedEpisode] = useState<JourneyEpisode | null>(null);

  const activeSeason = JOURNEY_SEASONS.find(
    (s) => s.seasonNumber === activeSeasonNumber
  ) || JOURNEY_SEASONS[0];

  return (
    <section id="journey" className="py-24 bg-[#0a0a0a] relative z-10 border-t border-netflix-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-left mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-netflix-red" />
            <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
              Chronological Timeline
            </span>
          </div>
          <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-wide">
            MY JOURNEY — SEASONS & EPISODES
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl font-light mt-1">
            Follow the progression of technical capability, real-world deployments, and academic leadership through 4 episodic seasons.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-4 mb-8 border-b border-netflix-border/70">
          {JOURNEY_SEASONS.map((season) => (
            <button
              key={season.seasonNumber}
              onClick={() => setActiveSeasonNumber(season.seasonNumber)}
              className={`flex-none flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider transition-all duration-200 ${
                activeSeasonNumber === season.seasonNumber
                  ? 'bg-netflix-red text-white shadow-lg'
                  : 'bg-netflix-card text-zinc-400 hover:text-white hover:bg-zinc-800 border border-netflix-border'
              }`}
            >
              <span className="font-bebas text-base tracking-normal">
                SEASON 0{season.seasonNumber}
              </span>
              <span className="opacity-75 hidden sm:inline">•</span>
              <span className="text-[11px] opacity-90 hidden sm:inline">
                {season.seasonTitle}
              </span>
            </button>
          ))}
        </div>

        {/* Active Season Billboard Subtitle */}
        <div className="p-6 rounded-2xl bg-netflix-card/60 border border-netflix-border/80 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono text-netflix-red font-semibold uppercase tracking-wider mb-1">
              Season 0{activeSeason.seasonNumber} Overview
            </div>
            <h3 className="font-bebas text-3xl text-white tracking-wide">
              {activeSeason.seasonTitle}
            </h3>
            <p className="text-xs text-zinc-400 font-light mt-0.5">
              {activeSeason.tagline}
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 self-start md:self-auto">
            Timeframe: {activeSeason.timeframe}
          </div>
        </div>

        {/* Episodes List Grid */}
        <div className="grid grid-cols-1 gap-6">
          {activeSeason.episodes.map((episode) => (
            <motion.div
              key={episode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group p-6 sm:p-7 rounded-xl bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-all duration-300 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Left Column: Episode Number & Details */}
              <div className="flex items-start gap-4 sm:gap-6 flex-1">
                {/* Episode Number Box */}
                <div className="flex-none w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-netflix-black border border-netflix-border flex flex-col items-center justify-center font-bebas text-white group-hover:border-netflix-red/60 transition-colors shadow-inner">
                  <span className="text-[10px] text-netflix-red font-mono -mb-1">EP</span>
                  <span className="text-2xl sm:text-3xl">0{episode.episodeNumber}</span>
                </div>

                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-white text-base sm:text-lg group-hover:text-netflix-red transition-colors">
                      {episode.title}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 font-mono">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Building className="w-3.5 h-3.5 text-netflix-red" />
                      {episode.organization}
                    </span>
                    <span>•</span>
                    <span className="text-zinc-300">{episode.role}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {episode.period}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light pt-1">
                    {episode.synopsis}
                  </p>

                  {/* Technical Milestones */}
                  <div className="pt-3 space-y-1.5">
                    {episode.technicalMilestones.map((milestone, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-400 font-light">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-none mt-0.5" />
                        <span>{milestone}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {episode.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
