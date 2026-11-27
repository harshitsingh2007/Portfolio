import Link from 'next/link';
import { ArrowRight, BookText } from 'lucide-react';
import type { BlogPostMeta } from '@/lib/mdx';
import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';
import { SpotlightCard } from './SpotlightCard';

export function BuildLogSection({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <section
      id="blog"
      tabIndex={-1}
      aria-labelledby="blog-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <Reveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              <ScrambleText text="// 06 — BUILD LOG" />
            </p>
            <h2
              id="blog-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
            >
              Real bugs &amp; architecture notes
            </h2>
            <p className="mt-2 max-w-xl text-base text-[var(--ink-muted)]">
              Notes from debugging Socket.IO quiz battles, Cloudinary upload pipelines,
              and Next.js App Router performance.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>All posts</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <SpotlightCard key={post.slug} tilt={false} className="p-6">
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                      {post.category}
                    </span>
                    <span className="text-[var(--ink-muted)]">{post.readingTime}</span>
                  </div>

                  <h3 className="font-display mt-4 text-lg leading-snug font-bold text-[var(--ink)]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[var(--accent)]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs">
                  <time
                    dateTime={post.date}
                    className="font-mono text-[var(--ink-muted)]"
                  >
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                  >
                    <BookText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read note</span>
                  </Link>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
