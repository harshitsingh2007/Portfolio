import { Award, Briefcase, GraduationCap, Medal, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/data/site';
import {
  achievements,
  certifications,
  education,
  experiences,
  startedTimeline,
} from '@/data/skills';
import { CurrentlyLearningCard } from './CurrentlyLearningCard';
import { Reveal } from './Reveal';
import { Timeline } from './Timeline';
import { ScrambleText } from './ScrambleText';

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                <ScrambleText text="// 03 — ABOUT" />
              </p>
              <h2
                id="about-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                Engineer mindset, student grit
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[var(--ink-muted)]">
              {siteConfig.aboutStory.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <CurrentlyLearningCard />

            {/* Achievements & Hackathon Placements */}
            <div className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-6">
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                  Milestones &amp; Achievements
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {achievements.map((badge) => (
                  <div
                    key={badge.title}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {badge.metric}
                      </span>
                      <Medal
                        className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="font-display mt-1.5 text-sm font-bold text-[var(--ink)]">
                      {badge.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      {badge.issuer}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {badge.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-6">
            <Timeline entries={startedTimeline} />
          </div>
        </div>

        {/* Experience, Education & Certifications */}
        <div id="experience" tabIndex={-1} className="mt-14 scroll-mt-24 space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              <ScrambleText text="// 03B — EXPERIENCE & EDUCATION" />
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Where I&apos;ve shipped in production &amp; trained
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {experiences.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase
                        className="h-4 w-4 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-lg font-bold text-[var(--ink)]">
                        {exp.company}
                      </h4>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">
                      {exp.role} · {exp.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)]">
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
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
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
            <div className="cyber-card rounded-3xl border border-[var(--border)] p-6">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap
                  className="h-4 w-4 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h4 className="font-display text-lg font-bold text-[var(--ink)]">
                  Education
                </h4>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[var(--ink)]">
                        {edu.institution}
                      </p>
                      <span className="font-mono text-xs text-[var(--accent)]">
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

            <div className="cyber-card rounded-3xl border border-[var(--border)] p-6">
              <div className="mb-4 flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <h4 className="font-display text-lg font-bold text-[var(--ink)]">
                  Courses &amp; Certifications
                </h4>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-3"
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
      </Reveal>
    </section>
  );
}
