import { m } from 'framer-motion';
import { useBoard } from './store';

const steps = [
  { label: 'Drag / form', sub: 'dnd-kit event' },
  { label: 'dispatch(action)', sub: 'plain object' },
  { label: 'reducer', sub: 'pure function' },
  { label: 'React render', sub: 'diff → DOM' },
  { label: 'IndexedDB', sub: 'idb-keyval' },
];

const W = 150;
const GAP = 34;

/** How a change flows through this demo, animated on scroll; shows the last real action. */
export function Infographic() {
  const { lastAction, persist } = useBoard();
  const width = steps.length * W + (steps.length - 1) * GAP;
  return (
    <section className="pf-card" aria-labelledby="flow-title">
      <h2 id="flow-title" className="pf-card__title">
        How a change flows
      </h2>
      <p className="pf-card__sub">
        Every drag, add or delete is one action through a pure reducer; React re-renders and the new
        board is written to IndexedDB in your browser. Reload — it&apos;s still there.
      </p>
      <div className="flow-scroll">
        <svg
          viewBox={`0 0 ${width} 96`}
          className="flow"
          role="img"
          aria-label={steps.map((s) => s.label).join(' → ')}
        >
          {steps.map((s, i) => {
            const x = i * (W + GAP);
            return (
              <m.g
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: i * 0.18, duration: 0.4 }}
              >
                <rect x={x} y={16} width={W} height={62} rx={10} className="flow-box" />
                <text x={x + W / 2} y={44} textAnchor="middle" className="flow-label">
                  {s.label}
                </text>
                <text x={x + W / 2} y={63} textAnchor="middle" className="flow-sub">
                  {s.sub}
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
      </div>
      <p className="pf-muted pf-small">
        Last action{' '}
        <code>{lastAction ? JSON.stringify(lastAction) : '— drag a card to see it'}</code>
        {' · '}storage:{' '}
        <strong>{persist === 'unavailable' ? 'memory only (IndexedDB blocked)' : persist}</strong>
      </p>
    </section>
  );
}
