export interface SocialLinks {
  github: string;
  githubUsername: string;
  leetcode: string;
  leetcodeUsername: string;
  linkedin: string;
  hackerrank: string;
}

export interface CurrentlyItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

export const siteConfig = {
  brandName: 'Harshit Singh',
  name: 'Harshit Singh',
  tagline: 'BCA Student · Full Stack Developer · Software Engineer',
  heroHeadline:
    "Hi, I'm Harshit. I build full-stack applications and AI-powered products.",
  heroDescription:
    "I'm a final-year BCA student and full-stack developer interested in building practical software products.",
  // TODO: Edit this availability label anytime (e.g., "Open to Summer 2027 SWE Internships")
  availabilityText: 'Available for internships & engineering roles',
  summary:
    "I'm a final-year BCA student and full-stack developer interested in building practical software products across backend architecture, database systems, real-time applications, and applied AI.",
  aboutStory: [
    "I'm Harshit Singh, a software engineer who cares about two things: software that's fast, and code that doesn't fall apart the moment someone else touches it.",
    "I'm a final-year BCA student at Geeta University (Panipat, Haryana) building full-stack web applications and AI-powered products.",
    'What started as curiosity about how backend systems handle concurrent requests turned into shipping multi-tenant PostgreSQL/Prisma services, real-time Socket.IO platforms, and MERN storefronts.',
  ],
  email: 'harshit971897@gmail.com',
  resumePdfPath: '/resume.pdf',
  avatar: {
    src: '/images/harshit.jpg',
    alt: 'Portrait of Harshit Singh',
    width: 400,
    height: 400,
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://harshit-singh.vercel.app',

  // Single place for all social URLs so links stay consistent across the site.
  // NOTE: Your GitHub profile README links to https://www.linkedin.com/in/harshit-singh-8b106b323/
  // while your requested LinkedIn URL is below. Update this one field whenever needed.
  socials: {
    github: 'https://github.com/harshitsingh2007',
    githubUsername: 'harshitsingh2007',
    leetcode: 'https://leetcode.com/u/harshit_singh2007/',
    leetcodeUsername: 'harshit_singh2007',
    linkedin: 'https://www.linkedin.com/in/harshit-singh-dev/',
    // TODO: Replace with your direct HackerRank profile URL
    hackerrank: 'https://www.hackerrank.com/',
  } satisfies SocialLinks,

  currentlyLearning: [
    {
      id: 'dsa-cpp',
      title: 'DSA & C++',
      detail:
        'Trees, graphs, dynamic programming, priority queues, and sharpening algorithmic problem solving.',
      tag: 'Core CS',
    },
    {
      id: 'system-design',
      title: 'System Design',
      detail:
        'Multi-tenant isolation, caching, database indexing, rate limiting, and scaling trade-offs.',
      tag: 'Architecture',
    },
    {
      id: 'backend-arch',
      title: 'Backend Development',
      detail:
        'Clean REST API design, JWT security, Socket.IO room isolation, PostgreSQL/Prisma, and MongoDB.',
      tag: 'Engineering',
    },
    {
      id: 'ai-apps',
      title: 'AI-Powered Applications',
      detail:
        'Per-tenant Scikit-Learn wait-time prediction pipelines, adaptive learning tools, and practical recommendations.',
      tag: 'Applied AI',
    },
  ] satisfies CurrentlyItem[],

  // Verified fallback stats from LeetCode profile harshit_singh2007 (live route handler refreshes via ISR)
  leetcodeFallback: {
    username: 'harshit_singh2007',
    totalSolved: 165,
    easySolved: 122,
    mediumSolved: 39,
    hardSolved: 4,
    totalSubmissions: 254,
    ranking: 1088762,
  },

  features: {
    // Fast, minimal session intro screen with Skip option (automatically bypassed under prefers-reduced-motion)
    bootIntroEnabled: true,
  },

  navLinks: [
    { label: 'Work', href: '#work', sectionId: 'work' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Skills', href: '#skills', sectionId: 'skills' },
    { label: 'Experience', href: '#experience', sectionId: 'experience' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ],
} as const;
