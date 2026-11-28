// Server-only: read at build time by the SSG pages (scripts/generate-data.mjs writes these).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Plan = 'Starter' | 'Pro' | 'Enterprise';
export const PLANS: Plan[] = ['Starter', 'Pro', 'Enterprise'];
export type Customer = {
  id: string;
  name: string;
  company: string;
  plan: Plan;
  seats: number;
  mrr: number;
  country: string;
  signedUp: string;
  churned: string | null;
  usage: number[];
};
export type Metrics = { months: string[]; mrr: Record<Plan, number[]> };

const read = <T>(p: string): T => JSON.parse(readFileSync(join(process.cwd(), p), 'utf8')) as T;

export const customers = read<Customer[]>('data/customers.json');
export const metrics = read<Metrics>('public/metrics.json');
export const isActive = (c: Customer) => (c.usage.at(-1) ?? 0) > 0;
export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
// Rendered once per build: proves which numbers were baked into the HTML.
export const builtAt = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';

// Monthly series for the dashboard (all derived from the generated data above).
export const mrrSeries = metrics.months.map((_, i) =>
  PLANS.reduce((s, p) => s + (metrics.mrr[p][i] ?? 0), 0),
);
export const activeSeries = metrics.months.map(
  (_, i) => customers.filter((c) => (c.usage[i] ?? 0) > 0).length,
);
export const arpuSeries = mrrSeries.map((m, i) =>
  Math.round(m / Math.max(1, activeSeries[i] ?? 0)),
);
export const seatsSeries = metrics.months.map((_, i) =>
  customers.filter((c) => (c.usage[i] ?? 0) > 0).reduce((s, c) => s + c.seats, 0),
);
/** Last value vs `back` months earlier, in %. */
export const delta = (s: number[], back = 6) => {
  const a = s.at(-1) ?? 0;
  const b = s.at(-1 - back) ?? 0;
  return b ? ((a - b) / b) * 100 : 0;
};
export const monthLabel = (ym: string) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
export type Activity = { kind: 'signup' | 'churn'; month: string; customer: Customer };
export const activity: Activity[] = [
  ...customers.map((c) => ({ kind: 'signup' as const, month: c.signedUp, customer: c })),
  ...customers.flatMap((c) =>
    c.churned ? [{ kind: 'churn' as const, month: c.churned, customer: c }] : [],
  ),
]
  .sort((a, b) => b.month.localeCompare(a.month) || a.kind.localeCompare(b.kind))
  .slice(0, 6);
export const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
