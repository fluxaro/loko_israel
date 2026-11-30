import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import About from '../components/About';
import Education from '../components/Education';
import WhyTech from '../components/WhyTech';
import Footer from '../components/Footer';

const CERTIFICATIONS = [
  {
    title: 'Full-Stack Web Engineering',
    period: '2024–Present',
    description:
      'Hands-on architecture with React.js, Next.js, Django, Python, TypeScript, PostgreSQL, REST APIs, and automated CI/CD pipelines.',
  },
  {
    title: 'Frontend & UI Engineering',
    period: '2024',
    description:
      'Responsive component systems, Framer Motion micro-interactions, accessible design patterns, and sub-second Web Vitals.',
  },
  {
    title: 'AI Integration & Intelligent Systems',
    period: '2025–Present',
    description:
      'Production AI workflows, streaming LLM agents (OpenAI, Gemini APIs), structured outputs, and automated developer tooling.',
  },
];

const MILESTONES = [
  {
    year: '2024',
    title: 'The Ignition',
    desc: 'Deep dive into computer science fundamentals, algorithm design, and shipping production web platforms from scratch.',
  },
  {
    year: '2024',
    title: '40+ Projects Shipped',
    desc: 'Designed and deployed web applications spanning e-commerce, AI assistants, and financial dashboards.',
  },
  {
    year: '2025',
    title: 'AI & Systems Architecture',
    desc: 'Expanded into intelligent workflows, API orchestration, and high-performance server-side architectures.',
  },
  {
    year: 'Present',
    title: 'Open for High-Impact Roles',
    desc: 'Building production-grade systems, mentoring developers, and collaborating with teams globally.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>Journey &amp; About | Loko Israel — Software Engineer</title>
        <meta
          name="description"
          content="Explore the journey, philosophy, experience, and academic background of Loko Israel — Software Engineer."
        />
      </Head>

      <Navbar />

      <main className="bg-[#f5f2ec] min-h-screen text-[#181818]">
        <PageHero
          badge="Journey &amp; Background"
          title="Building systems"
          accent="that feel effortless."
          description="I am Loko Israel — a Software Engineer and Computer Science undergraduate dedicated to crafting scalable web applications, resilient backend infrastructure, and AI-powered platforms."
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 bg-[#181818] hover:bg-[#2c2c2c] text-white px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all group"
          >
            <span>Explore Work</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href="/resume.pdf"
            download="Loko_Israel_Resume.pdf"
            className="inline-flex items-center gap-1.5 bg-white/85 hover:bg-white border border-zinc-200/90 text-zinc-800 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all"
          >
            <span>Resume (PDF)</span>
          </a>
        </PageHero>

        {/* Notebook Scrapbook About Section */}
        <About />

        {/* Philosophy & Career Milestones */}
        <section className="py-20 bg-white border-t border-zinc-200/80">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-2">
                  Philosophy &amp; Mindset
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#181818] mb-5">
                  Turning complex challenges into resilient software.
                </h2>

                <div className="space-y-4 text-zinc-600 text-sm sm:text-base leading-relaxed font-sans">
                  <p>
                    With over 2 years of hands-on software engineering experience, I specialize in designing, deploying, and maintaining production web systems using React.js, Next.js, TypeScript, Python/Django, Go, and PostgreSQL.
                  </p>
                  <p>
                    I approach engineering with a focus on velocity, clean architecture, and end-user empathy — shipping software that solves real problems without unnecessary friction.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  <div className="p-5 border border-zinc-200/80 bg-[#faf8f4] rounded-2xl">
                    <CheckCircle2 className="w-5 h-5 text-[#c8a845] mb-2" />
                    <h3 className="font-semibold text-[#181818] text-sm mb-1">Engineered to Ship</h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Prioritizing reliable, deployed software with clean architecture over unreleased prototypes.
                    </p>
                  </div>
                  <div className="p-5 border border-zinc-200/80 bg-[#faf8f4] rounded-2xl">
                    <CheckCircle2 className="w-5 h-5 text-[#c8a845] mb-2" />
                    <h3 className="font-semibold text-[#181818] text-sm mb-1">Systems-First Thinking</h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Understanding data flow, caching, latency, and database modeling from end to end.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f4] p-7 sm:p-8 border border-zinc-200/80 rounded-2xl">
                <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-2">
                  Career Milestones
                </span>
                <h3 className="font-serif text-2xl text-[#181818] mb-6">Key Trajectory</h3>

                <div className="space-y-5">
                  {MILESTONES.map((m, idx) => (
                    <div key={idx} className="flex gap-3.5 items-start">
                      <span className="font-mono text-xs font-medium px-2.5 py-1 bg-white border border-zinc-200 text-[#181818] rounded-full shrink-0">
                        {m.year}
                      </span>
                      <div>
                        <h4 className="font-semibold text-[#181818] text-sm">{m.title}</h4>
                        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Torn-Notebook Education Card */}
        <Education />

        {/* Certifications */}
        <section className="py-20 bg-white border-t border-zinc-200/80">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-2">
                Technical Rigor
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#181818]">
                Continuous Growth &amp; Specializations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="p-7 border border-zinc-200/80 bg-[#faf8f4] rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Award className="w-5 h-5 text-[#c8a845]" />
                      <span className="font-mono text-xs text-zinc-500 border border-zinc-200 px-2.5 py-0.5 rounded-full bg-white">
                        {cert.period}
                      </span>
                    </div>
                    <h3 className="font-semibold text-base text-[#181818] mb-2">{cert.title}</h3>
                    <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WhyTech />
      </main>

      <Footer />
    </>
  );
}
