'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/data/site';

export function CurrentlyLearningCard() {
  const items = siteConfig.currentlyLearning;
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [items.length, paused, prefersReduced]);

  const active = items[activeIndex] ?? items[0];
  if (!active) return null;

  return (
    <div className="box-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-bold text-[var(--ink)]">Currently focused on</h3>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play focus rotation' : 'Pause focus rotation'}
          className="box-btn inline-flex min-h-8 items-center gap-1.5 bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <div
        className="mt-4 flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Current learning tracks"
      >
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveIndex(idx);
                setPaused(true);
              }}
              className={`min-h-8 rounded-md border-2 px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-[var(--edge)] bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--edge)] hover:text-[var(--ink)]'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-[var(--ink)]">{active.title}</p>
          <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
            {active.tag}
          </span>
        </div>
        <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">
          {active.detail}
        </p>
      </div>
    </div>
  );
}
