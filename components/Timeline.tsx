import type { TimelineEntry } from '@/data/skills';

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="box-card p-6">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <h3 className="text-lg font-extrabold text-[var(--ink)]">Started</h3>
        <span className="font-mono text-xs text-[var(--accent)]">2024 → 2026</span>
      </div>

      <ol className="divide-y divide-[var(--border)]">
        {entries.map((entry) => (
          <li
            key={`${entry.date}-${entry.title}`}
            className="py-3.5 first:pt-1 last:pb-1"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="w-20 shrink-0 font-mono text-xs font-medium text-[var(--ink-muted)]">
                {entry.date}
              </span>
              <div className="min-w-0 flex-1">
                {entry.href ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    {entry.title}
                  </a>
                ) : (
                  <span className="text-sm font-bold text-[var(--ink)]">
                    {entry.title}
                  </span>
                )}
                {entry.status && (
                  <span className="ml-2 font-mono text-[11px] text-[var(--accent)]">
                    ({entry.status.toLowerCase()})
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
