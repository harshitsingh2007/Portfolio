import { AiQueueArchitecture } from './AiQueueArchitecture';

interface ArchitectureDiagramProps {
  variant: 'ai-queue-system' | 'code-crafts' | 'nextnova';
  compact?: boolean;
}

export function ArchitectureDiagram({
  variant,
  compact = false,
}: ArchitectureDiagramProps) {
  if (variant === 'ai-queue-system') {
    return <AiQueueArchitecture compact={compact} />;
  }

  if (variant === 'code-crafts') {
    return (
      <figure
        aria-label="CODE-CRAFTS system architecture diagram"
        className={`rounded-2xl border border-[var(--border)] bg-[var(--bg)] ${
          compact ? 'p-4' : 'p-6'
        }`}
      >
        <figcaption className="mb-4 flex items-center justify-between font-mono text-xs text-[var(--ink-muted)]">
          <span>CODE-CRAFTS · MERN + AI Architecture</span>
          <span>15+ REST APIs</span>
        </figcaption>

        <svg
          role="img"
          aria-label="React frontend connects to Node.js and Express backend, which routes to MongoDB, Cloudinary media storage, and the AI recommendation layer."
          viewBox="0 0 680 300"
          className="h-auto w-full"
        >
          <path
            d="M340 62 V108 M135 108 H545 M135 108 V136 M340 108 V136 M545 108 V136 M135 204 V230 M340 204 V230 M545 204 V230 M135 230 H545 M340 230 V244"
            fill="none"
            stroke="var(--border)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <rect
            x="230"
            y="14"
            width="220"
            height="48"
            rx="12"
            fill="var(--surface-solid)"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <text
            x="340"
            y="36"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            CODE-CRAFTS
          </text>
          <text
            x="340"
            y="52"
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="10.5"
          >
            Full-Stack Marketplace
          </text>

          <rect
            x="40"
            y="136"
            width="190"
            height="68"
            rx="12"
            fill="var(--surface-solid)"
            stroke="var(--border)"
            strokeWidth="1.5"
          />
          <text
            x="135"
            y="162"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="11"
            fontWeight="700"
          >
            FRONTEND
          </text>
          <text
            x="135"
            y="182"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="600"
          >
            React.js + Tailwind
          </text>
          <text x="135" y="196" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
            Cart · Admin Dashboard
          </text>

          <rect
            x="245"
            y="136"
            width="190"
            height="68"
            rx="12"
            fill="var(--surface-solid)"
            stroke="var(--border)"
            strokeWidth="1.5"
          />
          <text
            x="340"
            y="162"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="11"
            fontWeight="700"
          >
            API &amp; AUTH
          </text>
          <text
            x="340"
            y="182"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="600"
          >
            Node.js + Express
          </text>
          <text x="340" y="196" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
            JWT · CRUD · 15+ Routes
          </text>

          <rect
            x="450"
            y="136"
            width="190"
            height="68"
            rx="12"
            fill="var(--surface-solid)"
            stroke="var(--border)"
            strokeWidth="1.5"
          />
          <text
            x="545"
            y="162"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="11"
            fontWeight="700"
          >
            MEDIA &amp; AI
          </text>
          <text
            x="545"
            y="182"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="600"
          >
            AI Recommendations
          </text>
          <text x="545" y="196" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">
            Cloudinary Media Store
          </text>

          <rect
            x="220"
            y="244"
            width="240"
            height="44"
            rx="12"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text
            x="340"
            y="271"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="700"
          >
            MongoDB (50+ Products &amp; Orders)
          </text>
        </svg>
      </figure>
    );
  }

  return (
    <figure
      aria-label="NEXTNOVA system architecture diagram"
      className={`rounded-2xl border border-[var(--border)] bg-[var(--bg)] ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <figcaption className="mb-4 flex items-center justify-between font-mono text-xs text-[var(--ink-muted)]">
        <span>NEXTNOVA · AI + Real-Time Architecture</span>
        <span>Next.js · Socket.IO</span>
      </figcaption>

      <svg
        role="img"
        aria-label="Next.js App Router client connects to AI layer (tutor, chatbot, course AI), Express REST APIs, and Socket.IO quiz battle rooms backed by MongoDB and student analytics."
        viewBox="0 0 680 315"
        className="h-auto w-full"
      >
        <path
          d="M340 60 V98 M125 98 H555 M125 98 V124 M340 98 V124 M555 98 V124 M125 220 V244 M340 220 V244 M555 220 V244 M125 244 H555 M340 244 V258"
          fill="none"
          stroke="var(--border)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <rect
          x="220"
          y="12"
          width="240"
          height="48"
          rx="12"
          fill="var(--surface-solid)"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <text
          x="340"
          y="34"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="13"
          fontWeight="700"
        >
          NEXTNOVA (Next.js App)
        </text>
        <text x="340" y="50" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          JWT Auth · RBAC · 15+ Features
        </text>

        <rect
          x="30"
          y="124"
          width="190"
          height="96"
          rx="12"
          fill="var(--surface-solid)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <text
          x="125"
          y="148"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="11"
          fontWeight="700"
        >
          AI ENGINE
        </text>
        <text
          x="125"
          y="170"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="12"
          fontWeight="600"
        >
          AI Tutor &amp; Chatbot
        </text>
        <text x="125" y="188" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          Course AI Generator
        </text>
        <text x="125" y="205" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          Adaptive Roadmaps
        </text>

        <rect
          x="245"
          y="124"
          width="190"
          height="96"
          rx="12"
          fill="var(--surface-solid)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <text
          x="340"
          y="148"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="11"
          fontWeight="700"
        >
          LEARN API
        </text>
        <text
          x="340"
          y="170"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="12"
          fontWeight="600"
        >
          Node.js + Express
        </text>
        <text x="340" y="188" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          20+ REST Endpoints
        </text>
        <text x="340" y="205" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          Progress &amp; Analytics
        </text>

        <rect
          x="460"
          y="124"
          width="190"
          height="96"
          rx="12"
          fill="var(--surface-solid)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <text
          x="555"
          y="148"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="11"
          fontWeight="700"
        >
          REAL-TIME PLAY
        </text>
        <text
          x="555"
          y="170"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="12"
          fontWeight="600"
        >
          Socket.IO Quiz Battles
        </text>
        <text x="555" y="188" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          XP · Streaks · Badges
        </text>
        <text x="555" y="205" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          Live Leaderboards
        </text>

        <rect
          x="195"
          y="258"
          width="290"
          height="46"
          rx="12"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <text
          x="340"
          y="286"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="12.5"
          fontWeight="700"
        >
          MongoDB + Personalized Student Dashboard
        </text>
      </svg>
    </figure>
  );
}
