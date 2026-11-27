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
  status?: 'In progress' | 'Shipped' | 'Achievement' | 'Live';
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

export const skillGroups: SkillGroupData[] = [
  {
    category: 'Programming Languages',
    description:
      'Core languages for algorithmic problem solving, APIs, and ML scripting.',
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
    description:
      'Accessible interfaces with App Router, component architecture, and utility CSS.',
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
    description: 'REST APIs, JWT auth flows, tenant middleware, and real-time servers.',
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
    category: 'Databases',
    description:
      'Relational and document storage, type-safe ORMs, and media persistence.',
    items: [
      { name: 'PostgreSQL', level: 'Intermediate' },
      { name: 'Prisma', level: 'Intermediate' },
      { name: 'MongoDB', level: 'Intermediate' },
      { name: 'Mongoose', level: 'Foundational' },
      { name: 'Cloudinary', level: 'Intermediate' },
    ],
  },
  {
    category: 'AI / Machine Learning',
    description:
      'Applied wait-time forecasting, product recommendations, and tutor workflows.',
    items: [
      { name: 'Scikit-Learn', level: 'Intermediate' },
      { name: 'Random Forest / Extra Trees', level: 'Intermediate' },
      { name: 'HistGradientBoosting', level: 'Foundational' },
      { name: 'AI Tutor & Recommendation Flows', level: 'Intermediate' },
      { name: 'Heuristic Fallback Design', level: 'Intermediate' },
    ],
  },
  {
    category: 'Developer Tools',
    description: 'Version control, API inspection, analytics, and daily workflow.',
    items: [
      { name: 'Git', level: 'Intermediate' },
      { name: 'GitHub', level: 'Core' },
      { name: 'VS Code', level: 'Core' },
      { name: 'Postman', level: 'Core' },
      { name: 'Power BI', level: 'Foundational' },
      { name: 'MS Excel', level: 'Foundational' },
    ],
  },
];

export const csFoundations: string[] = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'System Design',
  'Backend Architecture',
  'Multi-Tenant Isolation',
  'Operating Systems',
];

export const startedTimeline: TimelineEntry[] = [
  {
    date: '2024',
    title: 'Started BCA at Geeta University',
  },
  {
    date: 'Jun 2025',
    title: 'Geeta Technical Hub — Intern',
  },
  {
    date: 'Jul 2025',
    title: 'CODE-CRAFTS',
    status: 'Shipped',
    href: 'https://code-crafts-frontend.vercel.app',
  },
  {
    date: 'Nov 2025',
    title: 'Top 15 — National Hackathon (GNDEC)',
    status: 'Achievement',
  },
  {
    date: 'Apr 2026',
    title: 'NEXTNOVA & Internal Hackathon Top 15',
    status: 'Shipped',
    href: 'https://next-nova-main.vercel.app',
  },
  {
    date: 'Jun 2026',
    title: 'Software Services and Solutions — Intern',
  },
  {
    date: 'Nov 2026',
    title: 'Hospital Management System with AI (swasthflow.me)',
    status: 'Live',
    href: 'https://swasthflow.me/',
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
