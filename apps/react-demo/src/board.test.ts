import { describe, expect, it } from 'vitest';
import { isBoard, reducer, seed, type Board } from './board';

const ids = (b: Board, col: string) => b.columns.find((c) => c.id === col)?.cardIds;

describe('reducer', () => {
  it('moves a card across columns at an index', () => {
    const b = reducer(seed(), { type: 'move', cardId: 'c1', toColumnId: 'done', toIndex: 1 });
    expect(ids(b, 'todo')).toEqual(['c2', 'c3']);
    expect(ids(b, 'done')).toEqual(['c6', 'c1', 'c7']);
  });

  it('reorders within a column', () => {
    const b = reducer(seed(), { type: 'move', cardId: 'c3', toColumnId: 'todo', toIndex: 0 });
    expect(ids(b, 'todo')).toEqual(['c3', 'c1', 'c2']);
  });

  it('clamps out-of-range indexes and ignores unknown cards/columns', () => {
    const s = seed();
    expect(
      ids(reducer(s, { type: 'move', cardId: 'c1', toColumnId: 'doing', toIndex: 99 }), 'doing'),
    ).toEqual(['c4', 'c5', 'c1']);
    expect(reducer(s, { type: 'move', cardId: 'nope', toColumnId: 'done', toIndex: 0 })).toBe(s);
    expect(reducer(s, { type: 'move', cardId: 'c1', toColumnId: 'nope', toIndex: 0 })).toBe(s);
  });

  it('adds and deletes cards', () => {
    let b = reducer(seed(), {
      type: 'add',
      columnId: 'todo',
      card: { id: 'n1', title: 'New', tag: 'ui' },
    });
    expect(ids(b, 'todo')).toEqual(['c1', 'c2', 'c3', 'n1']);
    b = reducer(b, { type: 'delete', cardId: 'c2' });
    expect(ids(b, 'todo')).toEqual(['c1', 'c3', 'n1']);
    expect(b.cards.c2).toBeUndefined();
  });

  it('updates a card title/tag, trimming; ignores blank titles and unknown cards', () => {
    const s = seed();
    const b = reducer(s, {
      type: 'update',
      cardId: 'c1',
      patch: { title: '  Invoices API ', tag: 'db' },
    });
    expect(b.cards.c1).toEqual({ id: 'c1', title: 'Invoices API', tag: 'db' });
    expect(ids(b, 'todo')).toEqual(ids(s, 'todo'));
    expect(reducer(s, { type: 'update', cardId: 'c1', patch: { title: ' ' } })).toBe(s);
    expect(reducer(s, { type: 'update', cardId: 'nope', patch: { tag: 'ui' } })).toBe(s);
  });

  it('ignores blank titles', () => {
    const s = seed();
    expect(
      reducer(s, { type: 'add', columnId: 'todo', card: { id: 'x', title: '  ', tag: 'ui' } }),
    ).toBe(s);
  });

  it('does not mutate the previous state', () => {
    const s = seed();
    const before = JSON.stringify(s);
    reducer(s, { type: 'move', cardId: 'c1', toColumnId: 'done', toIndex: 0 });
    reducer(s, { type: 'delete', cardId: 'c4' });
    expect(JSON.stringify(s)).toBe(before);
  });
});

describe('isBoard', () => {
  it('accepts the seed and rejects junk or dangling ids', () => {
    expect(isBoard(seed())).toBe(true);
    expect(isBoard(null)).toBe(false);
    expect(isBoard({ columns: [{ cardIds: ['ghost'] }], cards: {} })).toBe(false);
  });
});
