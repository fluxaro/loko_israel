import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, GitBranch, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import ProjectPreview from '../components/ProjectPreview';
import {
  PROJECT_CATEGORIES,
  PROJECT_LIST,
  getCategoryLabel,
} from '../utils/projectsData';

const FILTER_OPTIONS = [{ id: 'all', label: 'All' }, ...PROJECT_CATEGORIES];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECT_LIST.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <Head>
        <title>Projects &amp; Work | Loko Israel — Software Engineer</title>
        <meta
          name="description"
          content="Explore backend systems, full-stack applications, frontend experiences, and startups built by Loko Israel."
        />
      </Head>

      <Navbar />

      <main className="bg-[#f5f2ec] min-h-screen text-[#181818]">
        <PageHero
          badge={`Production Showcase · ${PROJECT_LIST.length} Shipped Projects`}
          title="Featured Work &"
          accent="Systems"
          description="A curated catalog of backend gateways, developer platforms, full-stack applications, frontend interfaces, and ventures."
        />

        {/* Filter and Search Bar */}
        <section className="max-w-7xl mx-auto px-6 pt-10 mb-12">
          <div className="p-4 sm:p-6 bg-white border border-zinc-200/90 rounded-2xl shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {FILTER_OPTIONS.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-ink text-white shadow-sm'
                      : 'bg-[#f5f2ec] text-zinc-600 hover:text-ink hover:bg-zinc-200/80'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f5f2ec] border border-zinc-200/80 rounded-full pl-10 pr-4 py-2 text-xs sm:text-sm text-ink placeholder-zinc-400 focus:outline-none focus:border-[#c8a845] focus:bg-white transition-all font-sans"
              />
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="max-w-7xl mx-auto px-6 pb-24">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 bg-white border border-zinc-200 rounded-2xl p-8">
              <p className="font-serif italic text-2xl text-zinc-700 mb-2">
                No projects found matching your criteria.
              </p>
              <p className="text-zinc-500 text-sm mb-6">
                Try clearing your search query or selecting a different category.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="bg-ink text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-all"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={`${project.category}-${project.title}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
                  className="bg-white border border-zinc-200/90 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Preview */}
                    <div className="relative h-52 bg-zinc-100 border-b border-zinc-200 overflow-hidden">
                      <ProjectPreview project={project} compact />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono font-medium text-zinc-700 shadow-sm pointer-events-none">
                        {getCategoryLabel(project.category)}
                      </div>
                      {project.featured && (
                        <div className="absolute top-3 right-3 bg-[#c8a845] text-ink px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm pointer-events-none">
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3 className="font-serif italic text-2xl text-ink mb-2 group-hover:text-[#c8a845] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-zinc-500 text-sm leading-relaxed mb-4 font-sans line-clamp-3">
                        {project.description}
                      </p>

                      {project.highlight && (
                        <div className="text-xs font-mono text-zinc-600 bg-[#f5f2ec] p-2.5 rounded-lg mb-4 border border-zinc-200/60 flex items-start gap-2">
                          <span className="text-[#c8a845] font-bold">⚡</span>
                          <span>{project.highlight}</span>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 bg-zinc-100 text-zinc-600 rounded-md text-xs font-mono"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="px-6 py-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-[#c8a845] transition-colors"
                      >
                        <span>Launch Live Site</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-[#c8a845] transition-colors"
                      >
                        <GitBranch className="w-4 h-4" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.caseStudyUrl && (
                      <Link
                        href={project.caseStudyUrl}
                        className="text-xs font-mono text-zinc-500 hover:text-ink transition-colors"
                      >
                        Case Study →
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Flagship Case Study Spotlight */}
        <section className="py-20 bg-white border-t border-zinc-200/80">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs text-[#c8a845] uppercase tracking-widest block mb-2">
                Deep Dive Spotlight
              </span>
              <h2 className="font-serif italic text-4xl lg:text-5xl text-ink">
                Architecture in Action: Tachyon &amp; Deplogram
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 sm:p-10 bg-[#f5f2ec] border border-zinc-200 rounded-2xl">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-zinc-400 uppercase">
                    [ CASE STUDY 01 ]
                  </span>
                  <a
                    href="https://github.com/fluxaro/Tachyon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-[#c8a845] transition-colors"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="font-serif italic text-3xl text-ink mb-3">
                  Tachyon LLM Gateway
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6 font-sans">
                  Single-binary, self-hosted LLM/API gateway in Go engineered for
                  low-latency reliability—combining pre-first-byte provider
                  failover, atomic Redis rate &amp; budget limiting, inline
                  streaming PII redaction, and two-tier caching.
                </p>
                <div className="space-y-2 text-xs font-mono text-zinc-500 pt-4 border-t border-zinc-200">
                  <div>
                    <strong>STACK:</strong> Go · Redis · Prometheus ·
                    OpenTelemetry · Embedded Dashboard
                  </div>
                  <div>
                    <strong>FOCUS:</strong> Pre-first-byte failover &amp;
                    streaming PII protection.
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-10 bg-[#f5f2ec] border border-zinc-200 rounded-2xl">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-zinc-400 uppercase">
                    [ CASE STUDY 02 ]
                  </span>
                  <a
                    href="https://deplogram.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-[#c8a845] transition-colors"
                  >
                    Live Platform <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="font-serif italic text-3xl text-ink mb-3">
                  Deplogram Developer Cloud
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6 font-sans">
                  Lightweight PaaS for shipping production apps from GitHub with
                  automatic runtime detection, live build logs, HTTPS/TLS
                  routing, one-click rollbacks, CodePad, Storage, and Email APIs.
                </p>
                <div className="space-y-2 text-xs font-mono text-zinc-500 pt-4 border-t border-zinc-200">
                  <div>
                    <strong>STACK:</strong> Node.js · Python · Go · GitHub CI/CD
                    · TLS Routing
                  </div>
                  <div>
                    <strong>FOCUS:</strong> Commit-to-production deployment &amp;
                    unified developer workspace.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Collaboration Call to Action */}
        <section className="py-20 bg-ink text-white text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-serif italic text-4xl sm:text-5xl mb-6">
              Have a project or system you want to build?
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-8 font-sans">
              I am available for freelance contracts, full-time engineering roles,
              and technical collaborations.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#c8a845] hover:bg-[#b89738] text-[#1a1a1a] px-8 py-3.5 rounded-full font-semibold text-sm transition-all shadow-md"
              >
                <span>Let&apos;s Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/skills"
                className="inline-flex items-center gap-2 border border-zinc-700 hover:border-zinc-500 text-white px-8 py-3.5 rounded-full font-medium text-sm transition-all"
              >
                <span>Inspect Technical Stack</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
