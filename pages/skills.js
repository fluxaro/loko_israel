import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Code2, Server, Database, Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Skills from '../components/Skills';
import Footer from '../components/Footer';

const SKILL_PILLARS = [
  {
    title: 'Frontend Architecture',
    icon: Code2,
    description: 'Engineering responsive, accessible, and high-performance user interfaces with modern React ecosystems.',
    technologies: [
      { name: 'React.js', level: 'Advanced', experience: '2+ yrs', highlight: 'Hooks, Custom Hooks, Performance tuning, Concurrent UI' },
      { name: 'Next.js', level: 'Advanced', experience: '2+ yrs', highlight: 'App & Pages Router, SSR/SSG, Middleware, Edge routing' },
      { name: 'TypeScript', level: 'Proficient', experience: '2+ yrs', highlight: 'Strict typing, Generics, API contract safety' },
      { name: 'Tailwind CSS', level: 'Expert', experience: '2+ yrs', highlight: 'Design systems, Responsive utility grids' },
      { name: 'Framer Motion & 3D', level: 'Advanced', experience: '2+ yrs', highlight: 'Layout animations, Canvas & Three.js WebGL' },
    ],
  },
  {
    title: 'Backend & System Design',
    icon: Server,
    description: 'Architecting scalable server architectures, resilient APIs, and data pipelines built for production workloads.',
    technologies: [
      { name: 'Python & Django', level: 'Advanced', experience: '2+ yrs', highlight: 'ORM optimization, DRF, Auth, Async pipelines' },
      { name: 'Go', level: 'Proficient', experience: '1+ yr', highlight: 'Concurrent microservices & low-latency APIs' },
      { name: 'Node.js & Express', level: 'Proficient', experience: '2+ yrs', highlight: 'REST endpoints, JWT auth, WebSockets' },
      { name: 'REST APIs & Security', level: 'Advanced', experience: '2+ yrs', highlight: 'OAuth2, Rate limiting, AES-256 encryption' },
    ],
  },
  {
    title: 'Databases & Caching',
    icon: Database,
    description: 'Relational data modeling, schema indexing, real-time synchronization, and sub-second caching.',
    technologies: [
      { name: 'PostgreSQL', level: 'Advanced', experience: '2+ yrs', highlight: 'Relational schemas, Indexing, Transactions' },
      { name: 'Supabase', level: 'Proficient', experience: '1+ yr', highlight: 'Postgres RLS, Realtime subscriptions, Auth' },
      { name: 'Redis', level: 'Proficient', experience: '1+ yr', highlight: 'Caching layers, Session stores, Queues' },
    ],
  },
  {
    title: 'AI & Cloud Tooling',
    icon: Sparkles,
    description: 'Augmenting software workflows with generative AI orchestration, containers, and automated CI/CD.',
    technologies: [
      { name: 'OpenAI / Gemini APIs', level: 'Advanced', experience: '1.5+ yrs', highlight: 'Streaming agents, Tool calling, RAG' },
      { name: 'Docker & Kubernetes', level: 'Proficient', experience: '1+ yr', highlight: 'Multi-stage containers, Scaling, Rollouts' },
      { name: 'Git, CI/CD & Vercel', level: 'Advanced', experience: '2+ yrs', highlight: 'GitHub Actions, Preview builds, Edge deploys' },
    ],
  },
];

export default function SkillsPage() {
  return (
    <>
      <Head>
        <title>Skills &amp; Technologies | Loko Israel — Software Engineer</title>
        <meta
          name="description"
          content="Explore the technical capabilities, frameworks, languages, and infrastructure tools used by Software Engineer Loko Israel."
        />
      </Head>

      <Navbar />

      <main className="bg-[#f5f2ec] min-h-screen text-[#181818]">
        <PageHero
          badge="Stack &amp; Tooling"
          title="Core"
          accent="Technologies"
          description="From responsive React & Next.js interfaces to Python/Django, Go, PostgreSQL, Docker, and Kubernetes — tools I use to ship reliable software."
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 bg-[#181818] hover:bg-[#2c2c2c] text-white px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all group"
          >
            <span>See Stack in Action</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </PageHero>

        {/* Interactive Retro Desktop Window */}
        <Skills />

        {/* Detailed Capability Matrix */}
        <section className="py-20 bg-white border-t border-zinc-200/80">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-2">
                Capability Breakdown
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#181818]">
                Depth across the stack
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-7 rounded-2xl border border-zinc-200/80 bg-[#faf8f4] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-white border border-zinc-200/80 flex items-center justify-center text-[#181818]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-serif text-2xl text-[#181818]">{pillar.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 mb-6 leading-relaxed">
                        {pillar.description}
                      </p>

                      <div className="space-y-3">
                        {pillar.technologies.map((tech) => (
                          <div
                            key={tech.name}
                            className="p-3.5 rounded-xl bg-white border border-zinc-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#c8a845] shrink-0" />
                                <span className="font-semibold text-sm text-[#181818]">{tech.name}</span>
                              </div>
                              <p className="text-xs text-zinc-500 mt-0.5 pl-5">{tech.highlight}</p>
                            </div>
                            <span className="font-mono text-[11px] text-zinc-500 bg-[#f5f2ec] px-2.5 py-0.5 rounded-full self-start sm:self-center shrink-0">
                              {tech.experience}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
