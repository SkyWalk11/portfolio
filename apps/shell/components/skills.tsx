import type { CSSProperties } from 'react';
import { BRANCHES, skills, type Branch, type Skill } from '@pf/skills';
import { icons } from './brand-icons';
import { demoHref } from './href';
import { BrandIcon, Icon } from './icon';

export const BRANCH: Record<Branch, { icon: string; tone: string }> = {
  Frontend: { icon: 'layers', tone: 'blue' },
  Backend: { icon: 'server', tone: 'violet' },
  Database: { icon: 'database', tone: 'green' },
  'DevOps/Infra': { icon: 'cloud', tone: 'amber' },
  Tools: { icon: 'wrench', tone: 'pink' },
  AI: { icon: 'message', tone: 'cyan' },
};

// Radial tree on an ellipse, cropped to its nodes. Two shapes from the same tree: WIDE (desktop,
// Backend pointing right) and TALL (phones, Backend pointing down, no room kept for labels).
const C = 500;
const RING = [150, 255, 350, 440]; // group hub, then skill depth 1, 2, 3
type Shape = { sx: number; sy: number; dir: number; mx: number; top: number; bottom: number };
const WIDE: Shape = { sx: 1.3, sy: 0.8, dir: 0, mx: 75, top: 40, bottom: 60 };
const TALL: Shape = { sx: 0.95, sy: 1.3, dir: 90, mx: 35, top: 35, bottom: 35 };

const byId = new Map(skills.map((s) => [s.id, s]));
/** Same-branch children only; cross-branch links are drawn as dashed curves instead. */
const kids = (s: Skill) =>
  (s.children ?? []).map((id) => byId.get(id)).filter((c): c is Skill => c?.branch === s.branch);
const rootsOf = (branch: Branch) => {
  const list = skills.filter((s) => s.branch === branch);
  const nested = new Set(list.flatMap((s) => kids(s).map((c) => c.id)));
  return { list, roots: list.filter((s) => !nested.has(s.id)) };
};

type Pt = { x: number; y: number };
type Pos = Pt & { depth: number; tone: string };

/** Computed once at build time (static export): leaves spread across each wedge. */
function layout({ sx, sy, dir, mx, top, bottom }: Shape) {
  const at = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return { x: C + r * Math.cos(a) * sx, y: C + r * Math.sin(a) * sy };
  };
  const pos = new Map<string, Pos>();
  const posOf = (id: string) => pos.get(id) ?? { x: C, y: C, depth: 0, tone: 'blue' };
  const hubs: (Pos & { branch: Branch })[] = [];
  const edges: { a: Pt; b: Pt; tone: string }[] = [];
  // Wedges scale with each group's leaf count, so busy groups get room and small ones stay tight.
  const groups = BRANCHES.map((branch) => {
    const { list, roots } = rootsOf(branch);
    // Leaf slots in DFS order; a parent sits at the mean angle of its leaves.
    const leaves: Skill[] = [];
    const walk = (s: Skill) => (kids(s).length ? kids(s).forEach(walk) : leaves.push(s));
    roots.forEach(walk);
    return { branch, list, roots, leaves, weight: leaves.length + 1 };
  });
  const total = groups.reduce((n, g) => n + g.weight, 0);
  let start = 0;
  const centre = groups.map((g) => {
    const w = (360 * g.weight) / total;
    start += w;
    return { mid: start - w / 2, w };
  });
  // Rotate so Backend (index 1, the widest) points along `dir`.
  const turn = (centre[1]?.mid ?? 0) - dir;
  groups.forEach(({ branch, list, roots, leaves }, b) => {
    const tone = BRANCH[branch].tone;
    const wedge = centre[b]?.w ?? 60;
    const theta = (centre[b]?.mid ?? 0) - turn;
    const step = Math.min(18, (wedge - 6) / Math.max(1, leaves.length - 1));
    const angle = new Map(
      leaves.map((s, i) => [s.id, theta + (i - (leaves.length - 1) / 2) * step]),
    );
    // Every other top-level branch (with its subtree) steps outward, so neighbours' labels clear.
    const place = (s: Skill, depth: number, off: number): number => {
      const sub = kids(s);
      const deg = sub.length
        ? sub.map((c) => place(c, depth + 1, off)).reduce((x, y) => x + y) / sub.length
        : (angle.get(s.id) ?? theta);
      pos.set(s.id, { ...at(deg, (RING[depth] ?? 440) + off), depth, tone });
      return deg;
    };
    roots.forEach((r, i) => place(r, 1, i % 2 ? 45 : 0));
    const hub = { ...at(theta, RING[0] ?? 150), depth: 0, tone, branch };
    hubs.push(hub);
    edges.push({ a: { x: C, y: C }, b: hub, tone });
    for (const s of list) {
      const p = posOf(s.id);
      if (roots.includes(s)) edges.push({ a: hub, b: p, tone });
      for (const c of kids(s)) edges.push({ a: p, b: posOf(c.id), tone });
    }
  });
  const links = skills.flatMap((s) =>
    (s.children ?? [])
      .map((id) => byId.get(id))
      .filter((c): c is Skill => !!c && c.branch !== s.branch)
      .map((c) => ({ a: posOf(s.id), b: posOf(c.id) })),
  );
  // Crop to the nodes, leaving room for labels (wide) and the label under each dot (below).
  const all = [...pos.values(), ...hubs];
  const minX = Math.min(...all.map((p) => p.x)) - mx;
  const maxX = Math.max(...all.map((p) => p.x)) + mx;
  const minY = Math.min(...all.map((p) => p.y)) - top;
  const maxY = Math.max(...all.map((p) => p.y)) + bottom;
  const box = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  const pct = (p: Pt) => [((p.x - box.x) / box.w) * 100, ((p.y - box.y) / box.h) * 100];
  return { sx, sy, posOf, hubs, edges, links, box, pct };
}

const wide = layout(WIDE);
const tall = layout(TALL);
/** Both positions as CSS variables; the stylesheet picks one per screen size. */
const place = (w: Pt, t: Pt) => {
  const [wl, wt] = wide.pct(w);
  const [tl, tt] = tall.pct(t);
  return {
    '--wl': `${wl}%`,
    '--wt': `${wt}%`,
    '--tl': `${tl}%`,
    '--tt': `${tt}%`,
  } as CSSProperties;
};
const ratio = (l: typeof wide) => `${Math.round(l.box.w)} / ${Math.round(l.box.h)}`;

function Lines({ l, className }: { l: typeof wide; className: string }) {
  const { box } = l;
  return (
    <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} className={className} aria-hidden="true">
      {RING.slice(1).map((r) => (
        <ellipse key={r} cx={C} cy={C} rx={r * l.sx} ry={r * l.sy} className="skill-map__ring" />
      ))}
      {l.links.map(({ a, b }, i) => (
        // Bend cross-group links toward the hub so they don't cut through other nodes.
        <path
          key={i}
          d={`M${a.x} ${a.y} Q${((a.x + b.x) / 2) * 0.6 + C * 0.4} ${((a.y + b.y) / 2) * 0.6 + C * 0.4} ${b.x} ${b.y}`}
          className="skill-map__link"
        />
      ))}
      {l.edges.map(({ a, b, tone }, i) => (
        <line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          pathLength={1}
          className={`skill-map__edge tone-${tone}`}
        />
      ))}
    </svg>
  );
}

function SkillIcon({ s }: { s: Skill }) {
  const icon = icons[s.icon];
  return icon ? (
    <BrandIcon path={icon.path} className="h-5 w-5" />
  ) : (
    <span className="font-mono text-xs">{s.name.slice(0, 2)}</span>
  );
}

/** One merged skill map: hub → group → skills, branching outward. No years or levels. */
export function Skills() {
  return (
    <div
      className="skill-map"
      data-reveal
      style={{ '--wa': ratio(wide), '--ta': ratio(tall) } as CSSProperties}
    >
      <Lines l={wide} className="skill-map__lines skill-map__lines--wide" />
      <Lines l={tall} className="skill-map__lines skill-map__lines--tall" />

      <div className="skill-map__core" style={place({ x: C, y: C }, { x: C, y: C })}>
        <Icon name="code" />
        <span>Tech stack</span>
      </div>

      <ul className="skill-map__nodes" aria-label="Skills by type">
        {wide.hubs.map((h, i) => (
          <li
            key={h.branch}
            className={`skill-hub tone-${h.tone}`}
            style={place(h, tall.hubs[i] ?? h)}
          >
            <span className="skill-hub__dot">
              <Icon name={BRANCH[h.branch].icon} />
            </span>
            <span className="skill-hub__label">{h.branch}</span>
          </li>
        ))}
        {skills.map((s) => {
          const p = wide.posOf(s.id);
          const href = demoHref(s.demoPath);
          const Tag = href ? 'a' : 'span';
          return (
            <li
              key={s.id}
              className={`skill-node tone-${p.tone}${href ? ' is-demo' : ''}`}
              style={{ ...place(p, tall.posOf(s.id)), ['--d' as string]: p.depth }}
            >
              <Tag className="skill-node__dot" title={s.description} {...(href && { href })}>
                <SkillIcon s={s} />
                {href && <span className="pf-sr-only">Live demo of {s.name}</span>}
              </Tag>
              <span className="skill-node__label">
                {s.name}
                {href && <small>Live demo</small>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
