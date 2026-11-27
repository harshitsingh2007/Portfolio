'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Command, Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeSection, setActiveSection] = useState<string>('work');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  // Scrollspy via IntersectionObserver fallback for Firefox/Safari + aria-current sync
  useEffect(() => {
    if (!isHome) return;

    const sectionIds = siteConfig.navLinks.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const handleClose = () => setDrawerOpen(false);
    dialog.addEventListener('close', handleClose);

    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, []);

  const openDrawer = () => {
    drawerRef.current?.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
    setDrawerOpen(false);
  };

  const triggerCommandPalette = () => {
    if (onOpenCommandPalette) {
      onOpenCommandPalette();
      return;
    }
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--bg)_88%,transparent)] backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="font-display inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--glow-accent)]"
            aria-hidden="true"
          />
          <span>{siteConfig.brandName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          data-scrollspy
          className="hidden items-center gap-6 md:flex"
        >
          {siteConfig.navLinks.map((item) => {
            const isActive = isHome && activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={resolveHref(item.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:origin-left after:bg-[var(--accent)] after:shadow-[0_0_10px_var(--glow-accent)] after:transition-transform ${
                  isActive
                    ? 'target-current text-[var(--accent)] drop-shadow-[0_0_8px_var(--glow-accent)] after:scale-x-100'
                    : 'text-[var(--ink-muted)] after:scale-x-0 hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerCommandPalette}
            aria-label="Open command palette"
            className="hidden min-h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick jump</span>
            <kbd className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink)]">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native <dialog> mobile navigation drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(20rem,84vw)] border-l border-[var(--border)] bg-[var(--bg)] p-6 text-[var(--ink)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <span className="font-display text-base font-bold">{siteConfig.brandName}</span>
          <button
            type="button"
            onClick={closeDrawer}
            autoFocus
            aria-label="Close navigation menu"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-6 flex flex-col gap-2">
          {siteConfig.navLinks.map((item) => {
            const isActive = isHome && activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={resolveHref(item.href)}
                onClick={closeDrawer}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/resume"
            onClick={closeDrawer}
            className="rounded-xl px-4 py-3 text-base font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)]"
          >
            Resume
          </Link>
          <button
            type="button"
            onClick={() => {
              closeDrawer();
              triggerCommandPalette();
            }}
            className="mt-4 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--ink)]"
          >
            <span>Command Palette</span>
            <kbd className="font-mono text-xs text-[var(--ink-muted)]">Ctrl/⌘ + K</kbd>
          </button>
        </nav>
      </dialog>
    </header>
  );
}
