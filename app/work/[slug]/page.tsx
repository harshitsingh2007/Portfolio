import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Film,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { allCaseStudyProjects, getProjectBySlug } from '@/data/projects';
import { getCaseStudyBySlug } from '@/lib/mdx';
import { WARM_BLUR_DATA_URL } from '@/lib/blur';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { AiQueuePortals } from '@/components/AiQueuePortals';
import { LiveQueueSimulation } from '@/components/LiveQueueSimulation';
import { mdxComponents } from '@/components/MdxComponents';

export function generateStaticParams() {
  return allCaseStudyProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Case Study Not Found' };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.problemSolved,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.problemSolved,
      url: `/work/${project.slug}`,
      type: 'article',
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const doc = await getCaseStudyBySlug(slug);
  const isAiQueue = project.slug === 'ai-queue-system';

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#work"
        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to all work</span>
      </Link>

      <header className="mt-6 space-y-5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span
            className={`rounded-full px-3 py-1 font-semibold ${
              project.status === 'Flagship'
                ? 'border border-[var(--highlight)]/50 bg-[var(--highlight-soft)] text-[var(--highlight)]'
                : 'bg-[var(--accent-soft)] text-[var(--accent)]'
            }`}
          >
            {project.status}
          </span>
          <span className="text-[var(--ink-muted)]">{project.timeframe}</span>
        </div>

        <h1 className="font-display headline-gradient text-3xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg text-[var(--ink-muted)] sm:text-xl">{project.subtitle}</p>

        {project.requiresNote && (
          <p className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2.5 font-mono text-xs text-[var(--ink)]">
            {project.requiresNote}
          </p>
        )}

        <ul className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-glow inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>GitHub repository</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Visit live demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-[var(--border)] px-5 py-2.5 font-mono text-xs text-[var(--ink-muted)]">
              Live Demo URL · TODO (Node + Python + Vite services)
            </span>
          )}

          {isAiQueue && (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-[var(--border)] px-5 py-2.5 font-mono text-xs text-[var(--ink-muted)]">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo Video / GIF · TODO</span>
            </span>
          )}

          {project.secondaryGithubUrl && (
            <a
              href={project.secondaryGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Backend repository</span>
            </a>
          )}
        </div>
      </header>

      <div className="cyber-card hud-corners mt-10 overflow-hidden rounded-3xl border border-[var(--border)] p-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            width={project.screenshot.width}
            height={project.screenshot.height}
            priority
            placeholder="blur"
            blurDataURL={WARM_BLUR_DATA_URL}
            sizes="(max-width: 1024px) 94vw, 960px"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* 1. Problem & Solution */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="cyber-card rounded-3xl border border-[var(--border)] p-6">
          <p className="font-mono text-[11px] text-[var(--accent)] uppercase">
            {'// 01 — PROBLEM'}
          </p>
          <h2 className="font-display mt-1 text-lg font-bold text-[var(--ink)]">
            The Problem
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
            {doc?.problem || project.problemSolved}
          </p>
        </div>

        <div className="cyber-card rounded-3xl border border-[var(--border)] p-6">
          <p className="font-mono text-[11px] text-[var(--accent)] uppercase">
            {'// 02 — SOLUTION'}
          </p>
          <h2 className="font-display mt-1 text-lg font-bold text-[var(--ink)]">
            The Solution
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
            {doc?.solution || project.highlights.join(' ')}
          </p>
        </div>
      </section>

      {/* 2. The 6 Portals (AI Queue System) */}
      {project.portals && project.portals.length > 0 && (
        <div className="mt-12">
          <AiQueuePortals portals={project.portals} />
        </div>
      )}

      {/* 3. Architecture Diagram */}
      {project.architectureDiagram && (
        <section className="mt-12 space-y-3">
          <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
            System Architecture
          </h2>
          <ArchitectureDiagram variant={project.architectureDiagram} />
        </section>
      )}

      {/* 4. Live Priority Min-Heap Simulation (AI Queue System) */}
      {isAiQueue && (
        <div className="mt-12">
          <LiveQueueSimulation />
        </div>
      )}

      {/* 5. Technical Highlights */}
      <section className="cyber-card mt-12 rounded-3xl border border-[var(--border)] p-6">
        <h2 className="font-display text-xl font-bold text-[var(--ink)]">
          Technical Highlights
        </h2>
        <ul className="mt-4 space-y-2.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[var(--ink-muted)]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Screenshot / GIF Gallery Placeholder for Multi-Service Projects */}
      {project.screenshotGallery && project.screenshotGallery.length > 0 && (
        <section className="mt-12 space-y-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              {'// SCREENSHOT & GIF GALLERY PLACEHOLDER'}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--ink)]">
              Portal Previews &amp; Walkthrough Slots
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {project.screenshotGallery.map((slot) => (
              <figure
                key={slot.label}
                className="cyber-card overflow-hidden rounded-2xl border border-[var(--border)] p-3"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--surface-muted)]">
                  <Image
                    src={slot.src}
                    alt={slot.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={WARM_BLUR_DATA_URL}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 space-y-1">
                  <p className="font-display text-sm font-bold text-[var(--ink)]">
                    {slot.label}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {slot.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 6. Challenges & What I Learned */}
      {doc && (doc.challenges.length > 0 || doc.learned.length > 0) && (
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="cyber-card rounded-3xl border border-[var(--border)] p-6">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[var(--ink)]">
                Challenges Solved
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {doc.challenges.map((c) => (
                <li key={c} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cyber-card rounded-3xl border border-[var(--border)] p-6">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[var(--ink)]">
                What I Learned
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {doc.learned.map((l) => (
                <li key={l} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* MDX Deep Dive */}
      {doc?.content && (
        <article className="cyber-card mt-12 rounded-3xl border border-[var(--border)] p-6 sm:p-8">
          <MDXRemote source={doc.content} components={mdxComponents} />
        </article>
      )}
    </main>
  );
}
