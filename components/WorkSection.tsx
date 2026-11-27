import { ProjectCarousel } from './ProjectCarousel';
import { InTheWorksStrip } from './InTheWorksStrip';
import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';

export function WorkSection() {
  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <Reveal>
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            <ScrambleText text="// 01 — WORK" />
          </p>
          <h2
            id="work-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            Things I&apos;ve built and shipped
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[var(--ink-muted)]">
            Enterprise multi-tenant platforms, full-stack marketplaces, AI learning
            systems, and public repositories—with interactive architecture diagrams and
            case studies.
          </p>
        </div>

        <ProjectCarousel />
        <InTheWorksStrip />
      </Reveal>
    </section>
  );
}
