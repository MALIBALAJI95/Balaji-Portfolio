import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, BookmarkCheck, Users, Sparkles, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/portfolio';

export const AchievementsSection: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Leadership':
        return <Users className="w-5 h-5 text-netflix-red" />;
      case 'Hackathon':
        return <Trophy className="w-5 h-5 text-amber-400" />;
      case 'Academic':
        return <BookmarkCheck className="w-5 h-5 text-blue-400" />;
      case 'Certification':
      default:
        return <Award className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 bg-netflix-black relative z-10 border-t border-netflix-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-left mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-netflix-red" />
            <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
              Recognitions & Milestones
            </span>
          </div>
          <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-wide">
            ACHIEVEMENTS & APPOINTMENTS
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl font-light mt-1">
            Verified institutional leadership appointments, cloud infrastructure efficiency optimizations, and research contributions.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 sm:p-7 rounded-2xl bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-netflix-black border border-netflix-border">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-netflix-red/10 border border-netflix-red/30 text-[10px] font-mono text-netflix-red font-semibold uppercase">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide mb-1 leading-snug">
                  {item.title}
                </h3>

                <div className="text-xs font-mono text-zinc-400 mb-3">
                  {item.organization} • {item.date}
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-netflix-border/70 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>Verified Record</span>
                <span className="text-zinc-300 font-medium">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
