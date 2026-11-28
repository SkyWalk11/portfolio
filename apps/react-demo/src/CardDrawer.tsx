import { useEffect, useRef, useState } from 'react';
import type { Card } from './board';
import { Icon } from './icon';
import { meta, TAG_TONE, TAGS } from './meta';
import { useBoard } from './store';

/** Side panel for one card. Esc closes; focus moves in on open and back to the card on close. */
export function CardDrawer({ cardId, onClose }: { cardId: string | null; onClose: () => void }) {
  const { board, dispatch } = useBoard();
  const card = cardId ? board.cards[cardId] : undefined;
  const column = board.columns.find((c) => cardId && c.cardIds.includes(cardId));
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState<Card['tag']>('api');
  const titleInput = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // Load the draft when a different card opens (render-time sync, no effect needed).
  const [loaded, setLoaded] = useState<string | null>(null);
  if (card && loaded !== card.id) {
    setLoaded(card.id);
    setTitle(card.title);
    setTag(card.tag);
  }

  useEffect(() => {
    if (!card) return;
    opener.current = document.activeElement as HTMLElement | null;
    titleInput.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      opener.current?.focus();
    };
  }, [card, onClose]);

  const m = card ? meta(card) : null;
  return (
    <aside
      className="pf-drawer"
      data-open={card ? '' : undefined}
      aria-label="Card details"
      aria-hidden={!card}
      {...(!card ? { inert: '' } : {})}
    >
      <div className="pf-drawer__head">
        <h2 className="pf-card__title">Card details</h2>
        <button
          type="button"
          className="pf-btn pf-btn--icon pf-btn--ghost"
          aria-label="Close details"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      {card && m && (
        <form
          className="pf-drawer__body"
          onSubmit={(e) => {
            e.preventDefault();
            dispatch({ type: 'update', cardId: card.id, patch: { title, tag } });
            onClose();
          }}
        >
          <label className="pf-field">
            Title
            <input
              ref={titleInput}
              className="pf-input"
              value={title}
              maxLength={120}
              required
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label className="pf-field">
            Tag
            <select
              className="pf-select"
              value={tag}
              onChange={(e) => setTag(e.target.value as Card['tag'])}
            >
              {TAGS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <dl className="drawer-facts">
            <div>
              <dt>Column</dt>
              <dd>{column?.title}</dd>
            </div>
            <div>
              <dt>Assignee</dt>
              <dd>
                <span className="pf-avatar">{m.initials}</span> {m.assignee}
              </dd>
            </div>
            <div>
              <dt>Due</dt>
              <dd>
                <Icon name="calendar" /> {m.due}
              </dd>
            </div>
            <div>
              <dt>Priority</dt>
              <dd>
                <span className={`pf-badge pf-badge--${m.priority}`}>{m.priority}</span>{' '}
                <span className={`pf-badge pf-badge--${TAG_TONE[tag]}`}>{tag}</span>
              </dd>
            </div>
          </dl>
          <p className="pf-muted pf-small">
            Assignee, due date and priority are mock data for the UI.
          </p>
          <div className="drawer-actions">
            <button
              type="button"
              className="pf-btn"
              onClick={() => {
                dispatch({ type: 'delete', cardId: card.id });
                onClose();
              }}
            >
              <Icon name="trash" /> Delete
            </button>
            <button type="submit" className="pf-btn pf-btn--primary">
              Save changes
            </button>
          </div>
        </form>
      )}
    </aside>
  );
}
