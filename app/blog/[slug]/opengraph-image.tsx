import { getBlogPostBySlug } from '@/lib/mdx';
import { OG_SIZE, renderOgCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Build Log Article';

export default async function BlogPostOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  return renderOgCard({
    eyebrow: post?.category ?? 'Build Log',
    title: post?.title ?? 'Engineering Build Log',
    subtitle: post?.summary ?? 'Notes from building full-stack and AI applications.',
    footerTag: post?.readingTime,
  });
}
