import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found | Loko Israel</title>
        <meta
          name="description"
          content="The page you are looking for could not be found."
        />
      </Head>

      <Navbar />

      <main className="relative min-h-[calc(100vh-5rem)] bg-surface text-ink flex items-center justify-center overflow-hidden px-6 py-24">
        {/* Subtle vertical architectural grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 max-w-7xl mx-auto grid grid-cols-3"
        >
          <div className="border-r border-black/[0.04] h-full" />
          <div className="border-r border-black/[0.04] h-full" />
          <div className="h-full" />
        </div>

        {/* Giant background 404 watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="font-display font-medium text-[36vw] sm:text-[30vw] lg:text-[26rem] leading-none tracking-[-0.04em] text-black/[0.06]">
            404
          </span>
        </div>

        {/* Foreground centered content */}
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <h1 className="font-display font-light text-4xl sm:text-6xl lg:text-7xl tracking-tight text-ink mb-4">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 max-w-md mx-auto leading-relaxed mb-8">
            The page you are looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back on track.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-black hover:bg-accent text-white hover:text-ink px-7 py-3 text-sm font-medium transition-colors"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-ink/80 hover:bg-ink hover:text-white text-ink px-7 py-3 text-sm font-medium transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
