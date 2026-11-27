import type { ComponentPropsWithoutRef } from 'react';

export const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      className="font-display mt-8 mb-3 text-2xl font-bold tracking-tight text-[var(--ink)]"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      className="font-display mt-6 mb-2 text-lg font-bold text-[var(--ink)]"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p className="my-4 text-base leading-relaxed text-[var(--ink-muted)]" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      className="my-4 list-disc space-y-2 pl-5 text-base text-[var(--ink-muted)]"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-5 text-base text-[var(--ink-muted)]"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => (
    <li className="leading-relaxed" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-semibold text-[var(--ink)]" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<'a'>) => (
    <a
      className="font-medium text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      className="my-5 rounded-r-2xl border-l-4 border-[var(--accent)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--ink)]"
      {...props}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<'pre'>) => (
    <pre
      role="region"
      aria-label="Code snippet"
      tabIndex={0}
      className="my-5 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[#171614] p-4 font-mono text-xs leading-relaxed text-[#f3efe6]"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<'code'>) => (
    <code
      className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--ink)] [[data-rehype-pretty-code-figure]_&]:bg-transparent [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-inherit"
      {...props}
    />
  ),
};
