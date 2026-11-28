// Board state + a pure reducer. The reducer is the state-management showcase: every change
// (drag, add, delete) is one action, so it's trivially testable and replayable.
export interface Card {
  id: string;
  title: string;
  tag: 'api' | 'db' | 'devops' | 'ui';
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface Board {
  columns: Column[];
  cards: Record<string, Card>;
}

export type Action =
  | { type: 'load'; board: Board }
  | { type: 'reset' }
  | { type: 'add'; columnId: string; card: Card }
  | { type: 'delete'; cardId: string }
  | { type: 'update'; cardId: string; patch: Partial<Pick<Card, 'title' | 'tag'>> }
  | { type: 'move'; cardId: string; toColumnId: string; toIndex: number };

const seedCards: Card[] = [
  { id: 'c1', title: 'Design REST endpoints for invoices', tag: 'api' },
  { id: 'c2', title: 'Add composite index on orders(customer_id, created_at)', tag: 'db' },
  { id: 'c3', title: 'Cache tenant settings in Redis', tag: 'api' },
  { id: 'c4', title: 'GitHub Actions: build + deploy to Pages', tag: 'devops' },
  { id: 'c5', title: 'Webhook retries with exponential backoff', tag: 'api' },
  { id: 'c6', title: 'Dark mode via shared design tokens', tag: 'ui' },
  { id: 'c7', title: 'Nightly Postgres backup to object storage', tag: 'devops' },
];

export function seed(): Board {
  return {
    columns: [
      { id: 'todo', title: 'To do', cardIds: ['c1', 'c2', 'c3'] },
      { id: 'doing', title: 'In progress', cardIds: ['c4', 'c5'] },
      { id: 'done', title: 'Done', cardIds: ['c6', 'c7'] },
    ],
    cards: Object.fromEntries(seedCards.map((c) => [c.id, c])),
  };
}

export function reducer(board: Board, action: Action): Board {
  switch (action.type) {
    case 'load':
      return action.board;
    case 'reset':
      return seed();
    case 'add':
      if (!action.card.title.trim()) return board;
      return {
        cards: { ...board.cards, [action.card.id]: action.card },
        columns: board.columns.map((col) =>
          col.id === action.columnId ? { ...col, cardIds: [...col.cardIds, action.card.id] } : col,
        ),
      };
    case 'delete': {
      const cards = Object.fromEntries(
        Object.entries(board.cards).filter(([id]) => id !== action.cardId),
      );
      return {
        cards,
        columns: board.columns.map((col) => ({
          ...col,
          cardIds: col.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }
    case 'update': {
      const card = board.cards[action.cardId];
      if (!card) return board;
      const title = action.patch.title?.trim();
      if (action.patch.title !== undefined && !title) return board;
      return {
        ...board,
        cards: { ...board.cards, [card.id]: { ...card, ...action.patch, ...(title && { title }) } },
      };
    }
    case 'move': {
      if (!board.cards[action.cardId]) return board;
      if (!board.columns.some((c) => c.id === action.toColumnId)) return board;
      const columns = board.columns.map((col) => ({
        ...col,
        cardIds: col.cardIds.filter((id) => id !== action.cardId),
      }));
      return {
        ...board,
        columns: columns.map((col) => {
          if (col.id !== action.toColumnId) return col;
          const ids = [...col.cardIds];
          ids.splice(Math.max(0, Math.min(action.toIndex, ids.length)), 0, action.cardId);
          return { ...col, cardIds: ids };
        }),
      };
    }
  }
}

/** Shape check for data read back from IndexedDB (may be stale or hand-edited). */
export function isBoard(value: unknown): value is Board {
  if (typeof value !== 'object' || value === null) return false;
  const { columns, cards } = value as Partial<Board>;
  if (!Array.isArray(columns) || typeof cards !== 'object' || cards === null) return false;
  return columns.every((c) => Array.isArray(c.cardIds) && c.cardIds.every((id) => id in cards));
}
