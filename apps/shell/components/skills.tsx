import type { CSSProperties } from 'react';
import { skills, type Branch, type Skill } from '@pf/skills';
import { icons } from './brand-icons';
import { demoHref } from './href';
import { BrandIcon } from './icon';

export const BRANCH: Record<Branch, { icon: string; tone: string }> = {
  Languages: { icon: 'code', tone: 'blue' },
  Frameworks: { icon: 'layers', tone: 'violet' },
  Database: { icon: 'database', tone: 'green' },
  'DevOps/Infra': { icon: 'cloud', tone: 'amber' },
  Tools: { icon: 'wrench', tone: 'pink' },
  AI: { icon: 'message', tone: 'cyan' },
};

const byId = new Map(skills.map((s) => [s.id, s]));
// Seeded shuffle: the same mix on the server and in the browser (no hydration mismatch).
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const mixed = skills
  .map((s) => ({ s, k: rand() }))
  .sort((a, b) => a.k - b.k)
  .map((x) => x.s);
const ROWS = 3;
const rows = Array.from({ length: ROWS }, (_, r) => mixed.filter((_, i) => i % ROWS === r));
// Each half of a track holds at least this many cards, so every row fills wide screens.
const MIN_CARDS = 12;

function SkillCard({ s, copy }: { s: Skill; copy: boolean }) {
  const icon = icons[s.icon];
  const href = demoHref(s.demoPath);
  const Tag = href ? 'a' : 'span';
  const pairs = s.children.map((id) => byId.get(id)?.name).filter(Boolean);
  return (
    <li aria-hidden={copy || undefined} className={copy ? 'is-copy' : undefined}>
      <Tag
        className={`skill-card tone-${BRANCH[s.branch].tone}${href ? ' is-demo' : ''}`}
        title={pairs.length ? `${s.description} Pairs with ${pairs.join(', ')}.` : s.description}
        {...(href && { href, tabIndex: copy ? -1 : undefined })}
      >
        <span className="skill-card__icon">
          {icon ? (
            <BrandIcon path={icon.path} className="h-5 w-5" />
          ) : (
            <span className="font-mono text-xs">{s.name.slice(0, 2)}</span>
          )}
        </span>
        <span className="skill-card__name">
          {s.name}
          {href && <small>Live demo</small>}
        </span>
      </Tag>
    </li>
  );
}

/** Every skill, mixed, in a few sliding rows that alternate direction; hover or focus pauses. */
export function Skills() {
  return (
    <div className="marquee" data-reveal aria-label="Skills">
      {rows.map((list, i) => {
        const rep = Math.ceil(MIN_CARDS / list.length);
        // Two identical halves: the track slides by exactly one half, then loops seamlessly.
        const cards = Array.from({ length: rep * 2 }, () => list).flat();
        return (
          <div
            key={i}
            className="marquee__viewport"
            style={{ '--dur': `${rep * list.length * 4}s`, '--i': i } as CSSProperties}
          >
            <ul className={`marquee__track${i % 2 ? ' is-reverse' : ''}`}>
              {cards.map((s, n) => (
                <SkillCard key={`${s.id}-${n}`} s={s} copy={n >= list.length} />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
