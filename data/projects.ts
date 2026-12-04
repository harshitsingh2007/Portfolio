export type ProjectStatus = 'Live' | 'In progress' | 'Open source';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  isFlagship?: boolean;
  problemSolved: string;
  liveUrl: string | null;
  githubUrl: string;
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  techStack: string[];
  highlights: string[];
}

export interface InTheWorksItem {
  title: string;
  statusLabel: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
}

export const TOTAL_SHIPPED_PROJECTS = 8;

export const projects: ProjectItem[] = [
  {
    slug: 'ai-queue-system',
    title: 'Hospital Management System with AI',
    subtitle: 'Multi-tenant clinical queue & AI wait-time platform',
    status: 'Live',
    isFlagship: true,
    problemSolved:
      'Coordinates patient triage, doctor desks, front-desk kiosks, and admin telemetry using Socket.IO queues and Python FastAPI wait-time prediction.',
    liveUrl: 'https://swasthflow.me/',
    githubUrl: 'https://github.com/harshitsingh2007/hospital-management-webside',
    screenshot: {
      src: '/projects/swasthflow-live.png',
      alt: 'Hospital Management System with AI live portal at swasthflow.me showing patient login and real-time queue sync',
      width: 1200,
      height: 750,
    },
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Socket.IO',
      'PostgreSQL',
      'Prisma',
      'JWT',
      'Python',
      'FastAPI',
      'Scikit-Learn',
      'Nodemailer',
    ],
    highlights: [
      'Multi-tenant isolation across Express middleware and Socket.IO rooms',
      'Deterministic priority min-heap queue with portals for patients, doctors & kiosks',
      'Python FastAPI Scikit-Learn models predicting per-hospital wait times',
    ],
  },
  {
    slug: 'code-crafts',
    title: 'CODE-CRAFTS',
    subtitle: 'Full-stack e-commerce marketplace with AI recommendations',
    status: 'Live',
    problemSolved:
      'Unifies a 50+ product MERN storefront, JWT cart authentication, Cloudinary media uploads, admin CRUD dashboard, and AI recommendations.',
    liveUrl: 'https://code-crafts-frontend.vercel.app',
    githubUrl: 'https://github.com/harshitsingh2007/codeCrafts-frontend',
    screenshot: {
      src: '/projects/code-crafts-live.jpg',
      alt: 'CodeCrafts gallery view featuring visual designs, storefront navigation, and showcase tiles',
      width: 1024,
      height: 582,
    },
    techStack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Cloudinary',
      'REST APIs',
    ],
    highlights: [
      '50+ products managed through an authenticated admin CRUD dashboard',
      '20+ reusable UI components with 85% code coverage, cutting new feature build time by 15%',
      '15+ REST APIs with JWT authentication and Cloudinary media optimization',
      'AI-based product recommendations layered alongside MongoDB catalog queries',
    ],
  },
  {
    slug: 'nextnova',
    title: 'NEXTNOVA',
    subtitle: 'AI-powered adaptive learning platform & real-time quiz arena',
    status: 'Live',
    problemSolved:
      'Combines an AI tutor and adaptive learning roadmaps with live Socket.IO multiplayer quiz battles, XP streaks, and student analytics dashboards.',
    liveUrl: 'https://next-nova-main.vercel.app',
    githubUrl: 'https://github.com/harshitsingh2007/NextNova',
    screenshot: {
      src: '/projects/nextnova-live.png',
      alt: 'NEXTNOVA dashboard showing XP stats, study streak, AI Performance Lab, and Neural Mastery Advisor',
      width: 1024,
      height: 486,
    },
    techStack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.IO',
      'JWT',
      'Tailwind CSS',
    ],
    highlights: [
      '15+ learning workflows powered by 5+ AI features: tutor, chatbot, adaptive paths, course AI, and roadmaps',
      'Real-time multiplayer quiz battles via Socket.IO with XP, streaks, achievements, and leaderboards',
      '20+ REST APIs secured with JWT authentication and role-based access control',
      'Personalized student dashboard tracking progress, quiz performance, and learning analytics',
    ],
  },
];

// "In the works" strip — projects currently being expanded
export const inTheWorksProjects: InTheWorksItem[] = [
  {
    title: 'Hospital Management System with AI (swasthflow.me)',
    statusLabel: 'Live · Active Iteration',
    summary:
      'Expanding multi-hospital clinical workflows, kiosk displays, real-time Socket.IO queue orchestration, and Python FastAPI wait-time prediction.',
    repoUrl: 'https://github.com/harshitsingh2007/hospital-management-webside',
    liveUrl: 'https://swasthflow.me/',
    stack: ['React 18', 'PostgreSQL', 'Prisma', 'Node.js', 'FastAPI'],
  },
  {
    title: 'Student Readiness Control Center',
    statusLabel: 'In progress · TypeScript',
    summary:
      'Multi-tenant Student Readiness Control Center with a PostgreSQL source of truth and MongoDB operational events.',
    repoUrl: 'https://github.com/harshitsingh2007/Student-Readiness-Control-Center',
    stack: ['TypeScript', 'React', 'PostgreSQL', 'MongoDB'],
  },
];
