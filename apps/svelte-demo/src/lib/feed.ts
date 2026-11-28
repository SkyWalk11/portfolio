// Simulated real-time event feed. Pure helpers (event generation, summary math) are separate
// from the store so they can be unit-tested without timers.
import { derived, writable, type Readable } from 'svelte/store';

export type EventType = 'pageview' | 'signup' | 'purchase' | 'error';

export interface FeedEvent {
  id: number;
  at: number; // epoch ms
  type: EventType;
  country: string;
  path: string;
  amount?: number; // purchases only, USD
}

const COUNTRIES = ['LA', 'TH', 'VN', 'JP', 'SG', 'DE', 'US', 'FR', 'AU', 'KR'];
const PATHS = ['/', '/pricing', '/docs', '/blog/static-export', '/signup', '/dashboard'];
// Weighted: mostly pageviews, a few signups/purchases, rare errors.
const TYPES: [EventType, number][] = [
  ['pageview', 0.78],
  ['signup', 0.1],
  ['purchase', 0.09],
  ['error', 0.03],
];

/** Small deterministic PRNG (mulberry32) so tests and SSR output are stable. */
export function prng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeEvent(rand: () => number, id: number, at: number): FeedEvent {
  let r = rand();
  let type: EventType = 'pageview';
  for (const [t, w] of TYPES) {
    if (r < w) {
      type = t;
      break;
    }
    r -= w;
  }
  const pick = <T>(xs: T[]): T => xs[Math.floor(rand() * xs.length)] as T;
  const event: FeedEvent = { id, at, type, country: pick(COUNTRIES), path: pick(PATHS) };
  if (type === 'purchase') event.amount = Math.round((9 + rand() * 191) * 100) / 100;
  return event;
}

export interface Summary {
  total: number;
  byType: Record<EventType, number>;
  revenue: number;
  /** events in the last 60 s */
  perMinute: number;
  /** errors / total, 0–1 */
  errorRate: number;
  /** counts per second for the last `buckets` seconds, oldest first */
  spark: number[];
  topCountries: [string, number][];
}

export function summarize(events: FeedEvent[], now: number, buckets = 30): Summary {
  const byType: Record<EventType, number> = { pageview: 0, signup: 0, purchase: 0, error: 0 };
  const spark = Array.from({ length: buckets }, () => 0);
  const countries = new Map<string, number>();
  let revenue = 0;
  let perMinute = 0;
  for (const e of events) {
    byType[e.type] += 1;
    revenue += e.amount ?? 0;
    const age = now - e.at;
    if (age >= 0 && age < 60_000) perMinute += 1;
    const slot = buckets - 1 - Math.floor(age / 1000);
    if (age >= 0 && slot >= 0) spark[slot] = (spark[slot] ?? 0) + 1;
    countries.set(e.country, (countries.get(e.country) ?? 0) + 1);
  }
  const total = events.length;
  return {
    total,
    byType,
    revenue: Math.round(revenue * 100) / 100,
    perMinute,
    errorRate: total ? byType.error / total : 0,
    spark,
    topCountries: [...countries]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 5),
  };
}

const KEEP = 200;

export interface Feed {
  events: Readable<FeedEvent[]>;
  summary: Readable<Summary>;
  running: Readable<boolean>;
  rate: Readable<number>;
  setRate: (perSecond: number) => void;
  toggle: () => void;
  /** Start the timer (browser only). Returns a stop function. */
  start: () => () => void;
}

/** One feed per page session; module-level so it survives client-side navigation. */
export function createFeed(seed = 42): Feed {
  const rand = prng(seed);
  let nextId = 1;
  const events = writable<FeedEvent[]>([]);
  const running = writable(true);
  const rate = writable(3); // events per second
  const clock = writable(Date.now());
  let timer: ReturnType<typeof setInterval> | undefined;

  const tick = () => {
    const now = Date.now();
    clock.set(now);
    let isRunning = true;
    running.subscribe((v) => (isRunning = v))();
    if (!isRunning || document.hidden) return; // pause while the tab is hidden
    let perSecond = 3;
    rate.subscribe((v) => (perSecond = v))();
    // ~perSecond events per second at 4 ticks/s, randomised
    const n = Math.floor(perSecond / 4 + rand());
    if (n === 0) return;
    const fresh = Array.from({ length: n }, () => makeEvent(rand, nextId++, now));
    events.update((list) => [...fresh.reverse(), ...list].slice(0, KEEP));
  };

  return {
    events,
    running,
    rate,
    summary: derived([events, clock], ([$events, $now]) => summarize($events, $now)),
    setRate: (v) => rate.set(Math.max(1, Math.min(20, v))),
    toggle: () => running.update((v) => !v),
    start: () => {
      if (timer) return () => undefined;
      tick();
      timer = setInterval(tick, 250);
      return () => {
        clearInterval(timer);
        timer = undefined;
      };
    },
  };
}

export const feed = createFeed();
