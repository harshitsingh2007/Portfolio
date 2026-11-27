import { siteConfig } from '@/data/site';
import { OG_SIZE, renderOgCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = `${siteConfig.name} — Resume`;

export default function ResumeOgImage() {
  return renderOgCard({
    eyebrow: 'Curriculum Vitae',
    title: `${siteConfig.name} — Resume`,
    subtitle:
      'BCA Student · Internships at Geeta Technical Hub & Software Services and Solutions',
    footerTag: siteConfig.email,
  });
}
