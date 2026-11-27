'use client';

import { ArrowRight, Bot, Layers3, ServerCog } from 'lucide-react';
import { services } from '@/data/services';
import { ScrambleText } from './ScrambleText';
import { SpotlightCard } from './SpotlightCard';

const ICONS = [Layers3, Bot, ServerCog];

export function ServicesSection() {
  const handleSelectService = (subject: string) => {
    window.dispatchEvent(
      new CustomEvent('prefill-contact-subject', { detail: { subject } }),
    );
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="services-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            <ScrambleText text="// 02 — SERVICES" />
          </p>
          <h2
            id="services-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            What I can do
          </h2>
          <p className="mt-2 max-w-xl text-base text-[var(--ink-muted)]">
            Practical engineering across frontend interfaces, API backends, and AI-enabled
            product features.
          </p>
        </div>
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink-muted)] md:hidden">
          1 / {services.length} · swipe
        </span>
      </div>

      <div className="carousel-track md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {services.map((service, idx) => {
          const Icon = ICONS[idx] ?? Layers3;
          return (
            <SpotlightCard
              key={service.id}
              className="w-[86%] shrink-0 snap-center p-6 md:w-auto"
            >
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-[var(--ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectService(service.presetSubject)}
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
