'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Code2, LayoutGrid, MoveHorizontal } from 'lucide-react';
import { allCaseStudyProjects, projects, type ProjectCategory } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'AI',
  'Frontend',
  'Learning',
];

export function ProjectCarousel() {
  const prefersReduced = useReducedMotion();
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [layoutMode, setLayoutMode] = useState<'scroll' | 'grid'>('scroll');
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const featuredCount = projects.length;

  useEffect(() => {
    if (layoutMode !== 'scroll' || prefersReduced) return;
    const section = pinSectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = Math.max(0, track.scrollWidth - section.clientWidth);
      if (distance <= 24) return;

      const tween = gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.7,
          start: 'top 92px',
          end: () => `+=${distance}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              featuredCount - 1,
              Math.round(self.progress * (featuredCount - 1)),
            );
            setActiveSlide(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [featuredCount, layoutMode, prefersReduced]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return allCaseStudyProjects;
    return allCaseStudyProjects.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="space-y-12">
      {/* Featured Work: Desktop Horizontal GSAP ScrollTrigger + Mobile Stack */}
      <div ref={pinSectionRef} className="space-y-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
              {layoutMode === 'scroll'
                ? `0${activeSlide + 1} / 0${featuredCount}`
                : `${featuredCount} featured`}
            </span>
            <span className="hidden font-mono text-xs text-[var(--ink-muted)] lg:inline">
              {layoutMode === 'scroll'
                ? 'Scroll to glide horizontally across flagship builds'
                : 'Showing static featured grid'}
            </span>
          </div>

          <div className="hidden items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 lg:inline-flex">
            <button
              type="button"
              onClick={() => setLayoutMode('scroll')}
              aria-pressed={layoutMode === 'scroll'}
              className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                layoutMode === 'scroll'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pinned Scroll</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              aria-pressed={layoutMode === 'grid'}
              className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                layoutMode === 'grid'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Static Grid</span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className={
            layoutMode === 'scroll'
              ? 'flex flex-col gap-6 lg:w-max lg:flex-row lg:items-stretch lg:gap-7'
              : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {projects.map((project) => (
            <div
              key={project.slug}
              className={
                layoutMode === 'scroll'
                  ? 'w-full lg:w-[min(36rem,46vw)] lg:shrink-0'
                  : 'w-full'
              }
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Complete Project & Repo Archive */}
      <div className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              {'// PROJECT DIRECTORY & REPO ARCHIVE'}
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)]">
              Explore by Track
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Filter full-stack systems, AI builds, frontend UI sandboxes, and learning
              repositories.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isSelected}
                  className={`relative min-h-9 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? 'text-[var(--accent-ink)]'
                      : 'border border-[var(--border)] bg-[var(--bg)]/70 text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="neon-glow absolute inset-0 -z-10 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout={!prefersReduced}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((item) => (
              <motion.div
                key={item.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
              >
                <SpotlightCard
                  tilt={false}
                  hudCorners={false}
                  cursorView
                  className="h-full p-4"
                >
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span
                          className={
                            item.status === 'Flagship'
                              ? 'font-semibold text-[var(--highlight)]'
                              : 'text-[var(--accent)]'
                          }
                        >
                          {item.status}
                        </span>
                        <span className="text-[var(--ink-muted)]">
                          {item.categories.join(' · ')}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-base font-bold text-[var(--ink)]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {item.problemSolved}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3 text-xs font-semibold">
                      <Link
                        href={`/work/${item.slug}`}
                        className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Case study</span>
                      </Link>
                      <span className="text-[var(--border)]" aria-hidden="true">
                        ·
                      </span>
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent)]"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repo</span>
                      </a>
                      {item.liveUrl && (
                        <>
                          <span className="text-[var(--border)]" aria-hidden="true">
                            ·
                          </span>
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[var(--ink)] hover:text-[var(--accent)]"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </>
                      )}
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
