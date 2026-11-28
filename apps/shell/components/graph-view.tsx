'use client';
/* eslint-disable @typescript-eslint/no-non-null-assertion -- index math over fixed-size arrays built below */
import { useEffect, useRef, useState } from 'react';
import { icons } from './brand-icons';

// Hero art in the style of Obsidian's graph view, showing how this site is built with AI:
// Claude Code reads and writes an Obsidian vault that acts as its long-term memory. Notes are
// dots, links are thin lines, a tiny force simulation lays them out.
// Pulses run along Claude's links (a read or a write).
type N = {
  id: string;
  label?: string;
  tone?: string;
  r: number;
  icon?: string;
  pin?: [number, number];
  group?: Group;
};

// Obsidian-style colour groups for the vault's notes; small notes take their parent's group.
const GROUPS = {
  memory: { label: 'Memory', tone: 'cyan' },
  work: { label: 'Work', tone: 'amber' },
  history: { label: 'History', tone: 'pink' },
  knowledge: { label: 'Knowledge', tone: 'green' },
} as const;
type Group = keyof typeof GROUPS;

// Named notes are pinned so labels never collide: the ones Claude touches sit between Claude and
// the vault, the rest ring the vault. Only the small unnamed notes are placed by the simulation.
const NOTES: N[] = [
  { id: 'claude', label: 'Claude Code', r: 5.2, tone: 'claude', icon: 'claude', pin: [22, 56] },
  {
    id: 'vault',
    label: 'Obsidian vault',
    r: 5.2,
    tone: 'obsidian',
    icon: 'obsidian',
    pin: [62, 44],
  },
  { id: 'hot', label: 'hot.md', r: 2.6, group: 'memory', pin: [40, 30] },
  { id: 'logs', label: 'Session logs', r: 2.5, group: 'history', pin: [38, 76] },
  { id: 'skills', label: 'Skills', r: 2.2, group: 'knowledge', pin: [48, 60] },
  { id: 'knowledge', label: 'Knowledge', r: 2.4, group: 'knowledge', pin: [60, 14] },
  { id: 'decisions', label: 'Decisions', r: 2.5, group: 'work', pin: [84, 22] },
  { id: 'project', label: 'Projects', r: 2.4, group: 'work', pin: [88, 50] },
  { id: 'status', label: 'Status', r: 2.3, group: 'memory', pin: [80, 72] },
  { id: 'tasks', label: 'Task board', r: 2.4, group: 'work', pin: [60, 82] },
];
const LINKS: [string, string][] = [
  ['claude', 'vault'],
  ['vault', 'hot'],
  ['vault', 'status'],
  ['vault', 'decisions'],
  ['vault', 'logs'],
  ['vault', 'knowledge'],
  ['vault', 'tasks'],
  ['vault', 'skills'],
  ['vault', 'project'],
  ['project', 'status'],
  ['project', 'decisions'],
  ['project', 'tasks'],
  ['hot', 'status'],
  ['claude', 'hot'],
  ['claude', 'logs'],
  ['claude', 'skills'],
];

// Unlabelled "small notes" (individual logs, tasks, knowledge pages), like a real vault.
// Seeded, so server and client render the same layout.
let seed = 11;
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const OWNERS = [
  'logs',
  'logs',
  'logs',
  'tasks',
  'tasks',
  'knowledge',
  'knowledge',
  'decisions',
  'project',
  'skills',
];
for (let i = 0; i < 24; i++) {
  const id = `n${i}`;
  const r = 0.9 + rand() * 0.6;
  const owner = OWNERS[Math.floor(rand() * OWNERS.length)] ?? 'logs';
  NOTES.push({ id, r, group: NOTES.find((n) => n.id === owner)?.group });
  LINKS.push([owner, id]);
  if (rand() < 0.2) LINKS.push([id, OWNERS[Math.floor(rand() * OWNERS.length)] ?? 'tasks']);
}

/** ponytail: O(n²) repulsion, fine for ~35 notes; runs once at module load. */
function simulate() {
  const p = NOTES.map((n, i) => {
    if (n.pin) return { x: n.pin[0], y: n.pin[1] };
    const a = (i / NOTES.length) * Math.PI * 2;
    return { x: 50 + Math.cos(a) * 30 * rand(), y: 50 + Math.sin(a) * 30 * rand() };
  });
  const idx = new Map(NOTES.map((n, i) => [n.id, i]));
  const edges = LINKS.map(([a, b]) => [idx.get(a) ?? 0, idx.get(b) ?? 0] as const);
  for (let step = 0; step < 300; step++) {
    const f = p.map(() => ({ x: 0, y: 0 }));
    for (let i = 0; i < p.length; i++)
      for (let j = i + 1; j < p.length; j++) {
        const dx = p[i]!.x - p[j]!.x;
        const dy = p[i]!.y - p[j]!.y;
        const k = 4.5 / Math.max(dx * dx + dy * dy, 1);
        f[i]!.x += dx * k;
        f[i]!.y += dy * k;
        f[j]!.x -= dx * k;
        f[j]!.y -= dy * k;
      }
    for (const [a, b] of edges) {
      const dx = p[b]!.x - p[a]!.x;
      const dy = p[b]!.y - p[a]!.y;
      const d = Math.hypot(dx, dy) || 1;
      const k = (d - 9) * 0.05;
      f[a]!.x += (dx / d) * k;
      f[a]!.y += (dy / d) * k;
      f[b]!.x -= (dx / d) * k;
      f[b]!.y -= (dy / d) * k;
    }
    const cap = (v: number) => Math.max(-1.5, Math.min(1.5, v));
    p.forEach((q, i) => {
      if (NOTES[i]?.pin) return;
      q.x = Math.min(92, Math.max(8, q.x + cap(f[i]!.x + (50 - q.x) * 0.015)));
      q.y = Math.min(92, Math.max(8, q.y + cap(f[i]!.y + (50 - q.y) * 0.015)));
    });
  }
  return { p, edges };
}
const sim = simulate();
// Rounded: Node and the browser differ in the last float digits, which breaks hydration.
const BASE = sim.p.map((q) => ({ x: Math.round(q.x * 100) / 100, y: Math.round(q.y * 100) / 100 }));
const EDGES = sim.edges;
const NEIGHBOURS = NOTES.map((_, i) => {
  const s = new Set([i]);
  for (const [a, b] of EDGES)
    if (a === i) s.add(b);
    else if (b === i) s.add(a);
  return s;
});
// A data dot on every link, coloured like the note it flows into. Claude's links go out and
// back (read, then write); the rest flow one way, outward from the vault to its notes.
const toneOf = (i: number) => {
  const n = NOTES[i];
  return n?.tone ?? (n?.group ? GROUPS[n.group].tone : 'cyan');
};
const PULSES = EDGES.map(([a, b], k) => {
  const claude = NOTES[a]?.id === 'claude';
  return {
    k,
    claude,
    tone: claude ? 'claude' : toneOf(b),
    speed: claude ? 0.35 : 0.22 + (k % 5) * 0.04,
    phase: (k * 0.37) % 1,
  };
});
export function GraphView() {
  const svg = useRef<SVGSVGElement>(null);
  // Hover a note (it, its links, its group) or a legend entry (the whole group).
  const [hover, setHover] = useState<number | null>(null);
  const [group, setGroup] = useState<Group | null>(null);

  // ponytail: only the data dots move (notes and links stay put, as in Obsidian), so one frame
  // is ~50 cx/cy writes. Paused while the graph is off screen.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = svg.current;
    if (!root) return;
    const pulses = [...root.querySelectorAll<SVGCircleElement>('[data-p]')];
    let raf = 0;
    const tick = (t: number) => {
      const s = t / 1000;
      pulses.forEach((c, k) => {
        const p = PULSES[k]!;
        const [a, b] = EDGES[p.k]!;
        const u = (s * p.speed + p.phase * 2) % 2;
        const f = p.claude ? (u < 1 ? u : 2 - u) : u / 2;
        c.setAttribute('cx', (BASE[a]!.x + (BASE[b]!.x - BASE[a]!.x) * f).toFixed(2));
        c.setAttribute('cy', (BASE[a]!.y + (BASE[b]!.y - BASE[a]!.y) * f).toFixed(2));
      });
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e?.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const focusGroup = group ?? (hover !== null ? NOTES[hover]?.group : undefined) ?? null;
  const lit = new Set<number>(hover !== null ? NEIGHBOURS[hover] : []);
  if (focusGroup) NOTES.forEach((n, i) => n.group === focusGroup && lit.add(i));
  const active = hover !== null || group !== null;
  const edgeOn = (a: number, b: number) =>
    hover !== null ? a === hover || b === hover : lit.has(a) && lit.has(b);
  return (
    <figure className="graph">
      <svg
        ref={svg}
        viewBox="0 0 100 100"
        aria-hidden="true"
        className={focusGroup ? `tone-${GROUPS[focusGroup].tone}` : undefined}
      >
        {EDGES.map(([a, b], k) => (
          <line
            key={k}
            x1={BASE[a]!.x}
            y1={BASE[a]!.y}
            x2={BASE[b]!.x}
            y2={BASE[b]!.y}
            className={active ? (edgeOn(a, b) ? 'is-on' : 'is-off') : ''}
          />
        ))}
        {NOTES.map((n, i) => {
          const icon = n.icon ? icons[n.icon] : undefined;
          return (
            <g
              key={n.id}
              transform={`translate(${BASE[i]!.x} ${BASE[i]!.y})`}
              className={[
                `tone-${n.tone ?? (n.group ? GROUPS[n.group].tone : 'none')}`,
                active ? (lit.has(i) ? 'is-on' : 'is-off') : '',
                hover === i ? 'is-hover' : '',
              ].join(' ')}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <circle r={n.r + 1.4} className="graph__halo" />
              <circle
                r={n.r}
                className={`graph__dot${n.tone || n.group ? ' graph__dot--tone' : ''}${icon ? ' graph__dot--hub' : ''}`}
              />
              {icon && (
                <path
                  d={icon.path}
                  transform="translate(-3 -3) scale(0.25)"
                  className="graph__icon"
                />
              )}
              {n.label && (
                <text className={`graph__label${icon ? ' graph__label--hub' : ''}`} dy={n.r + 3.4}>
                  {n.label}
                </text>
              )}
            </g>
          );
        })}
        {/* Data flow on top, so it keeps running while notes are dimmed by a hover. */}
        {PULSES.map((p) => {
          const [a, b] = EDGES[p.k]!;
          return (
            <circle
              key={p.k}
              data-p
              r={p.claude ? 0.9 : 0.6}
              cx={BASE[a]!.x}
              cy={BASE[a]!.y}
              className={`graph__pulse tone-${p.tone}${active && !edgeOn(a, b) ? ' is-dim' : ''}`}
            />
          );
        })}
      </svg>
      <figcaption className="graph__caption">
        <span className="graph__dot-key tone-claude" /> Claude Code reads and writes an{' '}
        <span className="graph__dot-key tone-obsidian" /> Obsidian vault: its long-term memory
        across sessions.
      </figcaption>
      <ul className="graph__legend" aria-label="Note groups">
        {(Object.keys(GROUPS) as Group[]).map((g) => (
          <li key={g}>
            <button
              type="button"
              className={`tone-${GROUPS[g].tone}${group === g ? ' is-on' : ''}`}
              aria-pressed={group === g}
              onPointerEnter={() => setGroup(g)}
              onPointerLeave={() => setGroup(null)}
              onFocus={() => setGroup(g)}
              onBlur={() => setGroup(null)}
            >
              <span className="graph__dot-key" />
              {GROUPS[g].label}
            </button>
          </li>
        ))}
      </ul>
    </figure>
  );
}
