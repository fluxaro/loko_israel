export const PROJECT_CATEGORIES = [
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'full-stack', label: 'Full Stack' },
  { id: 'startup', label: 'Start up' },
];

export const PROJECT_LIST = [
  // Backend
  {
    title: 'Deplogram',
    category: 'backend',
    featured: true,
    tech: ['Node.js', 'Python', 'Go', 'GitHub CI/CD', 'HTTPS / TLS', 'Email API'],
    description:
      'A lightweight developer cloud and deployment platform for shipping production apps from GitHub. Automates runtime detection, build pipelines, TLS/HTTPS routing, encrypted secrets, one-click rollbacks, and live traffic/CPU metrics alongside CodePad, Storage, and Email APIs.',
    url: 'https://deplogram.app/',
    highlight: 'GitHub CI/CD, auto-TLS routing & unified developer APIs',
  },
  {
    title: 'Tachyon',
    category: 'backend',
    featured: true,
    tech: ['Go', 'Redis', 'Prometheus', 'OpenTelemetry', 'Authentication'],
    description:
      'A single-binary, self-hosted LLM/API gateway in Go with pre-first-byte failover, atomic Redis rate/budget limiting, inline streaming PII redaction, two-tier caching, and an embedded admin dashboard.',
    repoUrl: 'https://github.com/fluxaro/Tachyon',
    highlight: 'Pre-first-byte failover, Redis rate limiting & streaming PII redaction',
  },
  {
    title: 'Padly Desktop (Linux Receiver)',
    category: 'backend',
    featured: false,
    tech: ['Rust', 'Linux', 'Virtual Gamepad', 'Low-Latency'],
    description:
      'PC receiver for the Padly mobile gamepad application. Turns incoming phone input into virtual Xbox 360 / DualShock 4 gamepads, mouse, and keyboard events on Linux with low-latency local transport.',
    repoUrl: 'https://github.com/fluxaro/Padly_linux_recoever',
    highlight: 'Virtual Xbox 360 / DualShock 4 & HID input driver in Rust',
  },
  {
    title: 'FileVault',
    category: 'backend',
    featured: false,
    tech: ['Go', 'PostgreSQL', 'Docker', 'Authentication'],
    description:
      'A secure file storage backend in Go with PostgreSQL persistence, user authentication, containerized Docker setup, and cloud deployment support.',
    repoUrl: 'https://github.com/fluxaro/filevault',
    highlight: 'Authenticated Go storage API with PostgreSQL & Docker',
  },
  {
    title: 'System Design Roadmap',
    category: 'backend',
    featured: false,
    tech: ['System Design', 'Makefile', 'Runnable Labs', 'Case Studies'],
    description:
      'An open-source, hands-on roadmap to mastering system design. Every concept includes the failure mode, real-world case study, and a runnable lab.',
    repoUrl: 'https://github.com/fluxaro/system_design',
    highlight: 'Failure modes, real-world case studies & runnable Makefile labs',
  },

  // Start up
  {
    title: 'Ryport',
    category: 'startup',
    featured: true,
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Fintech Infrastructure'],
    description:
      'An African financial ecosystem making your business run smoothly. Built as Co-Founder & Lead Architect — live fintech product serving Nigerian businesses with payments, invoicing, and financial operations.',
    url: 'https://www.ryport.com.ng/',
    caseStudyUrl: '/startup',
    highlight: 'Co-Founder & Lead Architect — live Nigerian fintech platform',
  },

  // Full Stack
  {
    title: 'Apply Bureau',
    category: 'full-stack',
    featured: true,
    tech: ['Next.js', 'Node.js', 'MongoDB', 'JWT Auth'],
    description:
      'A modern job application platform connecting candidates with employers. Browse listings, track your applications, and manage your profile from a clean dashboard.',
    url: 'https://apply-bureau.vercel.app/',
    highlight: '500+ active users, streamlined application tracking',
  },
  {
    title: 'MedTrack',
    category: 'full-stack',
    featured: false,
    tech: ['React', 'Node.js', 'MongoDB'],
    description:
      'A medication management app to track prescriptions, set daily reminders, and log intake history with health analytics and adherence monitoring.',
    url: 'https://med-track-rho.vercel.app/',
    highlight: 'Adherence tracking and prescription schedule reminders',
  },
  {
    title: 'Wealthy Elephant',
    category: 'full-stack',
    featured: false,
    tech: ['React', 'Node.js', 'Tailwind CSS'],
    description:
      'A personal finance and investment tracking platform. Visualize portfolio performance, monitor expenses by category, and stay on top of financial goals.',
    url: 'https://wealthy-elephant-frontend.vercel.app/',
    highlight: 'Real-time financial analytics and budget pacing metrics',
  },
  {
    title: 'Spark AI Assistant',
    category: 'full-stack',
    featured: true,
    tech: ['React', 'OpenAI API', 'Stream Processing', 'Tailwind CSS'],
    description:
      'An AI-powered conversational assistant built on the OpenAI API. Supports multi-turn chat, code highlighting, and real-time streaming responses.',
    url: 'https://spark-ai-assistant.vercel.app/',
    highlight: 'Low-latency streaming responses and markdown parsing',
  },
  {
    title: 'Fuzzi',
    category: 'full-stack',
    featured: true,
    tech: ['React', 'TypeScript', 'Recharts'],
    description:
      'Fuzzy-logic scoring across fourteen web security dimensions — confidence-weighted risk you can explain, simulate, and monitor in real time.',
    url: 'https://fuzzi-ten.vercel.app/',
    highlight: '14-dimension security vector scoring & explainable risk simulator',
  },
  {
    title: 'Resume Builder',
    category: 'full-stack',
    featured: true,
    tech: ['React', 'Tailwind CSS', 'PDF Engine'],
    description:
      'Build and export professional resumes in minutes. Choose from multiple templates, fill in your details with a live preview, and download a polished PDF.',
    url: 'https://sieve-inky.vercel.app/',
    highlight: 'Instant PDF export & real-time client-side preview engine',
  },

  // Frontend
  {
    title: 'Latex — Fine Dining',
    category: 'frontend',
    featured: false,
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    description:
      'A premium restaurant website for Latex, a Nigerian fine-dining brand. Features a hero carousel, menu showcase, chef profiles, gallery, and a table reservation system.',
    url: 'https://latex-opal.vercel.app/',
    highlight: 'High-conversion booking system & visual culinary gallery',
  },
  {
    title: 'Orji Michael Portfolio',
    category: 'frontend',
    featured: false,
    tech: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    description:
      'Portfolio site for Orji Michael, a UI/UX Designer with 3+ years of experience. Showcases projects, a full resume timeline, and a contact section.',
    url: 'https://orji-michael.vercel.app/',
    highlight: 'Editorial design showcase and interactive resume timeline',
  },
  {
    title: 'Royal Kiana',
    category: 'frontend',
    featured: false,
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    description:
      'An elegant beauty and lifestyle brand website. Features product showcases, animated page transitions, a booking section, and a luxurious visual identity.',
    url: 'https://royal-kiana.vercel.app/',
    highlight: 'Fluid motion transitions & luxury aesthetics',
  },
  {
    title: 'Clothes Store',
    category: 'frontend',
    featured: false,
    tech: ['React', 'Tailwind CSS', 'Cart Logic'],
    description:
      'A modern fashion e-commerce store with product filtering by category, size, and price. Includes a fully functional cart and smooth checkout experience.',
    url: 'https://clothes-stores-eta.vercel.app/',
    highlight: 'Instant faceted search and persistent shopping cart',
  },
  {
    title: 'Electronic Store',
    category: 'frontend',
    featured: false,
    tech: ['React', 'Tailwind CSS', 'Cart Logic'],
    description:
      'A full-featured electronics e-commerce store with product search, category filters, detailed product pages, and a smooth cart and checkout flow.',
    url: 'https://electronic-store-omega.vercel.app/',
    highlight: 'Comprehensive hardware filtering and responsive checkout',
  },
  {
    title: 'Ebenezer Shoes',
    category: 'frontend',
    featured: false,
    tech: ['React', 'Tailwind CSS'],
    description:
      'E-commerce site for Ebenezer Shoes — a Nigerian handmade leather brand. Browse premium leather shoes, bags, accessories, and enroll in shoemaking training.',
    url: 'https://shoes-making.vercel.app/',
    highlight: 'Artisanal craft catalog and workshop enrollment',
  },
  {
    title: 'Netflix Clone',
    category: 'frontend',
    featured: false,
    tech: ['React', 'TMDB API', 'Tailwind CSS'],
    description:
      'A pixel-perfect Netflix UI clone powered by the TMDB API. Browse trending movies and TV shows, watch trailers, and explore curated category rows.',
    url: 'https://netflic-clone-umber.vercel.app/',
    highlight: 'Dynamic movie trailers & TMDB catalog integration',
  },
  {
    title: 'CGPA Calculator',
    category: 'frontend',
    featured: false,
    tech: ['React', 'JavaScript'],
    description:
      'A smart academic calculator for Nigerian university students. Add courses, assign credit units and letter grades, and instantly compute your semester GPA and cumulative CGPA.',
    url: 'https://cgpa-calc-two.vercel.app/',
    highlight: 'Instant multi-semester GPA & CGPA forecasting',
  },
  {
    title: 'Secure Key',
    category: 'frontend',
    featured: false,
    tech: ['React', 'Crypto API'],
    description:
      "A secure password and API key generator using the browser's Crypto API. Configure length and character sets, then copy strong random credentials instantly.",
    url: 'https://secure-key-6dt1.vercel.app/',
    highlight: 'Browser-native cryptographic randomness generation',
  },
  {
    title: 'Weather Platform',
    category: 'frontend',
    featured: false,
    tech: ['React', 'OpenWeather API'],
    description:
      'A real-time weather dashboard. Search any city for live conditions, hourly breakdowns, and a 7-day forecast in a clean data-rich interface.',
    url: 'https://weather-platform-ochre.vercel.app/',
    highlight: 'Accurate global weather telemetry and forecast charts',
  },
];

export function getCategoryLabel(categoryId) {
  return (
    PROJECT_CATEGORIES.find((c) => c.id === categoryId)?.label || categoryId
  );
}

export function getGitHubRepoPath(repoUrl) {
  if (!repoUrl) return null;
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/?#]+)/i);
  return match ? match[1].replace(/\.git$/, '') : null;
}

export function getPreviewImageUrl(project) {
  if (!project.url && project.repoUrl) {
    const repoPath = getGitHubRepoPath(project.repoUrl);
    return repoPath ? `https://opengraph.githubassets.com/1/${repoPath}` : null;
  }
  if (project.url) {
    return `https://image.thum.io/get/width/1200/crop/800/${project.url}`;
  }
  return null;
}
