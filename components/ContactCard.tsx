'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function ContactCard() {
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
    <div className="flex min-w-0 flex-col justify-between rounded-lg border-2 border-[var(--edge)] bg-[var(--accent)] p-6 text-[var(--accent-ink)] shadow-[5px_5px_0_var(--shadow)] sm:p-8 lg:col-span-5">
      <div className="space-y-4">
        <h3 className="max-w-[18ch] text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
          Have a role, product idea, or engineering problem?
        </h3>
        <p className="max-w-[44ch] text-sm leading-relaxed opacity-90 sm:text-base">
          Email me directly, connect on LinkedIn or GitHub, or send a note through the
          form. Either way, you reach me directly.
        </p>

        <div className="pt-2">
          <a
            href={`mailto:${siteConfig.email}?subject=${encodedSubject}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-[#071318] bg-[#0b0c0f] px-5 py-2.5 text-sm font-bold text-[#f3efe7] shadow-[3px_3px_0_#071318] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email me directly</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-8 space-y-4 border-t border-current/25 pt-5">
        <div>
          <p className="text-xs font-semibold opacity-85">Direct email</p>
          <p className="mt-0.5 font-mono text-base font-bold sm:text-lg">
            {siteConfig.email}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border-2 border-[#071318] bg-[#ffffff] px-3.5 py-1.5 text-xs font-bold text-[#0b0c0f] shadow-[2px_2px_0_#071318] transition-transform hover:-translate-y-0.5"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMailOpen((prev) => !prev)}
            aria-expanded={mailOpen}
            aria-controls="write-email-options"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border-2 border-[#071318] bg-[#ffffff] px-3.5 py-1.5 text-xs font-bold text-[#0b0c0f] shadow-[2px_2px_0_#071318] transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Write email</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${mailOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {copied ? `Copied ${siteConfig.email} to clipboard` : ''}
        </p>

        {mailOpen && (
          <div id="write-email-options" className="flex flex-wrap gap-2 pt-1">
            {mailOptions.map((option) => (
              <a
                key={option.label}
                href={option.href}
                target={option.external ? '_blank' : undefined}
                rel={option.external ? 'noopener noreferrer' : undefined}
                className="inline-flex min-h-8 items-center gap-1 rounded border border-[#071318] bg-[#0b0c0f] px-3 text-xs font-semibold text-[#f3efe7] hover:opacity-90"
              >
                <span>{option.label}</span>
                {option.external && (
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-4 border-t border-current/25 pt-3 text-xs font-bold">
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80"
          >
            <span>GitHub (@{siteConfig.socials.githubUsername})</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
