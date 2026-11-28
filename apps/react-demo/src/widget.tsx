// <react-kanban-mini>: read-only summary of the visitor's own board (same origin, so the same
// IndexedDB as the full demo). Own React root inside a shadow DOM; tokens inherit via CSS vars.
import { useEffect, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { get } from 'idb-keyval';
import { isBoard, seed, type Board } from './board';
import { STORAGE_KEY } from './store';
import kit from '@pf/ui-kit/app.css?inline';
import css from './widget.css?inline';
import { TAG_TONE } from './meta';

function Mini({ href }: { href: string }) {
  const [board, setBoard] = useState<Board>(seed);
  useEffect(() => {
    get(STORAGE_KEY)
      .then((b) => isBoard(b) && setBoard(b))
      .catch(() => undefined);
  }, []);
  return (
    <div className="mini">
      {board.columns.map((col) => (
        <section key={col.id}>
          <h4>
            <span className={`pf-dot ${col.id}`} /> {col.title}{' '}
            <span className="n">{col.cardIds.length}</span>
          </h4>
          <ul>
            {col.cardIds.slice(0, 3).map((id) => {
              const card = board.cards[id];
              return card ? (
                <li key={id}>
                  <span className={`pf-badge pf-badge--${TAG_TONE[card.tag]}`}>{card.tag}</span>
                  <span className="t">{card.title}</span>
                </li>
              ) : null;
            })}
            {col.cardIds.length > 3 && <li className="more">+{col.cardIds.length - 3} more</li>}
          </ul>
        </section>
      ))}
      <a href={href}>Open the full React demo →</a>
    </div>
  );
}

class ReactKanbanMini extends HTMLElement {
  #root: Root | null = null;
  connectedCallback() {
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `<style>${kit}${css}</style><div></div>`;
    const mount = shadow.querySelector('div');
    if (!mount) return;
    this.#root = createRoot(mount);
    this.#root.render(<Mini href={this.getAttribute('href') ?? '/demo/react/'} />);
  }
  disconnectedCallback() {
    this.#root?.unmount();
    this.#root = null;
  }
}

if (!customElements.get('react-kanban-mini'))
  customElements.define('react-kanban-mini', ReactKanbanMini);
