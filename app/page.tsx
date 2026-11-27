import dynamic from 'next/dynamic';
import { getLeetCodeStats } from '@/lib/leetcode';
import { getGitHubData } from '@/lib/github';
import { getAllBlogPosts } from '@/lib/mdx';
import { Hero } from '@/components/Hero';
import { WorkSection } from '@/components/WorkSection';
import { ServicesSection } from '@/components/ServicesSection';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { CodingStatsSection } from '@/components/CodingStatsSection';
import { BuildLogSection } from '@/components/BuildLogSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';

const ContactSection = dynamic(
  () => import('@/components/ContactSection').then((mod) => mod.ContactSection),
  { ssr: true },
);

export const revalidate = 3600;

export default async function HomePage() {
  const [leetCode, gitHub, blogPosts] = await Promise.all([
    getLeetCodeStats(),
    getGitHubData(),
    getAllBlogPosts(),
  ]);

  return (
    <main id="main-content">
      <Hero />
      <WorkSection />
      <ServicesSection />
      <AboutSection />
      <SkillsSection />
      <CodingStatsSection leetCode={leetCode} gitHub={gitHub} />
      <BuildLogSection posts={blogPosts} />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
