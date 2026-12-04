import Image from 'next/image';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { WARM_BLUR_DATA_URL } from '@/lib/blur';

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[1.28fr_0.92fr] lg:gap-14">
          {/* Left column: Open editorial typography over subtle graph grid */}
          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink)]">
                <span
                  className="h-2 w-2 rounded-[2px] bg-[var(--status-live)]"
                  aria-hidden="true"
                />
                <span>{siteConfig.availabilityText}</span>
              </span>
            </div>

            <h1
              id="hero-heading"
              tabIndex={-1}
              className="max-w-[20ch] text-[clamp(2rem,1.35rem+2.8vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[var(--ink)] lg:text-[3.6rem]"
            >
              {siteConfig.heroHeadline}
            </h1>

            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {siteConfig.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="box-btn inline-flex min-h-11 items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)]"
              >
                <span>See my work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="box-btn inline-flex min-h-11 items-center gap-2 bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get in touch</span>
              </a>

              <a
                href={siteConfig.resumePdfPath}
                download="Harshit-Singh-Resume.pdf"
                className="box-btn inline-flex min-h-11 items-center gap-1.5 bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right column: Tilted chartreuse backing, white Polaroid frame, coral sticker */}
          <div className="mx-auto w-full max-w-[390px] px-2 pt-3 lg:ml-auto">
            <figure className="relative">
              <div className="relative">
                {/* Chartreuse tilted backing card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[2.5deg] rounded-[14px] bg-[#d6ea38]"
                />

                {/* Coral corner sticker */}
                <span className="pointer-events-none absolute -top-2.5 -right-2 z-20 rotate-[2.5deg] rounded-[4px] bg-[#ff8c73] px-3.5 py-1.5 font-mono text-xs font-medium text-[#111318] shadow-[0_2px_6px_rgba(0,0,0,0.16)] sm:-right-3 sm:text-[13px]">
                  Build with purpose
                </span>

                {/* White Polaroid-style card frame */}
                <div className="relative z-10 -rotate-[0.75deg] rounded-[12px] border border-black/15 bg-white p-2.5 shadow-[0_10px_24px_rgba(0,0,0,0.16)] sm:p-3">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[6px] bg-[var(--surface-muted)]">
                    <Image
                      src={siteConfig.avatar.src}
                      alt={siteConfig.avatar.alt}
                      width={siteConfig.avatar.width}
                      height={siteConfig.avatar.height}
                      priority
                      fetchPriority="high"
                      placeholder="blur"
                      blurDataURL={WARM_BLUR_DATA_URL}
                      sizes="(max-width: 1024px) 90vw, 390px"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <figcaption className="mt-5 font-mono text-xs text-[var(--ink-muted)] sm:text-[13px]">
                <span aria-hidden="true" className="mr-2 font-bold text-[var(--ink)]">
                  —
                </span>
                <span>Curious by nature. Builder by habit.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
