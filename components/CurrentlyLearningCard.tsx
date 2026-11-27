'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Sparkles } from 'lucide-react';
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
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length, paused, prefersReduced]);

  const active = items[activeIndex] ?? items[0];
  if (!active) return null;

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold text-[var(--ink)]">
            Currently focused on
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play focus rotation' : 'Pause focus rotation'}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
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
        className="mt-4 flex flex-wrap gap-2"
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
              className={`min-h-8 rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
                isSelected
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <motion.div
        key={active.id}
        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-base font-bold text-[var(--ink)]">
            {active.title}
          </p>
          <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
            {active.tag}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
          {active.detail}
        </p>
      </motion.div>
    </div>
  );
}
