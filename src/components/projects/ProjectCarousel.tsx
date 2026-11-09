import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Filter, Layers, Compass } from 'lucide-react';
import { Project, ProjectCategory } from '../../types';
import { ProjectCard } from './ProjectCard';

interface ProjectCarouselProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({
  projects,
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const categories = [
    'All',
    'Fintech & Security',
    'AI & Deep Learning',
    'Cloud & Distributed Systems',
    'Social Impact & EdTech',
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleScrollUpdate = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
      const total = scrollWidth - clientWidth;
      setScrollProgress(total > 0 ? (scrollLeft / total) * 100 : 0);
    }
  };

  useEffect(() => {
    handleScrollUpdate();
  }, [filteredProjects]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = scrollContainerRef.current.clientWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -offset : offset,
        behavior: 'smooth',
      });
      setTimeout(handleScrollUpdate, 350);
    }
  };

  return (
    <section id="projects" className="py-24 bg-netflix-black relative z-10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[350px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[350px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-netflix-red animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
                Cinema Production Rail
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-wide leading-none">
              ORIGINAL SERIES & SYSTEMS
            </h2>
            <p className="text-sm text-zinc-400 mt-2 max-w-xl font-light">
              Explore custom-engineered production platforms, fintech state machines, multi-tenant SaaS security, and grounded generative AI.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  selectedCategory === cat
                    ? 'bg-netflix-red text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll Progress Bar & Controls Header */}
        <div className="flex items-center justify-between pt-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span>DRAG OR SCROLL TO BROWSE</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{filteredProjects.length} Titles Available</span>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            {/* Scroll Indicator Track */}
            <div className="w-28 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-netflix-red transition-all duration-200"
                style={{ width: `${Math.max(15, scrollProgress)}%` }}
              />
            </div>

            {/* Manual Scroll Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollByAmount('left')}
                disabled={!canScrollLeft}
                className="p-1.5 rounded-md bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollByAmount('right')}
                disabled={!canScrollRight}
                className="p-1.5 rounded-md bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Perspective Horizontal Carousel Track */}
      <div className="relative w-full">
        {/* Left Edge Fade & Floating Arrow Button */}
        {canScrollLeft && (
          <div className="absolute left-0 top-0 bottom-0 z-20 w-16 sm:w-24 bg-gradient-to-r from-netflix-black via-netflix-black/80 to-transparent flex items-center justify-start pl-4 pointer-events-none">
            <button
              onClick={() => scrollByAmount('left')}
              className="pointer-events-auto w-10 sm:w-12 h-20 rounded-r-xl bg-black/80 hover:bg-black text-white border border-l-0 border-white/20 flex items-center justify-center shadow-2xl transition-all hover:scale-105"
              aria-label="Previous titles"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* The Horizontal Scrolling Track */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScrollUpdate}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 lg:px-12 py-6 cursor-grab active:cursor-grabbing"
          style={{ perspective: '1200px' }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Right Edge Fade & Floating Arrow Button */}
        {canScrollRight && (
          <div className="absolute right-0 top-0 bottom-0 z-20 w-16 sm:w-24 bg-gradient-to-l from-netflix-black via-netflix-black/80 to-transparent flex items-center justify-end pr-4 pointer-events-none">
            <button
              onClick={() => scrollByAmount('right')}
              className="pointer-events-auto w-10 sm:w-12 h-20 rounded-l-xl bg-black/80 hover:bg-black text-white border border-r-0 border-white/20 flex items-center justify-center shadow-2xl transition-all hover:scale-105"
              aria-label="Next titles"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
