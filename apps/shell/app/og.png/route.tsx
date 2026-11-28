import { ImageResponse } from 'next/og';
import { profile } from '@/content';

export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

// A route (not opengraph-image.tsx) so the static export gets a real .png extension;
// GitHub Pages serves extensionless files as octet-stream, which crawlers may reject.
export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        background: 'linear-gradient(135deg, #0b1120 0%, #13324a 60%, #3b1d5e 100%)',
        color: '#e2e8f0',
      }}
    >
      <div style={{ fontSize: 30, color: '#38bdf8' }}>Portfolio</div>
      <div style={{ fontSize: 76, fontWeight: 800, marginTop: 16 }}>{profile.name}</div>
      <div style={{ fontSize: 40, marginTop: 16, color: '#94a3b8' }}>{profile.role}</div>
      <div style={{ fontSize: 28, marginTop: 48 }}>
        Live demos: React · Next.js · SvelteKit · PHP · Laravel
      </div>
    </div>,
    size,
  );
}
