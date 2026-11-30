import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Sparkles, Code2, Layers, Cpu } from 'lucide-react';

const STICKER_BADGES = [
  {
    label: 'Full-Stack Systems',
    bg: '#e9c46a',
    text: '#181818',
    rotate: '-1.5deg',
    icon: Code2,
  },
  {
    label: 'AI & Automation',
    bg: '#2a9d8f',
    text: '#ffffff',
    rotate: '1.2deg',
    icon: Sparkles,
  },
  {
    label: 'Clean Architecture',
    bg: '#e76f51',
    text: '#ffffff',
    rotate: '-1deg',
    icon: Layers,
  },
  {
    label: 'UI & Performance',
    bg: '#264653',
    text: '#ffffff',
    rotate: '1.5deg',
    icon: Cpu,
  },
];

function PolaroidFrame({ caption, rotate, tapeLeft, tapeRight, children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ transform: `rotate(${rotate})` }}
      className="relative bg-white p-2 sm:p-3 pb-6 sm:pb-8 rounded-[3px] shadow-[0_12px_30px_rgba(0,0,0,0.09)] border border-zinc-200/70 w-[140px] sm:w-[185px] lg:w-[195px] shrink-0 select-none"
    >
      {/* Top-left washi tape */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-3 w-11 h-4 -rotate-[28deg] rounded-[1px] backdrop-blur-[1px] shadow-xs pointer-events-none"
        style={{ backgroundColor: tapeLeft }}
      />
      {/* Top-right washi tape */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 right-3 w-11 h-4 rotate-[26deg] rounded-[1px] backdrop-blur-[1px] shadow-xs pointer-events-none"
        style={{ backgroundColor: tapeRight }}
      />

      <div className="w-full aspect-[4/4.3] overflow-hidden bg-zinc-100 rounded-[2px]">
        {children}
      </div>

      <p className="font-script text-zinc-600 text-sm sm:text-base text-center mt-2 leading-none">
        {caption}
      </p>
    </motion.div>
  );
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 sm:py-28 overflow-hidden border-t border-zinc-200/80"
      style={{
        backgroundColor: '#faf8f4',
        backgroundImage:
          'repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(24, 24, 24, 0.065) 31px, rgba(24, 24, 24, 0.065) 32px)',
      }}
    >
      {/* Subtle top-left handwritten margin note */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="mb-8 sm:mb-4">
          <span className="font-script text-lg sm:text-xl text-zinc-500 inline-block -rotate-3">
            about me!
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8"
        >
          {/* Left Polaroid: Portrait (Desktop) */}
          <div className="hidden lg:block lg:order-1">
            <PolaroidFrame
              caption="loko"
              rotate="-4deg"
              tapeLeft="rgba(165, 180, 252, 0.55)"
              tapeRight="rgba(253, 230, 138, 0.6)"
            >
              <img
                src="/images/about-portrait.jpg"
                alt="Loko Israel portrait"
                className="w-full h-full object-cover"
              />
            </PolaroidFrame>
          </div>

          {/* Center Bio + Sticker Badges */}
          <div className="order-1 lg:order-2 max-w-xl text-center flex flex-col items-center">
            {/* Hand-drawn style "what's up" box */}
            <div className="inline-block px-5 py-1.5 mb-7 border-[1.5px] border-[#181818] rounded-[4px] bg-[#faf8f4] shadow-[2px_2px_0px_rgba(24,24,24,0.85)] -rotate-[0.6deg]">
              <span className="font-sans text-lg sm:text-xl font-medium tracking-tight text-[#181818]">
                what&apos;s up
              </span>
            </div>

            {/* Handwritten-style bio */}
            <p className="font-script text-2xl sm:text-[29px] text-[#222222] leading-[1.48] tracking-wide mb-9 px-2">
              I&apos;m a full-stack developer who gets a little too excited about turning
              complicated systems into simple, fast software. ✨ I care about clean
              architecture, the edge cases everyone forgets, and shipping products that
              genuinely make someone&apos;s day easier. 🚀
            </p>

            {/* Torn-tape Sticker Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 max-w-lg">
              {STICKER_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    style={{ transform: `rotate(${badge.rotate})` }}
                    className="inline-flex items-center gap-1.5 group transition-transform duration-200 hover:scale-105 hover:rotate-0"
                  >
                    <span
                      className="px-4 py-2 text-xs sm:text-sm font-sans font-semibold tracking-tight shadow-[0_3px_10px_rgba(0,0,0,0.08)]"
                      style={{
                        backgroundColor: badge.bg,
                        color: badge.text,
                        clipPath:
                          'polygon(2% 4%, 98% 1%, 99% 25%, 97% 50%, 99% 76%, 97% 97%, 3% 99%, 1% 74%, 3% 48%, 1% 22%)',
                      }}
                    >
                      {badge.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.08)]"
                      style={{
                        backgroundColor: badge.bg,
                        color: badge.text,
                        clipPath:
                          'polygon(4% 2%, 96% 4%, 98% 52%, 95% 97%, 5% 95%, 2% 48%)',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Side-by-Side Polaroid Pair */}
          <div className="order-2 flex lg:hidden items-center justify-center gap-4 sm:gap-8 mt-2">
            <PolaroidFrame
              caption="loko"
              rotate="-4deg"
              tapeLeft="rgba(165, 180, 252, 0.55)"
              tapeRight="rgba(253, 230, 138, 0.6)"
            >
              <img
                src="/images/about-portrait.jpg"
                alt="Loko Israel portrait"
                className="w-full h-full object-cover"
              />
            </PolaroidFrame>
            <PolaroidFrame
              caption="my workspace"
              rotate="4.5deg"
              tapeLeft="rgba(165, 180, 252, 0.55)"
              tapeRight="rgba(253, 230, 138, 0.6)"
            >
              <img
                src="/images/about-workspace.jpg"
                alt="Developer desk workspace"
                className="w-full h-full object-cover"
              />
            </PolaroidFrame>
          </div>

          {/* Right Polaroid: Workspace (Desktop) */}
          <div className="hidden lg:block lg:order-3">
            <PolaroidFrame
              caption="my workspace"
              rotate="4.5deg"
              tapeLeft="rgba(165, 180, 252, 0.55)"
              tapeRight="rgba(253, 230, 138, 0.6)"
            >
              <img
                src="/images/about-workspace.jpg"
                alt="Developer desk workspace"
                className="w-full h-full object-cover"
              />
            </PolaroidFrame>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
