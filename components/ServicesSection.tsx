'use client';

import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';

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
      className="section-band-alt py-14 sm:py-20"
    >
      <div className="site-container space-y-8">
        <header className="space-y-2">
          <h2
            id="services-heading"
            className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
          >
            What I can build
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-[var(--ink-muted)]">
            Practical full-stack development across web interfaces, backend APIs, and
            applied AI integrations.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="box-card flex h-full flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <h3 className="text-xl font-bold text-[var(--ink)]">{service.title}</h3>
                <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-[var(--border)] pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-mono text-xs text-[var(--ink)]"
                    >
                      <span
                        className="h-1.5 w-1.5 bg-[var(--accent)]"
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
                className="box-btn mt-6 inline-flex min-h-10 w-fit items-center gap-2 bg-[var(--bg)] px-4 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
