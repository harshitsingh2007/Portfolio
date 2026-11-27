import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site';

export const OG_SIZE = { width: 1200, height: 630 };

interface OgOptions {
  eyebrow: string;
  title: string;
  subtitle: string;
  footerTag?: string;
}

export function renderOgCard({ eyebrow, title, subtitle, footerTag }: OgOptions) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#05070d',
        color: '#f1f5f9',
        padding: '64px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '16px',
              height: '16px',
              borderRadius: '999px',
              backgroundColor: '#22d3ee',
            }}
          />
          <span style={{ fontSize: '26px', fontWeight: 700 }}>
            {siteConfig.brandName}
          </span>
        </div>
        <span
          style={{
            fontSize: '20px',
            color: '#22d3ee',
            fontWeight: 600,
            border: '2px solid rgba(34,211,238,0.4)',
            backgroundColor: '#0b1020',
            padding: '8px 18px',
            borderRadius: '999px',
          }}
        >
          {eyebrow}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            fontSize: title.length > 48 ? '46px' : '56px',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: '#f1f5f9',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: '26px',
            lineHeight: 1.4,
            color: '#94a3b8',
            maxWidth: '960px',
          }}
        >
          {subtitle}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '2px solid rgba(148,163,184,0.2)',
          paddingTop: '24px',
          fontSize: '22px',
          color: '#94a3b8',
        }}
      >
        <span>{siteConfig.tagline}</span>
        <span style={{ color: '#8b5cf6', fontWeight: 600 }}>
          {footerTag || `@${siteConfig.socials.githubUsername}`}
        </span>
      </div>
    </div>,
    { ...OG_SIZE },
  );
}
