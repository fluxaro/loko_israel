import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';

function BrandClusterIcon() {
  return (
    <svg viewBox="0 0 18 18" className="w-4 h-4 text-[#181818]" fill="currentColor" aria-hidden="true">
      <circle cx="9" cy="3.5" r="1.75" />
      <circle cx="9" cy="14.5" r="1.75" />
      <circle cx="3.5" cy="9" r="1.75" />
      <circle cx="14.5" cy="9" r="1.75" />
      <circle cx="9" cy="9" r="1.2" className="text-[#c8a845]" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const navLinks = [
    { name: 'Startups', href: '/startup' },
    { name: 'Work', href: '/projects' },
    { name: 'Journey', href: '/about' },
    { name: 'Skills', href: '/skills' },
    { name: 'Highlights', href: '/highlights' },
    { name: 'Why Tech?', href: '/why-tech' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 sm:pt-5 px-4 pointer-events-none flex flex-col items-center">
      {/* Desktop: Single Minimal Centered Pill */}
      <div className="pointer-events-auto hidden lg:flex items-center gap-1 bg-white/80 backdrop-blur-xl border border-zinc-200/80 pl-3 pr-1.5 py-1.5 rounded-full shadow-[0_2px_16px_rgba(0,0,0,0.05)]">
        {/* Minimal Brand Dot Cluster */}
        <Link
          href="/"
          aria-label="Home — Loko Israel"
          title="Loko Israel"
          className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-zinc-100 transition-colors mr-1"
        >
          <BrandClusterIcon />
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = router.pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-1 rounded-full text-[13px] font-sans transition-all duration-150 ${
                  isActive
                    ? 'bg-[#181818] text-white font-medium shadow-xs'
                    : 'text-zinc-600 hover:text-[#181818] hover:bg-zinc-100/80'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <span className="h-4 w-px bg-zinc-200 mx-1.5" aria-hidden="true" />

        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          <a
            href="/resume.pdf"
            download="Loko_Israel_Resume.pdf"
            className="px-3 py-1 rounded-full text-[13px] font-sans font-medium text-zinc-700 hover:text-[#181818] hover:bg-zinc-100/80 transition-colors"
          >
            Resume
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 bg-[#181818] hover:bg-[#2c2c2c] text-white px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 group"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#c8a845] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Mobile / Tablet: Compact Minimal Pill */}
      <div className="pointer-events-auto flex lg:hidden items-center justify-between w-full max-w-md bg-white/85 backdrop-blur-xl border border-zinc-200/80 pl-3 pr-1.5 py-1.5 rounded-full shadow-[0_2px_16px_rgba(0,0,0,0.05)]">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#181818]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandClusterIcon />
          <span>Loko Israel</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 bg-[#181818] text-white px-3 py-1 rounded-full text-xs font-medium"
          >
            <span>Let&apos;s talk</span>
          </Link>
          <button
            className="p-1.5 text-zinc-700 hover:text-[#181818] hover:bg-zinc-100 rounded-full transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mt-2.5 w-full max-w-md bg-white/95 backdrop-blur-xl border border-zinc-200/90 rounded-2xl shadow-xl p-4 pointer-events-auto"
          >
            <div className="flex flex-col space-y-1">
              <Link
                href="/"
                className={`text-sm py-2 px-3 rounded-xl transition-colors ${
                  router.pathname === '/'
                    ? 'bg-[#181818] text-white font-medium'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              {navLinks.map((link) => {
                const isActive = router.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm py-2 px-3 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#181818] text-white font-medium'
                        : 'text-zinc-700 hover:bg-zinc-100'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-2.5 mt-1.5 border-t border-zinc-100 flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="Loko_Israel_Resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 rounded-full border border-zinc-200 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors"
                >
                  Resume (PDF)
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2 rounded-full bg-[#181818] text-white text-xs font-medium"
                >
                  Let&apos;s talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
