import { csFoundations, skillGroups } from '@/data/skills';

export function SkillsSection() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="section-band-alt py-14 sm:py-20"
    >
      <div className="site-container space-y-8">
        <header className="space-y-2">
          <h2
            id="skills-heading"
            className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
          >
            Skills
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-[var(--ink-muted)]">
            What I use to design, build, and ship full-stack software.
          </p>
        </header>

        {/* Clean Neo-Editorial Boxy Table inspired by bugblazer.dev */}
        <div className="box-card divide-y divide-[var(--border)] overflow-hidden">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 px-5 py-5 sm:px-7 md:grid-cols-[240px_1fr] md:items-center"
            >
              <h3 className="text-sm font-bold text-[var(--ink)] sm:text-base">
                {group.category}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="grid gap-4 px-5 py-5 sm:px-7 md:grid-cols-[240px_1fr] md:items-center">
            <h3 className="text-sm font-bold text-[var(--ink)] sm:text-base">
              CS Fundamentals
            </h3>
            <ul className="flex flex-wrap gap-2">
              {csFoundations.map((concept) => (
                <li
                  key={concept}
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                >
                  {concept}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
