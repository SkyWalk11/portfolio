import type { Demo } from '@/content';

/**
 * Small UI previews of each sample app, drawn with the page tokens (dark mode for free).
 * Parts with .art-move animate when the card is revealed or hovered (see globals.css).
 */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" className="demo-art" aria-hidden="true">
      <rect x="0.5" y="0.5" width="319" height="179" rx="12" className="art-frame" />
      <g className="art-muted">
        <circle cx="16" cy="14" r="3.5" />
        <circle cx="28" cy="14" r="3.5" />
        <circle cx="40" cy="14" r="3.5" />
      </g>
      <rect x="0" y="27" width="320" height="1" className="art-line-muted" />
      <rect x="10" y="38" width="52" height="132" rx="6" className="art-side" />
      {[50, 64, 78, 92].map((y, i) => (
        <rect
          key={y}
          x="18"
          y={y}
          width={i === 0 ? 36 : 28}
          height="6"
          rx="3"
          className={i === 0 ? 'art-accent' : 'art-muted'}
        />
      ))}
      {children}
    </svg>
  );
}

const ART: Record<Demo['art'], React.ReactNode> = {
  dashboard: (
    <Frame>
      {[72, 150, 228].map((x, i) => (
        <g key={x}>
          <rect x={x} y="38" width="70" height="30" rx="6" className="art-card" />
          <rect x={x + 8} y="46" width="22" height="5" rx="2.5" className="art-muted" />
          <rect
            x={x + 8}
            y="56"
            width={30 + i * 6}
            height="6"
            rx="3"
            className={['art-accent', 'art-violet', 'art-ok'][i]}
          />
        </g>
      ))}
      <rect x="72" y="76" width="160" height="94" rx="6" className="art-card" />
      <path
        d="M82 156 L102 148 L122 150 L142 132 L162 136 L182 112 L202 118 L222 96"
        className="art-stroke art-move art-draw"
      />
      <rect x="240" y="76" width="58" height="94" rx="6" className="art-card" />
      <circle cx="269" cy="112" r="17" className="art-ring" />
      <circle cx="269" cy="112" r="17" className="art-ring-fill art-move art-spin" />
      {[140, 150, 160].map((y, i) => (
        <rect key={y} x="250" y={y} width={34 - i * 6} height="5" rx="2.5" className="art-muted" />
      ))}
    </Frame>
  ),
  kanban: (
    <Frame>
      {[72, 154, 236].map((x, c) => (
        <g key={x}>
          <rect x={x} y="38" width="76" height="132" rx="6" className="art-col" />
          <rect
            x={x + 8}
            y="46"
            width="30"
            height="5"
            rx="2.5"
            className={['art-accent', 'art-amber', 'art-ok'][c]}
          />
          {[0, 1, c === 1 ? 2 : -1]
            .filter((n) => n >= 0)
            .map((n) => (
              <rect
                key={n}
                x={x + 6}
                y={58 + n * 30}
                width="64"
                height="24"
                rx="5"
                className="art-card"
              />
            ))}
        </g>
      ))}
      <g className="art-move art-slide">
        <rect x="78" y="118" width="64" height="24" rx="5" className="art-card art-lifted" />
        <rect x="84" y="124" width="20" height="5" rx="2.5" className="art-violet" />
        <rect x="84" y="133" width="44" height="4" rx="2" className="art-muted" />
      </g>
    </Frame>
  ),
  live: (
    <Frame>
      <rect x="72" y="38" width="226" height="62" rx="6" className="art-card" />
      <path
        d="M80 84 h30 l8 -22 l10 34 l8 -18 h20 l8 -10 l8 16 h28 l8 -26 l10 30 h40 l8 -12 h20"
        className="art-stroke art-move art-draw"
      />
      <rect x="72" y="108" width="226" height="62" rx="6" className="art-card" />
      {[
        [104, 128, 5],
        [150, 122, 4],
        [214, 140, 7],
        [240, 132, 4],
        [262, 152, 6],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={(r ?? 4) + 5}
            className="art-halo art-move art-pulse"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
          <circle cx={x} cy={y} r={r} className="art-dot" />
        </g>
      ))}
    </Frame>
  ),
  php: (
    <Frame>
      <rect x="72" y="38" width="108" height="132" rx="6" className="art-code" />
      {[
        [80, 50, 30, 'art-violet'],
        [80, 62, 70, 'art-muted'],
        [88, 74, 56, 'art-accent'],
        [88, 86, 64, 'art-muted'],
        [88, 98, 40, 'art-ok'],
        [80, 110, 20, 'art-muted'],
      ].map(([x, y, w, c], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height="6"
          rx="3"
          className={`${c} art-move art-type`}
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
      {[0, 1, 2, 3].map((n) => (
        <g key={n}>
          <rect
            x={188 + (n % 2) * 56}
            y={38 + Math.floor(n / 2) * 68}
            width="50"
            height="62"
            rx="6"
            className="art-card"
          />
          <circle
            cx={213 + (n % 2) * 56}
            cy={60 + Math.floor(n / 2) * 68}
            r="10"
            className={n % 2 ? 'art-amber' : 'art-accent'}
          />
          <rect
            x={196 + (n % 2) * 56}
            y={78 + Math.floor(n / 2) * 68}
            width="34"
            height="5"
            rx="2.5"
            className="art-muted"
          />
        </g>
      ))}
    </Frame>
  ),
  laravel: (
    <Frame>
      <rect x="72" y="38" width="226" height="132" rx="6" className="art-card" />
      <rect x="80" y="46" width="60" height="7" rx="3.5" className="art-danger" />
      {[64, 84, 104, 124, 144].map((y, i) => (
        <g key={y} className="art-move art-row" style={{ animationDelay: `${i * 0.1}s` }}>
          <rect
            x="80"
            y={y}
            width="210"
            height="14"
            rx="4"
            className={i === 0 ? 'art-col' : 'art-line-muted'}
          />
          <rect x="86" y={y + 4} width="50" height="6" rx="3" className="art-muted" />
          <rect
            x="250"
            y={y + 3}
            width="32"
            height="8"
            rx="4"
            className={['art-muted', 'art-ok', 'art-amber', 'art-ok', 'art-accent'][i]}
          />
        </g>
      ))}
    </Frame>
  ),
};

export function DemoArt({ art }: { art: Demo['art'] }) {
  return ART[art];
}
