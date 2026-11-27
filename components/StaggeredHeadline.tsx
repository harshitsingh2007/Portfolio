'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function StaggeredHeadline({ text }: { text: string }) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <h1
        id="hero-heading"
        tabIndex={-1}
        className="font-display headline-gradient text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[3.35rem]"
      >
        {text}
      </h1>
    );
  }

  return (
    <h1
      id="hero-heading"
      tabIndex={-1}
      aria-label={text}
      className="font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[3.35rem]"
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.42,
            delay: 0.04 * idx,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="headline-gradient mr-[0.26em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}
