'use client';

import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  cursorView?: boolean;
  hudCorners?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  tilt = true,
  cursorView = false,
  hudCorners = true,
}: SpotlightCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = tilt ? ((py - 50) / 50) * -4.2 : 0;
    const ry = tilt ? ((px - 50) / 50) * 4.2 : 0;
    setCoords({ x: px, y: py, rx, ry, active: true });
  };

  const handleLeave = () => {
    setCoords({ x: 50, y: 50, rx: 0, ry: 0, active: false });
  };

  return (
    <div
      ref={ref}
      data-cursor={cursorView ? 'view' : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        prefersReduced
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg)`,
              transition: coords.active
                ? 'transform 90ms ease-out'
                : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={`cyber-card relative overflow-hidden rounded-3xl border border-[var(--border)] ${
        hudCorners ? 'hud-corners' : ''
      } ${className}`}
    >
      {!prefersReduced && coords.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, rgba(34, 211, 238, 0.14), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
