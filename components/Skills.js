import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TECHNOLOGIES = [
  // Frontend
  {
    name: 'React.js',
    category: 'Frontend',
    note: 'Component systems, hooks & high-throughput interactive UIs',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#e0f4fa] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <circle cx="16" cy="16" r="2.3" fill="#087EA4" />
          <ellipse cx="16" cy="16" rx="10.5" ry="4" stroke="#087EA4" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="10.5" ry="4" transform="rotate(60 16 16)" stroke="#087EA4" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="10.5" ry="4" transform="rotate(120 16 16)" stroke="#087EA4" strokeWidth="1.8" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    note: 'SSR, static generation & production full-stack React apps',
    render: () => (
      <div className="w-12 h-12 rounded-full bg-[#181818] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path d="M11.2 22V10.4l11.4 14.3" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 10.4v7.8" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    note: 'End-to-end type safety across UI state & API contracts',
    render: () => (
      <div className="w-12 h-12 rounded-lg bg-[#3178C6] border-2 border-[#2b2e26] flex items-end justify-end p-1.5 shadow-[2px_2px_0px_#2b2e26]">
        <span className="font-mono font-bold text-xs leading-none text-white">TS</span>
      </div>
    ),
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    note: 'Modern ES2024+, async workflows & canvas/WebGL animations',
    render: () => (
      <div className="w-12 h-12 rounded-lg bg-[#F7DF1E] border-2 border-[#2b2e26] flex items-end justify-end p-1.5 shadow-[2px_2px_0px_#2b2e26]">
        <span className="font-mono font-bold text-xs leading-none text-[#181818]">JS</span>
      </div>
    ),
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    note: 'Responsive design systems & rapid utility-first styling',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#e0f7fa] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="#06B6D4">
          <path d="M16 9c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1 .3 1.8 1 2.6 1.8 1.3 1.3 2.8 2.7 6 2.7 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1-.3-1.8-1-2.6-1.8C20.7 10.4 19.2 9 16 9zM9.1 17.5C5.4 17.5 3.1 19.3 2.2 23c1.4-1.8 3-2.5 4.8-2 1 .3 1.8 1 2.6 1.8 1.3 1.3 2.8 2.7 6 2.7 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1-.3-1.8-1-2.6-1.8-1.3-1.3-2.8-2.7-6-2.7z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Framer / 3D',
    category: 'Frontend',
    note: 'Framer Motion micro-interactions & Three.js WebGL scenes',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#f3e8ff] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#6b21a8]" fill="currentColor">
          <path d="M4 2h16v6h-8l8 8H4v-6h8L4 2zm0 14h8v6l-8-6z" />
        </svg>
      </div>
    ),
  },

  // Backend & AI
  {
    name: 'Python',
    category: 'Backend & AI',
    note: 'Backend services, automation pipelines & AI orchestration',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-white border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path
            d="M15.9 4C11.7 4 12 5.8 12 5.8V8.4H16.1V9.3H10.2C10.2 9.3 7.5 9 7.5 13.3C7.5 17.6 9.8 17.4 9.8 17.4H11.4V15.3C11.4 15.3 11.3 13 13.7 13H18.1C18.1 13 20.3 13 20.3 10.9V6.5C20.3 6.5 20.6 4 15.9 4Z"
            fill="#3776AB"
          />
          <path
            d="M16.1 28C20.3 28 20 26.2 20 26.2V23.6H15.9V22.7H21.8C21.8 22.7 24.5 23 24.5 18.7C24.5 14.4 22.2 14.6 22.2 14.6H20.6V16.7C20.6 16.7 20.7 19 18.3 19H13.9C13.9 19 11.7 19 11.7 21.1V25.5C11.7 25.5 11.4 28 16.1 28Z"
            fill="#FFD43B"
          />
        </svg>
      </div>
    ),
  },
  {
    name: 'Django',
    category: 'Backend & AI',
    note: 'Secure monoliths, ORM modeling & Django REST Framework APIs',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#092E20] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="#ffffff">
          <path d="M14.2 6.5h3.1v14.3c-1.6.3-2.8.4-4.1.4-3.8 0-5.8-1.7-5.8-5 0-3.2 2.1-5.2 5.3-5.2.5 0 .9 0 1.5.2V6.5zm0 7.2c-.4-.1-.8-.2-1.2-.2-1.8 0-2.8 1.1-2.8 3 0 1.9 1 2.9 2.8 2.9.4 0 .8 0 1.2-.1v-5.6zM22.8 11.2v7.2c0 2.5-.2 3.7-.7 4.7-.5 1-1.2 1.6-2.6 2.3l-2.9-1.4c1.4-.6 2.1-1.2 2.5-2 .4-.8.5-1.8.5-4.5v-6.3h3.2zm-3.2-4.7h3.2v3.2h-3.2V6.5z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Node.js',
    category: 'Backend & AI',
    note: 'Event-driven APIs, WebSockets & server-side tooling',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#eef7eb] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
          <path
            d="M16 3.5L26.8 9.75V22.25L16 28.5L5.2 22.25V9.75L16 3.5Z"
            fill="#539E43"
            stroke="#2b2e26"
            strokeWidth="1.4"
          />
          <text x="16" y="19" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="800" fontFamily="monospace">
            JS
          </text>
        </svg>
      </div>
    ),
  },
  {
    name: 'Go',
    category: 'Backend & AI',
    note: 'High-concurrency microservices & low-latency CLI/API tools',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#00ADD8] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 36 24" className="w-8 h-6" fill="#ffffff">
          <path d="M2.5 8.5h6.2c.3 0 .4.2.3.4l-.6 1.2c-.1.2-.4.4-.7.4H1.8c-.3 0-.4-.2-.3-.4l.7-1.2c.1-.2.2-.4.3-.4zm-1.2 3.2h6.8c.3 0 .4.2.3.4l-.5 1.2c-.1.2-.4.4-.7.4H.7c-.3 0-.4-.2-.3-.4l.6-1.2c.1-.2.2-.4.3-.4zm2.2 3.2h4.4c.3 0 .4.2.3.4l-.4 1.2c-.1.2-.4.4-.7.4H3.1c-.3 0-.4-.2-.3-.4l.4-1.2c.1-.2.2-.4.3-.4zM18.3 8.1c-2.6.7-4.4 1.2-6.9 1.8-.6.2-.7.2-1.1-.4-.5-.7-.9-1.1-1.6-1.4-2.2-1.1-4.3-.7-6.3.6-2.3 1.5-3.5 3.8-3.4 6.5.1 2.7 1.9 4.9 4.5 5.2 2.3.3 4.3-.5 5.8-2.3.3-.4.6-.8.9-1.3h-6.6c-.7 0-.9-.4-.7-1.1.4-1.1 1.3-2.9 1.7-3.8.1-.2.4-.5.8-.5h12.3c-.1.9-.1 1.8-.3 2.7-.4 2.4-1.3 4.6-2.8 6.5-2.4 3.2-5.6 5.2-9.6 5.7-3.3.4-6.4-.2-9-2.2-2.5-1.9-3.9-4.5-4.3-7.6-.5-3.7.7-7 2.9-9.8 2.4-3 5.6-4.9 9.4-5.6 3.2-.6 6.2-.2 8.9 1.7 1.8 1.2 3.1 2.9 3.9 4.9.2.3 0 .5-.5.7z" transform="translate(8 0) scale(0.72)" />
          <path d="M27.2 17.8c-3.1-.1-5.6-1-7.4-3.6-1.4-2-1.7-4.3-1.2-6.7.7-3.4 2.8-5.7 6.1-6.6 2.8-.8 5.5-.4 7.9 1.3 2 1.4 3.1 3.4 3.4 5.9.4 4.1-1.5 7.4-5.4 9-1.1.4-2.3.6-3.4.7zm3.4-8.8c0-.4 0-.7-.1-1.1-.4-1.9-2.2-3.2-4.1-2.8-2 .4-3.3 1.7-3.8 3.7-.3 1.3-.1 2.6.8 3.6 1 1.1 2.5 1.4 4 .9 2-.7 3.1-2.2 3.2-4.3z" transform="translate(6 2) scale(0.75)" />
        </svg>
      </div>
    ),
  },
  {
    name: 'PostgreSQL',
    category: 'Backend & AI',
    note: 'Relational schema design, indexing & query optimization',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#336791] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.8 11.8c.2-3.2-1.8-5.8-4.8-5.8-1.2 0-2 .4-2 .4s-.8-.4-2-.4c-3 0-5 2.6-4.8 5.8.2 3.2 1.6 6.4 3.4 7.8v5.2c0 1.2.9 2.2 2 2.2s2-1 2-2.2v-2.4c.5.1 1 .1 1.4 0v2.4c0 1.2.9 2.2 2 2.2s2-1 2-2.2v-5.2c1.8-1.4 3.2-4.6 3.4-7.8z" />
          <circle cx="13.2" cy="11.2" r="1" fill="currentColor" stroke="none" />
          <circle cx="18.8" cy="11.2" r="1" fill="currentColor" stroke="none" />
          <path d="M16 14v4.5" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Redis',
    category: 'Backend & AI',
    note: 'Sub-second caching, rate limiting & background job queues',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#d82c20] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
          <path d="M12 3L2 7.5 12 12l10-4.5L12 3zm0 11L2 9.5v3L12 17l10-4.5v-3L12 14zm0 4.5L2 14v3l10 4.5 10-4.5v-3l-10 4.5z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Supabase',
    category: 'Backend & AI',
    note: 'Postgres auth, row-level security & realtime subscriptions',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#1c1c1c] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#3ecf8e]" fill="currentColor">
          <path d="M13.3 21.3c-.5.6-1.5.3-1.5-.5v-7.5H5.6c-.9 0-1.4-1-.8-1.7L12.7 2.7c.5-.6 1.5-.3 1.5.5v7.5h6.2c.9 0 1.4 1 .8 1.7l-7.9 8.9z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'AI / LLMs',
    category: 'Backend & AI',
    note: 'Gemini & OpenAI streaming agents, RAG & structured outputs',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#fef3c7] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#b45309]" fill="currentColor">
          <path d="M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2zm6.5 13l1.1 3.4 3.4 1.1-3.4 1.1-1.1 3.4-1.1-3.4-3.4-1.1 3.4-1.1 1.1-3.4z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'REST APIs',
    category: 'Backend & AI',
    note: 'Clean resource design, JWT/OAuth2 & AES-256 data security',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#e8eaf6] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#283593]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 6L3 12l5 6" />
          <path d="M16 6l5 6-5 6" />
          <path d="M14 4l-4 16" />
        </svg>
      </div>
    ),
  },

  // Cloud & DevOps
  {
    name: 'Docker',
    category: 'Cloud & DevOps',
    note: 'Reproducible multi-stage containers & local dev parity',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#2496ED] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-white" fill="currentColor">
          <path d="M18.2 12.2h2.4v2.3h-2.4v-2.3zm-3 0h2.4v2.3h-2.4v-2.3zm-3 0h2.4v2.3h-2.4v-2.3zm-3 0h2.4v2.3H9.2v-2.3zm3-2.8h2.4v2.3h-2.4V9.4zm3 0h2.4v2.3h-2.4V9.4zm3 0h2.4v2.3h-2.4V9.4zm-3-2.8h2.4v2.3h-2.4V6.6zM26.8 14.5c-.6-.4-1.9-.5-2.9-.3-.2-1.1-.8-2-1.7-2.6l-.6-.4-.4.6c-.5.8-.7 1.9-.5 2.8.1.4.3.9.6 1.2-.5.3-1.2.4-1.8.4H5.3l-.1.7c-.2 1.8.2 3.7 1.2 5.2 1.1 1.6 2.9 2.5 5.4 2.5 5.2 0 9.1-2.4 10.9-6.8.7 0 2.3.1 3.1-1.4.1-.1.3-.5.4-.8l.6-1.1z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Kubernetes',
    category: 'Cloud & DevOps',
    note: 'Container orchestration, scaling & zero-downtime rollouts',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#326CE5] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 32 32" className="w-7 h-7 text-white" fill="none">
          <path d="M16 4L26 9.8v12.4L16 28 6 22.2V9.8L16 4z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </div>
    ),
  },
  {
    name: 'GitHub',
    category: 'Cloud & DevOps',
    note: 'Branch workflows, code reviews & automated GitHub Actions',
    render: () => (
      <div className="w-12 h-12 rounded-full bg-[#4b5c78] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 015 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0022 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'CI / CD',
    category: 'Cloud & DevOps',
    note: 'Automated test suites, build checks & continuous delivery',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#e76f51] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
        </svg>
      </div>
    ),
  },
  {
    name: 'Vercel',
    category: 'Cloud & DevOps',
    note: 'Edge deployments, preview environments & web analytics',
    render: () => (
      <div className="w-12 h-12 rounded-xl bg-[#181818] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
          <path d="M12 4L21 19H3L12 4z" />
        </svg>
      </div>
    ),
  },
];

function RetroFolderIcon({ label, href, download }) {
  return (
    <a
      href={href}
      download={download}
      className="flex flex-col items-center gap-1.5 group cursor-pointer select-none"
    >
      <svg viewBox="0 0 56 46" className="w-12 h-10 transition-transform duration-150 group-hover:-translate-y-1">
        <path
          d="M4 8 C4 5.5 6 4 8.5 4 L20 4 L24 9 L48 9 C50.5 9 52 10.5 52 13 L52 38 C52 40.5 50 42 47.5 42 L8.5 42 C6 42 4 40.5 4 38 Z"
          fill="#f4e285"
          stroke="#2b2e26"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M4 15 L52 15 L52 38 C52 40.5 50 42 47.5 42 L8.5 42 C6 42 4 40.5 4 38 Z" fill="#f9eb9f" stroke="#2b2e26" strokeWidth="2.2" />
        <rect x="12" y="21" width="14" height="5" rx="1" fill="#7aa6d6" stroke="#2b2e26" strokeWidth="1.4" />
      </svg>
      <span className="font-mono text-xs text-[#2b2e26] font-medium group-hover:underline">
        {label}
      </span>
    </a>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(TECHNOLOGIES[0]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const tabs = [
    { label: 'All', count: TECHNOLOGIES.length },
    { label: 'Frontend', count: TECHNOLOGIES.filter((t) => t.category === 'Frontend').length },
    { label: 'Backend & AI', count: TECHNOLOGIES.filter((t) => t.category === 'Backend & AI').length },
    { label: 'Cloud & DevOps', count: TECHNOLOGIES.filter((t) => t.category === 'Cloud & DevOps').length },
  ];

  const filtered =
    activeTab === 'All'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === activeTab);

  return (
    <section
      id="skills"
      className="w-full relative py-20 sm:py-28 border-t border-zinc-200/80 overflow-hidden"
      style={{
        backgroundColor: '#f5f2ec',
        backgroundImage: `
          linear-gradient(to right, rgba(24, 24, 24, 0.055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(24, 24, 24, 0.055) 1px, transparent 1px)
        `,
        backgroundSize: '28px 28px',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-6 lg:gap-10"
        >
          {/* Left Desktop Shortcuts */}
          <div className="hidden lg:flex flex-col items-center gap-8 shrink-0">
            <a href="#about" className="flex flex-col items-center gap-1.5 group">
              <div className="w-11 h-11 rounded-lg bg-[#575f38] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26] transition-transform duration-150 group-hover:-translate-y-1">
                <span className="font-mono font-bold text-xl text-[#faf6ee]">L</span>
              </div>
              <span className="font-mono text-xs text-[#2b2e26] font-medium group-hover:underline">
                profile
              </span>
            </a>
            <RetroFolderIcon label="works" href="#projects" />
          </div>

          {/* Center Retro Desktop Window */}
          <div className="w-full max-w-3xl rounded-xl border-2 border-[#2b2e26] bg-[#faf6ee] shadow-[6px_6px_0px_rgba(43,46,38,0.16)] overflow-hidden">
            {/* Olive Title Bar */}
            <div className="bg-[#575f38] px-4 py-2.5 border-b-2 border-[#2b2e26] flex items-center justify-between">
              <span className="font-mono text-xs sm:text-sm text-[#faf6ee] tracking-wide">
                C:\LOKO\core-technologies\{activeTab.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
              </span>
              <span
                aria-hidden="true"
                className="w-5 h-5 rounded-[4px] bg-[#eb6b6b] border-[1.5px] border-[#2b2e26] flex items-center justify-center text-white text-xs font-bold leading-none"
              >
                ×
              </span>
            </div>

            {/* Warm Peach Accent Bar */}
            <div className="mx-5 sm:mx-10 h-3.5 sm:h-4 bg-[#eeb06e]" />

            {/* Window Body */}
            <div className="px-5 sm:px-10 pt-5 pb-7">
              <div className="text-center mb-6">
                <h2 className="font-mono font-bold text-xl sm:text-2xl tracking-wider text-[#2b2e26] uppercase">
                  Core Technologies
                </h2>
                <p className="font-mono text-[11px] sm:text-xs text-zinc-500 mt-1">
                  Hover or tap any tool to inspect how I use it in production
                </p>

                {/* Filter Tabs */}
                <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-1.5">
                  {tabs.map((tab) => (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() => setActiveTab(tab.label)}
                      className={`px-3 py-1 rounded-md font-mono text-xs border transition-colors ${
                        activeTab === tab.label
                          ? 'bg-[#2b2e26] text-[#faf6ee] border-[#2b2e26]'
                          : 'bg-white/75 text-[#2b2e26] border-[#2b2e26]/30 hover:border-[#2b2e26]'
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Tech Icon Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-y-5 gap-x-3 justify-items-center">
                {filtered.map((tech) => {
                  const isSelected = selectedSkill?.name === tech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onMouseEnter={() => setSelectedSkill(tech)}
                      onClick={() => setSelectedSkill(tech)}
                      className={`flex flex-col items-center gap-1.5 p-2 rounded-lg transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#efe9da]/90' : 'hover:bg-[#efe9da]/50'
                      }`}
                    >
                      <div className="transition-transform duration-150 hover:-translate-y-1">
                        {tech.render()}
                      </div>
                      <span className="font-mono text-[11px] sm:text-xs text-[#2b2e26] text-center leading-tight">
                        {tech.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Retro Explorer Status Bar */}
            <div className="bg-[#efe9da] border-t-2 border-[#2b2e26] px-4 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] sm:text-xs font-mono text-[#2b2e26]">
              <div className="truncate">
                <strong className="font-bold">{selectedSkill?.name}:</strong>{' '}
                <span className="text-zinc-600">{selectedSkill?.note}</span>
              </div>
              <span className="shrink-0 text-zinc-500">
                {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          {/* Right Desktop Shortcuts */}
          <div className="hidden lg:flex flex-col items-center gap-8 shrink-0">
            <RetroFolderIcon label="contact" href="#contact" />
            <RetroFolderIcon label="resume" href="/resume.pdf" download="Loko_Israel_Resume.pdf" />
          </div>
        </motion.div>

        {/* Mobile / Tablet Desktop Shortcuts Row */}
        <div className="flex lg:hidden flex-wrap items-center justify-center gap-6 sm:gap-10 mt-8">
          <a href="#about" className="flex flex-col items-center gap-1.5 group">
            <div className="w-11 h-11 rounded-lg bg-[#575f38] border-2 border-[#2b2e26] flex items-center justify-center shadow-[2px_2px_0px_#2b2e26]">
              <span className="font-mono font-bold text-xl text-[#faf6ee]">L</span>
            </div>
            <span className="font-mono text-xs text-[#2b2e26] font-medium">profile</span>
          </a>
          <RetroFolderIcon label="works" href="#projects" />
          <RetroFolderIcon label="contact" href="#contact" />
          <RetroFolderIcon label="resume" href="/resume.pdf" download="Loko_Israel_Resume.pdf" />
        </div>
      </div>
    </section>
  );
}
