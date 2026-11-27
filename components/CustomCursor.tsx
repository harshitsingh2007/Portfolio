'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverView, setHoverView] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      if (!document.hidden) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      const target = e.target as HTMLElement | null;
      setHoverView(Boolean(target?.closest('[data-cursor="view"]')));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-50">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-2 w-2 rounded-full bg-[var(--accent)] transition-opacity duration-150 ${
          visible && !hoverView ? 'opacity-95' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          hoverView
            ? 'h-14 w-14 border-[var(--accent)] bg-[var(--accent)]/90 text-[var(--accent-ink)] shadow-[0_0_20px_var(--glow-accent)]'
            : 'h-8 w-8 border-[var(--accent)]/55 bg-transparent'
        }`}
      >
        {hoverView && (
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
            VIEW
          </span>
        )}
      </div>
    </div>
  );
}
