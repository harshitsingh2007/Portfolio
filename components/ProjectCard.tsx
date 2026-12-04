import Image from 'next/image';
import { ArrowUpRight, Clock, Code2, GitBranch } from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '@/data/projects';
import { WARM_BLUR_DATA_URL } from '@/lib/blur';

function StatusBadge({
  status,
  isFlagship,
}: {
  status: ProjectStatus;
  isFlagship?: boolean;
}) {
  if (status === 'Live') {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded border border-[var(--edge)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--status-live)] uppercase">
          <span
            className="h-1.5 w-1.5 rounded-[1px] bg-[var(--status-live)]"
            aria-hidden="true"
          />
          <span>LIVE</span>
        </span>
        {isFlagship && (
          <span className="inline-flex items-center rounded border border-[var(--edge)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-ink)] uppercase">
            Flagship
          </span>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-[var(--edge)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)]">
      {status === 'In progress' ? (
        <Clock className="h-3 w-3 text-[var(--status-progress)]" aria-hidden="true" />
      ) : (
        <GitBranch className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}

export function ProjectCard({
  project,
  layout = 'standard',
}: {
  project: ProjectItem;
  layout?: 'flagship' | 'standard';
}) {
  const hostLabel = project.liveUrl
    ? new URL(project.liveUrl).hostname.replace(/^www\./, '')
    : null;
  const isWideCapture = project.screenshot.width / project.screenshot.height > 1.85;

  const previewMedia = (
    <div className="overflow-hidden rounded-md border-2 border-[var(--border)] bg-[var(--surface-muted)]">
      <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border)] bg-[var(--bg)] px-3 py-2">
        <StatusBadge status={project.status} isFlagship={project.isFlagship} />
        {hostLabel && (
          <span className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
            {hostLabel}
          </span>
        )}
      </div>

      <div
        className={`relative w-full ${
          layout === 'flagship' ? 'aspect-[16/10]' : 'aspect-[16/9]'
        } ${isWideCapture ? 'bg-white' : ''}`}
      >
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          width={project.screenshot.width}
          height={project.screenshot.height}
          loading={layout === 'flagship' ? 'eager' : 'lazy'}
          placeholder="blur"
          blurDataURL={WARM_BLUR_DATA_URL}
          sizes={
            layout === 'flagship'
              ? '(max-width: 1024px) 94vw, 720px'
              : '(max-width: 1024px) 94vw, 600px'
          }
          className={`h-full w-full ${
            isWideCapture ? 'object-contain' : 'object-cover object-top'
          }`}
        />
      </div>
    </div>
  );

  const actionBar = (
    <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
          className="box-btn inline-flex min-h-10 items-center gap-1.5 bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]"
        >
          <span>{layout === 'flagship' ? 'Visit Live Website' : 'Visit Live'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ) : null}

      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Source code for ${project.title} (opens in a new tab)`}
        className={
          project.liveUrl
            ? 'box-btn inline-flex min-h-10 items-center gap-1.5 bg-[var(--bg)] px-4 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)]'
            : 'box-btn inline-flex min-h-10 items-center gap-1.5 bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]'
        }
      >
        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Source</span>
      </a>
    </div>
  );

  if (layout === 'flagship') {
    return (
      <article className="box-card grid lg:grid-cols-12">
        <div className="p-4 sm:p-6 lg:col-span-7">{previewMedia}</div>

        <div className="flex flex-col justify-between border-t-2 border-[var(--border)] p-5 sm:p-6 lg:col-span-5 lg:border-t-0 lg:border-l-2">
          <div className="space-y-3">
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-[var(--ink)] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {project.problemSolved}
            </p>

            <ul
              aria-label={`${project.title} highlights`}
              className="space-y-1 border-t border-[var(--border)] pt-2.5 text-xs text-[var(--ink-muted)]"
            >
              {project.highlights.slice(0, 2).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="font-mono text-xs text-[var(--ink)]">
              {project.techStack.join(' · ')}
            </p>
          </div>

          {actionBar}
        </div>
      </article>
    );
  }

  return (
    <article className="box-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div className="space-y-4">
        {previewMedia}

        <div>
          <p className="font-mono text-xs text-[var(--ink-muted)]">{project.subtitle}</p>
          <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[var(--ink)] sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">
            {project.problemSolved}
          </p>

          <p className="mt-3.5 font-mono text-xs text-[var(--ink)]">
            {project.techStack.join(' · ')}
          </p>
        </div>
      </div>

      {actionBar}
    </article>
  );
}
