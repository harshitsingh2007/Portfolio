export type ProjectStatus = 'Flagship' | 'Live' | 'In progress' | 'Open source';

export type ProjectCategory = 'Full-Stack' | 'AI' | 'Frontend' | 'Learning';

export interface PortalDetail {
  id: string;
  name: string;
  role: string;
  summary: string;
  capabilities: string[];
}

export interface ProjectScreenshotSlot {
  label: string;
  src: string;
  alt: string;
  note: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  featured: boolean;
  categories: ProjectCategory[];
  timeframe: string;
  // TODO: Review and refine every 2-3 line problem statement before publishing
  problemSolved: string;
  // TODO: Verify or replace liveUrl for each project (null means not deployed yet)
  liveUrl: string | null;
  // TODO: Add demo video / GIF URL if available (null renders placeholder gallery)
  demoVideoUrl?: string | null;
  // TODO: Verify primary GitHub repository URL for each project
  githubUrl: string;
  secondaryGithubUrl?: string;
  // TODO: Replace each placeholder SVG path with a real product screenshot in /public/projects/
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  screenshotGallery?: ProjectScreenshotSlot[];
  portals?: PortalDetail[];
  techStack: string[];
  highlights: string[];
  architectureDiagram?: 'ai-queue-system' | 'code-crafts' | 'nextnova';
  requiresNote?: string;
}

export interface InTheWorksItem {
  title: string;
  statusLabel: string;
  summary: string;
  repoUrl: string;
  stack: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: 'ai-queue-system',
    title: 'AI Queue System: Enterprise Clinical Queue & Telemetry Platform',
    subtitle:
      'A multi-tenant, real-time hospital queue platform with AI wait-time prediction.',
    status: 'Flagship',
    featured: true,
    categories: ['Full-Stack', 'AI'],
    timeframe: '2026 · Multi-Service Flagship',
    problemSolved:
      'Built for high-volume outpatient clinics, multi-specialty hospitals and emergency triage. It handles walk-in triage, appointment check-ins, live doctor consultation desks, public waiting-room displays, AI wait-time forecasting and executive oversight.',
    // TODO: Add live staging deployment URL once all 3 services (Node, Python FastAPI, Vite) are hosted
    liveUrl: null,
    // TODO: Add a recorded demo video or animated GIF walkthrough URL
    demoVideoUrl: null,
    githubUrl: 'https://github.com/harshitsingh2007/hospital-management-webside',
    // TODO: Replace /projects/ai-queue-system.svg with real screenshots of the 6 portals
    screenshot: {
      src: '/projects/ai-queue-system.svg',
      alt: 'AI Queue System multi-tenant clinical queue and telemetry platform preview',
      width: 1200,
      height: 750,
    },
    requiresNote:
      'Runs across 3 coordinated services (React/Vite SPA, Node/Express Socket.IO Gateway, and Python FastAPI ML Service).',
    // TODO: Replace these 3 gallery slots with real portal screenshots or demo GIFs
    screenshotGallery: [
      {
        label: 'Patient Portal & Digital Boarding Pass',
        src: '/projects/ai-queue-system.svg',
        alt: 'Patient portal boarding pass preview placeholder',
        note: 'TODO: Replace with screenshot of Patient Portal (EN/HI toggle + AI wait estimate)',
      },
      {
        label: 'Doctor Desk & Priority Min-Heap Queue',
        src: '/projects/hospital-management.svg',
        alt: 'Doctor consultation desk preview placeholder',
        note: 'TODO: Replace with screenshot of Doctor Desk (hold/recall/complete + duty status)',
      },
      {
        label: 'Super Admin 360° & Kiosk TV',
        src: '/projects/ai-queue-system.svg',
        alt: 'Super Admin telemetry and Waiting Room Kiosk TV preview placeholder',
        note: 'TODO: Replace with screenshot or GIF of Admin Heatmap & Kiosk TV display',
      },
    ],
    portals: [
      {
        id: 'patient',
        name: 'Patient Portal',
        role: 'Self-Service & Triage',
        summary:
          'Walk-in registration, emergency symptom triage, and live mobile queue tracking without crowded counters.',
        capabilities: [
          'Walk-in and emergency triage (emergency symptoms automatically raise queue priority)',
          'Appointment check-in and family member profiles',
          'Live digital boarding pass with AI wait estimate and turn chimes',
          'Visit and prescription history with English / Hindi language toggle',
        ],
      },
      {
        id: 'doctor',
        name: 'Doctor & Staff Desk',
        role: 'Clinical Operations',
        summary:
          'Priority-driven consultation desk built to prevent race conditions and keep clinicians focused.',
        capabilities: [
          'Priority min-heap queue where emergency cases outrank routine visits',
          'Consultation lock per desk with hold, recall, complete, and postpone actions',
          'Digital prescriptions and lab order dispatch',
          'Live duty status controls: Active, Tea Break, Lunch Break, Emergency Round',
        ],
      },
      {
        id: 'admin',
        name: 'Super Admin 360°',
        role: 'Executive Oversight & Governance',
        summary:
          'Multi-tenant command view for hospital directors, operations leads, and compliance audits.',
        capabilities: [
          'Live telemetry heatmap and clinician productivity grid',
          'Visited-patients audit log with CSV export',
          'One-click NABH compliance report generation',
          'White-label branding studio scoped per hospital tenant',
        ],
      },
      {
        id: 'kiosk',
        name: 'Waiting Room Kiosk TV',
        role: 'Public Display',
        summary:
          'Full-screen waiting room signage engineered for clarity and patient privacy.',
        capabilities: [
          'Full-screen display with high-visibility now-serving token callouts',
          'Spoken token announcements via browser Web Speech API',
          'Personal patient data strictly redacted on public screens',
        ],
      },
      {
        id: 'ml-studio',
        name: 'ML Intelligence Studio',
        role: 'Per-Tenant Model Training',
        summary:
          'Dedicated workflow to ingest hospital logs, benchmark ensemble models, and deploy wait-time predictors.',
        capabilities: [
          'Upload historical CSV/Excel visit logs',
          'Train and compare Random Forest, Extra Trees, and HistGradientBoosting models per hospital',
          'Evaluate accuracy metrics and promote the best model automatically',
        ],
      },
      {
        id: 'db-inspector',
        name: 'Database Inspector',
        role: 'Safe Diagnostics',
        summary:
          'Built-in visibility into tenant-scoped clinical records without exposing cross-hospital data.',
        capabilities: [
          'Tenant-isolated, read-only PostgreSQL table explorer',
          'Strict tenant scoping enforced by backend middleware',
        ],
      },
    ],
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
      'Priority min-heap queue engine ensuring emergency triage tokens outrank routine visits deterministically',
      'Multi-tenant isolation middleware paired with Socket.IO room isolation per hospital tenant',
      'Ensemble ML pipeline comparing Random Forest, Extra Trees, and HistGradientBoosting to select the best model per hospital, with clinical complexity heuristic fallback while training',
      'Automated daily midnight ticket-closure job and 10 live-database integration test suites',
    ],
    architectureDiagram: 'ai-queue-system',
  },
  {
    slug: 'code-crafts',
    title: 'CODE-CRAFTS',
    subtitle: 'Full-stack e-commerce marketplace with AI recommendations',
    status: 'Live',
    featured: true,
    categories: ['Full-Stack', 'AI'],
    timeframe: 'July 2025 – September 2025',
    // TODO: Confirm this 2-3 line "what problem it solves" copy reflects your exact product story
    problemSolved:
      'Small online catalogs often struggle with fragmented media uploads, clunky admin inventory tools, and static product discovery. CODE-CRAFTS unifies a 50+ product storefront, JWT-secured shopping cart, CRUD admin dashboard, and AI-based product recommendations on one MERN architecture.',
    // TODO: Verify your active live deployment URL for CODE-CRAFTS (pre-filled from GitHub repo homepage)
    liveUrl: 'https://code-crafts-frontend.vercel.app',
    // TODO: Confirm whether you want to link codeCrafts-frontend, codeCrafts-backend, or CodeCrafts
    githubUrl: 'https://github.com/harshitsingh2007/codeCrafts-frontend',
    secondaryGithubUrl: 'https://github.com/harshitsingh2007/codeCrafts-backend',
    // TODO: Replace /projects/code-crafts.svg with a real screenshot PNG/WebP of CODE-CRAFTS
    screenshot: {
      src: '/projects/code-crafts.svg',
      alt: 'CODE-CRAFTS marketplace storefront and admin dashboard preview',
      width: 1200,
      height: 750,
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
    architectureDiagram: 'code-crafts',
  },
  {
    slug: 'nextnova',
    title: 'NEXTNOVA',
    subtitle: 'AI-powered adaptive learning platform & real-time quiz arena',
    status: 'Live',
    featured: true,
    categories: ['Full-Stack', 'AI'],
    timeframe: 'April 2026 – May 2026',
    // TODO: Confirm this 2-3 line "what problem it solves" copy for NEXTNOVA
    problemSolved:
      'Self-paced learners frequently drop off when static courses offer no feedback loop or peer motivation. NEXTNOVA combines an AI tutor, personalized learning roadmaps, and course generation with live Socket.IO quiz battles, XP streaks, and student analytics dashboards.',
    // TODO: Verify your active live deployment URL for NEXTNOVA (pre-filled from GitHub repo homepage)
    liveUrl: 'https://next-nova-main.vercel.app',
    // TODO: Confirm GitHub repo URL for NEXTNOVA
    githubUrl: 'https://github.com/harshitsingh2007/NextNova',
    // TODO: Replace /projects/nextnova.svg with a real screenshot PNG/WebP of NEXTNOVA
    screenshot: {
      src: '/projects/nextnova.svg',
      alt: 'NEXTNOVA AI tutor, adaptive roadmap, and Socket.IO quiz battle preview',
      width: 1200,
      height: 750,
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
    architectureDiagram: 'nextnova',
  },
];

export const smallerProjects: ProjectItem[] = [
  {
    slug: 'codecrafts',
    title: 'CodeCrafts (Initial Build)',
    subtitle: 'Auth & storefront foundation repository',
    status: 'Live',
    featured: false,
    categories: ['Full-Stack'],
    timeframe: 'April 2025 – July 2025',
    // TODO: Replace with 2-3 lines describing the initial CodeCrafts repo vs codeCrafts-frontend/backend
    problemSolved:
      'TODO: Early full-stack storefront and authentication foundation that evolved into the modular CODE-CRAFTS marketplace architecture.',
    // TODO: Confirm live URL for initial CodeCrafts deployment
    liveUrl: 'https://signup-mu-vert.vercel.app',
    githubUrl: 'https://github.com/harshitsingh2007/CodeCrafts',
    // TODO: Replace with real screenshot
    screenshot: {
      src: '/projects/codecrafts-v1.svg',
      alt: 'CodeCrafts initial repository preview placeholder',
      width: 1200,
      height: 750,
    },
    techStack: ['JavaScript', 'React', 'Auth Flows'],
    highlights: ['Signup, authentication flow, and early UI layout experiments'],
  },
  {
    slug: 'hackathon-internal',
    title: 'Hackthon-internal',
    subtitle: 'Top 15 finalist project — Geeta University Internal Hackathon',
    status: 'Open source',
    featured: false,
    categories: ['Full-Stack', 'Frontend'],
    timeframe: 'May 2025 – November 2025',
    // TODO: Replace this placeholder 2-3 line problem statement with your hackathon problem statement and solution
    problemSolved:
      'TODO: Summarize the problem statement tackled during the Geeta University Internal Hackathon (Top 15 placement) and how your team built the working web prototype.',
    // TODO: Add live demo URL if deployed, or keep null
    liveUrl: null,
    githubUrl: 'https://github.com/harshitsingh2007/Hackthon-internal',
    // TODO: Replace /projects/hackathon-internal.svg with a real screenshot or demo slide
    screenshot: {
      src: '/projects/hackathon-internal.svg',
      alt: 'Internal Hackathon project preview placeholder',
      width: 1200,
      height: 750,
    },
    techStack: ['JavaScript', 'Web App', 'Rapid Prototyping'],
    highlights: ['Placed Top 15 in the Geeta University Internal Hackathon'],
  },
  {
    slug: 'weather-app',
    title: 'Weather App',
    subtitle: 'Clean weather lookup interface with live conditions',
    status: 'Open source',
    featured: false,
    categories: ['Frontend'],
    timeframe: 'May 2025',
    // TODO: Replace with 2-3 lines describing what problem it solves and which weather API it uses
    problemSolved:
      'TODO: Quick city-level weather forecast interface built to eliminate cluttered weather portals and practice asynchronous API fetching and error states.',
    // TODO: Add live deployment URL for Weather App (e.g. GitHub Pages / Vercel)
    liveUrl: null,
    githubUrl: 'https://github.com/harshitsingh2007/wheather-app',
    // TODO: Replace with actual Weather App screenshot
    screenshot: {
      src: '/projects/mini-weather.svg',
      alt: 'Weather App screenshot placeholder',
      width: 1200,
      height: 750,
    },
    techStack: ['JavaScript', 'HTML', 'CSS', 'Weather API'],
    highlights: [
      'Asynchronous fetch handling with loading and empty-city fallback states',
    ],
  },
  {
    slug: 'frontend-mini-pages',
    title: 'Frontend Mini Pages',
    subtitle: 'Collection of responsive UI components & landing layouts',
    status: 'Open source',
    featured: false,
    categories: ['Frontend', 'Learning'],
    timeframe: 'May 2025',
    // TODO: Refine this 2-3 line problem statement for Frontend Mini Pages
    problemSolved:
      'TODO: A curated sandbox of standalone landing pages and UI micro-layouts built to sharpen responsive CSS grid, spacing rhythm, and semantic HTML craft.',
    // TODO: Add GitHub Pages or Vercel live URL if hosted
    liveUrl: null,
    githubUrl: 'https://github.com/harshitsingh2007/Frotend-mini-pages',
    // TODO: Replace with actual screenshot
    screenshot: {
      src: '/projects/mini-frontend.svg',
      alt: 'Frontend Mini Pages collection preview placeholder',
      width: 1200,
      height: 750,
    },
    techStack: ['HTML', 'CSS', 'Responsive Design'],
    highlights: ['Multi-breakpoint layout practice across mobile and desktop viewports'],
  },
  {
    slug: 'tailwind-css-learning',
    title: 'Tailwind CSS Learning',
    subtitle: 'Utility-first styling patterns and responsive layout drills',
    status: 'Live',
    featured: false,
    categories: ['Frontend', 'Learning'],
    timeframe: 'June 2025',
    // TODO: Refine this 2-3 line description of what this repo explores
    problemSolved:
      'TODO: Hands-on component and layout experiments built while mastering utility-first CSS architecture, responsive breakpoints, and rapid UI prototyping.',
    // TODO: Verify GitHub Pages live URL
    liveUrl: 'https://harshitsingh2007.github.io/Tailwind-css-learning/',
    githubUrl: 'https://github.com/harshitsingh2007/Tailwind-css-learning',
    // TODO: Replace with actual screenshot
    screenshot: {
      src: '/projects/mini-tailwind.svg',
      alt: 'Tailwind CSS Learning preview placeholder',
      width: 1200,
      height: 750,
    },
    techStack: ['Tailwind CSS', 'HTML', 'Responsive UI'],
    highlights: ['Published on GitHub Pages for quick visual reference'],
  },
];

// "In the works" strip — projects currently being built
export const inTheWorksProjects: InTheWorksItem[] = [
  {
    title: 'AI Queue System (Telemetry & ML Pipeline)',
    statusLabel: 'Active Flagship · Nov 2026',
    summary:
      'Expanding multi-tenant hospital queue telemetry, FastAPI ensemble wait-time prediction, and live WebSocket Kiosk displays.',
    repoUrl: 'https://github.com/harshitsingh2007/hospital-management-webside',
    stack: ['React 18', 'PostgreSQL', 'Prisma', 'FastAPI', 'Scikit-Learn'],
  },
  {
    title: 'Student Readiness Control Center',
    statusLabel: 'In progress · TypeScript',
    summary:
      'TODO: Add 1–2 lines describing this TypeScript project or replace it with your next active build.',
    repoUrl: 'https://github.com/harshitsingh2007/Student-Readiness-Control-Center',
    stack: ['TypeScript', 'Next.js'],
  },
];

export const allCaseStudyProjects: ProjectItem[] = [...projects, ...smallerProjects];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return allCaseStudyProjects.find((project) => project.slug === slug);
}
