'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/data/site';

export function RotatingRole() {
  const prefersReduced = useReducedMotion();
  const roles = siteConfig.roleSequence;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState<number>(roles[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;

    const current = roles[roleIndex] ?? roles[0];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charCount < current.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 55);
    } else if (!deleting && charCount === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 30);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [charCount, deleting, prefersReduced, roleIndex, roles]);

  if (prefersReduced) {
    return (
      <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent)] sm:text-sm">
        {siteConfig.tagline}
      </p>
    );
  }

  const activeWord = (roles[roleIndex] ?? roles[0]).slice(0, charCount);

  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
      <span className="text-[var(--ink-muted)]" aria-hidden="true">
        {roles.slice(0, roleIndex).join(' → ')}
        {roleIndex > 0 ? ' → ' : ''}
      </span>
      <span className="font-semibold text-[var(--accent)]" aria-live="off">
        {activeWord}
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-[var(--accent)]"
        />
      </span>
      <span className="visually-hidden">{siteConfig.tagline}</span>
    </div>
  );
}
