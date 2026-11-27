import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { siteConfig } from '@/data/site';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { BootIntro } from '@/components/BootIntro';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CommandPalette } from '@/components/CommandPalette';
import './globals.css';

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
    { media: '(prefers-color-scheme: light)', color: '#f6f6f3' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0f' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — Full-Stack Developer`,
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
    title: `${siteConfig.name} — Full-Stack Developer`,
    description: siteConfig.summary,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Full-Stack Developer`,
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
    image: `${siteConfig.siteUrl}${siteConfig.avatar.src}`,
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
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark light" />
      </head>
      <body className="editorial-grid-bg min-h-dvh text-[var(--ink)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <ThemeProvider>
          <SmoothScrollProvider>
            <ScrollProgressBar />
            <BootIntro />
            <Navbar />
            {children}
            <Footer />
            <CommandPalette />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
