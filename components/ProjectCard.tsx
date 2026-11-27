'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  GitBranch,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '@/data/projects';
import { WARM_BLUR_DATA_URL } from '@/lib/blur';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { SpotlightCard } from './SpotlightCard';

function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles: Record<
    ProjectStatus,
    { color: string; pill: string; icon: typeof CheckCircle2 }
  > = {
    Flagship: {
      color: 'text-[var(--highlight)]',
      pill: 'border-[var(--highlight)]/45 bg-[var(--highlight-soft)] text-[var(--highlight)]',
      icon: Sparkles,
    },
    Live: {
      color: 'text-[var(--status-live)]',
      pill: 'border-[var(--border)] bg-[var(--bg)]/80 text-[var(--ink)]',
      icon: CheckCircle2,
    },
    'In progress': {
      color: 'text-[var(--status-progress)]',
      pill: 'border-[var(--border)] bg-[var(--bg)]/80 text-[var(--ink)]',
      icon: Clock,
    },
    'Open source': {
      color: 'text-[var(--status-oss)]',
      pill: 'border-[var(--border)] bg-[var(--bg)]/80 text-[var(--ink)]',
      icon: GitBranch,
    },
  };
  const { color, pill, icon: Icon } = styles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-medium ${pill}`}
    >
      <Icon className={`h-3.5 w-3.5 ${color}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [showArchitecture, setShowArchitecture] = useState(false);
  const isFlagship = project.status === 'Flagship';

  const innerCard = (
    <SpotlightCard
      cursorView
      className={`h-full p-5 sm:p-6 ${isFlagship ? 'border-transparent' : ''}`}
    >
      <article className="flex h-full flex-col justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              {project.timeframe}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]">
            {showArchitecture && project.architectureDiagram ? (
              <div className="p-2">
                <ArchitectureDiagram variant={project.architectureDiagram} compact />
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  width={project.screenshot.width}
                  height={project.screenshot.height}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={WARM_BLUR_DATA_URL}
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 540px"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">
                  {project.subtitle}
                </p>
              </div>
              {project.architectureDiagram && (
                <button
                  type="button"
                  onClick={() => setShowArchitecture((prev) => !prev)}
                  aria-pressed={showArchitecture}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showArchitecture ? 'Preview' : 'Diagram'}</span>
                </button>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {project.problemSolved}
            </p>
          </div>

          <ul
            aria-label={`${project.title} tech stack`}
            className="flex flex-wrap gap-1.5"
          >
            {project.techStack.slice(0, 8).map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink)]"
              >
                {tech}
              </li>
            ))}
            {project.techStack.length > 8 && (
              <li className="rounded-md px-2 py-1 font-mono text-[11px] text-[var(--accent)]">
                +{project.techStack.length - 8} more
              </li>
            )}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="neon-glow inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Case study</span>
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title} (opens in a new tab)`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Live demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              title="TODO: Add live deployment URL in data/projects.ts"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-dashed border-[var(--border)] px-3.5 py-2 font-mono text-[11px] text-[var(--ink-muted)]"
            >
              {isFlagship ? '3-Service Stack · TODO' : 'Live URL · TODO'}
            </span>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Source code for ${project.title} (opens in a new tab)`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Source code</span>
          </a>
        </div>
      </article>
    </SpotlightCard>
  );

  if (isFlagship) {
    return <div className="flagship-conic-border h-full">{innerCard}</div>;
  }

  return innerCard;
}
