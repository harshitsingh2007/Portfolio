'use client';

import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Cpu, Database, Globe, Server } from 'lucide-react';

interface ArchNode {
  id: 'spa' | 'gateway' | 'postgres' | 'fastapi';
  title: string;
  subtitle: string;
  details: string[];
  accent: string;
}

const NODES: Record<ArchNode['id'], ArchNode> = {
  spa: {
    id: 'spa',
    title: 'React 18 + Vite SPA',
    subtitle: '6 Role-Scoped Portals',
    details: [
      'Patient Portal (EN/HI toggle, triage & digital boarding pass)',
      'Doctor Desk, Super Admin 360°, Waiting Room Kiosk TV, ML Studio & DB Inspector',
      'Communicates over authenticated REST + Socket.IO WebSockets',
    ],
    accent: '#22d3ee',
  },
  gateway: {
    id: 'gateway',
    title: 'Node.js / Express Gateway',
    subtitle: 'Real-Time Orchestration Core',
    details: [
      'Priority Min-Heap Engine (emergency outranks routine tokens)',
      'Tenant Isolation Middleware + JWT auth + Prisma ORM',
      'Socket.IO Room Broadcasting isolated per hospital tenant + daily midnight ticket closure',
    ],
    accent: '#8b5cf6',
  },
  postgres: {
    id: 'postgres',
    title: 'PostgreSQL',
    subtitle: 'Multi-Tenant Source of Truth',
    details: [
      'Relational clinical tables accessed via Prisma ORM',
      'Row-level tenant scoping verified across 10 live-database integration test suites',
      'Stores queues, consultation locks, audit logs, prescriptions, and tenant branding',
    ],
    accent: '#22d3ee',
  },
  fastapi: {
    id: 'fastapi',
    title: 'FastAPI ML Service',
    subtitle: 'Python Wait-Time Predictor',
    details: [
      'Per-tenant Scikit-Learn models (Random Forest, Extra Trees, HistGradientBoosting)',
      'Evaluates and selects the highest-accuracy model per hospital from CSV/Excel logs',
      'Clinical complexity heuristics fallback while custom models train',
    ],
    accent: '#f0abfc',
  },
};

export function AiQueueArchitecture({ compact = false }: { compact?: boolean }) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<ArchNode['id']>('gateway');
  const activeNode = NODES[activeId];

  const isEdgeHighlighted = (edge: 'spa-gw' | 'gw-pg' | 'gw-ml') => {
    if (edge === 'spa-gw') return activeId === 'spa' || activeId === 'gateway';
    if (edge === 'gw-pg') return activeId === 'gateway' || activeId === 'postgres';
    return activeId === 'gateway' || activeId === 'fastapi';
  };

  return (
    <figure
      aria-label="Interactive AI Queue System architecture diagram"
      className={`cyber-card hud-corners rounded-3xl border border-[var(--border)] ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
        <span className="text-[var(--accent)]">
          {'// INTERACTIVE ARCHITECTURE — HOVER OR FOCUS ANY NODE'}
        </span>
        <span>3 Services · REST + Socket.IO + FastAPI</span>
      </figcaption>

      <div className="overflow-x-auto">
        <svg
          role="img"
          aria-label="React 18 and Vite SPA connects via REST and WebSocket to Node/Express Gateway, which connects to PostgreSQL and FastAPI ML Service."
          viewBox="0 0 880 340"
          className="h-auto w-full min-w-[600px]"
        >
          <defs>
            <filter id="packetGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Paths */}
          <path
            id="path-spa-gw"
            d="M210 170 H305"
            fill="none"
            stroke={isEdgeHighlighted('spa-gw') ? '#22d3ee' : 'var(--border)'}
            strokeWidth={isEdgeHighlighted('spa-gw') ? '2.5' : '1.75'}
          />
          <path
            id="path-gw-pg"
            d="M575 130 C620 130, 625 90, 670 90"
            fill="none"
            stroke={isEdgeHighlighted('gw-pg') ? '#22d3ee' : 'var(--border)'}
            strokeWidth={isEdgeHighlighted('gw-pg') ? '2.5' : '1.75'}
          />
          <path
            id="path-gw-ml"
            d="M575 210 C620 210, 625 250, 670 250"
            fill="none"
            stroke={isEdgeHighlighted('gw-ml') ? '#f0abfc' : 'var(--border)'}
            strokeWidth={isEdgeHighlighted('gw-ml') ? '2.5' : '1.75'}
          />

          {/* Edge Labels */}
          <text
            x="257"
            y="156"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="10"
            fontFamily="monospace"
          >
            REST + WS
          </text>
          <text
            x="622"
            y="92"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="10"
            fontFamily="monospace"
          >
            Prisma
          </text>
          <text
            x="622"
            y="268"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="10"
            fontFamily="monospace"
          >
            Inference
          </text>

          {/* Animated Data Packets */}
          {!prefersReduced && (
            <g filter="url(#packetGlow)">
              <circle r="4.5" fill="#22d3ee">
                <animateMotion dur="2s" repeatCount="indefinite">
                  <mpath href="#path-spa-gw" />
                </animateMotion>
              </circle>
              <circle r="4.5" fill="#8b5cf6">
                <animateMotion dur="2.2s" begin="0.4s" repeatCount="indefinite">
                  <mpath href="#path-gw-pg" />
                </animateMotion>
              </circle>
              <circle r="4.5" fill="#f0abfc">
                <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite">
                  <mpath href="#path-gw-ml" />
                </animateMotion>
              </circle>
            </g>
          )}

          {/* Node 1: React + Vite SPA */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Inspect React 18 plus Vite SPA node"
            onMouseEnter={() => setActiveId('spa')}
            onFocus={() => setActiveId('spa')}
            onClick={() => setActiveId('spa')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="20"
              y="108"
              width="190"
              height="124"
              rx="16"
              fill="var(--surface-solid)"
              stroke={activeId === 'spa' ? '#22d3ee' : 'var(--border)'}
              strokeWidth={activeId === 'spa' ? '2.5' : '1.5'}
            />
            <text
              x="115"
              y="138"
              textAnchor="middle"
              fill="#22d3ee"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              CLIENT LAYER
            </text>
            <text
              x="115"
              y="164"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="14"
              fontWeight="700"
            >
              React 18 + Vite SPA
            </text>
            <text
              x="115"
              y="186"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="11"
            >
              Tailwind CSS · 6 Portals
            </text>
            <text
              x="115"
              y="208"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10"
              fontFamily="monospace"
            >
              Web Speech · Kiosk TV
            </text>
          </g>

          {/* Node 2: Node / Express Gateway */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Inspect Node and Express Gateway node"
            onMouseEnter={() => setActiveId('gateway')}
            onFocus={() => setActiveId('gateway')}
            onClick={() => setActiveId('gateway')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="305"
              y="46"
              width="270"
              height="248"
              rx="18"
              fill="var(--surface-solid)"
              stroke={activeId === 'gateway' ? '#8b5cf6' : 'var(--border)'}
              strokeWidth={activeId === 'gateway' ? '2.5' : '1.5'}
            />
            <text
              x="440"
              y="76"
              textAnchor="middle"
              fill="#8b5cf6"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
            >
              NODE / EXPRESS GATEWAY
            </text>

            {/* 4 internal sub-modules */}
            <rect
              x="323"
              y="92"
              width="234"
              height="40"
              rx="10"
              fill="var(--surface-muted)"
              stroke="var(--border)"
            />
            <text
              x="440"
              y="117"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="11.5"
              fontWeight="600"
            >
              Priority Min-Heap Engine
            </text>

            <rect
              x="323"
              y="142"
              width="234"
              height="40"
              rx="10"
              fill="var(--surface-muted)"
              stroke="var(--border)"
            />
            <text
              x="440"
              y="167"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="11.5"
              fontWeight="600"
            >
              Tenant Isolation Middleware
            </text>

            <rect
              x="323"
              y="192"
              width="234"
              height="40"
              rx="10"
              fill="var(--surface-muted)"
              stroke="var(--border)"
            />
            <text
              x="440"
              y="217"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="11.5"
              fontWeight="600"
            >
              Prisma ORM &amp; JWT Auth
            </text>

            <rect
              x="323"
              y="242"
              width="234"
              height="40"
              rx="10"
              fill="var(--surface-muted)"
              stroke="var(--border)"
            />
            <text
              x="440"
              y="267"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="11.5"
              fontWeight="600"
            >
              Socket.IO Room Broadcasting
            </text>
          </g>

          {/* Node 3: PostgreSQL */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Inspect PostgreSQL database node"
            onMouseEnter={() => setActiveId('postgres')}
            onFocus={() => setActiveId('postgres')}
            onClick={() => setActiveId('postgres')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="670"
              y="34"
              width="190"
              height="112"
              rx="16"
              fill="var(--surface-solid)"
              stroke={activeId === 'postgres' ? '#22d3ee' : 'var(--border)'}
              strokeWidth={activeId === 'postgres' ? '2.5' : '1.5'}
            />
            <text
              x="765"
              y="62"
              textAnchor="middle"
              fill="#22d3ee"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              DATA STORE
            </text>
            <text
              x="765"
              y="88"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="14"
              fontWeight="700"
            >
              PostgreSQL
            </text>
            <text
              x="765"
              y="110"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="11"
            >
              Tenant-Isolated Tables
            </text>
            <text
              x="765"
              y="128"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10"
              fontFamily="monospace"
            >
              10 Live-DB Test Suites
            </text>
          </g>

          {/* Node 4: FastAPI ML Service */}
          <g
            tabIndex={0}
            role="button"
            aria-label="Inspect FastAPI ML Service node"
            onMouseEnter={() => setActiveId('fastapi')}
            onFocus={() => setActiveId('fastapi')}
            onClick={() => setActiveId('fastapi')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="670"
              y="176"
              width="190"
              height="134"
              rx="16"
              fill="var(--surface-solid)"
              stroke={activeId === 'fastapi' ? '#f0abfc' : 'var(--border)'}
              strokeWidth={activeId === 'fastapi' ? '2.5' : '1.5'}
            />
            <text
              x="765"
              y="204"
              textAnchor="middle"
              fill="#f0abfc"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              PYTHON ML MICROSERVICE
            </text>
            <text
              x="765"
              y="228"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="14"
              fontWeight="700"
            >
              FastAPI ML Service
            </text>
            <text
              x="765"
              y="252"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10.5"
            >
              Per-Tenant Scikit-Learn
            </text>
            <text
              x="765"
              y="272"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10.5"
            >
              RF · ExtraTrees · HistGB
            </text>
            <text
              x="765"
              y="292"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10"
              fontFamily="monospace"
            >
              Heuristic Fallback Layer
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Tooltip Inspector Panel */}
      <div
        role="status"
        aria-live="polite"
        className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/80 p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {activeId === 'spa' && <Globe className="h-4 w-4 text-[var(--accent)]" />}
            {activeId === 'gateway' && (
              <Server className="h-4 w-4 text-[var(--accent-2)]" />
            )}
            {activeId === 'postgres' && (
              <Database className="h-4 w-4 text-[var(--accent)]" />
            )}
            {activeId === 'fastapi' && (
              <Cpu className="h-4 w-4 text-[var(--highlight)]" />
            )}
            <span className="font-display text-sm font-bold text-[var(--ink)]">
              {activeNode.title}
            </span>
          </div>
          <span className="font-mono text-xs text-[var(--accent)]">
            {activeNode.subtitle}
          </span>
        </div>

        <ul className="mt-2.5 grid gap-1.5 text-xs text-[var(--ink-muted)] sm:grid-cols-3">
          {activeNode.details.map((item) => (
            <li key={item} className="rounded-xl bg-[var(--surface-muted)] px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
