'use client';
import { domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion';

const W = 150;
const GAP = 34;
const rows = [
  {
    title: 'At build (CI, once)',
    steps: [
      ['generate-data.mjs', 'seeded PRNG'],
      ['customers.json', 'metrics.json'],
      ['generateStaticParams', 'one per id'],
      ['HTML per customer', 'out/customers/N/'],
      ['GitHub Pages', 'static CDN'],
    ],
  },
  {
    title: 'In your browser (every visit)',
    steps: [
      ['Load HTML', 'already rendered'],
      ['Hydrate', 'client components'],
      ['fetch()', '/metrics.json'],
      ['useState', 'plan filter'],
      ['SVG chart', 'redrawn locally'],
    ],
  },
] as const;

function Row({ title, steps }: (typeof rows)[number]) {
  const width = steps.length * W + (steps.length - 1) * GAP;
  return (
    <>
      <h3>{title}</h3>
      <div className="flow-scroll">
        <svg
          viewBox={`0 0 ${width} 96`}
          className="flow"
          role="img"
          aria-label={steps.map((s) => s[0]).join(' → ')}
        >
          {steps.map(([label, sub], i) => {
            const x = i * (W + GAP);
            return (
              <m.g
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: i * 0.18, duration: 0.4 }}
              >
                <rect x={x} y={16} width={W} height={62} rx={10} className="flow-box" />
                <text x={x + W / 2} y={44} textAnchor="middle" className="flow-label">
                  {label}
                </text>
                <text x={x + W / 2} y={63} textAnchor="middle" className="flow-sub">
                  {sub}
                </text>
                {i < steps.length - 1 && (
                  <m.path
                    d={`M${x + W + 4} 47 H${x + W + GAP - 6}`}
                    className="flow-arrow"
                    markerEnd="url(#arrow)"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.18 + 0.25, duration: 0.3 }}
                  />
                )}
              </m.g>
            );
          })}
        </svg>
      </div>
    </>
  );
}

/** SSG vs CSR in this demo, animated on scroll. */
export function Infographic() {
  return (
    <section className="pf-card" aria-labelledby="flow-title">
      <h2 id="flow-title" className="pf-card__title">
        SSG at build, CSR at runtime
      </h2>
      <p className="pf-card__sub">
        Every customer page is real HTML written at build time, so a hard refresh on any URL works
        on static hosting. Only the chart runs in your browser, from a JSON file next to the HTML.
      </p>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 z" className="flow-arrowhead" />
          </marker>
        </defs>
      </svg>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          {rows.map((r) => (
            <Row key={r.title} {...r} />
          ))}
        </LazyMotion>
      </MotionConfig>
    </section>
  );
}
