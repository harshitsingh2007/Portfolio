'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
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
      { rootMargin: '-32% 0px -52% 0px', threshold: [0, 0.2, 0.45] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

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
    <header className="no-print sticky top-0 z-40 border-b-2 border-[var(--section-divider)] bg-[color-mix(in_oklab,var(--bg)_94%,transparent)] backdrop-blur-sm">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border-2 focus:border-[var(--edge)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <div className="site-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight whitespace-nowrap text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border-2 border-[var(--edge)] bg-[var(--surface)] font-mono text-xs font-bold text-[var(--accent)] shadow-[2px_2px_0_var(--shadow)]"
            aria-hidden="true"
          >
            HS
          </span>
          <span>{siteConfig.brandName}</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          {/* Desktop navigation aligned cleanly beside actions */}
          <nav
            aria-label="Primary"
            data-scrollspy
            className="hidden items-center gap-1 md:flex"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive = isHome && activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={resolveHref(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-2.5 py-1.5 text-sm font-semibold transition-colors after:absolute after:right-2.5 after:bottom-0 after:left-2.5 after:h-[2px] after:origin-left after:bg-[var(--accent)] after:transition-transform ${
                    isActive
                      ? 'target-current text-[var(--accent)] after:scale-x-100'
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
              className="box-btn hidden min-h-9 shrink-0 items-center gap-1.5 bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <kbd className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold">
                <span>⌘</span>
                <span>K</span>
              </kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="box-btn inline-flex min-h-9 min-w-9 items-center justify-center bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Native <dialog> mobile navigation drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(20rem,86vw)] border-l-2 border-[var(--edge)] bg-[var(--bg)] p-6 text-[var(--ink)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b-2 border-[var(--border)] pb-4">
          <span className="text-base font-bold tracking-tight">
            {siteConfig.brandName}
          </span>
          <button
            type="button"
            onClick={closeDrawer}
            autoFocus
            aria-label="Close navigation menu"
            className="box-btn inline-flex min-h-9 min-w-9 items-center justify-center bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1.5">
          {siteConfig.navLinks.map((item) => {
            const isActive = isHome && activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={resolveHref(item.href)}
                onClick={closeDrawer}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-md border-2 px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-transparent text-[var(--ink)] hover:border-[var(--edge)] hover:bg-[var(--surface)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={siteConfig.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeDrawer}
            className="rounded-md border-2 border-transparent px-3.5 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--edge)] hover:bg-[var(--surface)]"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => {
              closeDrawer();
              triggerCommandPalette();
            }}
            className="box-btn mt-4 flex items-center justify-between bg-[var(--surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink)]"
          >
            <span>Command Palette</span>
            <kbd className="font-mono text-[11px] text-[var(--ink-muted)]">
              Ctrl/⌘ + K
            </kbd>
          </button>
        </nav>
      </dialog>
    </header>
  );
}
