// Build-time data pipeline: a seeded PRNG makes the same "SaaS" every build, so the static
// pages (one per customer) and the runtime JSON always agree.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const MONTHS = Array.from({ length: 12 }, (_, i) => {
  const d = new Date(Date.UTC(2025, 10 + i, 1)); // Nov 2025 … Oct 2026, fixed for determinism
  return d.toISOString().slice(0, 7);
});
export const PLANS = { Starter: 29, Pro: 99, Enterprise: 499 };

function prng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ['Ada', 'Linus', 'Grace', 'Ken', 'Margaret', 'Dennis', 'Barbara', 'Guido'];
const LAST = ['Lovelace', 'Torvalds', 'Hopper', 'Thompson', 'Hamilton', 'Ritchie', 'Liskov'];
const CO = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark', 'Wayne', 'Soylent'];
const SUFFIX = ['Labs', 'Cloud', 'Systems', 'Analytics', 'Logistics', 'Health'];
const COUNTRIES = ['US', 'DE', 'GB', 'FR', 'JP', 'BR', 'IN', 'TH'];

export function generate(count = 24, seed = 42) {
  const rnd = prng(seed);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const customers = Array.from({ length: count }, (_, i) => {
    const r = rnd();
    const plan = r < 0.5 ? 'Starter' : r < 0.85 ? 'Pro' : 'Enterprise';
    const seats = plan === 'Starter' ? 1 : 2 + Math.floor(rnd() * 18);
    const start = Math.floor(rnd() * 10);
    const churned = rnd() < 0.2 ? start + 1 + Math.floor(rnd() * (11 - start)) : null;
    const active = (m) => m >= start && (churned === null || m < churned);
    let calls = 500 + rnd() * 3000 * seats;
    return {
      id: String(i + 1),
      name: `${pick(FIRST)} ${pick(LAST)}`,
      company: `${pick(CO)} ${pick(SUFFIX)}`,
      plan,
      seats,
      mrr: PLANS[plan] * seats,
      country: pick(COUNTRIES),
      signedUp: MONTHS[start],
      churned: churned === null || churned > 11 ? null : MONTHS[churned],
      usage: MONTHS.map((_, m) => (active(m) ? Math.round((calls *= 0.9 + rnd() * 0.3)) : 0)),
    };
  });
  // MRR per plan per month, derived from the customers above (not separately random).
  const mrr = Object.fromEntries(
    Object.keys(PLANS).map((p) => [
      p,
      MONTHS.map((_, m) =>
        customers.filter((c) => c.plan === p && c.usage[m] > 0).reduce((sum, c) => sum + c.mrr, 0),
      ),
    ]),
  );
  return { customers, metrics: { months: MONTHS, mrr } };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { customers, metrics } = generate();
  const dir = (p) => new URL(p, import.meta.url);
  // Both folders hold only generated, gitignored files, so a fresh clone has neither.
  mkdirSync(dir('../data/'), { recursive: true });
  mkdirSync(dir('../public/'), { recursive: true });
  writeFileSync(dir('../data/customers.json'), JSON.stringify(customers, null, 2));
  writeFileSync(dir('../public/metrics.json'), JSON.stringify(metrics));
  console.log(`generate-data: ${customers.length} customers, ${metrics.months.length} months`);
}
