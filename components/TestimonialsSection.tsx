import { Quote } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  // Hidden until real testimonials are added in data/site.ts
  if (siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            What people say
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {siteConfig.testimonials.map((item) => (
            <figure
              key={item.id}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <Quote className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <blockquote className="mt-3 text-base leading-relaxed text-[var(--ink)]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                <span className="font-semibold text-[var(--ink)]">{item.author}</span> ·{' '}
                {item.role}
                {item.company ? `, ${item.company}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
