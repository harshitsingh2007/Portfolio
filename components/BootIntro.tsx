'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '@/data/site';

const SESSION_KEY = 'harshit_portfolio_boot_v2';

export function BootIntro() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!siteConfig.features.bootIntroEnabled) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return;
    } catch {
      return;
    }

    const startFrame = requestAnimationFrame(() => setShow(true));
    const startTime = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore storage errors
          }
          setShow(false);
        }, 200);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // ignore
        }
        setShow(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(startFrame);
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="Portfolio initialization"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070d]/95 px-6 backdrop-blur-md"
        >
          <div className="w-full max-w-md rounded-2xl border border-cyan-400/25 bg-[#0b1020] p-6 font-mono text-xs text-slate-200 shadow-[0_0_50px_-12px_rgba(34,211,238,0.4)]">
            <div className="flex items-center justify-between text-cyan-400">
              <span>SYS://HARSHIT.DEV</span>
              <span>{progress}%</span>
            </div>

            <div className="mt-4 space-y-1.5 text-slate-400">
              <p>&gt; Mounting App Router telemetry...</p>
              <p>&gt; Loading AI Queue &amp; Case Study modules...</p>
              <p className="text-cyan-300">&gt; Initializing portfolio… {progress}%</p>
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-300 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full border border-slate-700 px-3 py-1 text-[11px] text-slate-300 hover:border-cyan-400 hover:text-cyan-300"
              >
                Skip intro (Esc)
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
