export interface SkillGroupData {
  category: string;
  description: string;
  items: {
    name: string;
    level?: 'Core' | 'Intermediate' | 'Foundational';
  }[];
}

export interface TimelineEntry {
  date: string;
  title: string;
  kind: 'Project' | 'Milestone' | 'Internship' | 'Education';
  status?: 'In progress' | 'Shipped' | 'Achievement' | 'Flagship';
  detail: string;
  href?: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  period: string;
  score: string;
}

export interface AchievementBadge {
  title: string;
  issuer: string;
  metric: string;
  category: 'Hackathon' | 'Coding' | 'Competition' | 'GitHub';
  detail: string;
}

export const skillGroups: SkillGroupData[] = [
  {
    category: 'Languages',
    description: 'Daily drivers for problem solving and web development.',
    items: [
      { name: 'C++', level: 'Core' },
      { name: 'JavaScript', level: 'Core' },
      { name: 'TypeScript', level: 'Intermediate' },
      { name: 'C', level: 'Core' },
      { name: 'Python', level: 'Foundational' },
      { name: 'SQL', level: 'Intermediate' },
    ],
  },
  {
    category: 'Frontend',
    description: 'Accessible, fast interfaces with App Router and utility styling.',
    items: [
      { name: 'React', level: 'Core' },
      { name: 'Next.js', level: 'Intermediate' },
      { name: 'Tailwind CSS', level: 'Core' },
      { name: 'Vite', level: 'Intermediate' },
      { name: 'HTML5', level: 'Core' },
      { name: 'CSS3', level: 'Core' },
    ],
  },
  {
    category: 'Backend',
    description: 'REST APIs, authentication flows, and real-time servers.',
    items: [
      { name: 'Node.js', level: 'Core' },
      { name: 'Express.js', level: 'Core' },
      { name: 'Socket.IO', level: 'Intermediate' },
      { name: 'REST APIs', level: 'Core' },
      { name: 'JWT Auth', level: 'Core' },
      { name: 'FastAPI', level: 'Intermediate' },
    ],
  },
  {
    category: 'Databases & ML',
    description: 'Relational & document persistence, ORMs, media, and ML inference.',
    items: [
      { name: 'PostgreSQL', level: 'Intermediate' },
      { name: 'Prisma', level: 'Intermediate' },
      { name: 'MongoDB', level: 'Intermediate' },
      { name: 'Scikit-Learn', level: 'Intermediate' },
      { name: 'Cloudinary', level: 'Intermediate' },
      { name: 'Mongoose', level: 'Foundational' },
    ],
  },
  {
    category: 'Tools',
    description: 'Version control, API inspection, and shipping workflow.',
    items: [
      { name: 'Git', level: 'Intermediate' },
      { name: 'GitHub', level: 'Core' },
      { name: 'VS Code', level: 'Core' },
      { name: 'Postman', level: 'Core' },
      { name: 'Power BI', level: 'Foundational' },
      { name: 'MS Excel', level: 'Foundational' },
    ],
  },
  {
    category: 'Concepts',
    description: 'Computer science fundamentals driving reliable engineering.',
    items: [
      { name: 'DSA', level: 'Intermediate' },
      { name: 'OOPs', level: 'Core' },
      { name: 'System Design', level: 'Intermediate' },
      { name: 'Backend Architecture', level: 'Intermediate' },
      { name: 'Multi-Tenancy', level: 'Intermediate' },
      { name: 'Operating Systems', level: 'Foundational' },
    ],
  },
];

export const marqueeTechRows = {
  row1: [
    'C++',
    'TypeScript',
    'React 18',
    'Next.js',
    'Node.js',
    'Express.js',
    'Socket.IO',
    'PostgreSQL',
    'Prisma',
  ],
  row2: [
    'MongoDB',
    'Python',
    'FastAPI',
    'Scikit-Learn',
    'Tailwind CSS',
    'JWT Auth',
    'Cloudinary',
    'Git & GitHub',
    'Postman',
  ],
} as const;

// "Started" chronological timeline inspired by bugblazer.dev
export const startedTimeline: TimelineEntry[] = [
  {
    date: '2024',
    title: 'Started BCA at Geeta University',
    kind: 'Education',
    detail:
      'Began Bachelor of Computer Applications (CGPA: 8.05) and focused on C, C++, and core web fundamentals.',
  },
  {
    date: 'Jun 2025',
    title: 'Geeta Technical Hub — Intern',
    kind: 'Internship',
    detail:
      '8-week intensive full-stack internship building 3+ full-stack apps and 10+ REST APIs with React, Node.js, and MongoDB.',
  },
  {
    date: 'Jul 2025',
    title: 'CODE-CRAFTS',
    kind: 'Project',
    status: 'Shipped',
    detail:
      'Built a full-stack MERN marketplace supporting 50+ products, JWT auth, Cloudinary media, and AI recommendations.',
    href: '/work/code-crafts',
  },
  {
    date: 'Nov 2025',
    title: 'Top 15 — National Hackathon (GNDEC)',
    kind: 'Milestone',
    status: 'Achievement',
    detail:
      'Placed Top 15 at the national-level hackathon hosted at GNDEC, Ludhiana, Punjab.',
  },
  {
    date: 'Apr 2026',
    title: 'NEXTNOVA & Internal Hackathon Top 15',
    kind: 'Project',
    status: 'Shipped',
    detail:
      'Engineered an AI learning platform with Next.js & Socket.IO quiz battles and placed Top 15 in Geeta University Internal Hackathon.',
    href: '/work/nextnova',
  },
  {
    date: 'Jun 2026',
    title: 'Software Services and Solutions — Intern',
    kind: 'Internship',
    detail:
      'Shipped 3+ Next.js apps with SSR/SSG/App Router, reducing page load time by 35% and resolving 50+ issues.',
  },
  {
    date: 'Nov 2026',
    title: 'AI Queue System — Enterprise Clinical Platform',
    kind: 'Project',
    status: 'Flagship',
    detail:
      'Engineered a multi-tenant hospital queue & telemetry platform across React, Node/Socket.IO, PostgreSQL/Prisma, and FastAPI Scikit-Learn ML.',
    href: '/work/ai-queue-system',
  },
];

export const experiences: ExperienceEntry[] = [
  {
    company: 'Software Services and Solutions',
    role: 'Intern',
    location: 'Patna, Bihar',
    period: 'June 2026 – July 2026',
    highlights: [
      'Developed 3+ Next.js applications using SSR, SSG, and App Router, improving SEO and reducing page load time by 35%.',
      'Built 20+ reusable components, 15+ dynamic routes, and integrated 25+ secure REST APIs with JWT authentication.',
      'Optimized performance with lazy loading, code splitting, and image optimization.',
      'Refactored reusable modules, resolved 50+ issues, and collaborated using Git/GitHub.',
    ],
  },
  {
    company: 'Geeta Technical Hub',
    role: 'Intern',
    location: 'Panipat, Haryana',
    period: 'June 2025 – July 2025',
    highlights: [
      'Completed 8-week intensive training in Full Stack Web Development covering both frontend and backend technologies.',
      'Architected 3+ full-stack applications with HTML, CSS, JavaScript, React, Node.js, and MongoDB.',
      'Designed and engineered 10+ RESTful APIs for data handling and application functionality.',
      'Created user authentication systems (login/signup) with secure session handling and structured MongoDB CRUD collections.',
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: 'Geeta University',
    degree: 'Bachelor of Computer Applications (BCA)',
    location: 'Panipat, Haryana',
    period: '2024 – Present',
    score: 'CGPA: 8.05',
  },
  {
    institution: 'M.L. Govt Boys Sr Sec School',
    degree: 'Intermediate (Class XII)',
    location: 'Narela, Delhi',
    period: '2023 – 2024',
    score: '78.8%',
  },
];

export const achievements: AchievementBadge[] = [
  {
    title: 'Top 15 — National Hackathon',
    issuer: 'GNDEC, Ludhiana, Punjab',
    metric: 'Top 15',
    category: 'Hackathon',
    detail: 'Ranked among the Top 15 teams in a national-level engineering hackathon.',
  },
  {
    title: 'Top 15 — Internal Hackathon',
    issuer: 'Geeta University',
    metric: 'Top 15',
    category: 'Hackathon',
    detail:
      'Placed Top 15 building rapid web prototypes under hackathon sprint pressure.',
  },
  {
    title: '4★ HackerRank (C++)',
    issuer: 'HackerRank',
    metric: '4 Stars',
    category: 'Coding',
    detail:
      'Earned a 4-star C++ badge solving algorithmic and language fundamentals challenges.',
  },
  {
    title: '165+ LeetCode Problems Solved',
    issuer: 'LeetCode (harshit_singh2007)',
    metric: '165 Solved',
    category: 'Coding',
    detail:
      '149+ on resume, verified live at 165 problems solved (Easy, Medium, Hard) primarily in C++.',
  },
  {
    title: 'GitHub Achievements',
    issuer: 'GitHub',
    metric: 'Pull Shark · Quickdraw',
    category: 'GitHub',
    detail:
      'Recognized with Pull Shark and Quickdraw badges for open-source PRs and quick issue/PR triage.',
  },
  {
    title: 'Unstop Quiz Competitions',
    issuer: 'Unstop',
    metric: 'Top 4 & 30th Rank',
    category: 'Competition',
    detail:
      'Secured Top 4 in Unstop Quiz competition and 30th rank in National Science Day Quiz.',
  },
];

export const certifications: { title: string; issuerOrContext: string; date: string }[] =
  [
    {
      title: 'Internal Hackathon — Participant',
      issuerOrContext: 'Geeta University',
      date: 'April 2026',
    },
    {
      title: 'National Level Hackathon — Participant',
      issuerOrContext: 'GNDEC, Ludhiana',
      date: 'November 2025',
    },
    {
      title: 'Cybersecurity Fundamentals',
      issuerOrContext: 'Certification Course',
      date: 'March 2025',
    },
    {
      title: 'Introduction of Network Analysis',
      issuerOrContext: 'Security Blue Team',
      date: '2025',
    },
  ];
