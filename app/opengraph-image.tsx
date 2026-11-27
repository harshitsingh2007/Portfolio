import { siteConfig } from '@/data/site';
import { OG_SIZE, renderOgCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = `${siteConfig.name} — Portfolio`;

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Portfolio',
    title: siteConfig.heroHeadline,
    subtitle: 'Full-Stack MERN, Next.js App Router, Socket.IO, C++ & DSA.',
  });
}
