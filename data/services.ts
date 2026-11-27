export interface ServiceCardData {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  presetSubject: string;
}

export const services: ServiceCardData[] = [
  {
    id: 'fullstack-apps',
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end MERN and Next.js applications built with SSR/SSG, clean component systems, role-based access, and responsive Tailwind UIs that perform across every device.',
    deliverables: [
      'Next.js App Router & React',
      'JWT auth & admin dashboards',
      'MongoDB schema & CRUD APIs',
    ],
    ctaLabel: 'Build a web app',
    presetSubject: 'Full-Stack Web App Inquiry',
  },
  {
    id: 'ai-features',
    title: 'AI-Powered Features',
    description:
      'Practical AI layers integrated directly into products—like contextual tutoring chatbots, adaptive learning roadmaps, automated course generation, and smart recommendations.',
    deliverables: [
      'AI chat & tutor workflows',
      'Recommendation & personalization',
      'Prompt & context guardrails',
    ],
    ctaLabel: 'Add AI to a product',
    presetSubject: 'AI-Powered Feature Inquiry',
  },
  {
    id: 'backend-apis',
    title: 'Backend & API Development',
    description:
      'Reliable Node.js and Express architectures with structured REST endpoints, real-time Socket.IO event pipelines, media handling via Cloudinary, and clean validation.',
    deliverables: [
      'RESTful APIs & Zod validation',
      'Socket.IO real-time events',
      'Media pipelines & performance',
    ],
    ctaLabel: 'Architect a backend',
    presetSubject: 'Backend & API Inquiry',
  },
];
