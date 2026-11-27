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
        backgroundColor: '#0b0c0f',
        color: '#f3f4f6',
        padding: '56px 64px',
        fontFamily: 'sans-serif',
        border: '1px solid #262932',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #262932',
          paddingBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              backgroundColor: '#22d3ee',
            }}
          />
          <span style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.02em' }}>
            {siteConfig.brandName}
          </span>
        </div>
        <span
          style={{
            fontSize: '18px',
            color: '#22d3ee',
            fontWeight: 600,
            border: '1px solid #262932',
            backgroundColor: '#111318',
            padding: '8px 16px',
          }}
        >
          {eyebrow}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            fontSize: title.length > 48 ? '44px' : '54px',
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
            color: '#f3f4f6',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: '24px',
            lineHeight: 1.45,
            color: '#9ca3af',
            maxWidth: '980px',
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
          borderTop: '1px solid #262932',
          paddingTop: '20px',
          fontSize: '20px',
          color: '#9ca3af',
        }}
      >
        <span>{siteConfig.tagline}</span>
        <span style={{ color: '#22d3ee', fontWeight: 600 }}>
          {footerTag || `@${siteConfig.socials.githubUsername}`}
        </span>
      </div>
    </div>,
    { ...OG_SIZE },
  );
}
