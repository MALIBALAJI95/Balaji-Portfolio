import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, ArrowUpRight } from 'lucide-react';
import { WORK_EXPERIENCE } from '../../data/portfolio';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#0a0a0a] relative z-10 border-t border-netflix-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-left mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-netflix-red" />
            <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
              Production Experience & Leadership
            </span>
          </div>
          <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-wide">
            INDUSTRY EXPERIENCE
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl font-light mt-1">
            Hands-on technical internships, AWS cloud operations, real-time backend systems, and placement leadership at RV University.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {WORK_EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-all duration-300 shadow-xl"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-netflix-border/80">
                {/* Role & Company */}
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
                      {exp.company}
                    </span>
                    {exp.badge && (
                      <span className="px-2.5 py-0.5 rounded bg-netflix-red/20 border border-netflix-red/40 text-[10px] font-mono text-netflix-red font-semibold uppercase">
                        {exp.badge}
                      </span>
                    )}
                  </div>

                  <div className="text-sm sm:text-base font-semibold text-zinc-200">
                    {exp.role}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 font-mono mt-2">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-netflix-red" />
                      {exp.period}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                    <span>•</span>
                    <span className="text-zinc-300">{exp.type}</span>
                  </div>
                </div>

                {/* Measurable Stats Pill */}
                {exp.stats && (
                  <div className="flex items-center gap-3 flex-wrap">
                    {exp.stats.map((stat, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 rounded-xl bg-netflix-black border border-netflix-border text-center"
                      >
                        <div className="font-bebas text-xl text-white leading-none">
                          {stat.value}
                        </div>
                        <div className="text-[10px] font-mono text-zinc-400 uppercase mt-0.5">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Summary & Responsibilities */}
              <div className="pt-6 space-y-4">
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  {exp.summary}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-medium">
                    Core Technical Deliverables & Achievements
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 font-light">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-none mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 flex flex-wrap gap-2">
                  {exp.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
