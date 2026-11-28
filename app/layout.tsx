import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { DM_Mono, DM_Sans, Space_Grotesk } from 'next/font/google';
import { profile } from '@/content/profile';
import { SiteHeader } from '@/components/site/SiteHeader';
import { GoldenGateWallpaper } from '@/components/site/GoldenGateWallpaper';
import { SiteFooter } from '@/components/site/SiteFooter';
import './globals.css';

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const mono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — AI systems, backend platforms and automation`,
    template: `%s · ${profile.name}`,
  },
  description:
    'Mueez Ahmed builds AI governance runtimes, backend platforms and workflow automation. Selected systems across AI, backend, commerce, security, embedded engineering and applied research.',
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title: `${profile.name} — AI systems, backend & automation`,
    description:
      'AI governance runtimes, PostgreSQL-backed platforms, commerce automation, embedded systems and applied research.',
    url: profile.siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — AI systems, backend & automation`,
    description:
      'AI governance runtimes, PostgreSQL-backed platforms, commerce automation, embedded systems and applied research.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#060709',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${profile.siteUrl}/#person`,
    name: profile.name,
    url: profile.siteUrl,
    email: profile.email,
    jobTitle: 'Software engineer',
    description:
      'Builds AI control systems, backend platforms and workflow automation. Computer science student at Keele University.',
    sameAs: [profile.links.github, profile.links.linkedin],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profile.education.institution,
    },
    knowsAbout: [
      'AI systems',
      'Agent governance',
      'Model Context Protocol',
      'Backend engineering',
      'Workflow automation',
      'PostgreSQL',
      'TypeScript',
      'Systems design',
      'Graph neural networks',
    ],
  };

  return (
    <html
      lang="en-GB"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
    >
      <body className="min-h-screen bg-[#04030c] font-sans text-zinc-100 antialiased">
        <GoldenGateWallpaper />
        <div className="relative" style={{ zIndex: 1 }}>
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-signal px-3 py-2 font-mono text-xs font-medium text-obsidian transition-transform focus:translate-y-0 print-hide"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
