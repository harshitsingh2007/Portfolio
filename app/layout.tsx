import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { siteConfig } from '@/data/site';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { BootIntro } from '@/components/BootIntro';
import { CustomCursor } from '@/components/CustomCursor';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CommandPalette } from '@/components/CommandPalette';
import { AskAiWidget } from '@/components/AskAiWidget';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f7fb' },
    { media: '(prefers-color-scheme: dark)', color: '#05070d' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — Full-Stack Developer & AI Builder`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.summary,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: siteConfig.brandName,
    title: `${siteConfig.name} — Full-Stack Developer & AI Builder`,
    description: siteConfig.summary,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Full-Stack Developer & AI Builder`,
    description: siteConfig.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    email: `mailto:${siteConfig.email}`,
    jobTitle: 'Full Stack Developer',
    description: siteConfig.summary,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Geeta University',
    },
    knowsAbout: [
      'Full-Stack Web Development',
      'Next.js',
      'React',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'MongoDB',
      'FastAPI',
      'Scikit-Learn',
      'C++',
      'Data Structures and Algorithms',
      'System Design',
      'Socket.IO',
    ],
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.leetcode,
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark light" />
      </head>
      <body className="min-h-dvh bg-[var(--bg)] text-[var(--ink)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/* Ambient cyber grid + subtle film grain */}
        <div
          aria-hidden="true"
          className="no-print cyber-grid-bg pointer-events-none fixed inset-0 -z-20"
        />
        <div
          aria-hidden="true"
          className="no-print cyber-noise pointer-events-none fixed inset-0 -z-10"
        />

        <ThemeProvider>
          <SmoothScrollProvider>
            <ScrollProgressBar />
            <BootIntro />
            <CustomCursor />
            <Navbar />
            {children}
            <Footer />
            <CommandPalette />
            <AskAiWidget />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
