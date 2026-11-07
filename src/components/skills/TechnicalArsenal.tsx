import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Cloud, Terminal, Layers, Sparkles, Check } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolio';
import { SkillGroup } from '../../types';

export const TechnicalArsenal: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-netflix-red" />;
      case 'Server':
        return <Server className="w-5 h-5 text-netflix-red" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-netflix-red" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-netflix-red" />;
      case 'Layers':
      default:
        return <Layers className="w-5 h-5 text-netflix-red" />;
    }
  };

  const displayedGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="py-24 bg-netflix-black relative z-10 border-t border-netflix-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-netflix-border/80">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-netflix-red" />
              <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
                Technical Stack & Capabilities
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-wide">
              TECHNICAL ARSENAL
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl font-light mt-1">
              Engineering competencies honed across production backends, transformer research, and AWS cloud deployments.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedGroup('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                selectedGroup === 'all'
                  ? 'bg-netflix-red text-white shadow-md'
                  : 'bg-netflix-card text-zinc-400 hover:text-white border border-netflix-border'
              }`}
            >
              ALL ARSENAL
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  selectedGroup === group.id
                    ? 'bg-netflix-red text-white shadow-md'
                    : 'bg-netflix-card text-zinc-400 hover:text-white border border-netflix-border'
                }`}
              >
                {group.title.split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedGroups.map((group) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-2xl bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-netflix-black border border-netflix-border/80">
                    {getIcon(group.iconName)}
                  </div>
                  <div>
                    <h3 className="font-bebas text-2xl text-white tracking-wide leading-none">
                      {group.title}
                    </h3>
                    <p className="text-[11px] text-zinc-400 font-light mt-0.5">
                      {group.description}
                    </p>
                  </div>
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {group.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        skill.highlighted
                          ? 'bg-zinc-900 text-white border border-netflix-red/50 shadow-sm'
                          : 'bg-zinc-900/60 text-zinc-400 border border-zinc-800'
                      }`}
                    >
                      <span>{skill.name}</span>
                      {skill.tag && (
                        <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-netflix-red/20 text-netflix-red font-semibold">
                          {skill.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Subtle Status */}
              <div className="mt-6 pt-4 border-t border-netflix-border/70 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>{group.skills.length} Capabilities</span>
                <span className="text-emerald-400">Verified Applied</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
