import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Filter } from 'lucide-react';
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

  const categories: Array<string> = [
    'All',
    'AI & Deep Learning',
    'Cloud & Distributed Systems',
    'Social Impact & EdTech',
    'Full-Stack Engineering',
  ];

  // Grouped rows for streaming presentation
  const aiProjects = projects.filter((p) => p.category === 'AI & Deep Learning');
  const cloudProjects = projects.filter((p) => p.category === 'Cloud & Distributed Systems');
  const fullStackImpact = projects.filter(
    (p) => p.category === 'Social Impact & EdTech' || p.category === 'Full-Stack Engineering'
  );

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-netflix-black relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-netflix-border/80">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-netflix-red" />
              <span className="text-xs uppercase font-mono tracking-widest text-netflix-textMuted">
                Original Production Library
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl text-white tracking-wide leading-none">
              FEATURED ENGINEERING SYSTEMS
            </h2>
            <p className="text-sm text-zinc-400 mt-2 max-w-xl font-light">
              Explore production architectures, research implementations, and verified software systems.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-netflix-red text-white shadow-md'
                    : 'bg-netflix-card text-zinc-400 hover:text-white border border-netflix-border hover:border-zinc-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* If filtering a specific category or 'All' grid view */}
      {selectedCategory !== 'All' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Curated Streaming Rows */
        <div className="space-y-14">
          <CarouselRow
            title="TRENDING NOW — CORE AI & DEEP LEARNING"
            subtitle="Fine-tuned transformer models, enterprise RAG, and computer vision"
            projects={aiProjects}
            onSelectProject={onSelectProject}
          />

          <CarouselRow
            title="TOP RATED — CLOUD & DISTRIBUTED BACKENDS"
            subtitle="AWS cloud deployments, high-throughput microservices, and MLOps pipelines"
            projects={cloudProjects}
            onSelectProject={onSelectProject}
          />

          <CarouselRow
            title="ORIGINAL SERIES — SOCIAL IMPACT & ACCESSIBLE EDTECH"
            subtitle="Offline voice-first Marathi arithmetic and ethical artisan commerce"
            projects={fullStackImpact}
            onSelectProject={onSelectProject}
          />
        </div>
      )}
    </section>
  );
};

interface CarouselRowProps {
  title: string;
  subtitle: string;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const CarouselRow: React.FC<CarouselRowProps> = ({
  title,
  subtitle,
  projects,
  onSelectProject,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth * 0.75;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div className="relative group/row">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
          {title}
        </h3>
        <p className="text-xs text-zinc-400 font-light -mt-0.5">{subtitle}</p>
      </div>

      {/* Row Container with Scroll Buttons */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left Arrow Button */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-36 bg-black/85 hover:bg-black/95 text-white flex items-center justify-center rounded-r-lg border border-l-0 border-netflix-border/80 shadow-2xl transition-all duration-200 opacity-0 group-hover/row:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        )}

        {/* Scrollable Track */}
        <div
          ref={rowRef}
          onScroll={checkScroll}
          className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth py-3 px-1"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Right Arrow Button */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-36 bg-black/85 hover:bg-black/95 text-white flex items-center justify-center rounded-l-lg border border-r-0 border-netflix-border/80 shadow-2xl transition-all duration-200 opacity-0 group-hover/row:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        )}
      </div>
    </div>
  );
};
