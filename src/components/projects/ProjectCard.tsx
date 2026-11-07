import React from 'react';
import { motion } from 'framer-motion';
import { Play, Info, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={() => onSelect(project)}
      className="group relative flex-none w-[280px] sm:w-[320px] md:w-[360px] cursor-pointer rounded-xl overflow-hidden bg-netflix-card border border-netflix-border hover:border-zinc-500 transition-all duration-300 shadow-xl select-none"
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Ambient Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-card via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span className="px-2 py-0.5 rounded bg-netflix-red/90 text-[10px] font-bebas tracking-widest text-white uppercase shadow-sm">
            {project.seriesTag}
          </span>
          {project.posterBadge && (
            <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono text-zinc-200">
              {project.posterBadge}
            </span>
          )}
        </div>

        {/* Bottom Metadata on Image */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono z-10">
          <span className="text-emerald-400 font-bold">{project.matchScore}</span>
          <span className="px-1.5 py-0.2 rounded bg-zinc-800/80 text-zinc-300">
            {project.year}
          </span>
          <span className="text-zinc-400">{project.category}</span>
        </div>
      </div>

      {/* Card Content & Details */}
      <div className="p-4 sm:p-5 flex flex-col justify-between">
        <div>
          <h3 className="font-bebas text-2xl text-white tracking-wide group-hover:text-netflix-red transition-colors mb-1.5 line-clamp-1">
            {project.title}
          </h3>

          <p className="text-xs text-zinc-300 font-light line-clamp-2 leading-relaxed mb-4">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] text-zinc-500 font-mono">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Bottom Actions Row */}
        <div className="flex items-center justify-between pt-3 border-t border-netflix-border/70">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-netflix-red transition-colors">
            <Info className="w-3.5 h-3.5" />
            <span>View Architecture</span>
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.githubUrl, '_blank');
                }}
                className="p-1.5 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                title="View GitHub Repository"
              >
                <Github className="w-3.5 h-3.5" />
              </span>
            )}
            {project.liveUrl && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.liveUrl, '_blank');
                }}
                className="p-1.5 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                title="View Live Demo"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
