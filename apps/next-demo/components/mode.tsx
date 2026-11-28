import { builtAt } from '@/lib/data';

/** Where a card's content comes from: baked into HTML at build (SSG) or made in the browser (CSR). */
export function Mode({ kind, note }: { kind: 'SSG' | 'CSR'; note?: string }) {
  const text = note ?? (kind === 'SSG' ? `built ${builtAt}` : 'runs in your browser');
  return (
    <span
      className={`pf-badge mode ${kind === 'SSG' ? 'pf-badge--success' : 'pf-badge--warning'}`}
      title={
        kind === 'SSG' ? 'Static site generation: rendered at build time' : 'Client-side rendering'
      }
    >
      {kind} · {text}
    </span>
  );
}
