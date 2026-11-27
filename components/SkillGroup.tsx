import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import type { SkillGroupData } from '@/data/skills';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  Languages: Code2,
  Frontend: Layout,
  Backend: Server,
  'Databases & ML': Database,
  Tools: Wrench,
  Concepts: Cpu,
};

export function SkillGroup({ group }: { group: SkillGroupData }) {
  const Icon = CATEGORY_ICONS[group.category] ?? Code2;

  return (
    <article className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-6">
      <div className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-[var(--ink)]">
            {group.category}
          </h3>
          <p className="text-xs text-[var(--ink-muted)]">{group.description}</p>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item.name}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)]"
          >
            <span>{item.name}</span>
            {item.level && (
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                · {item.level}
              </span>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}
