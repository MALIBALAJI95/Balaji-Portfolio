import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink, Github } from 'lucide-react';
import { Project, CardThemeColor } from '../../types';
import { ProjectGraphic } from './ProjectGraphic';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Theme-specific ambient gradient classes
  const themeStyles: Record<
    CardThemeColor,
    { radial: string; border: string; glow: string; textAccent: string }
  > = {
    amber: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(245, 158, 11, 0.22) 0%, rgba(180, 83, 9, 0.08) 45%, #101010 80%)',
      border: 'hover:border-amber-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(245,158,11,0.35)]',
      textAccent: 'text-amber-400',
    },
    cyan: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(6, 182, 212, 0.22) 0%, rgba(8, 145, 178, 0.08) 45%, #101010 80%)',
      border: 'hover:border-cyan-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(6,182,212,0.35)]',
      textAccent: 'text-cyan-400',
    },
    red: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(229, 9, 20, 0.25) 0%, rgba(153, 27, 27, 0.08) 45%, #101010 80%)',
      border: 'hover:border-red-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(229,9,20,0.35)]',
      textAccent: 'text-red-400',
    },
    purple: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(168, 85, 247, 0.22) 0%, rgba(126, 34, 206, 0.08) 45%, #101010 80%)',
      border: 'hover:border-purple-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(168,85,247,0.35)]',
      textAccent: 'text-purple-400',
    },
    emerald: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(16, 185, 129, 0.22) 0%, rgba(4, 120, 87, 0.08) 45%, #101010 80%)',
      border: 'hover:border-emerald-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(16,185,129,0.35)]',
      textAccent: 'text-emerald-400',
    },
    rose: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(244, 63, 94, 0.22) 0%, rgba(190, 18, 60, 0.08) 45%, #101010 80%)',
      border: 'hover:border-rose-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(244,63,94,0.35)]',
      textAccent: 'text-rose-400',
    },
    lime: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(132, 204, 22, 0.22) 0%, rgba(101, 163, 13, 0.08) 45%, #101010 80%)',
      border: 'hover:border-lime-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(132,204,22,0.35)]',
      textAccent: 'text-lime-400',
    },
    orange: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(249, 115, 22, 0.22) 0%, rgba(194, 65, 12, 0.08) 45%, #101010 80%)',
      border: 'hover:border-orange-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(249,115,22,0.35)]',
      textAccent: 'text-orange-400',
    },
    blue: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(59, 130, 246, 0.22) 0%, rgba(29, 78, 216, 0.08) 45%, #101010 80%)',
      border: 'hover:border-blue-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(59,130,246,0.35)]',
      textAccent: 'text-blue-400',
    },
    indigo: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(99, 102, 241, 0.22) 0%, rgba(67, 56, 202, 0.08) 45%, #101010 80%)',
      border: 'hover:border-indigo-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(99,102,241,0.35)]',
      textAccent: 'text-indigo-400',
    },
    teal: {
      radial: 'radial-gradient(circle at 60% 25%, rgba(20, 184, 166, 0.22) 0%, rgba(13, 148, 136, 0.08) 45%, #101010 80%)',
      border: 'hover:border-teal-500/60',
      glow: 'group-hover:shadow-[0_0_40px_-8px_rgba(20,184,166,0.35)]',
      textAccent: 'text-teal-400',
    },
  };

  const style = themeStyles[project.themeColor] || themeStyles.amber;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
      style={{ background: style.radial }}
      className={`group relative flex-none w-[310px] sm:w-[350px] md:w-[380px] h-[480px] cursor-pointer rounded-2xl overflow-hidden border border-white/10 ${style.border} ${style.glow} transition-all duration-300 shadow-2xl flex flex-col justify-between p-6 select-none`}
    >
      {/* Subtle Brushed Metal / Mesh Overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #fff, #fff 1px, transparent 1px, transparent 4px)',
        }}
      />

      {/* Top Bar: "B ORIGINAL" & Year Pill */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="font-bebas text-lg text-netflix-red leading-none font-bold">
            B
          </span>
          <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-400 font-semibold uppercase">
            ORIGINAL
          </span>
        </div>

        <div className="px-2 py-0.5 rounded-md border border-white/15 bg-black/40 text-[10px] font-mono text-zinc-400">
          {project.year}
        </div>
      </div>

      {/* Center Illustrated Graphic Container */}
      <div className="relative z-10 my-auto h-36 flex items-center justify-center pointer-events-none group-hover:scale-105 transition-transform duration-500">
        <ProjectGraphic iconType={project.iconType} themeColor={project.themeColor} />

        {/* Floating Circular "VIEW" Cursor Badge on Hover */}
        {isHovered && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute z-20 w-14 h-14 rounded-full bg-netflix-red text-white font-bebas text-xs tracking-wider flex items-center justify-center shadow-[0_0_25px_rgba(229,9,20,0.8)] pointer-events-none"
          >
            VIEW
          </motion.div>
        )}
      </div>

      {/* Bottom Content Area */}
      <div className="relative z-10 flex flex-col justify-end pt-2">
        {/* Subheading category tags */}
        <div className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase font-semibold mb-1">
          {project.subheadingTags}
        </div>

        {/* Big Display Title */}
        <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide leading-none mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>

        {/* Description (2 lines) */}
        <p className="text-xs text-zinc-300 font-light line-clamp-2 leading-relaxed mb-4">
          {project.shortDescription}
        </p>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0, 5).map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono text-zinc-400 bg-black/40 px-2 py-0.5 rounded border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom Action Buttons (Matching Screenshot) */}
        <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
          {/* Primary View Project Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-xs tracking-wide transition-all shadow-md group-hover:scale-[1.02]"
          >
            <Play className="w-3.5 h-3.5 fill-black text-black" />
            <span>View Project</span>
          </button>

          {/* GitHub Button */}
          {project.githubUrl && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open(project.githubUrl, '_blank');
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-white font-medium text-xs tracking-wide border border-white/15 transition-colors"
              title="Open GitHub Repository"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-zinc-400" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
