import { siteConfig } from '@/data/site';
import { certifications, education, experiences, startedTimeline } from '@/data/skills';
import { CurrentlyLearningCard } from './CurrentlyLearningCard';
import { Timeline } from './Timeline';

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="section-band py-14 sm:py-20"
    >
      <div className="site-container space-y-14">
        {/* About Narrative + Started Timeline */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="min-w-0 space-y-6">
            <h2
              id="about-heading"
              className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
            >
              About
            </h2>

            <div className="max-w-[62ch] space-y-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {siteConfig.aboutStory.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <CurrentlyLearningCard />
          </div>

          <div className="min-w-0">
            <Timeline entries={startedTimeline} />
          </div>
        </div>

        {/* Experience, Education & Certifications */}
        <div
          id="experience"
          tabIndex={-1}
          className="scroll-mt-24 space-y-8 border-t-2 border-[var(--section-divider)] pt-12"
        >
          <header className="space-y-2">
            <h3 className="text-2xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
              Experience &amp; Education
            </h3>
            <p className="max-w-[56ch] text-sm text-[var(--ink-muted)] sm:text-base">
              Engineering internships, degree coursework, and technical certifications.
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-2">
            {experiences.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="box-card p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-bold text-[var(--ink)]">{exp.company}</h4>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">
                      {exp.role} · {exp.location}
                    </p>
                  </div>
                  <span className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink)]">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet.slice(0, 32)}
                      className="flex gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="box-card p-6">
              <div className="mb-4 border-b border-[var(--border)] pb-3">
                <h4 className="text-base font-bold text-[var(--ink)]">Education</h4>
              </div>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[var(--ink)]">
                        {edu.institution}
                      </p>
                      <span className="font-mono text-xs font-bold text-[var(--accent)]">
                        {edu.score}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">{edu.degree}</p>
                    <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                      {edu.location} · {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="box-card p-6">
              <div className="mb-4 border-b border-[var(--border)] pb-3">
                <h4 className="text-base font-bold text-[var(--ink)]">
                  Courses &amp; Certifications
                </h4>
              </div>
              <ul className="space-y-2.5">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {cert.title}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {cert.issuerOrContext}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {cert.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
