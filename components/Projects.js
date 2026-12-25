'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ArrowUpRight,
  Loader2,
  Server,
  Layout,
  Layers,
  Rocket,
  GitBranch,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'frontend', label: 'Frontend', icon: Layout },
  { id: 'full-stack', label: 'Full Stack', icon: Layers },
  { id: 'startup', label: 'Start up', icon: Rocket },
];

const PROJECT_LIST = [
  // Backend
  {
    title: 'Deplogram',
    category: 'backend',
    directPreview: true,
    tech: ['Node.js', 'Python', 'Go', 'GitHub CI/CD', 'HTTPS / TLS', 'Email API'],
    description:
      'A lightweight developer cloud and deployment platform for shipping production apps from GitHub. Automates runtime detection, build pipelines, TLS/HTTPS routing, encrypted secrets, one-click rollbacks, and live traffic/CPU metrics alongside CodePad, Storage, and Email APIs.',
    url: 'https://deplogram.app/',
  },
  {
    title: 'Tachyon',
    category: 'backend',
    tech: ['Go', 'Redis', 'Prometheus', 'OpenTelemetry', 'Authentication'],
    description:
      'A single-binary, self-hosted LLM/API gateway in Go with pre-first-byte failover, atomic Redis rate/budget limiting, inline streaming PII redaction, two-tier caching, and an embedded admin dashboard.',
    repoUrl: 'https://github.com/fluxaro/Tachyon',
  },
  {
    title: 'Padly Desktop (Linux Receiver)',
    category: 'backend',
    tech: ['Rust', 'Linux', 'Virtual Gamepad', 'Low-Latency'],
    description:
      'PC receiver for the Padly mobile gamepad application. Turns incoming phone input into virtual Xbox 360 / DualShock 4 gamepads, mouse, and keyboard events on Linux with low-latency local transport.',
    repoUrl: 'https://github.com/fluxaro/Padly_linux_recoever',
  },
  {
    title: 'FileVault',
    category: 'backend',
    tech: ['Go', 'PostgreSQL', 'Docker', 'Authentication'],
    description:
      'A secure file storage backend in Go with PostgreSQL persistence, user authentication, containerized Docker setup, and cloud deployment support.',
    repoUrl: 'https://github.com/fluxaro/filevault',
  },
  {
    title: 'System Design Roadmap',
    category: 'backend',
    tech: ['System Design', 'Makefile', 'Runnable Labs', 'Case Studies'],
    description:
      'An open-source, hands-on roadmap to mastering system design. Every concept includes the failure mode, real-world case study, and a runnable lab.',
    repoUrl: 'https://github.com/fluxaro/system_design',
  },

  // Start up
  {
    title: 'Ryport',
    category: 'startup',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Fintech Infrastructure'],
    description:
      'An African financial ecosystem making your business run smoothly. Built as Co-Founder & Lead Architect — live fintech product serving Nigerian businesses with payments, invoicing, and financial operations.',
    url: 'https://www.ryport.com.ng/',
  },

  // Full Stack
  {
    title: 'Apply Bureau',
    category: 'full-stack',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'JWT Auth'],
    description:
      'A modern job application platform connecting candidates with employers. Browse listings, track your applications, and manage your profile from a clean dashboard.',
    url: 'https://apply-bureau.vercel.app/',
  },
  {
    title: 'MedTrack',
    category: 'full-stack',
    tech: ['React', 'Node.js', 'MongoDB'],
    description:
      'A medication management app to track prescriptions, set daily reminders, and log intake history with health analytics and adherence monitoring.',
    url: 'https://med-track-rho.vercel.app/',
  },
  {
    title: 'Wealthy Elephant',
    category: 'full-stack',
    tech: ['React', 'Node.js', 'Tailwind CSS'],
    description:
      'A personal finance and investment tracking platform. Visualize portfolio performance, monitor expenses by category, and stay on top of financial goals.',
    url: 'https://wealthy-elephant-frontend.vercel.app/',
  },
  {
    title: 'Spark AI Assistant',
    category: 'full-stack',
    tech: ['React', 'OpenAI API', 'Stream Processing', 'Tailwind CSS'],
    description:
      'An AI-powered conversational assistant built on the OpenAI API. Supports multi-turn chat, code highlighting, and real-time streaming responses.',
    url: 'https://spark-ai-assistant.vercel.app/',
  },
  {
    title: 'Fuzzi',
    category: 'full-stack',
    tech: ['React', 'TypeScript', 'Recharts'],
    description:
      'Fuzzy-logic scoring across fourteen web security dimensions — confidence-weighted risk you can explain, simulate, and monitor in real time.',
    url: 'https://fuzzi-ten.vercel.app/',
  },
  {
    title: 'Resume Builder',
    category: 'full-stack',
    tech: ['React', 'Tailwind CSS', 'PDF Engine'],
    description:
      'Build and export professional resumes in minutes. Choose from multiple templates, fill in your details with a live preview, and download a polished PDF.',
    url: 'https://sieve-inky.vercel.app/',
  },

  // Frontend
  {
    title: 'Latex — Fine Dining',
    category: 'frontend',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    description:
      'A premium restaurant website for Latex, a Nigerian fine-dining brand. Features a hero carousel, menu showcase, chef profiles, gallery, and a table reservation system.',
    url: 'https://latex-opal.vercel.app/',
  },
  {
    title: 'Orji Michael Portfolio',
    category: 'frontend',
    tech: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    description:
      'Portfolio site for Orji Michael, a UI/UX Designer with 3+ years of experience. Showcases projects, a full resume timeline, and a contact section.',
    url: 'https://orji-michael.vercel.app/',
  },
  {
    title: 'Royal Kiana',
    category: 'frontend',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    description:
      'An elegant beauty and lifestyle brand website. Features product showcases, animated page transitions, a booking section, and a luxurious visual identity.',
    url: 'https://royal-kiana.vercel.app/',
  },
  {
    title: 'Clothes Store',
    category: 'frontend',
    tech: ['React', 'Tailwind CSS', 'Cart Logic'],
    description:
      'A modern fashion e-commerce store with product filtering by category, size, and price. Includes a fully functional cart and smooth checkout experience.',
    url: 'https://clothes-stores-eta.vercel.app/',
  },
  {
    title: 'Electronic Store',
    category: 'frontend',
    tech: ['React', 'Tailwind CSS', 'Cart Logic'],
    description:
      'A full-featured electronics e-commerce store with product search, category filters, detailed product pages, and a smooth cart and checkout flow.',
    url: 'https://electronic-store-omega.vercel.app/',
  },
  {
    title: 'Ebenezer Shoes',
    category: 'frontend',
    tech: ['React', 'Tailwind CSS'],
    description:
      'E-commerce site for Ebenezer Shoes — a Nigerian handmade leather brand. Browse premium leather shoes, bags, accessories, and enroll in shoemaking training.',
    url: 'https://shoes-making.vercel.app/',
  },
  {
    title: 'Netflix Clone',
    category: 'frontend',
    tech: ['React', 'TMDB API', 'Tailwind CSS'],
    description:
      'A pixel-perfect Netflix UI clone powered by the TMDB API. Browse trending movies and TV shows, watch trailers, and explore curated category rows.',
    url: 'https://netflic-clone-umber.vercel.app/',
  },
  {
    title: 'CGPA Calculator',
    category: 'frontend',
    tech: ['React', 'JavaScript'],
    description:
      'A smart academic calculator for Nigerian university students. Add courses, assign credit units and letter grades, and instantly compute your semester GPA and cumulative CGPA.',
    url: 'https://cgpa-calc-two.vercel.app/',
  },
  {
    title: 'Secure Key',
    category: 'frontend',
    tech: ['React', 'Crypto API'],
    description:
      "A secure password and API key generator using the browser's Crypto API. Configure length and character sets, then copy strong random credentials instantly.",
    url: 'https://secure-key-6dt1.vercel.app/',
  },
  {
    title: 'Weather Platform',
    category: 'frontend',
    tech: ['React', 'OpenWeather API'],
    description:
      'A real-time weather dashboard. Search any city for live conditions, hourly breakdowns, and a 7-day forecast in a clean data-rich interface.',
    url: 'https://weather-platform-ochre.vercel.app/',
  },
];

const INITIAL_VISIBLE = 4;

function proxyUrl(url) {
  return `https://late-snow-8d7f.israelloko65.workers.dev/?url=${encodeURIComponent(url)}`;
}

function getTechList(tech) {
  if (Array.isArray(tech)) return tech;
  return String(tech)
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}

function getGitHubRepoPath(repoUrl) {
  if (!repoUrl) return null;
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/?#]+)/i);
  return match ? match[1].replace(/\.git$/, '') : null;
}

function GitHubRepoPreview({ project }) {
  const repoPath = getGitHubRepoPath(project.repoUrl);
  const ogImageUrl = repoPath
    ? `https://opengraph.githubassets.com/1/${repoPath}`
    : null;

  return (
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group absolute inset-0 bg-[#f8f7f4] flex flex-col items-center justify-center p-4 sm:p-6"
    >
      {ogImageUrl && (
        <div className="w-full h-full flex items-center justify-center overflow-hidden border border-gray-200 bg-white shadow-sm">
          <img
            src={ogImageUrl}
            alt={`${project.title} GitHub repository`}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}
    </a>
  );
}

function ProjectPreview({ project }) {
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef(null);

  const isGitHubOnly = !project.url && Boolean(project.repoUrl);

  useEffect(() => {
    if (isGitHubOnly) return;
    setLoaded(false);
    timerRef.current = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(timerRef.current);
  }, [project.url, isGitHubOnly]);

  if (isGitHubOnly) {
    return <GitHubRepoPreview project={project} />;
  }

  return (
    <div className="absolute inset-0">
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gray-50">
          <Loader2 className="text-gray-400 w-8 h-8 animate-spin" />
          <span className="text-xs text-gray-400 font-medium">
            Loading preview...
          </span>
        </div>
      )}
      <iframe
        src={project.directPreview ? project.url : proxyUrl(project.url)}
        title={project.title}
        loading="eager"
        sandbox={
          project.directPreview
            ? undefined
            : 'allow-scripts allow-same-origin allow-forms allow-popups'
        }
        onLoad={() => {
          clearTimeout(timerRef.current);
          setLoaded(true);
        }}
        className="absolute inset-0 border-0"
        style={{
          width: '200%',
          height: '200%',
          transform: 'scale(0.5)',
          transformOrigin: 'top left',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: 'auto',
          willChange: 'opacity',
        }}
      />
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [isMobile, setIsMobile] = useState(false);
  const isEven = index % 2 === 0;
  const techList = getTechList(project.tech);
  const categoryLabel =
    CATEGORIES.find((c) => c.id === project.category)?.label || project.category;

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
        {techList.map((item) => (
          <span
            key={item}
            className="font-mono text-[11px] px-2.5 py-1 bg-surface border border-gray-200/80 text-gray-600"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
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
            <a
              href="/projects"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-mono text-ink hover:text-accent font-medium transition-colors border-b border-gray-300 hover:border-accent pb-0.5"
            >
              <span>View All {PROJECT_LIST.length}+ Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Category Selector: Backend upfront, followed by Frontend, Full Stack, Start up */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 p-1.5 bg-white border border-gray-200 w-fit"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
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
                <Icon className="w-3.5 h-3.5 relative z-10" />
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
                  : `Show All ${filteredProjects.length} ${
                      CATEGORIES.find((c) => c.id === activeCategory)?.label
                    } Projects`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
          <a
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-ink hover:bg-[#c8a845] text-white hover:text-ink font-mono text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Explore Full Catalog →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
