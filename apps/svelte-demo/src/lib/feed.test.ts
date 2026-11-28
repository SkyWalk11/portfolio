import { describe, expect, it } from 'vitest';
import { makeEvent, prng, summarize, type FeedEvent } from './feed';

const ev = (p: Partial<FeedEvent> & Pick<FeedEvent, 'type' | 'at'>): FeedEvent => ({
  id: 1,
  country: 'LA',
  path: '/',
  ...p,
});

describe('summarize', () => {
  const now = 100_000;
  const events = [
    ev({ type: 'pageview', at: now - 500, country: 'TH' }),
    ev({ type: 'purchase', at: now - 1_500, amount: 19.99, country: 'LA' }),
    ev({ type: 'purchase', at: now - 2_500, amount: 0.01, country: 'LA' }),
    ev({ type: 'error', at: now - 30_000, country: 'JP' }),
    ev({ type: 'signup', at: now - 90_000, country: 'TH' }), // older than a minute
  ];
  const s = summarize(events, now, 5);

  it('counts by type, revenue and error rate', () => {
    expect(s.total).toBe(5);
    expect(s.byType).toEqual({ pageview: 1, signup: 1, purchase: 2, error: 1 });
    expect(s.revenue).toBe(20);
    expect(s.errorRate).toBeCloseTo(0.2);
  });

  it('only counts the last 60 s in perMinute', () => {
    expect(s.perMinute).toBe(4);
  });

  it('buckets the sparkline per second, newest last, ignoring older events', () => {
    expect(s.spark).toEqual([0, 0, 1, 1, 1]);
  });

  it('ranks countries by count, then name', () => {
    expect(s.topCountries).toEqual([
      ['LA', 2],
      ['TH', 2],
      ['JP', 1],
    ]);
  });

  it('handles an empty feed', () => {
    const e = summarize([], now);
    expect(e.total).toBe(0);
    expect(e.errorRate).toBe(0);
    expect(e.spark.every((n) => n === 0)).toBe(true);
  });
});

describe('makeEvent', () => {
  it('is deterministic for a seed and only purchases carry amounts', () => {
    const a = prng(7);
    const b = prng(7);
    const xs = Array.from({ length: 200 }, (_, i) => makeEvent(a, i, 0));
    const ys = Array.from({ length: 200 }, (_, i) => makeEvent(b, i, 0));
    expect(xs).toEqual(ys);
    for (const x of xs) expect(x.amount !== undefined).toBe(x.type === 'purchase');
    expect(new Set(xs.map((x) => x.type)).size).toBe(4);
  });
});
