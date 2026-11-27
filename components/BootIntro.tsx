'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '@/data/site';

const SESSION_KEY = 'harshit_singh_intro_v3';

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
    const duration = 520;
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
        }, 140);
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
          aria-modal="true"
          aria-label="Portfolio loading screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.24 } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0c0f]/95 px-6"
        >
          <div className="w-full max-w-sm rounded-[4px] border border-[#262932] bg-[#111318] p-6 text-[#f3f4f6]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#262932] bg-[#181b22] font-mono text-xs font-semibold text-[#22d3ee]">
                  HS
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-tight text-[#f3f4f6]">
                    {siteConfig.brandName}
                  </p>
                  <p className="font-mono text-[11px] text-[#9ca3af]">
                    Full-Stack Developer
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#22d3ee]">{progress}%</span>
            </div>

            <div className="mt-5 h-[2px] w-full overflow-hidden bg-[#262932]">
              <div
                className="h-full bg-[#22d3ee] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#9ca3af]">
              <span>Engineering Portfolio</span>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-[2px] border border-[#262932] px-2.5 py-1 text-[11px] text-[#f3f4f6] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                Skip (Esc)
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
