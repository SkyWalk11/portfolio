import { describe, expect, it } from 'vitest';
import { demos } from '.';
import { icons } from '../components/brand-icons';

describe('demos.json', () => {
  it('has unique ids and /demo/<app>/ links', () => {
    expect(new Set(demos.map((d) => d.id)).size).toBe(demos.length);
    for (const d of demos) expect(d.href).toMatch(/^\/demo\/[a-z]+\/$/);
  });

  it('names a stack and a known framework icon for every demo', () => {
    for (const d of demos) {
      expect(d.stack.length).toBeGreaterThan(0);
      expect(icons[d.icon], d.id).toBeDefined();
    }
  });
});
