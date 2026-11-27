'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { TimelineEntry } from '@/data/skills';

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-6"
    >
      <div className="mb-5 flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-[var(--ink)]">Started</h3>
        <span className="font-mono text-xs text-[var(--accent)]">2024 → 2026</span>
      </div>

      <div className="relative pl-6">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute top-1.5 bottom-1.5 left-1.5 w-[2px] bg-[var(--border)]"
        />

        {/* Animated drawing gradient line */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { scaleY: lineScale }}
          className="absolute top-1.5 bottom-1.5 left-1.5 w-[2px] origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-[var(--highlight)]"
        />

        <ol className="space-y-5">
          {entries.map((entry, idx) => (
            <motion.li
              key={`${entry.date}-${entry.title}`}
              initial={prefersReduced ? false : { opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
              className="relative"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReduced ? false : { scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="absolute top-1.5 -left-[22.5px] h-3 w-3 rounded-full border-2 border-[var(--surface-solid)] bg-[var(--accent)] shadow-[0_0_10px_var(--glow-accent)]"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {entry.date}
                </span>
                <span className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--ink-muted)]">
                  {entry.status ?? entry.kind}
                </span>
              </div>

              <div className="mt-1">
                {entry.href ? (
                  <Link
                    href={entry.href}
                    className="font-display inline-flex items-center gap-1 text-base font-bold text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    <span>{entry.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <h4 className="font-display text-base font-bold text-[var(--ink)]">
                    {entry.title}
                  </h4>
                )}
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {entry.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
