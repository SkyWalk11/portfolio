import { version as reactVersion } from 'react';

export function HowBuilt() {
  const rows: [string, string][] = [
    ['React', reactVersion],
    ['Vite', __VITE_VERSION__],
    ...Object.entries(__LIBS__),
  ];
  return (
    <section className="pf-card" aria-labelledby="built-title">
      <h2 id="built-title" className="pf-card__title">
        How it&apos;s built
      </h2>
      <dl className="versions">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>
              <code>{v}</code>
            </dd>
          </div>
        ))}
      </dl>
      <ul className="pf-muted built-list">
        <li>
          <strong>Static hosting:</strong> <code>vite build</code> with{' '}
          <code>base: &apos;/demo/react/&apos;</code> emits hashed JS/CSS; GitHub Pages serves the
          files, there is no server.
        </li>
        <li>
          <strong>State:</strong> <code>useReducer</code> + context; no state library needed.
        </li>
        <li>
          <strong>Data:</strong> IndexedDB in your browser — nothing leaves your machine.
        </li>
        <li>
          <strong>Widget:</strong> a second Vite library build exposes the board as{' '}
          <code>&lt;react-kanban-mini&gt;</code>, which the portfolio home page loads lazily.
        </li>
      </ul>
      <p>
        <a href={__SOURCE_URL__}>Source on GitHub</a>
      </p>
    </section>
  );
}
