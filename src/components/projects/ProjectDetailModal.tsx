import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle,
  Layers,
  Cpu,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Project } from '../../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'contributions'>('overview');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-fade-in">
        {/* Backdrop click to close */}
        <div className="fixed inset-0" onClick={onClose} />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-4xl bg-netflix-card rounded-2xl overflow-hidden border border-netflix-border shadow-2xl my-auto text-left"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-all hover:scale-105"
            aria-label="Close Project Details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Backdrop Banner */}
          <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden bg-zinc-950">
            <img
              src={project.backdropImage}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            {/* Dark gradient fade into card body */}
            <div className="absolute inset-0 bg-gradient-to-t from-netflix-card via-netflix-card/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-netflix-card/80 via-transparent to-transparent" />

            {/* Title & Metadata overlaid on Backdrop */}
            <div className="absolute bottom-4 left-6 right-6">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded bg-netflix-red text-[11px] font-bebas tracking-widest text-white uppercase">
                  {project.seriesTag}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {project.matchScore}
                </span>
                <span className="px-2 py-0.5 rounded bg-black/60 text-xs font-mono text-zinc-300 border border-white/10">
                  {project.year}
                </span>
                <span className="px-2 py-0.5 rounded bg-zinc-800 text-xs text-zinc-300">
                  {project.status}
                </span>
              </div>
              <h2
                id="project-modal-title"
                className="font-bebas text-3xl sm:text-5xl text-white tracking-wide leading-none"
              >
                {project.title}
              </h2>
            </div>
          </div>

          {/* Main Modal Body */}
          <div className="p-6 sm:p-8">
            {/* Quick Action Buttons (GitHub & Live Link) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-netflix-border/80">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-md bg-white hover:bg-zinc-200 text-black text-xs font-semibold tracking-wider transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>VIEW SOURCE REPO</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold tracking-wider border border-zinc-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>LAUNCH SYSTEM DEMO</span>
                  </a>
                )}
              </div>

              <div className="text-xs font-mono text-zinc-400">
                Category: <span className="text-zinc-200 font-medium">{project.category}</span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-3 my-6 border-b border-netflix-border/80 pb-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-2 px-1 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === 'overview'
                    ? 'text-white border-b-2 border-netflix-red'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                System Overview
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`pb-2 px-1 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === 'architecture'
                    ? 'text-white border-b-2 border-netflix-red'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Architecture & Solution
              </button>
              <button
                onClick={() => setActiveTab('contributions')}
                className={`pb-2 px-1 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === 'contributions'
                    ? 'text-white border-b-2 border-netflix-red'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Contributions & Results
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-netflix-red mb-2 font-semibold">
                    Executive Summary
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    {project.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-netflix-black/60 border border-netflix-border/80">
                    <div className="flex items-center gap-2 text-xs font-mono text-rose-400 uppercase font-semibold mb-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>The Problem</span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed font-light">
                      {project.problemStatement}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-netflix-black/60 border border-netflix-border/80">
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase font-semibold mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>The Engineering Solution</span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed font-light">
                      {project.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Technologies & Libraries
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-netflix-red mb-2 font-semibold">
                    System Architecture Flow
                  </h4>
                  <p className="text-xs text-zinc-400 mb-4 font-light">
                    Key components orchestrating data ingestion, processing pipelines, and production delivery.
                  </p>

                  <div className="space-y-3">
                    {project.architectureDetails.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-lg bg-netflix-black/60 border border-netflix-border/70"
                      >
                        <span className="flex-none w-6 h-6 rounded-full bg-netflix-red/20 text-netflix-red text-xs font-mono flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <div className="text-xs text-zinc-200 leading-relaxed font-medium">
                          {step}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contributions' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-netflix-red mb-2 font-semibold">
                    Key Engineering Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {project.keyContributions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300 font-light">
                        <CheckCircle className="w-4 h-4 text-emerald-400 flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.results && project.results.length > 0 && (
                  <div className="p-4 rounded-xl bg-netflix-red/10 border border-netflix-red/30">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-netflix-red mb-2 font-semibold">
                      Quantifiable Results & Benchmarks
                    </h4>
                    <ul className="space-y-1.5">
                      {project.results.map((res, idx) => (
                        <li key={idx} className="text-xs text-zinc-200 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-netflix-red" />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
