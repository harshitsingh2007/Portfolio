import { ArrowUpRight } from 'lucide-react';
import { inTheWorksProjects } from '@/data/projects';

export function InTheWorksStrip() {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-bold text-[var(--ink)]">In the works</h3>

      <div className="grid gap-5 md:grid-cols-2">
        {inTheWorksProjects.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between rounded-lg border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs text-[var(--accent)]">
                  {item.statusLabel}
                </p>
              </div>
              <h4 className="mt-1 text-lg font-bold text-[var(--ink)]">{item.title}</h4>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
              <p className="font-mono text-xs text-[var(--ink-muted)]">
                {item.stack.join(' · ')}
              </p>
              <div className="flex items-center gap-4">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--status-live)] hover:underline"
                  >
                    <span>swasthflow.me</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  <span>GitHub repo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
