import { ArrowUpRight, Code2, GitCommitHorizontal, Terminal } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { TOTAL_SHIPPED_PROJECTS } from '@/data/projects';
import type { GitHubProfileData } from '@/lib/github';
import type { LeetCodeStats } from '@/lib/leetcode';
import { CountUpMetric } from './CountUpMetric';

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
      className="section-band py-14 sm:py-20"
    >
      <div className="site-container space-y-8">
        <header className="space-y-2">
          <h2
            id="coding-stats-heading"
            className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
          >
            Coding Activity
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-[var(--ink-muted)]">
            Live problem-solving metrics on LeetCode and public repository activity on
            GitHub.
          </p>
        </header>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="box-card p-5">
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              Projects &amp; Repos
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              <CountUpMetric value={TOTAL_SHIPPED_PROJECTS} suffix="+" />
            </p>
          </div>
          <div className="box-card p-5">
            <p className="font-mono text-xs text-[var(--ink-muted)]">LeetCode Solved</p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--accent)] sm:text-3xl">
              <CountUpMetric value={leetCode.totalSolved} suffix="+" />
            </p>
          </div>
          <div className="box-card p-5">
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              Hackathon Finishes
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              Top <CountUpMetric value={15} /> × 2
            </p>
          </div>
          <div className="box-card p-5">
            <p className="font-mono text-xs text-[var(--ink-muted)]">Public Repos</p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              <CountUpMetric value={gitHub.publicRepos} />
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LeetCode Card */}
          <article className="box-card flex min-w-0 flex-col justify-between p-6 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Terminal
                      className="h-4 w-4 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-bold text-[var(--ink)]">LeetCode</h3>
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
                  className="box-btn inline-flex min-h-9 items-center gap-1 bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4">
                <div>
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    Problems Solved
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-[var(--ink)]">
                    <CountUpMetric value={leetCode.totalSolved} />
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--ink-muted)]">Global Rank</p>
                  <p className="mt-1 text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                    #<CountUpMetric value={leetCode.ranking} />
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="font-semibold text-[var(--ink)]">Easy</span>
                    <span className="text-[var(--ink-muted)]">
                      {leetCode.easySolved} ({easyPct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded bg-[var(--surface-muted)]">
                    <div
                      className="h-full bg-[var(--status-live)]"
                      style={{ width: `${easyPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="font-semibold text-[var(--ink)]">Medium</span>
                    <span className="text-[var(--ink-muted)]">
                      {leetCode.mediumSolved} ({mediumPct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded bg-[var(--surface-muted)]">
                    <div
                      className="h-full bg-[var(--status-progress)]"
                      style={{ width: `${mediumPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-mono text-xs">
                    <span className="font-semibold text-[var(--ink)]">Hard</span>
                    <span className="text-[var(--ink-muted)]">
                      {leetCode.hardSolved} ({hardPct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded bg-[var(--surface-muted)]">
                    <div
                      className="h-full bg-[var(--accent)]"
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

          {/* GitHub Activity Card */}
          <article className="box-card flex min-w-0 flex-col justify-between p-6 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      GitHub Activity
                    </h3>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    @{gitHub.username} ·{' '}
                    {gitHub.source === 'live' ? 'Live ISR' : 'Verified cache'}
                  </p>
                </div>
                <a
                  href={gitHub.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="box-btn inline-flex min-h-9 items-center gap-1 bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-md border border-[var(--border)] bg-[var(--bg)] p-4">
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
                  className="grid gap-[3px] overflow-x-auto pb-1"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, minmax(8px, 1fr))`,
                  }}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day) => (
                        <span
                          key={day.date}
                          title={`${day.date}: ${day.count} contributions`}
                          className="aspect-square w-full rounded-[1px]"
                          style={{ backgroundColor: getHeatColor(day.level) }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-xs font-medium text-[var(--ink-muted)]">
                  Top Languages across repositories
                </p>
                <div className="flex h-2 overflow-hidden rounded bg-[var(--surface-muted)]">
                  {gitHub.topLanguages.map((lang, i) => {
                    const colors = [
                      'var(--accent)',
                      '#38bdf8',
                      '#22c55e',
                      '#eab308',
                      '#9ca3af',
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
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
              <span>Pull Shark · Quickdraw</span>
              <span>{gitHub.publicRepos} public repositories</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
