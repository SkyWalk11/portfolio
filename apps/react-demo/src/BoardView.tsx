import { useState, type FormEvent, type HTMLAttributes } from 'react';
import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Card as CardT, Column as ColumnT } from './board';
import { Icon } from './icon';
import { meta, TAG_TONE, TAGS } from './meta';
import { useBoard } from './store';

/** Board-level UI state passed down: the search filter and the drawer opener. */
export type BoardUi = { query: string; onOpen: (id: string) => void };

function CardView({
  card,
  handle,
  onOpen,
  dim,
}: {
  card: CardT;
  /** dnd-kit activator props: the card body is the drag handle; the details button sits beside it. */
  handle?: HTMLAttributes<HTMLDivElement> & { ref?: (el: HTMLElement | null) => void };
  onOpen?: () => void;
  dim?: boolean;
}) {
  const m = meta(card);
  return (
    <div className={`card${dim ? ' card--dim' : ''}`}>
      <div className="drag" aria-roledescription="draggable card" {...handle} onClick={onOpen}>
        <span className="card__tags">
          <span className={`pf-badge pf-badge--${TAG_TONE[card.tag]}`}>{card.tag}</span>
          <span className={`pf-badge pf-badge--${m.priority}`}>{m.priority}</span>
        </span>
        <p>{card.title}</p>
        <span className="card__foot">
          <span className="pf-avatar" title={m.assignee}>
            {m.initials}
          </span>
          <span className="pf-muted pf-small">
            <Icon name="calendar" /> {m.due}
          </span>
        </span>
      </div>
      {onOpen && (
        <button
          type="button"
          className="pf-btn pf-btn--icon pf-btn--ghost card__open"
          aria-label={`Open details for “${card.title}”`}
          onClick={onOpen}
        >
          <Icon name="more" />
        </button>
      )}
    </div>
  );
}

function SortableCard({ card, ui }: { card: CardT; ui: BoardUi }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });
  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
    >
      <CardView
        card={card}
        handle={{ ...attributes, ...listeners, ref: setActivatorNodeRef }}
        onOpen={() => ui.onOpen(card.id)}
        dim={!!ui.query && !card.title.toLowerCase().includes(ui.query.toLowerCase())}
      />
    </li>
  );
}

function AddCard({ columnId }: { columnId: string }) {
  const { dispatch } = useBoard();
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState<CardT['tag']>('api');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({
      type: 'add',
      columnId,
      card: { id: crypto.randomUUID(), title: title.trim(), tag },
    });
    setTitle('');
  };
  return (
    <form className="add" onSubmit={submit}>
      <label className="pf-sr-only" htmlFor={`add-${columnId}`}>
        New card title
      </label>
      <input
        className="pf-input"
        id={`add-${columnId}`}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a card…"
        maxLength={120}
      />
      <label className="pf-sr-only" htmlFor={`tag-${columnId}`}>
        Tag
      </label>
      <select
        className="pf-select"
        id={`tag-${columnId}`}
        value={tag}
        onChange={(e) => setTag(e.target.value as CardT['tag'])}
      >
        {TAGS.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <button type="submit" className="pf-btn" aria-label="Add card">
        <Icon name="plus" />
      </button>
    </form>
  );
}

function ColumnView({ column, ui }: { column: ColumnT; ui: BoardUi }) {
  const { board } = useBoard();
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  return (
    <section className={`column${isOver ? ' over' : ''}`} aria-labelledby={`col-${column.id}`}>
      <h2 id={`col-${column.id}`}>
        <span className={`pf-dot col-dot col-dot--${column.id}`} /> {column.title}{' '}
        <span className="count">{column.cardIds.length}</span>
      </h2>
      <SortableContext id={column.id} items={column.cardIds} strategy={verticalListSortingStrategy}>
        <ul ref={setNodeRef} className="cards">
          {column.cardIds.map((id) => {
            const card = board.cards[id];
            return card ? <SortableCard key={id} card={card} ui={ui} /> : null;
          })}
          {column.cardIds.length === 0 && <li className="pf-empty pf-small">Drop a card here</li>}
        </ul>
      </SortableContext>
      <AddCard columnId={column.id} />
    </section>
  );
}

export function Board({ ui }: { ui: BoardUi }) {
  const { board, dispatch } = useBoard();
  const [dragging, setDragging] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const columnOf = (id: string) =>
    board.columns.find((c) => c.id === id) ?? board.columns.find((c) => c.cardIds.includes(id));

  const onDragStart = (e: DragStartEvent) => setDragging(String(e.active.id));

  // ponytail: one move on drop (no onDragOver live re-parenting) — the overlay shows the card
  // in flight; cards only shift in the target column after the drop.
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setDragging(null);
    if (!over) return;
    const cardId = String(active.id);
    const overId = String(over.id);
    const to = columnOf(overId);
    if (!to) return;
    const from = columnOf(cardId);
    // Same semantics as arrayMove: the reducer removes the card, then inserts at toIndex, so the
    // card ends up exactly at the hovered card's index in either direction.
    const toIndex = overId === to.id ? to.cardIds.length : to.cardIds.indexOf(overId);
    if (from?.id === to.id && from.cardIds.indexOf(cardId) === toIndex) return;
    dispatch({ type: 'move', cardId, toColumnId: to.id, toIndex });
  };

  const draggingCard = dragging ? board.cards[dragging] : undefined;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={() => setDragging(null)}
    >
      <div className="board">
        {board.columns.map((col) => (
          <ColumnView key={col.id} column={col} ui={ui} />
        ))}
      </div>
      <DragOverlay>{draggingCard ? <CardView card={draggingCard} /> : null}</DragOverlay>
    </DndContext>
  );
}
