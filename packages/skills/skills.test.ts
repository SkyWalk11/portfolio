import { describe, expect, it } from 'vitest';
import { BRANCHES, skills } from './index';

describe('skills.json', () => {
  const ids = new Set(skills.map((s) => s.id));

  it('has unique ids', () => {
    expect(ids.size).toBe(skills.length);
  });

  it('only references existing children, never itself', () => {
    for (const s of skills) {
      for (const c of s.children) {
        expect(ids.has(c), `${s.id} → ${c}`).toBe(true);
        expect(c).not.toBe(s.id);
      }
    }
  });

  it('uses known branches and level 1–5', () => {
    for (const s of skills) {
      expect(BRANCHES).toContain(s.branch);
      expect(Number.isInteger(s.level) && s.level >= 1 && s.level <= 5, s.id).toBe(true);
      expect(s.years).toBeGreaterThanOrEqual(0);
    }
  });

  it('demo paths look like /demo/<stack>/', () => {
    // ponytail: format only; that each path really exists is checked by scripts/dist.test.mjs.
    for (const s of skills) if (s.demoPath) expect(s.demoPath).toMatch(/^\/demo\/[a-z0-9-]+\/$/);
  });

  it('has no same-branch cycles (the layout walks them as trees)', () => {
    const byId = new Map(skills.map((s) => [s.id, s]));
    const visit = (id: string, seen: Set<string>): void => {
      expect(seen.has(id), `cycle at ${id}`).toBe(false);
      const s = byId.get(id);
      if (!s) return;
      for (const c of s.children)
        if (byId.get(c)?.branch === s.branch) visit(c, new Set([...seen, id]));
    };
    for (const s of skills) visit(s.id, new Set());
  });
});
