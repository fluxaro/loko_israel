import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import WhyTech from '../components/WhyTech';

export default function WhyTechPage() {
  return (
    <>
      <Head>
        <title>Why I Chose Technology | Loko Israel</title>
        <meta
          name="description"
          content="A reflection on craft, curiosity, and the drive to build things that matter by Software Engineer Loko Israel."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />

      <main className="bg-[#f5f2ec] min-h-screen text-[#181818]">
        <PageHero
          badge="Essay &amp; Perspective"
          title="Why I Chose"
          accent="Technology"
          description="A reflection on craft, curiosity, and the drive to build software that solves real-world problems."
        />

        <WhyTech />
      </main>

      <Footer />
    </>
  );
}
