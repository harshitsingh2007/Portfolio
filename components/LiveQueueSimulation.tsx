'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Play, RotateCcw, UserPlus } from 'lucide-react';

interface QueueToken {
  id: string;
  code: string;
  label: string;
  kind: 'emergency' | 'walkin';
  priority: 1 | 2; // 1 = Emergency, 2 = Routine Walk-in (Min-Heap order)
  seq: number;
  consultMinutes: number;
}

const INITIAL_QUEUE: QueueToken[] = [
  {
    id: 'init-1',
    code: 'W-101',
    label: 'OPD Walk-in',
    kind: 'walkin',
    priority: 2,
    seq: 1,
    consultMinutes: 7,
  },
  {
    id: 'init-2',
    code: 'W-102',
    label: 'Follow-up Check',
    kind: 'walkin',
    priority: 2,
    seq: 2,
    consultMinutes: 6,
  },
  {
    id: 'init-3',
    code: 'W-103',
    label: 'Routine Lab Review',
    kind: 'walkin',
    priority: 2,
    seq: 3,
    consultMinutes: 8,
  },
];

function heapSort(tokens: QueueToken[]): QueueToken[] {
  // Deterministic Min-Heap comparator: lower priority number first, then FIFO sequence
  return [...tokens].sort((a, b) =>
    a.priority !== b.priority ? a.priority - b.priority : a.seq - b.seq,
  );
}

export function LiveQueueSimulation() {
  const prefersReduced = useReducedMotion();
  const [queue, setQueue] = useState<QueueToken[]>(INITIAL_QUEUE);
  const [nowServing, setNowServing] = useState<string>('W-100');
  const [seqCounter, setSeqCounter] = useState(4);
  const [walkinCounter, setWalkinCounter] = useState(104);
  const [emergencyCounter, setEmergencyCounter] = useState(1);

  const addWalkIn = () => {
    const newToken: QueueToken = {
      id: `walkin-${seqCounter}`,
      code: `W-${walkinCounter}`,
      label: 'Walk-in Triage',
      kind: 'walkin',
      priority: 2,
      seq: seqCounter,
      consultMinutes: 7,
    };
    setQueue((prev) => heapSort([...prev, newToken]));
    setSeqCounter((s) => s + 1);
    setWalkinCounter((w) => w + 1);
  };

  const addEmergency = () => {
    const newToken: QueueToken = {
      id: `emerg-${seqCounter}`,
      code: `E-0${emergencyCounter}`,
      label: 'Emergency Triage',
      kind: 'emergency',
      priority: 1,
      seq: seqCounter,
      consultMinutes: 10,
    };
    setQueue((prev) => heapSort([...prev, newToken]));
    setSeqCounter((s) => s + 1);
    setEmergencyCounter((e) => e + 1);
  };

  const serveNext = () => {
    if (queue.length === 0) return;
    const [head, ...rest] = queue;
    if (head) setNowServing(head.code);
    setQueue(rest);
  };

  const resetDemo = () => {
    setQueue(INITIAL_QUEUE);
    setNowServing('W-100');
    setSeqCounter(4);
    setWalkinCounter(104);
    setEmergencyCounter(1);
  };

  const queueWithWait = queue.reduce<Array<{ token: QueueToken; estWait: number }>>(
    (acc, token) => {
      const prev = acc.at(-1);
      const estWait = prev ? prev.estWait + prev.token.consultMinutes : 4;
      acc.push({ token, estWait });
      return acc;
    },
    [],
  );

  return (
    <section
      aria-labelledby="sim-heading"
      className="cyber-card hud-corners rounded-3xl border border-[var(--border)] p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            {'// LIVE CLIENT-SIDE SIMULATION'}
          </p>
          <h2
            id="sim-heading"
            className="font-display mt-1 text-2xl font-bold text-[var(--ink)]"
          >
            Priority Min-Heap Queue Demo
          </h2>
          <p className="mt-1 max-w-xl text-sm text-[var(--ink-muted)]">
            Enqueue routine walk-ins or emergency triage tokens to watch the min-heap
            comparator <code className="font-mono text-xs">(priority, seq)</code> jump
            critical cases ahead and recalculate wait estimates live.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 text-right">
          <p className="font-mono text-[10px] tracking-wider text-[var(--accent)] uppercase">
            Now Serving · Desk 01
          </p>
          <p className="font-mono text-xl font-bold text-[var(--ink)]">{nowServing}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={addWalkIn}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add Walk-in</span>
        </button>

        <button
          type="button"
          onClick={addEmergency}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--highlight)]/60 bg-[var(--highlight-soft)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--highlight)]"
        >
          <AlertTriangle
            className="h-3.5 w-3.5 text-[var(--highlight)]"
            aria-hidden="true"
          />
          <span>Add Emergency (P1)</span>
        </button>

        <button
          type="button"
          onClick={serveNext}
          disabled={queue.length === 0}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-45"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Serve Next Token</span>
        </button>

        <button
          type="button"
          onClick={resetDemo}
          aria-label="Reset queue simulation"
          className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Animated Heap List */}
      <div className="mt-5 space-y-2.5" aria-live="polite">
        {queue.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border)] py-8 text-center font-mono text-xs text-[var(--ink-muted)]">
            Queue cleared — add a Walk-in or Emergency token above.
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {queueWithWait.map(({ token, estWait }, idx) => {
              const isEmergency = token.kind === 'emergency';

              return (
                <motion.div
                  key={token.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: 24 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
                    isEmergency
                      ? 'border-[var(--highlight)]/60 bg-[var(--highlight-soft)]'
                      : 'border-[var(--border)] bg-[var(--bg)]/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      #{idx + 1}
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                        isEmergency
                          ? 'bg-[var(--highlight)] text-[#05070d]'
                          : 'bg-[var(--surface-muted)] text-[var(--ink)]'
                      }`}
                    >
                      {token.code}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {token.label}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                        heap key: ({token.priority}, #{token.seq})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span
                      className={`rounded-full px-2.5 py-0.5 ${
                        isEmergency
                          ? 'border border-[var(--highlight)]/50 text-[var(--highlight)]'
                          : 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {isEmergency ? 'PRIORITY 1' : 'ROUTINE P2'}
                    </span>
                    <span className="font-semibold text-[var(--accent)]">
                      ~{estWait} min wait
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
