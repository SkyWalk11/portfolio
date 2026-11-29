import type { Demo } from '@/content';

/**
 * Small UI previews of each sample product, drawn with the page tokens (dark mode for free).
 * Parts with .art-move animate once the card is revealed (see globals.css): each loop shows
 * what the product is about, not decoration.
 */
function Frame({ children, side = false }: { children: React.ReactNode; side?: boolean }) {
  return (
    <svg viewBox="0 0 320 180" className="demo-art" aria-hidden="true">
      <rect x="0.5" y="0.5" width="319" height="179" rx="12" className="art-frame" />
      <g className="art-muted">
        <circle cx="16" cy="14" r="3.5" />
        <circle cx="28" cy="14" r="3.5" />
        <circle cx="40" cy="14" r="3.5" />
      </g>
      <rect x="0" y="27" width="320" height="1" className="art-line-muted" />
      {side && (
        <>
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
        </>
      )}
      {children}
    </svg>
  );
}

const ART: Record<Demo['art'], React.ReactNode> = {
  // Storefront: product grid; one item flies into the cart and the cart badge pops.
  shop: (
    <Frame>
      <rect x="10" y="36" width="300" height="20" rx="6" className="art-card" />
      <rect x="18" y="43" width="40" height="6" rx="3" className="art-accent" />
      <rect x="110" y="41" width="120" height="10" rx="5" className="art-col" />
      <rect x="276" y="40" width="22" height="12" rx="4" className="art-col" />
      <circle cx="296" cy="40" r="6" className="art-danger art-move art-pop" />
      {[0, 1, 2, 3, 4, 5].map((n) => {
        const x = 10 + (n % 3) * 102;
        const y = 64 + Math.floor(n / 3) * 56;
        return (
          <g key={n}>
            <rect x={x} y={y} width="96" height="50" rx="6" className="art-card" />
            <rect x={x + 6} y={y + 6} width="30" height="38" rx="5" className="art-col" />
            <circle
              cx={x + 21}
              cy={y + 25}
              r="8"
              className={['art-amber', 'art-violet', 'art-ok'][n % 3]}
            />
            <rect x={x + 44} y={y + 10} width="40" height="5" rx="2.5" className="art-muted" />
            <rect x={x + 44} y={y + 22} width="26" height="7" rx="3.5" className="art-accent" />
          </g>
        );
      })}
      <circle cx="133" cy="89" r="6" className="art-violet art-move art-fly" />
    </Frame>
  ),
  // Tracker: city grid, a planned route, a van driving it, shipments with live statuses.
  track: (
    <Frame>
      <rect x="10" y="36" width="190" height="134" rx="6" className="art-col" />
      {[66, 98, 130].map((y) => (
        <rect key={`h${y}`} x="10" y={y} width="190" height="2" className="art-line-muted" />
      ))}
      {[56, 104, 152].map((x) => (
        <rect key={`v${x}`} x={x} y="36" width="2" height="134" className="art-line-muted" />
      ))}
      <path d="M30 150 H57 V99 H105 V67 H153 V50 H180" className="art-route" />
      {[
        [30, 150],
        [105, 99],
        [180, 50],
      ].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r="5" className="art-ok" />
      ))}
      <rect x="-7" y="-5" width="14" height="10" rx="3" className="art-accent art-move art-van" />
      {[0, 1, 2, 3].map((n) => (
        <g key={n}>
          <rect x="208" y={36 + n * 34} width="102" height="28" rx="6" className="art-card" />
          <rect x="216" y={44 + n * 34} width="40" height="5" rx="2.5" className="art-muted" />
          <rect x="216" y={54 + n * 34} width="26" height="4" rx="2" className="art-line-muted" />
          <rect
            x="270"
            y={45 + n * 34}
            width="32"
            height="10"
            rx="5"
            className={`${['art-ok', 'art-accent', 'art-amber', 'art-ok'][n]}${n === 1 ? ' art-move art-blink' : ''}`}
          />
        </g>
      ))}
    </Frame>
  ),
  // Auction: the lot with its price and countdown; new bids slide into the feed.
  auction: (
    <Frame>
      <rect x="10" y="36" width="150" height="134" rx="6" className="art-card" />
      <rect x="18" y="44" width="134" height="70" rx="5" className="art-col" />
      <path d="M68 100 L85 62 L102 100 Z" className="art-amber" />
      <circle cx="85" cy="58" r="6" className="art-violet" />
      <rect x="18" y="122" width="60" height="10" rx="5" className="art-accent" />
      <rect x="18" y="140" width="134" height="6" rx="3" className="art-line-muted" />
      <rect
        x="18"
        y="140"
        width="134"
        height="6"
        rx="3"
        className="art-danger art-move art-countdown"
      />
      <rect x="18" y="154" width="70" height="10" rx="5" className="art-ok" />
      {[0, 1, 2, 3].map((n) => (
        <g key={n} className="art-move art-bid" style={{ animationDelay: `${n * 0.6}s` }}>
          <rect x="168" y={36 + n * 34} width="142" height="28" rx="6" className="art-card" />
          <circle
            cx="182"
            cy={50 + n * 34}
            r="7"
            className={n === 0 ? 'art-accent' : 'art-muted'}
          />
          <rect x="196" y={44 + n * 34} width="50" height="5" rx="2.5" className="art-muted" />
          <rect
            x="262"
            y={45 + n * 34}
            width="40"
            height="9"
            rx="4.5"
            className={n === 0 ? 'art-ok' : 'art-line-muted'}
          />
        </g>
      ))}
    </Frame>
  ),
  // CMS: section blocks in the admin on the left, the rendered landing page on the right;
  // the block being edited lights up on both sides at once.
  cms: (
    <Frame side>
      {[0, 1, 2, 3].map((n) => (
        <g key={n}>
          <rect
            x="70"
            y={38 + n * 34}
            width="96"
            height="28"
            rx="6"
            className={`art-card${n === 1 ? ' art-edit art-move art-sync' : ''}`}
          />
          <rect
            x="78"
            y={45 + n * 34}
            width="10"
            height="14"
            rx="2"
            className={['art-accent', 'art-violet', 'art-ok', 'art-amber'][n]}
          />
          <rect x="94" y={46 + n * 34} width="50" height="5" rx="2.5" className="art-muted" />
          <rect x="94" y={55 + n * 34} width="34" height="4" rx="2" className="art-line-muted" />
        </g>
      ))}
      <rect x="174" y="38" width="136" height="132" rx="6" className="art-card" />
      <rect x="182" y="46" width="120" height="40" rx="5" className="art-col" />
      <rect x="192" y="56" width="70" height="8" rx="4" className="art-accent" />
      <rect x="192" y="70" width="40" height="8" rx="4" className="art-ok" />
      <g className="art-preview art-move art-sync">
        {[0, 1, 2].map((n) => (
          <rect key={n} x={182 + n * 41} y="94" width="38" height="34" rx="5" className="art-col" />
        ))}
        {[0, 1, 2].map((n) => (
          <circle key={n} cx={201 + n * 41} cy="106" r="5" className="art-violet" />
        ))}
      </g>
      <rect x="182" y="136" width="120" height="8" rx="4" className="art-line-muted" />
      <rect x="182" y="150" width="80" height="8" rx="4" className="art-line-muted" />
    </Frame>
  ),
};

export function DemoArt({ art }: { art: Demo['art'] }) {
  return ART[art];
}
