import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@pf/ui-tokens/tokens.css';
import './globals.css';
import { profile } from '@/content';

const siteBase = `${profile.siteUrl}${process.env.BASE_PATH ?? ''}`;
const description = `${profile.role}. ${profile.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteBase}/`),
  title: { default: `${profile.name} — ${profile.role}`, template: `%s · ${profile.name}` },
  description,
  alternates: { canonical: `${siteBase}/` },
  openGraph: {
    type: 'website',
    url: `${siteBase}/`,
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description,
    images: [{ url: `${siteBase}/og.png`, width: 1200, height: 630, alt: profile.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: profile.name,
    description,
    images: [`${siteBase}/og.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
};

// Runs before paint so a saved theme never flashes the other one.
// `js` class: scroll-reveal start states only apply when the observer can undo them.
const themeScript = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('pf-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
