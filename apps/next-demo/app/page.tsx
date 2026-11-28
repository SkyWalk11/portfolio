import Link from 'next/link';
import { Donut } from '@/components/charts/donut';
import { Sparkline } from '@/components/charts/sparkline';
import { CustomerTable } from '@/components/customer-table';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Icon } from '@/components/icon';
import { Mode } from '@/components/mode';
import { MrrChart } from '@/components/mrr-chart';
import {
  activeSeries,
  activity,
  arpuSeries,
  customers,
  delta,
  isActive,
  metrics,
  monthLabel,
  mrrSeries,
  PLANS,
  seatsSeries,
  usd,
} from '@/lib/data';

// Read at build time (server component); role/aria-label stripped since it is decorative here.
const skyline = readFileSync(
  join(process.cwd(), 'node_modules/@pf/ui-kit/illustrations/hero-skyline.svg'),
  'utf8',
).replace(/ role="img" aria-label="[^"]*"/, '');

const PLAN_COLOR = {
  Starter: 'var(--pf-info)',
  Pro: 'var(--pf-violet)',
  Enterprise: 'var(--pf-success)',
} as const;

function Kpi(props: {
  icon: string;
  label: string;
  value: string;
  series: number[];
  tone?: 'violet' | 'green' | 'amber';
}) {
  const d = delta(props.series);
  return (
    <article className={`pf-card pf-kpi${props.tone ? ` pf-kpi--${props.tone}` : ''}`}>
      <span className="pf-kpi__icon">
        <Icon name={props.icon} />
      </span>
      <span className="pf-kpi__label">{props.label}</span>
      <strong className="pf-kpi__value">{props.value}</strong>
      <div className="pf-kpi__foot">
        <span className={`pf-delta${d < 0 ? ' pf-delta--down' : ''}`}>
          <Icon name={d < 0 ? 'arrow-down' : 'arrow-up'} />
          {Math.abs(d).toFixed(1)}%<span className="pf-delta__note"> vs 6 mo</span>
        </span>
        <Sparkline data={props.series} label={`${props.label}, last 12 months`} />
      </div>
    </article>
  );
}

export default function Dashboard() {
  const active = customers.filter(isActive);
  const mrr = mrrSeries.at(-1) ?? 0;
  const top = [...active].sort((a, b) => b.mrr - a.mrr).slice(0, 5);
  const mix = PLANS.map((p) => ({
    label: p,
    value: metrics.mrr[p].at(-1) ?? 0,
    color: PLAN_COLOR[p],
  }));

  return (
    <>
      <section className="pf-banner" aria-labelledby="welcome">
        <div className="pf-banner__text">
          <h1 id="welcome">Welcome back, Demo Admin</h1>
          <p>Here&apos;s how Nimbus Cloud is doing this month.</p>
        </div>
        <div className="pf-banner__art">
          {/* Inlined (not <img>): decorative, and an inline SVG is not an LCP candidate. */}
          <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: skyline }} />
          <p className="pf-banner__cta">
            <strong>{usd(mrr)} MRR</strong>
            <br />
            <span className="pf-small">{monthLabel(metrics.months.at(-1) ?? '')}</span>
          </p>
        </div>
      </section>

      <section aria-label="Key metrics" className="pf-kpis">
        <Kpi icon="bank" label="Monthly recurring revenue" value={usd(mrr)} series={mrrSeries} />
        <Kpi
          icon="users"
          label="Active customers"
          value={String(active.length)}
          series={activeSeries}
          tone="violet"
        />
        <Kpi
          icon="trend"
          label="Avg. revenue per customer"
          value={usd(arpuSeries.at(-1) ?? 0)}
          series={arpuSeries}
          tone="green"
        />
        <Kpi
          icon="briefcase"
          label="Paid seats"
          value={String(seatsSeries.at(-1) ?? 0)}
          series={seatsSeries}
          tone="amber"
        />
      </section>

      <div className="pf-grid">
        <section className="pf-card pf-span-8" aria-labelledby="mrr-title">
          <div className="pf-card__head">
            <div>
              <h2 id="mrr-title" className="pf-card__title">
                Revenue overview
              </h2>
              <p className="pf-card__sub">MRR over the last 12 months</p>
            </div>
            <Mode kind="CSR" note="fetch() in your browser" />
          </div>
          <MrrChart />
        </section>

        <section className="pf-card pf-span-4" aria-labelledby="mix-title">
          <div className="pf-card__head">
            <div>
              <h2 id="mix-title" className="pf-card__title">
                Plan mix
              </h2>
              <p className="pf-card__sub">Share of this month&apos;s MRR</p>
            </div>
            <Mode kind="SSG" note="build" />
          </div>
          <Donut parts={mix} center={usd(mrr)} sub="MRR" />
          <table className="pf-table plan-table">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col" className="pf-num">
                  Customers
                </th>
                <th scope="col" className="pf-num">
                  ARPU
                </th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => {
                const n = active.filter((c) => c.plan === p).length;
                return (
                  <tr key={p}>
                    <td>{p}</td>
                    <td className="pf-num">{n}</td>
                    <td className="pf-num">
                      {usd(n ? Math.round((metrics.mrr[p].at(-1) ?? 0) / n) : 0)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section className="pf-card pf-span-8" aria-labelledby="top-title">
          <div className="pf-card__head">
            <div>
              <h2 id="top-title" className="pf-card__title">
                Top customers
              </h2>
              <p className="pf-card__sub">Highest MRR, active accounts</p>
            </div>
            <Link href="/customers/" className="pf-card__link">
              View all <Icon name="arrow-right" />
            </Link>
          </div>
          <CustomerTable rows={top} />
        </section>

        <section className="pf-card pf-span-4" aria-labelledby="act-title">
          <div className="pf-card__head">
            <h2 id="act-title" className="pf-card__title">
              Recent activity
            </h2>
            <Mode kind="SSG" note="build" />
          </div>
          <ul className="pf-list">
            {activity.map((a) => (
              <li
                key={`${a.kind}-${a.customer.id}`}
                className="pf-list__item"
                style={{
                  ['--pf-list-color' as string]:
                    a.kind === 'signup' ? 'var(--pf-success)' : 'var(--pf-danger)',
                }}
              >
                <span className="pf-list__icon">
                  <Icon name={a.kind === 'signup' ? 'plus' : 'logout'} />
                </span>
                <span>
                  <span className="pf-list__title">
                    {a.kind === 'signup' ? 'New customer' : 'Customer churned'}
                  </span>
                  <br />
                  <Link href={`/customers/${a.customer.id}/`} className="pf-small">
                    {a.customer.company}
                  </Link>
                  <span className="pf-list__meta"> · {a.customer.plan}</span>
                </span>
                <span className="pf-list__meta">{monthLabel(a.month)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
