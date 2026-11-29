import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@pf/ui-tokens/tokens.css';
import '@pf/ui-kit/app.css';
import './styles.css';
import { DemoBar } from '@/components/demo-bar';
import { Shell } from '@/components/shell';
import { customers } from '@/lib/data';

export const metadata: Metadata = {
  title: { default: 'Nimbus · Next.js dashboard demo', template: '%s · Nimbus (Next.js demo)' },
  description: 'A SaaS dashboard pre-rendered with Next.js static export, running on GitHub Pages.',
  icons: { icon: `${process.env.BASE_PATH ?? ''}/icon.svg` },
};

const themeScript = `try{var t=localStorage.getItem('pf-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;
const searchIndex = customers.map(({ id, company, name }) => ({ id, company, name }));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <DemoBar />
        <Shell customers={searchIndex}>{children}</Shell>
      </body>
    </html>
  );
}
