'use client';

import { useState } from 'react';
import { Orbit, LayoutGrid } from 'lucide-react';
import { marqueeTechRows, skillGroups } from '@/data/skills';
import { Reveal } from './Reveal';
import { SkillGroup } from './SkillGroup';
import { ScrambleText } from './ScrambleText';

export function SkillsSection() {
  const [view, setView] = useState<'grid' | 'orbit'>('grid');
  const [selectedClusterIdx, setSelectedClusterIdx] = useState(0);
  const selectedCluster = skillGroups[selectedClusterIdx] ?? skillGroups[0];

  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              <ScrambleText text="// 04 — SKILLS" />
            </p>
            <h2
              id="skills-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
            >
              What I use to build and ship
            </h2>
            <p className="mt-2 max-w-xl text-base text-[var(--ink-muted)]">
              Core languages, frameworks, relational &amp; NoSQL backends, ML pipelines,
              and computer science foundations.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
                view === 'grid'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Matrix</span>
            </button>
            <button
              type="button"
              onClick={() => setView('orbit')}
              aria-pressed={view === 'orbit'}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors ${
                view === 'orbit'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Constellation</span>
            </button>
          </div>
        </div>

        {/* Dual-row opposite infinite marquee (pauses on hover/focus; static under reduced-motion) */}
        <div className="marquee-container cyber-card mb-10 space-y-3 overflow-hidden rounded-3xl border border-[var(--border)] py-5">
          <div className="overflow-hidden">
            <div className="marquee-track marquee-left">
              {[...marqueeTechRows.row1, ...marqueeTechRows.row1].map((tech, idx) => (
                <span
                  key={`r1-${idx}-${tech}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-1.5 font-mono text-xs font-semibold text-[var(--ink)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="marquee-track marquee-right">
              {[...marqueeTechRows.row2, ...marqueeTechRows.row2].map((tech, idx) => (
                <span
                  key={`r2-${idx}-${tech}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-1.5 font-mono text-xs font-semibold text-[var(--ink)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
                    aria-hidden="true"
                  />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <SkillGroup key={group.category} group={group} />
            ))}
          </div>
        ) : (
          <div className="cyber-card hud-corners grid items-center gap-8 rounded-3xl border border-[var(--border)] p-6 lg:grid-cols-[1fr_1fr]">
            <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-dashed border-[var(--border)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-14 rounded-full border border-[var(--accent)]/25"
              />
              <div className="neon-glow z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[var(--surface-solid)] text-center">
                <span className="font-mono text-[10px] text-[var(--accent)]">CORE</span>
                <span className="font-display text-xs font-bold text-[var(--ink)]">
                  Full-Stack
                </span>
              </div>

              {skillGroups.map((group, idx) => {
                const angle = (idx / skillGroups.length) * Math.PI * 2 - Math.PI / 2;
                const radiusPct = 42;
                const left = 50 + Math.cos(angle) * radiusPct;
                const top = 50 + Math.sin(angle) * radiusPct;
                const active = idx === selectedClusterIdx;

                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setSelectedClusterIdx(idx)}
                    aria-pressed={active}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute z-20 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                      active
                        ? 'neon-glow border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border-[var(--border)] bg-[var(--surface-solid)] text-[var(--ink)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {group.category.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            {selectedCluster && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-6">
                <p className="font-mono text-xs text-[var(--accent)]">
                  {'// CLUSTER INSPECTOR'}
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)]">
                  {selectedCluster.category}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  {selectedCluster.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {selectedCluster.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)]"
                    >
                      <span>{item.name}</span>
                      {item.level && (
                        <span className="font-mono text-[10px] text-[var(--accent)]">
                          {item.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Reveal>
    </section>
  );
}
