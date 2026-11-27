import { ArrowUpRight, Code2, GitCommitHorizontal, Star, Terminal } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { allCaseStudyProjects } from '@/data/projects';
import type { GitHubProfileData } from '@/lib/github';
import type { LeetCodeStats } from '@/lib/leetcode';
import { Reveal } from './Reveal';
import { CountUpMetric } from './CountUpMetric';
import { ScrambleText } from './ScrambleText';

interface CodingStatsSectionProps {
  leetCode: LeetCodeStats;
  gitHub: GitHubProfileData;
}

function getHeatColor(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 1:
      return 'var(--heat-1)';
    case 2:
      return 'var(--heat-2)';
    case 3:
      return 'var(--heat-3)';
    case 4:
      return 'var(--heat-4)';
    default:
      return 'var(--heat-0)';
  }
}

export function CodingStatsSection({ leetCode, gitHub }: CodingStatsSectionProps) {
  const totalSafe = Math.max(1, leetCode.totalSolved);
  const easyPct = Math.round((leetCode.easySolved / totalSafe) * 100);
  const mediumPct = Math.round((leetCode.mediumSolved / totalSafe) * 100);
  const hardPct = Math.round((leetCode.hardSolved / totalSafe) * 100);

  const weeks: GitHubProfileData['contributions'][] = [];
  for (let i = 0; i < gitHub.contributions.length; i += 7) {
    weeks.push(gitHub.contributions.slice(i, i + 7));
  }

  return (
    <section
      aria-labelledby="coding-stats-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            <ScrambleText text="// 05 — TELEMETRY" />
          </p>
          <h2
            id="coding-stats-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            LeetCode &amp; GitHub activity
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[var(--ink-muted)]">
            Live problem-solving metrics and open-source repository activity cached via
            Next.js route handlers and ISR, with automatic static fallbacks.
          </p>
        </div>

        {/* Viewport-triggered Animated Counters */}
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="cyber-card rounded-2xl border border-[var(--border)] p-4">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">
              Projects &amp; Repos
            </p>
            <p className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              <CountUpMetric value={allCaseStudyProjects.length} suffix="+" />
            </p>
          </div>
          <div className="cyber-card rounded-2xl border border-[var(--border)] p-4">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">
              LeetCode Solved
            </p>
            <p className="font-display mt-1 text-2xl font-bold text-[var(--accent)] sm:text-3xl">
              <CountUpMetric value={leetCode.totalSolved} suffix="+" />
            </p>
          </div>
          <div className="cyber-card rounded-2xl border border-[var(--border)] p-4">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">
              Hackathons Placed
            </p>
            <p className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              Top <CountUpMetric value={15} /> × 2
            </p>
          </div>
          <div className="cyber-card rounded-2xl border border-[var(--border)] p-4">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">
              Public GitHub Repos
            </p>
            <p className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              <CountUpMetric value={gitHub.publicRepos} />
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LeetCode Stats Widget */}
          <article className="cyber-card hud-corners flex min-w-0 flex-col justify-between rounded-3xl border border-[var(--border)] p-5 sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Terminal
                      className="h-4 w-4 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                      LeetCode
                    </h3>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    @{leetCode.username} ·{' '}
                    {leetCode.source === 'live' ? 'Live ISR' : 'Verified cache'}
                  </p>
                </div>
                <a
                  href={siteConfig.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4">
                <div>
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    Problems Solved
                  </p>
                  <p className="font-display mt-1 text-3xl font-bold text-[var(--ink)]">
                    <CountUpMetric value={leetCode.totalSolved} />
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--ink-muted)]">Global Rank</p>
                  <p className="font-display mt-1 text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    #<CountUpMetric value={leetCode.ranking} />
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="font-medium text-[var(--ink)]">Easy</span>
                    <span className="text-[var(--ink-muted)]">
                      {leetCode.easySolved} ({easyPct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--status-live)]"
                      style={{ width: `${easyPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="font-medium text-[var(--ink)]">Medium</span>
                    <span className="text-[var(--ink-muted)]">
                      {leetCode.mediumSolved} ({mediumPct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--status-progress)]"
                      style={{ width: `${mediumPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="font-medium text-[var(--ink)]">Hard</span>
                    <span className="text-[var(--ink-muted)]">
                      {leetCode.hardSolved} ({hardPct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: `${Math.max(4, hardPct)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
              <span>4★ HackerRank (C++)</span>
              <span>{leetCode.totalSubmissions} accepted submissions</span>
            </div>
          </article>

          {/* GitHub Pinned Repos, Languages & Contribution Heatmap */}
          <article className="cyber-card hud-corners min-w-0 space-y-6 rounded-3xl border border-[var(--border)] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                    GitHub Activity
                  </h3>
                </div>
                <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                  @{gitHub.username} · {gitHub.publicRepos} public repos · Pull Shark ·
                  Quickdraw
                </p>
              </div>
              <a
                href={gitHub.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Contribution Heatmap */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink)]">
                  <GitCommitHorizontal
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    {gitHub.contributionMode === 'calendar'
                      ? `${gitHub.totalContributions} contributions (last year)`
                      : gitHub.contributionMode === 'public-events'
                        ? `${gitHub.totalContributions} recent public events`
                        : 'Recent repository activity'}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Less → More
                </span>
              </div>

              <div
                role="img"
                aria-label={`GitHub activity grid showing ${gitHub.totalContributions} recent contributions`}
                className="flex gap-1 overflow-x-auto pb-1"
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((day) => (
                      <span
                        key={day.date}
                        title={`${day.date}: ${day.count} contributions`}
                        className="h-2.5 w-2.5 rounded-[3px]"
                        style={{ backgroundColor: getHeatColor(day.level) }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Top Languages */}
            <div>
              <p className="mb-2 font-mono text-xs font-medium text-[var(--ink-muted)]">
                Top Languages across repositories
              </p>
              <div className="flex h-2.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                {gitHub.topLanguages.map((lang, i) => {
                  const colors = [
                    'var(--accent)',
                    '#8b5cf6',
                    '#10b981',
                    '#f59e0b',
                    '#f0abfc',
                  ];
                  return (
                    <div
                      key={lang.name}
                      title={`${lang.name}: ${lang.percent}%`}
                      style={{
                        width: `${Math.max(5, lang.percent)}%`,
                        backgroundColor: colors[i % colors.length],
                      }}
                    />
                  );
                })}
              </div>
              <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[var(--ink-muted)]">
                {gitHub.topLanguages.map((lang) => (
                  <li key={lang.name}>
                    <span className="font-semibold text-[var(--ink)]">{lang.name}</span>{' '}
                    {lang.percent}%
                  </li>
                ))}
              </ul>
            </div>

            {/* Pinned / Highlighted Repos */}
            <div className="grid gap-3 sm:grid-cols-2">
              {gitHub.repos.slice(0, 4).map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-3.5 transition-colors hover:border-[var(--accent)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {repo.name}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)]">
                      {repo.description || 'Public GitHub repository'}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
                    <span>{repo.language ?? 'Code'}</span>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stars}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
