import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getAllBlogPosts } from '@/lib/mdx';

export const metadata: Metadata = {
  title: 'Build Log — Engineering Notes & Bug Hunts',
  description:
    'Debugging stories, Socket.IO state sync notes, and Next.js App Router performance learnings by Harshit Singh.',
  alternates: {
    canonical: '/blog',
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllBlogPosts();

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to home</span>
      </Link>

      <header className="mt-6 space-y-3">
        <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
          Build Log
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
          Notes from shipping software
        </h1>
        <p className="max-w-2xl text-base text-[var(--ink-muted)]">
          MDX write-ups on real bugs, backend architecture trade-offs, and performance
          optimizations across my projects and internships.
        </p>
      </header>

      <div className="mt-10 space-y-5">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="editorial-card rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent)]">
                  {post.category}
                </span>
                {post.project && (
                  <span className="text-[var(--ink-muted)]">· {post.project}</span>
                )}
              </div>
              <span className="text-[var(--ink-muted)]">
                {new Date(post.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}{' '}
                · {post.readingTime}
              </span>
            </div>

            <h2 className="font-display mt-3 text-xl font-bold text-[var(--ink)] sm:text-2xl">
              <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent)]">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              {post.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
              <ul className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
