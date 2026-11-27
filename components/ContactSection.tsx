'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactSchema, type ContactFormValues } from '@/lib/validation';
import { ContactCard } from './ContactCard';

interface ToastState {
  type: 'success' | 'error';
  message: string;
}

export function ContactSection() {
  const [toast, setToast] = useState<ToastState | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<{ subject?: string }>;
      if (custom.detail?.subject) {
        setValue('subject', custom.detail.subject, { shouldDirty: true });
      }
    };
    window.addEventListener('prefill-contact-subject', onPrefill);
    return () => window.removeEventListener('prefill-contact-subject', onPrefill);
  }, [setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setToast(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const payload = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !payload.ok) {
        setToast({
          type: 'error',
          message:
            payload.error || 'Could not send your message right now. Please try email.',
        });
        return;
      }

      setToast({
        type: 'success',
        message:
          payload.message || 'Thanks for reaching out! Your message has been sent.',
      });
      reset();
    } catch {
      setToast({
        type: 'error',
        message: 'Network error while sending. You can also copy my email directly.',
      });
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="section-band-alt py-14 sm:py-20"
    >
      <div className="site-container space-y-8">
        <header className="space-y-2">
          <h2
            id="contact-heading"
            className="text-3xl font-extrabold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
          >
            Contact
          </h2>
          <p className="max-w-[56ch] text-base text-[var(--ink-muted)]">
            Open to software engineering internships, backend or full-stack roles, and
            technical projects.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          <ContactCard />

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-labelledby="contact-form-title"
            className="box-card min-w-0 p-6 sm:p-8 lg:col-span-7"
          >
            <h3
              id="contact-form-title"
              className="text-xl font-extrabold text-[var(--ink)]"
            >
              Send a message
            </h3>

            {/* Honeypot spam trap — invisible to real users & screen readers */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('website')}
              />
            </div>

            <div className="mt-5 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                  >
                    Your name{' '}
                    <span aria-hidden="true" className="text-[var(--accent)]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    {...register('name')}
                    className="min-h-12 w-full rounded-md border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    placeholder="Aarav Sharma"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[var(--ink)]"
                    >
                      Email address{' '}
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        *
                      </span>
                    </label>
                    <span
                      id="contact-email-hint"
                      className="text-[11px] text-[var(--ink-muted)]"
                    >
                      Format: you@example.com
                    </span>
                  </div>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    inputMode="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={
                      errors.email
                        ? 'contact-email-hint contact-email-error'
                        : 'contact-email-hint'
                    }
                    {...register('email')}
                    className="min-h-12 w-full rounded-md border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                >
                  Topic{' '}
                  <span className="text-xs font-normal text-[var(--ink-muted)]">
                    (optional)
                  </span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  enterKeyHint="next"
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  {...register('subject')}
                  className="min-h-12 w-full rounded-md border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  placeholder="Internship opportunity / Full-stack project"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                >
                  Message{' '}
                  <span aria-hidden="true" className="text-[var(--accent)]">
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  {...register('message')}
                  className="w-full rounded-md border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  placeholder="Tell me a little about what you're building or hiring for..."
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="box-btn inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>

              {toast && (
                <div
                  role={toast.type === 'error' ? 'alert' : 'status'}
                  aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
                  className={`flex items-start gap-2.5 rounded-md border-2 p-3.5 text-sm font-medium ${
                    toast.type === 'success'
                      ? 'border-emerald-600/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                      : 'border-red-600/50 bg-red-500/10 text-red-800 dark:text-red-300'
                  }`}
                >
                  {toast.type === 'success' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{toast.message}</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
