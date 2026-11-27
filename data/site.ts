export interface SocialLinks {
  github: string;
  githubUsername: string;
  leetcode: string;
  leetcodeUsername: string;
  linkedin: string;
  hackerrank: string;
  hackerBlocks: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
}

export interface CurrentlyItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

export const siteConfig = {
  brandName: 'harshit.dev',
  name: 'Harshit Singh',
  shortName: 'Harshit',
  roleSequence: ['BCA Student', 'Full Stack Developer', 'Software Engineer'] as const,
  tagline: 'BCA Student → Full Stack Developer → Software Engineer',
  heroHeadline: "Hi, I'm Harshit. I build full-stack apps and AI-powered products.",
  // TODO: Edit this live status badge copy anytime (e.g., "Open to Summer 2027 SWE Internships")
  availabilityText: 'Available for internships/opportunities',
  summary:
    'I build full-stack applications, explore AI-powered products, and enjoy solving hard problems. Currently focused on DSA & C++, System Design, Backend Architecture, and AI-powered applications.',
  aboutStory: [
    "I'm Harshit Singh, a BCA student at Geeta University (Panipat, Haryana) building full-stack web applications and AI-powered products. What started as curiosity about how the web works turned into shipping complete MERN, Next.js, and multi-tenant PostgreSQL/FastAPI systems—from authentication and REST APIs to real-time Socket.IO telemetry.",
    'Across internships at Geeta Technical Hub and Software Services and Solutions, plus national and internal hackathons, I focus on writing clean, modular code that performs well under real-world constraints. Right now, I am deepening my foundations in DSA with C++, System Design, Backend Architecture, and applied AI.',
  ],
  location: 'Panipat, Haryana / Delhi NCR, India',
  email: 'harshit971897@gmail.com',
  // TODO: Add your Cal.com, Calendly, or Google Calendar booking URL here
  bookingUrl: 'https://cal.com/todo-replace-with-your-booking-link',
  bookingLabel: 'Book a 30-min call',
  resumePdfPath: '/resume.pdf', // TODO: Replace public/resume.pdf with your final exported resume PDF
  avatar: {
    src: '/avatar-placeholder.svg', // TODO: Replace public/avatar-placeholder.svg with your real portrait photo (e.g. /images/harshit.jpg)
    alt: 'Portrait placeholder for Harshit Singh',
    width: 440,
    height: 520,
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
    // TODO: Verify preferred LinkedIn URL (/in/harshit-singh-dev/ vs /in/harshit-singh-8b106b323/)
    linkedin: 'https://www.linkedin.com/in/harshit-singh-dev/',
    // TODO: Replace with your direct HackerRank profile URL
    hackerrank: 'https://www.hackerrank.com/',
    // TODO: Replace with your Hacker Blocks profile URL
    hackerBlocks: 'https://hack.codingblocks.com/',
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
      title: 'Backend Architecture',
      detail:
        'Clean REST API design, JWT security, Socket.IO room isolation, Prisma/PostgreSQL, and MongoDB.',
      tag: 'Engineering',
    },
    {
      id: 'ai-apps',
      title: 'AI-Powered Applications',
      detail:
        'Per-tenant Scikit-Learn wait-time pipelines, contextual tutoring, and practical AI recommendations.',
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

  // Testimonials remain hidden in the UI while this array is empty.
  // TODO: Add real testimonials from internship mentors, teammates, or hackathon peers to reveal the section.
  testimonials: [] as Testimonial[],

  features: {
    // Set NEXT_PUBLIC_ENABLE_AI_CHAT=false in .env.local or toggle below to remove the "Ask AI about me" widget
    askAiEnabled: process.env.NEXT_PUBLIC_ENABLE_AI_CHAT !== 'false',
    // Plays once per browser session with an immediate Skip button (skipped automatically under prefers-reduced-motion)
    bootIntroEnabled: true,
  },

  navLinks: [
    { label: 'Work', href: '#work', sectionId: 'work' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Skills', href: '#skills', sectionId: 'skills' },
    { label: 'Experience', href: '#experience', sectionId: 'experience' },
    { label: 'Blog', href: '#blog', sectionId: 'blog' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ],
} as const;
