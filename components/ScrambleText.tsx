'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';

export function ScrambleText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [displayed, setDisplayed] = useState(text);
  const elRef = useRef<HTMLSpanElement>(null);
  const hasPlayedRef = useRef(false);

  const runScramble = () => {
    if (prefersReduced) {
      setDisplayed(text);
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayed(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '/' || char === '—' || char === '-') return char;
            if (idx < iteration) return text[idx] ?? char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? char;
          })
          .join(''),
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayed(text);
      }
    }, 24);
  };

  useEffect(() => {
    if (prefersReduced || !elRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(elRef.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, text]);

  return (
    <span ref={elRef} onMouseEnter={runScramble} className={className} aria-label={text}>
      {prefersReduced ? text : displayed}
    </span>
  );
}
