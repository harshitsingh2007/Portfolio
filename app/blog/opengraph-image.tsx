import { OG_SIZE, renderOgCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Build Log — Harshit Singh';

export default function BlogIndexOgImage() {
  return renderOgCard({
    eyebrow: 'Build Log',
    title: 'Real bugs, root causes, and architecture notes.',
    subtitle:
      'Engineering learnings from CODE-CRAFTS, NEXTNOVA, and Next.js internships.',
  });
}
