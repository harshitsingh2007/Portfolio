import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';
import {
  achievements,
  certifications,
  education,
  experiences,
  skillGroups,
} from '@/data/skills';
import { PrintResumeButton } from '@/components/PrintResumeButton';

export const metadata: Metadata = {
  title: 'Resume — Print-Friendly CV',
  description: `Curriculum Vitae for ${siteConfig.name}: BCA student, Full Stack Developer, internships, projects, and coding achievements.`,
  alternates: {
    canonical: '/resume',
  },
};

export default function ResumePage() {
  const featured = projects.filter(
    (p) => p.slug === 'code-crafts' || p.slug === 'nextnova',
  );

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--ink-muted)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <PrintResumeButton />
          <a
            href={siteConfig.resumePdfPath}
            download="Harshit-Singh-Resume.pdf"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <article className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 print:border-0 print:bg-white print:p-0">
        <header className="border-b border-[var(--border)] pb-5">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
            {siteConfig.name}
          </h1>
          <p className="mt-1 font-mono text-xs font-medium text-[var(--accent)]">
            {siteConfig.tagline}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
            <span>{siteConfig.email}</span>
            <span>·</span>
            <a href={siteConfig.socials.github} className="underline">
              github.com/{siteConfig.socials.githubUsername}
            </a>
            <span>·</span>
            <a href={siteConfig.socials.linkedin} className="underline">
              LinkedIn
            </a>
            <span>·</span>
            <a href={siteConfig.socials.leetcode} className="underline">
              LeetCode ({siteConfig.socials.leetcodeUsername})
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-display border-b border-[var(--border)] pb-1 text-sm font-bold tracking-wider text-[var(--ink)] uppercase">
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {experiences.map((exp) => (
              <div key={`${exp.company}-${exp.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    {exp.company} — {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {exp.location} · {exp.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-display border-b border-[var(--border)] pb-1 text-sm font-bold tracking-wider text-[var(--ink)] uppercase">
            Featured Projects
          </h2>
          <div className="mt-3 space-y-4">
            {featured.map((proj) => (
              <div key={proj.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    {proj.title} — {proj.subtitle}
                  </h3>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {proj.timeframe}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                  Stack: {proj.techStack.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-display border-b border-[var(--border)] pb-1 text-sm font-bold tracking-wider text-[var(--ink)] uppercase">
            Education
          </h2>
          <div className="mt-3 space-y-2">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-[var(--ink)]">
                    {edu.institution}
                  </span>{' '}
                  — {edu.degree} ({edu.score})
                </div>
                <span className="font-mono text-[var(--ink-muted)]">
                  {edu.location} · {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-display border-b border-[var(--border)] pb-1 text-sm font-bold tracking-wider text-[var(--ink)] uppercase">
            Technical Skills
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <p key={group.category} className="text-xs text-[var(--ink-muted)]">
                <strong className="text-[var(--ink)]">{group.category}:</strong>{' '}
                {group.items.map((i) => i.name).join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-display border-b border-[var(--border)] pb-1 text-sm font-bold tracking-wider text-[var(--ink)] uppercase">
              Achievements
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--ink-muted)]">
              {achievements.map((a) => (
                <li key={a.title}>
                  <strong className="text-[var(--ink)]">{a.title}</strong> ({a.issuer})
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display border-b border-[var(--border)] pb-1 text-sm font-bold tracking-wider text-[var(--ink)] uppercase">
              Courses &amp; Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--ink-muted)]">
              {certifications.map((c) => (
                <li key={c.title}>
                  {c.title} — {c.issuerOrContext} ({c.date})
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
