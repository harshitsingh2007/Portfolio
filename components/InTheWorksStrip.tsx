import { ArrowUpRight, Wrench } from 'lucide-react';
import { inTheWorksProjects } from '@/data/projects';

export function InTheWorksStrip() {
  return (
    <div className="cyber-card hud-corners mt-10 rounded-3xl border border-[var(--border)] p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Wrench className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        <h3 className="font-display text-lg font-bold text-[var(--ink)]">In the works</h3>
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          · actively shipping
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {inTheWorksProjects.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4 transition-colors hover:border-[var(--accent)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-base font-bold text-[var(--ink)]">
                  {item.title}
                </h4>
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                  {item.statusLabel}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <span>GitHub repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
