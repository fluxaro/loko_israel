'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ArrowUpRight,
  Server,
  Layout,
  Layers,
  Rocket,
  GitBranch,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECT_LIST,
  getCategoryLabel,
} from '../utils/projectsData';
import ProjectPreview from './ProjectPreview';

const CATEGORY_ICONS = {
  backend: Server,
  frontend: Layout,
  'full-stack': Layers,
  startup: Rocket,
};

const INITIAL_VISIBLE = 4;

function ProjectCard({ project, index }) {
  const [isMobile, setIsMobile] = useState(false);
  const isEven = index % 2 === 0;
  const categoryLabel = getCategoryLabel(project.category);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const cardNumber = String(index + 1).padStart(2, '0');

  const detailsContent = (
    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 h-full">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[11px] uppercase tracking-widest text-gray-400">
          {categoryLabel}
        </span>
        <span className="font-mono text-xs text-gray-400">{cardNumber}</span>
      </div>

      <h3 className="font-serif italic text-2xl lg:text-3xl text-ink mb-3 leading-tight">
        {project.title}
      </h3>

      <p className="text-gray-500 leading-relaxed mb-5 text-sm lg:text-base">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tech.map((item) => (
          <span
            key={item}
            className="font-mono text-[11px] px-2.5 py-1 bg-surface border border-gray-200/80 text-gray-600"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-5">
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink font-medium text-sm inline-flex items-center gap-1 hover:text-accent transition-colors w-fit"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink font-medium text-sm inline-flex items-center gap-1.5 hover:text-accent transition-colors w-fit"
          >
            <GitBranch className="w-4 h-4" />
            <span>View on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
        {project.caseStudyUrl && (
          <Link
            href={project.caseStudyUrl}
            className="text-gray-500 font-mono text-xs inline-flex items-center gap-1 hover:text-ink transition-colors border-b border-gray-300 hover:border-ink pb-0.5"
          >
            <span>Case Study →</span>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, delay: (index % INITIAL_VISIBLE) * 0.06 }}
      className="relative overflow-hidden border border-gray-200 bg-white"
    >
      {isMobile ? (
        <div className="flex flex-col">
          <div
            className="relative w-full overflow-hidden border-b border-gray-200"
            style={{ height: 220 }}
          >
            <ProjectPreview project={project} />
          </div>
          {detailsContent}
        </div>
      ) : (
        <div className="flex" style={{ minHeight: 400 }}>
          <div
            className={`relative overflow-hidden w-[60%] flex-shrink-0 ${
              isEven
                ? 'order-1 border-r border-gray-200'
                : 'order-2 border-l border-gray-200'
            }`}
          >
            <ProjectPreview project={project} />
          </div>

          <div
            className={`relative overflow-hidden bg-white w-[40%] flex-shrink-0 ${
              isEven ? 'order-2' : 'order-1'
            }`}
          >
            {detailsContent}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState('backend');
  const [showAll, setShowAll] = useState(false);

  const countsByCategory = useMemo(() => {
    const counts = { backend: 0, frontend: 0, 'full-stack': 0, startup: 0 };
    for (const p of PROJECT_LIST) {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(
    () => PROJECT_LIST.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE);

  const hasMore = filteredProjects.length > INITIAL_VISIBLE;

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 lg:py-28 bg-surface relative overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gray-200" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-accent font-mono text-xs uppercase tracking-widest font-medium">
              Proof of Work
            </span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="font-serif italic text-4xl lg:text-5xl text-ink">
                Featured Projects
              </h2>
              <p className="text-gray-500 mt-2 text-sm sm:text-base max-w-2xl">
                Backend systems, full-stack platforms, frontend experiences, and
                ventures — filter by discipline below.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-mono text-ink hover:text-accent font-medium transition-colors border-b border-gray-300 hover:border-accent pb-0.5"
            >
              <span>View All {PROJECT_LIST.length} Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Category Selector: Backend upfront, followed by Frontend, Full Stack, Start up */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 p-1.5 bg-white border border-gray-200 w-fit"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isActive = activeCategory === cat.id;
            const count = countsByCategory[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 font-mono text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-gray-600 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectCategory"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-ink"
                  />
                )}
                {Icon && <Icon className="w-3.5 h-3.5 relative z-10" />}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 text-[11px] px-1.5 py-0.5 ${
                    isActive
                      ? 'bg-white/15 text-[#c8a845]'
                      : 'bg-surface text-gray-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-8"
          >
            {visibleProjects.map((project, i) => (
              <ProjectCard
                key={`${project.category}-${project.title}`}
                project={project}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Show More / Less within category + Explore All */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          {hasMore && (
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gray-300 bg-white hover:border-ink text-ink font-mono text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
            >
              <span>
                {showAll
                  ? 'Show Fewer'
                  : `Show All ${filteredProjects.length} ${getCategoryLabel(
                      activeCategory
                    )} Projects`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-ink hover:bg-[#c8a845] text-white hover:text-ink font-mono text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Explore Full Catalog →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
