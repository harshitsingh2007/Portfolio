'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Database,
  MonitorPlay,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import type { PortalDetail } from '@/data/projects';

const PORTAL_ICONS = {
  patient: UserCheck,
  doctor: Stethoscope,
  admin: BarChart3,
  kiosk: MonitorPlay,
  'ml-studio': Activity,
  'db-inspector': Database,
} as const;

export function AiQueuePortals({ portals }: { portals: PortalDetail[] }) {
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activePortal = portals[selectedIndex] ?? portals[0];

  if (!activePortal) return null;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % portals.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + portals.length) % portals.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = portals.length - 1;
    else return;

    e.preventDefault();
    setSelectedIndex(next);
    const btn = tabRefs.current[next];
    btn?.focus();
    btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section aria-labelledby="portals-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            {'// 6 COORDINATED PORTALS'}
          </p>
          <h2
            id="portals-heading"
            className="font-display mt-1 text-2xl font-bold text-[var(--ink)]"
          >
            Role-Scoped Interfaces Across the Hospital
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          {selectedIndex + 1} / {portals.length}
        </span>
      </div>

      {/* Single-row scrollable tablist per modern-web-guidance tabs pattern */}
      <div
        role="tablist"
        aria-label="Hospital platform portals"
        className="flex gap-2 overflow-x-auto pb-2"
      >
        {portals.map((portal, idx) => {
          const selected = idx === selectedIndex;
          const Icon = PORTAL_ICONS[portal.id as keyof typeof PORTAL_ICONS] ?? Activity;
          return (
            <button
              key={portal.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`portal-tab-${portal.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-2xl border px-4 py-2 text-xs font-semibold transition-colors ${
                selected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{portal.name}</span>
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0 border-b-[3px] border-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`portal-tab-${activePortal.id}`}
        tabIndex={0}
        className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activePortal.id}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                {activePortal.name}
              </h3>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-xs text-[var(--accent)]">
                {activePortal.role}
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {activePortal.summary}
            </p>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {activePortal.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/75 p-3.5 text-xs leading-relaxed text-[var(--ink)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
