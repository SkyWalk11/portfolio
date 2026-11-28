import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Mode } from '@/components/mode';
import { customers, isActive, metrics, usd } from '@/lib/data';

// Static export: every id is known at build; anything else is a 404 file, not a server render.
export const dynamicParams = false;
export const generateStaticParams = () => customers.map((c) => ({ id: c.id }));

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => {
  const { id } = await params;
  return customers.find((c) => c.id === id);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const c = await find(props);
  return { title: c ? c.company : 'Customer' };
}

const W = 600;
const H = 160;

export default async function CustomerPage(props: Props) {
  const c = await find(props);
  if (!c) notFound();
  const max = Math.max(1, ...c.usage);
  const bw = W / c.usage.length;

  return (
    <>
      <div className="pf-page-head">
        <div>
          <p>
            <Link href="/customers/" className="pf-card__link">
              ← All customers
            </Link>
          </p>
          <h1>{c.company}</h1>
          <p>
            {c.name} · {c.country} · customer since {c.signedUp}
          </p>
        </div>
        <Mode kind="SSG" note={`generateStaticParams → /customers/${c.id}/`} />
      </div>
      <dl className="pf-kpis facts">
        <div className="pf-card">
          <dt>Plan</dt>
          <dd>
            {c.plan} · {c.seats} seat{c.seats > 1 ? 's' : ''}
          </dd>
        </div>
        <div className="pf-card">
          <dt>MRR</dt>
          <dd>{usd(c.mrr)}</dd>
        </div>
        <div className="pf-card">
          <dt>Lifetime API calls</dt>
          <dd>{c.usage.reduce((s, u) => s + u, 0).toLocaleString('en-US')}</dd>
        </div>
        <div className="pf-card">
          <dt>Status</dt>
          <dd>
            {isActive(c) ? (
              <span className="pf-badge pf-badge--success">
                <span className="pf-dot" /> Active
              </span>
            ) : (
              <span className="pf-badge">
                <span className="pf-dot" /> Churned {c.churned}
              </span>
            )}
          </dd>
        </div>
      </dl>

      <section className="pf-card" aria-labelledby="usage-title">
        <div className="pf-card__head">
          <div>
            <h2 id="usage-title" className="pf-card__title">
              API calls per month
            </h2>
            <p className="pf-card__sub">
              Drawn on the server at build time: this chart ships no JS.
            </p>
          </div>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H + 20}`}
          className="pf-chart usage-chart"
          role="img"
          aria-label={c.usage.map((u, i) => `${metrics.months[i]}: ${u}`).join(', ')}
        >
          {c.usage.map((u, i) => {
            const h = (u / max) * H;
            return (
              <g key={metrics.months[i]}>
                <rect
                  x={i * bw + 6}
                  y={0}
                  width={bw - 12}
                  height={H}
                  rx={6}
                  className="bar-track"
                />
                <rect x={i * bw + 6} y={H - h} width={bw - 12} height={h} rx={6} className="bar" />
                <text x={i * bw + bw / 2} y={H + 16} textAnchor="middle" className="pf-chart__axis">
                  {metrics.months[i]?.slice(5)}
                </text>
              </g>
            );
          })}
        </svg>
      </section>
    </>
  );
}
