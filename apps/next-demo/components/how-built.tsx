import { sourceUrl, versions } from '@/lib/versions';

export function HowBuilt() {
  return (
    <section className="pf-card" aria-labelledby="built-title">
      <h2 id="built-title" className="pf-card__title">
        How it&apos;s built
      </h2>
      <dl className="versions">
        {versions.map(([k, v]) => (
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
          <strong>Static export:</strong> <code>output: &apos;export&apos;</code> with{' '}
          <code>basePath: &apos;/demo/next&apos;</code> and <code>trailingSlash</code> writes one{' '}
          <code>index.html</code> per route; GitHub Pages just serves files.
        </li>
        <li>
          <strong>Data pipeline:</strong> <code>scripts/generate-data.mjs</code> runs before{' '}
          <code>next build</code> and writes deterministic JSON; server components read it with{' '}
          <code>fs</code> at build time.
        </li>
        <li>
          <strong>SSG per item:</strong> <code>generateStaticParams</code> +{' '}
          <code>dynamicParams = false</code> pre-renders every <code>/customers/[id]/</code>.
        </li>
        <li>
          <strong>CSR:</strong> the MRR chart is a client component that <code>fetch()</code>es{' '}
          <code>metrics.json</code>; hand-drawn SVG, no chart library.
        </li>
        <li>
          <strong>Runtime proof:</strong> the top bar shows <code>window.next.version</code> from
          the bundle you loaded, plus the deployed commit.
        </li>
      </ul>
      <p>
        <a href={sourceUrl}>Source on GitHub</a>
      </p>
    </section>
  );
}
