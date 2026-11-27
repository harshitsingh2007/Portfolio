'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, Check, ChevronDown, Copy, ExternalLink, Mail } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { MagneticButton } from './MagneticButton';

export function ContactCard() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [mailOpen, setMailOpen] = useState(false);

  const encodedEmail = encodeURIComponent(siteConfig.email);
  const encodedSubject = encodeURIComponent('Hello Harshit — Portfolio Inquiry');

  const mailOptions = [
    {
      label: 'Gmail',
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}&su=${encodedSubject}`,
      external: true,
    },
    {
      label: 'Outlook',
      href: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedEmail}&subject=${encodedSubject}`,
      external: true,
    },
    {
      label: 'Default mail app',
      href: `mailto:${siteConfig.email}?subject=${encodedSubject}`,
      external: false,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="cyber-card hud-corners flex min-w-0 flex-col justify-between rounded-3xl border border-[var(--border)] p-6 sm:p-8">
      <div className="space-y-4">
        <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
          Direct Channels
        </p>
        <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
          Have a role, product idea, or engineering problem?
        </h3>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
          Book a quick call, copy my email directly, or send a note using the form. Either
          way, it reaches me directly.
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* TODO: Replace siteConfig.bookingUrl in data/site.ts with your real Cal.com / Calendly link */}
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-glow inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.bookingLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <MagneticButton
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={prefersReduced ? false : { scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={prefersReduced ? undefined : { scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2"
                >
                  <Check
                    className="h-4 w-4 text-[var(--status-live)]"
                    aria-hidden="true"
                  />
                  <span>Copied!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={prefersReduced ? false : { scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={prefersReduced ? undefined : { scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email</span>
                </motion.span>
              )}
            </AnimatePresence>
          </MagneticButton>
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {copied ? `Copied ${siteConfig.email} to clipboard` : ''}
        </p>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                Email address
              </p>
              <p className="font-mono text-sm font-semibold text-[var(--ink)]">
                {siteConfig.email}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMailOpen((prev) => !prev)}
              aria-expanded={mailOpen}
              aria-controls="write-email-options"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Write email</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${mailOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {mailOpen && (
            <div
              id="write-email-options"
              className="mt-3 flex flex-wrap gap-2 border-t border-[var(--border)] pt-3"
            >
              {mailOptions.map((option) => (
                <a
                  key={option.label}
                  href={option.href}
                  target={option.external ? '_blank' : undefined}
                  rel={option.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-3.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>{option.label}</span>
                  {option.external && (
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
