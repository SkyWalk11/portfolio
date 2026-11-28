import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generate, MONTHS, PLANS } from './generate-data.mjs';

test('deterministic for a seed', () => {
  assert.deepEqual(generate(), generate());
  assert.notDeepEqual(generate(24, 1), generate(24, 2));
});

test('unique ids, 12 months of usage each', () => {
  const { customers } = generate();
  assert.equal(new Set(customers.map((c) => c.id)).size, customers.length);
  for (const c of customers) assert.equal(c.usage.length, MONTHS.length);
});

test('plan MRR series sum the active customers', () => {
  const { customers, metrics } = generate();
  for (const plan of Object.keys(PLANS)) {
    const last = customers
      .filter((c) => c.plan === plan && c.usage[11] > 0)
      .reduce((s, c) => s + c.mrr, 0);
    assert.equal(metrics.mrr[plan][11], last);
  }
});
