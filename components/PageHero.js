import React from 'react';
import { motion } from 'framer-motion';

export default function PageHero({ badge, title, accent, description, children }) {
  return (
    <section
      className="relative pt-28 sm:pt-32 pb-14 sm:pb-16 px-6 border-b border-zinc-200/80 overflow-hidden"
      style={{
        backgroundColor: '#f5f2ec',
        backgroundImage: `
          linear-gradient(to right, rgba(24, 24, 24, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(24, 24, 24, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
      }}
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/85 border border-zinc-200/80 shadow-xs text-xs font-mono text-zinc-600 mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8a845]" />
            <span>{badge}</span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="font-serif font-normal text-4xl sm:text-6xl md:text-7xl tracking-[-0.02em] text-[#181818] leading-[1.05]"
        >
          {title}
          {accent && (
            <>
              {' '}
              <span className="italic text-zinc-600">{accent}</span>
            </>
          )}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 text-sm sm:text-base text-zinc-600 font-sans max-w-2xl leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
