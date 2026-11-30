import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="education"
      ref={ref}
      className="py-16 sm:py-28 bg-[#f5f2ec] relative overflow-hidden border-t border-zinc-200/80"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 22, rotate: -2.5 }}
          animate={inView ? { opacity: 1, y: 0, rotate: -1.5 } : {}}
          whileHover={{ rotate: 0, scale: 1.01 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-[460px] select-none"
          style={{ filter: 'drop-shadow(0 14px 24px rgba(0, 0, 0, 0.10))' }}
        >
          {/* Top Masking Tape */}
          <div
            aria-hidden="true"
            className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-24 h-8 bg-[#e6c473]/75 backdrop-blur-[1px] rotate-[1deg] shadow-xs"
            style={{
              clipPath: 'polygon(2% 6%, 98% 2%, 96% 96%, 4% 94%)',
            }}
          />

          {/* Torn Ruled Notebook Paper Card */}
          <div
            className="relative px-6 sm:px-10 pt-8 sm:pt-10 pb-12 sm:pb-14"
            style={{
              backgroundColor: '#faf4e4',
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(24, 24, 24, 0.085) 27px, rgba(24, 24, 24, 0.085) 28px)',
              clipPath:
                'polygon(0% 0%, 100% 0%, 100% 72%, 97% 75%, 99% 79%, 96% 83%, 98% 88%, 95% 93%, 92% 96%, 85% 95%, 79% 98%, 72% 96%, 64% 99%, 56% 96%, 48% 98%, 40% 95%, 32% 98%, 24% 95%, 16% 97%, 9% 94%, 3% 96%, 0% 92%)',
            }}
          >
            {/* Header: EDUCATION + Hand-drawn Graduation Cap */}
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#181818] uppercase">
                Education
              </h2>
              <svg
                viewBox="0 0 40 32"
                className="w-9 h-7 text-[#181818] shrink-0 -rotate-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12 L20 4 L38 12 L20 20 Z" />
                <path d="M9 15.5 V23.5 C9 26 14 28 20 28 C26 28 31 26 31 23.5 V15.5" />
                <path d="M35 13.5 V22" />
                <circle cx="35" cy="23.5" r="1.5" fill="currentColor" />
              </svg>
            </div>

            {/* Education Entries */}
            <div className="space-y-6 font-script text-[#1f1f1f]">
              <div>
                <h3 className="font-sans font-bold text-lg sm:text-xl text-[#181818] tracking-tight">
                  University of the People
                </h3>
                <p className="text-xl sm:text-[22px] leading-snug text-zinc-800 mt-0.5">
                  B.S. in Computer Science (2nd Year)
                </p>
                <p className="text-lg sm:text-xl leading-snug text-zinc-600">
                  Algorithms, Data Structures, Databases &amp; Web Systems
                </p>
              </div>

              <div>
                <h3 className="font-sans font-bold text-lg sm:text-xl text-[#181818] tracking-tight">
                  Full-Stack &amp; AI Engineering
                </h3>
                <p className="text-xl sm:text-[22px] leading-snug text-zinc-800 mt-0.5">
                  Continuous Technical Specialization (2024–Present)
                </p>
                <p className="text-lg sm:text-xl leading-snug text-zinc-600">
                  React, Next.js, TypeScript, Python/Django &amp; Production AI
                </p>
              </div>
            </div>
          </div>

          {/* Cute Orange Heart Sticker Peeking at Bottom Edge */}
          <motion.div
            aria-hidden="true"
            whileHover={{ scale: 1.15, rotate: 8 }}
            className="absolute -bottom-3 left-16 sm:left-24 z-20 w-11 h-11 -rotate-12 cursor-pointer"
          >
            <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-sm">
              {/* White sticker border */}
              <path
                d="M24 43 C24 43 5 30 5 16.5 C5 10.2 10 5.5 16 5.5 C19.8 5.5 22.8 7.5 24 10 C25.2 7.5 28.2 5.5 32 5.5 C38 5.5 43 10.2 43 16.5 C43 30 24 43 24 43 Z"
                fill="#ffffff"
              />
              {/* Orange heart body */}
              <path
                d="M24 40 C24 40 8 28.5 8 16.8 C8 11.8 11.8 8 16.5 8 C19.8 8 22.5 9.8 24 12.2 C25.5 9.8 28.2 8 31.5 8 C36.2 8 40 11.8 40 16.8 C40 28.5 24 40 24 40 Z"
                fill="#e77d2c"
              />
              {/* Cute eyes */}
              <ellipse cx="19.5" cy="19.5" rx="2.6" ry="3.2" fill="#ffffff" />
              <ellipse cx="28.5" cy="19.5" rx="2.6" ry="3.2" fill="#ffffff" />
              <circle cx="20.2" cy="19.5" r="1.4" fill="#181818" />
              <circle cx="29.2" cy="19.5" r="1.4" fill="#181818" />
              {/* Tiny smile */}
              <path d="M22 25 Q24 27.2 26 25" fill="none" stroke="#181818" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
