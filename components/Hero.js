import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import StippledHeadCanvas from './StippledHeadCanvas';

const TECH_ICONS = [
  {
    name: 'Kubernetes',
    left: '8%',
    top: '18%',
    rotate: -14,
    delay: 0,
    bg: 'bg-[#326CE5]',
    render: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-7 sm:h-7 text-white" fill="none">
        <path
          d="M16 3.5L26.8 9.75V22.25L16 28.5L5.2 22.25V9.75L16 3.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="16" r="3.4" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M16 6.5V12.6M16 19.4V25.5M7.8 11.2L13 14.3M19 17.7L24.2 20.8M24.2 11.2L19 14.3M13 17.7L7.8 20.8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    left: '21%',
    top: '4%',
    rotate: -8,
    delay: 0.4,
    bg: 'bg-white border border-zinc-200/80',
    render: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-7 sm:h-7" fill="none">
        <path
          d="M15.9 4C11.7 4 12 5.8 12 5.8V8.4H16.1V9.3H10.2C10.2 9.3 7.5 9 7.5 13.3C7.5 17.6 9.8 17.4 9.8 17.4H11.4V15.3C11.4 15.3 11.3 13 13.7 13H18.1C18.1 13 20.3 13 20.3 10.9V6.5C20.3 6.5 20.6 4 15.9 4ZM13.7 5.6C14.2 5.6 14.6 6 14.6 6.5C14.6 7 14.2 7.4 13.7 7.4C13.2 7.4 12.8 7 12.8 6.5C12.8 6 13.2 5.6 13.7 5.6Z"
          fill="#3776AB"
        />
        <path
          d="M16.1 28C20.3 28 20 26.2 20 26.2V23.6H15.9V22.7H21.8C21.8 22.7 24.5 23 24.5 18.7C24.5 14.4 22.2 14.6 22.2 14.6H20.6V16.7C20.6 16.7 20.7 19 18.3 19H13.9C13.9 19 11.7 19 11.7 21.1V25.5C11.7 25.5 11.4 28 16.1 28ZM18.3 26.4C17.8 26.4 17.4 26 17.4 25.5C17.4 25 17.8 24.6 18.3 24.6C18.8 24.6 19.2 25 19.2 25.5C19.2 26 18.8 26.4 18.3 26.4Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    left: '35%',
    top: '12%',
    rotate: -5,
    delay: 0.8,
    bg: 'bg-[#F7DF1E]',
    render: () => (
      <span className="font-display font-black text-sm sm:text-lg tracking-tighter text-[#181818] select-none translate-y-0.5 translate-x-0.5">
        JS
      </span>
    ),
  },
  {
    name: 'React',
    left: '50%',
    top: '3%',
    rotate: 3,
    delay: 0.2,
    bg: 'bg-white border border-zinc-200/80',
    render: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-7 sm:h-7" fill="none">
        <circle cx="16" cy="16" r="2.2" fill="#087EA4" />
        <ellipse cx="16" cy="16" rx="11" ry="4.2" stroke="#087EA4" strokeWidth="1.6" />
        <ellipse
          cx="16"
          cy="16"
          rx="11"
          ry="4.2"
          transform="rotate(60 16 16)"
          stroke="#087EA4"
          strokeWidth="1.6"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="11"
          ry="4.2"
          transform="rotate(120 16 16)"
          stroke="#087EA4"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    name: 'Go',
    left: '65%',
    top: '12%',
    rotate: 7,
    delay: 0.6,
    bg: 'bg-[#00ADD8]',
    render: () => (
      <span className="font-display font-black italic text-sm sm:text-lg tracking-tight text-white select-none">
        GO
      </span>
    ),
  },
  {
    name: 'Docker',
    left: '79%',
    top: '4%',
    rotate: -6,
    delay: 1.0,
    bg: 'bg-[#2496ED]',
    render: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-7 sm:h-7 text-white" fill="currentColor">
        <path d="M18.2 12.2h2.4v2.3h-2.4v-2.3zm-3 0h2.4v2.3h-2.4v-2.3zm-3 0h2.4v2.3h-2.4v-2.3zm-3 0h2.4v2.3H9.2v-2.3zm3-2.8h2.4v2.3h-2.4V9.4zm3 0h2.4v2.3h-2.4V9.4zm3 0h2.4v2.3h-2.4V9.4zm-3-2.8h2.4v2.3h-2.4V6.6zM26.8 14.5c-.6-.4-1.9-.5-2.9-.3-.2-1.1-.8-2-1.7-2.6l-.6-.4-.4.6c-.5.8-.7 1.9-.5 2.8.1.4.3.9.6 1.2-.5.3-1.2.4-1.8.4H5.3l-.1.7c-.2 1.8.2 3.7 1.2 5.2 1.1 1.6 2.9 2.5 5.4 2.5 5.2 0 9.1-2.4 10.9-6.8.7 0 2.3.1 3.1-1.4.1-.1.3-.5.4-.8l.6-1.1z" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    left: '91%',
    top: '18%',
    rotate: 12,
    delay: 0.3,
    bg: 'bg-white border border-zinc-200/80',
    render: () => (
      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-[#3178C6] flex items-end justify-end p-1">
        <span className="font-display font-bold text-[10px] sm:text-xs leading-none text-white select-none">
          TS
        </span>
      </div>
    ),
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] bg-[#f5f2ec] text-[#181818] flex flex-col items-center justify-start overflow-hidden pt-24 sm:pt-28 pb-6 px-4 sm:px-6">
      {/* Subtle warm radial glow behind the portrait */}
      <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[420px] bg-white/50 rounded-full blur-3xl pointer-events-none" />

      {/* Top Editorial Header */}
      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-serif font-normal text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] text-[#181818] leading-[1.02]"
        >
          Loko Israel,
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-600 font-sans max-w-md leading-relaxed"
        >
          Full-Stack Software Developer crafting production web apps, AI platforms &amp; scalable backends.
        </motion.p>

        {/* Clean CTA Pill Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 bg-[#181818] hover:bg-[#2c2c2c] text-white px-5 py-2 rounded-full text-xs sm:text-sm font-medium shadow-sm transition-all duration-200 group"
          >
            <span>Explore Work</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="/resume.pdf"
            download="Loko_Israel_Resume.pdf"
            className="inline-flex items-center gap-1.5 bg-white/85 hover:bg-white border border-zinc-200/90 text-zinc-800 px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-200"
          >
            <FileText className="w-3.5 h-3.5 text-[#c8a845]" />
            <span>Resume</span>
          </a>
        </motion.div>
      </div>

      {/* Centerpiece: Interactive Dotted Head + Floating Tech Icons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.22 }}
        className="relative w-full max-w-[500px] sm:max-w-[620px] md:max-w-[700px] h-[340px] sm:h-[450px] md:h-[520px] mx-auto mt-8 sm:mt-12"
      >
        {/* Interactive Particle Canvas */}
        <StippledHeadCanvas />

        {/* Floating Tech App Icons Arc */}
        <div className="absolute inset-0 pointer-events-none">
          {TECH_ICONS.map((item) => (
            <motion.div
              key={item.name}
              title={item.name}
              style={{ left: item.left, top: item.top }}
              initial={{ opacity: 0, y: 18, x: '-50%', rotate: item.rotate }}
              animate={{
                opacity: 1,
                y: [0, -6, 0],
                x: '-50%',
                rotate: item.rotate,
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.3 + item.delay * 0.15 },
                y: {
                  duration: 3.8 + item.delay * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: item.delay,
                },
              }}
              whileHover={{ scale: 1.12, y: -6, transition: { duration: 0.2 } }}
              className={`pointer-events-auto absolute w-9 h-9 sm:w-12 sm:h-12 md:w-[54px] md:h-[54px] rounded-xl sm:rounded-2xl ${item.bg} shadow-[0_10px_24px_rgba(0,0,0,0.12)] flex items-center justify-center cursor-pointer transition-shadow hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)]`}
            >
              {item.render()}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
