'use client';

import { useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { siteConfig } from '@/data/site';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS = [
  'Explain the AI Queue System architecture',
  'What did Harshit build in NEXTNOVA?',
  'What are his hackathon & LeetCode milestones?',
];

export function AskAiWidget() {
  if (!siteConfig.features.askAiEnabled) {
    return null;
  }

  return <AskAiWidgetInner />;
}

function AskAiWidgetInner() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hi! Ask me about Harshit's projects (AI Queue System, CODE-CRAFTS, NEXTNOVA), tech stack, internships, or achievements.",
    },
  ]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as { answer?: string; error?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data.answer ||
            data.error ||
            'Sorry, I could not generate a response right now.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Network error contacting /api/chat. Check the sections above or email Harshit directly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6">
      {open && (
        <section
          aria-label="Ask AI about Harshit"
          className="mb-3 flex w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-4 py-3">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-[var(--ink)]">
                Ask AI about {siteConfig.shortName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI assistant"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-6 bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'mr-4 border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">Thinking...</p>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] px-3 py-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendPrompt(prompt)}
                className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendPrompt(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--border)] p-3"
          >
            <label htmlFor="ask-ai-input" className="visually-hidden">
              Ask a question about Harshit Singh
            </label>
            <input
              id="ask-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
              }}
              placeholder="Ask about projects or stack..."
              className="min-h-10 flex-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Hide AI assistant' : 'Ask AI about Harshit'}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-[var(--bg)] shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <Bot className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        <span>Ask AI about me</span>
      </button>
    </div>
  );
}
