'use client';

import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';

const HeroScene3D = dynamic(
  () => import('./HeroScene3D').then((mod) => mod.HeroScene3D),
  {
    ssr: false,
    loading: () => <StaticOrbFallback />,
  },
);

function StaticOrbFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center rounded-3xl"
    >
      <svg viewBox="0 0 240 240" className="h-52 w-52 opacity-75">
        <circle
          cx="120"
          cy="120"
          r="84"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.4"
          strokeDasharray="6 6"
          strokeWidth="1.5"
        />
        <polygon
          points="120,28 200,74 200,166 120,212 40,166 40,74"
          fill="none"
          stroke="var(--accent-2)"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <circle cx="120" cy="120" r="32" fill="var(--accent-soft)" />
      </svg>
    </div>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export function HeroCanvasWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canRender3D, setCanRender3D] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || reduced || !hasWebGLSupport()) return;

    const frame = requestAnimationFrame(() => setCanRender3D(true));
    const el = containerRef.current;
    if (!el) return () => cancelAnimationFrame(frame);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 z-0 overflow-hidden rounded-3xl"
    >
      {canRender3D ? (
        <SceneErrorBoundary fallback={<StaticOrbFallback />}>
          <HeroScene3D active={inView} />
        </SceneErrorBoundary>
      ) : (
        <StaticOrbFallback />
      )}
    </div>
  );
}
