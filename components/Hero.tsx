import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, Download, FileText, Mail } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { WARM_BLUR_DATA_URL } from '@/lib/blur';
import { RotatingRole } from './RotatingRole';
import { HeroCanvasWrapper } from './HeroCanvasWrapper';
import { MagneticButton } from './MagneticButton';
import { StaggeredHeadline } from './StaggeredHeadline';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-18 sm:pb-24"
    >
      {/* Cyber-clinical aurora mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="aurora-blob absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-400/15" />
        <div className="aurora-blob absolute top-10 right-1/6 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/20" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--ink)] backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--status-live)] shadow-[0_0_8px_var(--status-live)]"
                  aria-hidden="true"
                />
                <span>{siteConfig.availabilityText}</span>
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {'// 00 — INIT'}
              </span>
            </div>

            <RotatingRole />

            <StaggeredHeadline text={siteConfig.heroHeadline} />

            <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {siteConfig.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                href="#work"
                className="neon-glow inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>See my work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-2.5 text-sm font-semibold text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get in touch</span>
              </MagneticButton>

              <div className="flex items-center gap-3 sm:ml-2">
                <a
                  href={siteConfig.resumePdfPath}
                  download="Harshit-Singh-Resume.pdf"
                  className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-[var(--ink-muted)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
                <span className="text-[var(--border)]" aria-hidden="true">
                  /
                </span>
                <Link
                  href="/resume"
                  className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-medium text-[var(--ink-muted)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View CV</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:ml-auto">
            <HeroCanvasWrapper />

            <figure className="cyber-card hud-corners relative z-10 overflow-hidden rounded-3xl border border-[var(--border)] p-3">
              <div className="relative aspect-[440/520] w-full overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
                <Image
                  src={siteConfig.avatar.src}
                  alt={siteConfig.avatar.alt}
                  width={siteConfig.avatar.width}
                  height={siteConfig.avatar.height}
                  priority
                  fetchPriority="high"
                  placeholder="blur"
                  blurDataURL={WARM_BLUR_DATA_URL}
                  sizes="(max-width: 640px) 92vw, 380px"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-xs text-[var(--ink-muted)]">
                <span>{siteConfig.name}</span>
                <span className="text-[var(--accent)]">
                  @{siteConfig.socials.githubUsername}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
