// Mock card metadata for the UI (assignee, due date), derived from the card id so it is stable
// across reloads without adding fields to the stored board. ponytail: UI showcase only.
import type { Card } from './board';

export const TEAM = [
  'Ada Lovelace',
  'Linus Torvalds',
  'Grace Hopper',
  'Ken Thompson',
  'Demo Admin',
];
export const TAGS: Card['tag'][] = ['api', 'db', 'devops', 'ui'];
export const TAG_TONE: Record<Card['tag'], string> = {
  api: 'info',
  db: 'success',
  devops: 'warning',
  ui: 'violet',
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function meta(card: Card) {
  const h = hash(card.id);
  const assignee = TEAM[h % TEAM.length] ?? 'Demo Admin';
  const due = new Date(Date.UTC(2026, 11, 1 + (h % 20)));
  return {
    assignee,
    initials: assignee
      .split(' ')
      .map((w) => w[0])
      .join(''),
    due: due.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
    priority: (['high', 'medium', 'low'] as const)[h % 3] ?? 'low',
  };
}
