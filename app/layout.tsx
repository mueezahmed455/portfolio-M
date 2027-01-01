import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { profile } from '@/content/profile';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import './globals.css';

const sans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '100 1000',
  variable: '--font-dm-sans',
  display: 'swap',
});

const mono = localFont({
  src: [
    { path: './fonts/dm-mono-400-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-mono-500-latin.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-dm-mono',
  display: 'swap',
});

const display = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  weight: '300 700',
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — AI infrastructure & systems engineering`,
    template: `%s · ${profile.name}`,
  },
  description:
    'Mueez Ahmed builds deterministic AI control planes, Rust backend infrastructure, WebAssembly sandboxes, and production web platforms.',
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title: `${profile.name} — AI infrastructure & systems`,
    description:
      'Cognify OS, Rust inference gateways, WebAssembly sandboxes, exact-integer ledgers, and live GitHub repository ledger.',
    url: profile.siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — AI infrastructure & systems`,
    description:
      'Cognify OS, Rust inference gateways, WebAssembly sandboxes, exact-integer ledgers, and live GitHub repository ledger.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0c',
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
    jobTitle: 'AI Infrastructure & Systems Engineer',
    description: profile.summary,
    sameAs: [profile.links.github, profile.links.linkedin],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profile.education.institution,
    },
    knowsAbout: [
      'AI infrastructure',
      'Model Context Protocol',
      'Rust',
      'Distributed systems',
      'WebAssembly sandboxing',
      'PostgreSQL',
      'TypeScript',
      'Graph neural networks',
    ],
  };

  const themeInitScript =
    "try{if(localStorage.getItem('portfolio-theme')==='paper'){document.documentElement.dataset.theme='paper';}}catch(e){}";

  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0c] font-sans text-[#f2efe9] antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a
          href="#main-content"
          className="print-hide fixed left-3 top-3 z-[100] -translate-y-24 rounded bg-signal px-3 py-2 font-mono text-xs font-medium text-[#07080a] transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
