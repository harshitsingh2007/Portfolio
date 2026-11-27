'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';

interface PaletteAction {
  id: string;
  label: string;
  group: 'Navigation' | 'Projects' | 'Actions & Socials';
  keywords: string;
  kind: 'route' | 'external' | 'copy';
  target: string;
}

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions: PaletteAction[] = useMemo(
    () => [
      ...siteConfig.navLinks.map((nav) => ({
        id: `nav-${nav.sectionId}`,
        label: `Go to ${nav.label}`,
        group: 'Navigation' as const,
        keywords: `${nav.label} section jump`,
        kind: 'route' as const,
        target: `/${nav.href}`,
      })),
      {
        id: 'nav-resume',
        label: 'View Print-Friendly Resume',
        group: 'Navigation',
        keywords: 'cv pdf resume education experience',
        kind: 'route',
        target: '/resume',
      },
      {
        id: 'nav-blog',
        label: 'Browse All Build Log Posts',
        group: 'Navigation',
        keywords: 'blog mdx articles writing bugs',
        kind: 'route',
        target: '/blog',
      },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        label: `Case Study: ${p.title}`,
        group: 'Projects' as const,
        keywords: `${p.title} ${p.subtitle} ${p.techStack.join(' ')}`,
        kind: 'route' as const,
        target: `/work/${p.slug}`,
      })),
      {
        id: 'action-copy-email',
        label: `Copy Email (${siteConfig.email})`,
        group: 'Actions & Socials',
        keywords: 'email mail contact clipboard copy',
        kind: 'copy',
        target: siteConfig.email,
      },
      {
        id: 'social-github',
        label: 'Open GitHub Profile',
        group: 'Actions & Socials',
        keywords: 'github code repos harshitsingh2007',
        kind: 'external',
        target: siteConfig.socials.github,
      },
      {
        id: 'social-leetcode',
        label: 'Open LeetCode Profile',
        group: 'Actions & Socials',
        keywords: 'leetcode dsa problems harshit_singh2007',
        kind: 'external',
        target: siteConfig.socials.leetcode,
      },
      {
        id: 'social-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Actions & Socials',
        keywords: 'linkedin connect network',
        kind: 'external',
        target: siteConfig.socials.linkedin,
      },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  const openModal = () => {
    setQuery('');
    setSelectedIndex(0);
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialogRef.current?.open) {
          closeModal();
        } else {
          openModal();
        }
      }
    };
    const onCustomOpen = () => openModal();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);

    // Safari fallback for light-dismiss when <dialog closedby="any"> is unsupported
    const dialog = dialogRef.current;
    let cleanupBackdrop = () => {};
    if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
      cleanupBackdrop();
    };
  }, []);

  const executeAction = async (action: PaletteAction) => {
    if (action.kind === 'copy') {
      try {
        await navigator.clipboard.writeText(action.target);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          closeModal();
        }, 700);
      } catch {
        closeModal();
      }
      return;
    }

    closeModal();
    if (action.kind === 'external') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
      return;
    }

    router.push(action.target);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (!filtered.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[selectedIndex];
      if (target) void executeAction(target);
    }
  };

  const getIcon = (action: PaletteAction) => {
    if (action.kind === 'copy') {
      return copied ? (
        <Check className="h-4 w-4 text-[var(--status-live)]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      );
    }
    if (action.group === 'Projects') {
      return <FolderGit2 className="h-4 w-4" aria-hidden="true" />;
    }
    if (action.kind === 'external') {
      return <ArrowUpRight className="h-4 w-4" aria-hidden="true" />;
    }
    if (action.target === '/resume') {
      return <FileText className="h-4 w-4" aria-hidden="true" />;
    }
    if (action.target === '/blog') {
      return <Sparkles className="h-4 w-4" aria-hidden="true" />;
    }
    return <Hash className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--ink)] shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
        <label
          htmlFor="command-palette-input"
          id="command-palette-title"
          className="visually-hidden"
        >
          Quick navigation and actions
        </label>
        <input
          ref={inputRef}
          id="command-palette-input"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Search sections, case studies, or copy email..."
          className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
        />
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close command palette"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-[var(--ink-muted)]">
            No matching commands for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul className="space-y-1">
            {filtered.map((action, index) => {
              const active = index === selectedIndex;
              return (
                <li key={action.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => void executeAction(action)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--ink)] hover:bg-[var(--surface-muted)]'
                    }`}
                  >
                    <span className="flex items-center gap-3 font-medium">
                      {getIcon(action)}
                      <span>
                        {action.kind === 'copy' && copied
                          ? 'Copied email!'
                          : action.label}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {action.group}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
        <span>Use ↑ ↓ to navigate · Enter to select</span>
        <span>Esc to close</span>
      </div>
    </dialog>
  );
}
