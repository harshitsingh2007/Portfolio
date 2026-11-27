'use client';

import {
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { useReducedMotion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  download?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  download,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    setOffset({
      x: Math.max(-9, Math.min(9, relX)),
      y: Math.max(-9, Math.min(9, relY)),
    });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const triggerRipple = (e: MouseEvent<HTMLElement>) => {
    if (!prefersReduced && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        id: Date.now(),
      });
      setTimeout(() => setRipple(null), 500);
    }
    onClick?.();
  };

  const sharedStyle = prefersReduced
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      };

  const innerContent = (
    <>
      {children}
      {ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/30"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        download={download}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={triggerRipple}
        style={sharedStyle}
        className={`relative overflow-hidden ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={triggerRipple}
      style={sharedStyle}
      className={`relative overflow-hidden ${className}`}
    >
      {innerContent}
    </button>
  );
}
