import dynamic from 'next/dynamic';
import { getLeetCodeStats } from '@/lib/leetcode';
import { getGitHubData } from '@/lib/github';
import { Hero } from '@/components/Hero';
import { WorkSection } from '@/components/WorkSection';
import { ServicesSection } from '@/components/ServicesSection';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { CodingStatsSection } from '@/components/CodingStatsSection';

const ContactSection = dynamic(
  () => import('@/components/ContactSection').then((mod) => mod.ContactSection),
  { ssr: true },
);

export const revalidate = 3600;

export default async function HomePage() {
  const [leetCode, gitHub] = await Promise.all([getLeetCodeStats(), getGitHubData()]);


  //hi i am here
  const land=0;
  return (
    <main id="main-content">
      <Hero />
      <WorkSection />
      <ServicesSection />
      <AboutSection />
      <SkillsSection />
      <CodingStatsSection leetCode={leetCode} gitHub={gitHub} />
      <ContactSection />
    </main>
  );
}
