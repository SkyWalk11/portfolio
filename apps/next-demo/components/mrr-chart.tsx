'use client';
import { useEffect, useState } from 'react';
import type { Metrics, Plan } from '@/lib/data';

const PLANS: Plan[] = ['Starter', 'Pro', 'Enterprise'];
const URL_ = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/metrics.json`;
const W = 640;
const H = 240;
const PAD = { l: 56, r: 16, t: 16, b: 30 };

type State = { data: Metrics; at: string } | { error: string } | null;
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

/** CSR: fetches the static JSON at runtime and draws it; the plan filter never leaves the tab. */
export function MrrChart() {
  const [state, setState] = useState<State>(null);
  const [plan, setPlan] = useState<Plan | 'All'>('All');

  useEffect(() => {
    let live = true;
    fetch(URL_)
      .then((r) =>
        r.ok ? (r.json() as Promise<Metrics>) : Promise.reject(new Error(r.statusText)),
      )
      .then((data) => live && setState({ data, at: new Date().toLocaleTimeString() }))
      .catch((e: Error) => live && setState({ error: e.message }));
    return () => {
      live = false;
    };
  }, []);

  const data = state && 'data' in state ? state.data : null;
  const series = data
    ? data.months.map((_, i) =>
        (plan === 'All' ? PLANS : [plan]).reduce((s, p) => s + (data.mrr[p][i] ?? 0), 0),
      )
    : [];
  const max = Math.max(1, ...series) * 1.1;
  const x = (i: number) => PAD.l + (i / Math.max(1, series.length - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
  const line = series.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const last = series.length - 1;
  const lastValue = series.at(-1) ?? 0;
  const first = series[0] ?? 0;
  const growth = first ? ((lastValue - first) / first) * 100 : 0;

  return (
    <>
      <div className="chart-head">
        <div>
          <p className="chart-head__value">{data ? money(lastValue) : '—'}</p>
          <p className="pf-muted pf-small">
            {data ? `${growth >= 0 ? '+' : ''}${growth.toFixed(0)}% over 12 months` : 'Loading…'}
          </p>
        </div>
        <div className="pf-tabs" role="group" aria-label="Filter by plan">
          {(['All', ...PLANS] as const).map((p) => (
            <button key={p} type="button" aria-pressed={plan === p} onClick={() => setPlan(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pf-chart mrr-chart"
        role="img"
        aria-label={
          data
            ? `MRR for ${plan}: ${series.map((v, i) => `${data.months[i]} ${money(v)}`).join(', ')}`
            : 'Loading chart'
        }
      >
        <defs>
          <linearGradient id="mrr-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--pf-primary)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--pf-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line
              x1={PAD.l}
              x2={W - PAD.r}
              y1={y(max * f)}
              y2={y(max * f)}
              className="pf-chart__grid"
            />
            <text x={PAD.l - 8} y={y(max * f) + 4} textAnchor="end" className="pf-chart__axis">
              {data ? `$${Math.round((max * f) / 1000)}k` : ''}
            </text>
          </g>
        ))}
        {data && (
          <>
            <polygon points={`${x(0)},${y(0)} ${line} ${x(last)},${y(0)}`} fill="url(#mrr-fill)" />
            <polyline points={line} className="pf-chart__line" />
            {series.map((v, i) => (
              <circle
                key={i}
                cx={x(i)}
                cy={y(v)}
                r={i === last ? 5 : 3}
                className="pf-chart__dot"
              />
            ))}
            <g transform={`translate(${Math.min(x(last), W - 60)} ${y(lastValue) - 34})`}>
              <rect x="-44" y="0" width="88" height="24" rx="6" className="chart-tip" />
              <text x="0" y="16" textAnchor="middle" className="chart-tip__text">
                {money(lastValue)}
              </text>
            </g>
            {data.months.map((m, i) =>
              i % 2 === 1 || i === last ? (
                <text key={m} x={x(i)} y={H - 8} textAnchor="middle" className="pf-chart__axis">
                  {new Date(`${m}-01T00:00:00Z`).toLocaleDateString('en-US', {
                    month: 'short',
                    timeZone: 'UTC',
                  })}
                </text>
              ) : null,
            )}
          </>
        )}
      </svg>
      <p className="pf-muted pf-small" aria-live="polite">
        {state === null && 'Fetching metrics.json…'}
        {state && 'error' in state && `Could not load metrics.json: ${state.error}`}
        {state && 'at' in state && (
          <>
            Fetched <code>{URL_}</code> in your browser at {state.at}
          </>
        )}
      </p>
    </>
  );
}
