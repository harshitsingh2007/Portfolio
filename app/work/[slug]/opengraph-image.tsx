import { getProjectBySlug } from '@/data/projects';
import { OG_SIZE, renderOgCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Project Case Study';

export default async function CaseStudyOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return renderOgCard({
    eyebrow: project ? `Case Study · ${project.status}` : 'Case Study',
    title: project?.title ?? 'Engineering Case Study',
    subtitle:
      project?.subtitle ??
      'Full-stack architecture, challenges, and technical takeaways.',
    footerTag: project?.techStack.slice(0, 3).join(' · '),
  });
}
