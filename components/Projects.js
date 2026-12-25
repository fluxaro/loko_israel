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
  Terminal,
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
    highlights: [
      'Automatic runtime detection, live build logs & one-click rollbacks',
      'Auto-provisioned HTTPS/TLS routing with request, latency & CPU metrics',
      'Built-in CodePad, encrypted .env secrets, Storage & transactional Email API',
    ],
  },
  {
    title: 'Tachyon',
    category: 'backend',
    previewMode: 'architecture',
    tech: ['Go', 'Redis', 'Prometheus', 'OpenTelemetry', 'Authentication', 'SQLite / DB'],
    description:
      'A single-binary, self-hosted LLM/API gateway in Go with pre-first-byte failover, atomic Redis rate/budget limiting, inline streaming PII redaction, two-tier caching, and an embedded admin dashboard.',
    repoUrl: 'https://github.com/fluxaro/Tachyon',
    endpoints: [
      'GATEWAY  /v1/chat/completions  (pre-first-byte failover)',
      'REDIS    /rate-limit           (atomic budget & quota)',
      'STREAM   /pii-redaction        (inline streaming filter)',
      'TELEMETRY /metrics             (Prometheus & OTel)',
    ],
    highlights: [
      'Single-binary Go gateway with pre-first-byte provider failover',
      'Atomic Redis rate/budget limiting & two-tier response caching',
      'Inline streaming PII redaction with embedded admin dashboard',
    ],
  },
  {
    title: 'Padly Desktop (Linux Receiver)',
    category: 'backend',
    previewMode: 'architecture',
    tech: ['Rust', 'Linux', 'Virtual Gamepad', 'Low-Latency', 'Open Source'],
    description:
      'PC receiver for the Padly mobile gamepad application. Turns incoming phone input into virtual Xbox 360 / DualShock 4 gamepads, mouse, and keyboard events on Linux with low-latency local transport.',
    repoUrl: 'https://github.com/fluxaro/Padly_linux_recoever',
    endpoints: [
      'INPUT    phone-stream    (low-latency local receiver)',
      'GAMEPAD  virtual-device  (Xbox 360 / DualShock 4)',
      'HID      system-events   (virtual mouse & keyboard)',
      'RUNTIME  linux-native    (Rust system daemon)',
    ],
    highlights: [
      'Emulates virtual Xbox 360 & DualShock 4 controllers on Linux',
      'Maps mobile touch & sensor input to mouse and keyboard events',
      'Written in Rust for native low-latency input processing',
    ],
  },
  {
    title: 'FileVault',
    category: 'backend',
    previewMode: 'architecture',
    tech: ['Go', 'PostgreSQL', 'Docker', 'Authentication', 'Cloud Deployment'],
    description:
      'A secure file storage backend in Go with PostgreSQL persistence, user authentication, containerized Docker setup, and cloud deployment support.',
    repoUrl: 'https://github.com/fluxaro/filevault',
    endpoints: [
      'AUTH     /auth/*      (user authentication & sessions)',
      'STORAGE  /files/*     (secure file upload & retrieval)',
      'DB       PostgreSQL   (metadata & access persistence)',
      'DEPLOY   Docker       (containerized cloud runtime)',
    ],
    highlights: [
      'Secure file storage backend engineered in Go',
      'PostgreSQL metadata persistence with authenticated access control',
      'Containerized with Docker for reliable cloud deployment',
    ],
  },
  {
    title: 'System Design Roadmap',
    category: 'backend',
    previewMode: 'architecture',
    tech: ['System Design', 'Makefile', 'Runnable Labs', 'Case Studies', 'Open Source'],
    description:
      'An open-source, hands-on roadmap to mastering system design. Every concept includes the failure mode, real-world case study, and a runnable lab.',
    repoUrl: 'https://github.com/fluxaro/system_design',
    endpoints: [
      'MODULE   failure-modes  (real-world failure analysis)',
      'LABS     make run-*     (reproducible hands-on labs)',
      'STUDIES  case-studies   (production architecture deep-dives)',
      'LICENSE  MIT            (open-source engineering roadmap)',
    ],
    highlights: [
      'Hands-on system design roadmap with runnable labs via Makefile',
      'Covers failure modes and real-world case studies per concept',
      'Open-source (MIT License) architecture & reliability guide',
    ],
  },

  // Start up
  {
    title: 'Ryport',
    category: 'startup',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Fintech Infrastructure'],
    description:
      'An African financial ecosystem making your business run smoothly. Built as Co-Founder & Lead Architect — live fintech product serving Nigerian businesses with payments, invoicing, and financial operations.',
    url: 'https://www.ryport.com.ng/',
    highlights: [
      'Live fintech platform serving Nigerian businesses',
      'End-to-end financial workflow & payment architecture',
    ],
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

function BackendArchitecturePreview({ project }) {
  const techList = getTechList(project.tech);
  return (
    <div className="absolute inset-0 bg-[#141414] text-zinc-100 p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #c8a845 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Top terminal bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#c8a845]" />
          <span className="ml-2 font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
            system://architecture
          </span>
        </div>
        <Terminal className="w-4 h-4 text-[#c8a845]" />
      </div>

      {/* Middle content: endpoints or highlights */}
      <div className="relative z-10 my-auto py-4 space-y-3">
        {project.endpoints && project.endpoints.length > 0 ? (
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Core Endpoints &amp; Modules
            </div>
            {project.endpoints.slice(0, 4).map((ep, i) => (
              <div
                key={i}
                className="font-mono text-xs bg-zinc-900/90 border border-zinc-800 rounded-md px-3 py-2 text-zinc-300 truncate"
              >
                <span className="text-[#c8a845] mr-2">&gt;</span>
                {ep}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              System Overview
            </div>
            <p className="font-mono text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-4">
              {project.description}
            </p>
          </div>
        )}
      </div>

      {/* Bottom stack strip */}
      <div className="relative z-10 flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800">
        {techList.map((item) => (
          <span
            key={item}
            className="font-mono text-[11px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[#c8a845]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectPreview({ project }) {
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef(null);

  const useArchitectureView =
    project.previewMode === 'architecture' || !project.url;

  useEffect(() => {
    if (useArchitectureView) return;
    setLoaded(false);
    timerRef.current = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(timerRef.current);
  }, [project.url, useArchitectureView]);

  if (useArchitectureView) {
    return <BackendArchitecturePreview project={project} />;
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
        <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-surface border border-gray-200 text-ink/80">
          {categoryLabel}
        </span>
        <span className="font-mono text-xs text-gray-400">{cardNumber}</span>
      </div>

      <h3 className="font-serif italic text-2xl lg:text-3xl text-ink mb-3 leading-tight">
        {project.title}
      </h3>

      <p className="text-gray-500 leading-relaxed mb-4 text-sm lg:text-base">
        {project.description}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <ul className="space-y-1.5 mb-5">
          {project.highlights.map((item, i) => (
            <li
              key={i}
              className="text-xs font-mono text-gray-600 flex items-start gap-2"
            >
              <span className="text-accent mt-0.5">▪</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-1.5 mb-6">
        {techList.map((item) => (
          <span
            key={item}
            className="font-mono text-[11px] px-2.5 py-1 rounded bg-gray-100 text-gray-600"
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
            className="text-gray-500 font-mono text-xs inline-flex items-center gap-1.5 hover:text-ink transition-colors w-fit"
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Source Code</span>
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
      className="relative overflow-hidden border border-gray-200 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
    >
      {isMobile ? (
        <div className="flex flex-col">
          <div
            className="relative w-full overflow-hidden border-b border-gray-200"
            style={{ height: 230 }}
          >
            <ProjectPreview project={project} />
          </div>
          {detailsContent}
        </div>
      ) : (
        <div className="flex" style={{ minHeight: 400 }}>
          <div
            className={`relative overflow-hidden w-[58%] flex-shrink-0 ${
              isEven
                ? 'order-1 border-r border-gray-200'
                : 'order-2 border-l border-gray-200'
            }`}
          >
            <ProjectPreview project={project} />
          </div>

          <div
            className={`relative overflow-hidden bg-white w-[42%] flex-shrink-0 ${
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
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 p-1.5 bg-white border border-gray-200 rounded-2xl w-fit shadow-sm"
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
                className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-gray-600 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectCategory"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-ink rounded-xl"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 text-[11px] px-1.5 py-0.5 rounded-full ${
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
            {visibleProjects.length === 0 ? (
              <div className="border border-dashed border-gray-300 bg-white rounded-xl p-10 sm:p-14 text-center">
                <div className="w-12 h-12 rounded-full bg-surface border border-gray-200 flex items-center justify-center mx-auto mb-4">
                  <Server className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-serif italic text-2xl text-ink mb-2">
                  Backend Systems &amp; APIs
                </h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  Backend projects are ready to be added here. Send over the
                  projects you&apos;d like to showcase and they&apos;ll appear
                  upfront in this section.
                </p>
              </div>
            ) : (
              visibleProjects.map((project, i) => (
                <ProjectCard
                  key={`${project.category}-${project.title}`}
                  project={project}
                  index={i}
                />
              ))
            )}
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
