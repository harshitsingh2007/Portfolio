import { ProjectCarousel } from './ProjectCarousel';
import { InTheWorksStrip } from './InTheWorksStrip';

export function WorkSection() {
  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="section-band py-14 sm:py-20"
    >
      <div className="site-container space-y-10">
        <header className="space-y-2">
          <h2
            id="work-heading"
            className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
          >
            Work
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-[var(--ink-muted)]">
            Things I&apos;ve built and shipped—live production platforms, full-stack
            applications, and public repositories.
          </p>
        </header>

        <ProjectCarousel />
        <InTheWorksStrip />
      </div>
    </section>
  );
}
