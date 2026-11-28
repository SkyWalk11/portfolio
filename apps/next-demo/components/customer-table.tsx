import Link from 'next/link';
import { initials, isActive, usd, type Customer } from '@/lib/data';

const PLAN_TONE = { Starter: 'info', Pro: 'violet', Enterprise: 'success' } as const;

export function CustomerTable({ rows }: { rows: Customer[] }) {
  return (
    <div className="pf-table-wrap">
      <table className="pf-table">
        <thead>
          <tr>
            <th scope="col">Customer</th>
            <th scope="col">Plan</th>
            <th scope="col" className="pf-num">
              Seats
            </th>
            <th scope="col" className="pf-num">
              MRR
            </th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}>
              <td>
                <span className="who">
                  <span className="pf-avatar">{initials(c.company)}</span>
                  <span>
                    <Link href={`/customers/${c.id}/`}>{c.company}</Link>
                    <span className="pf-muted pf-small who__sub">{c.name}</span>
                  </span>
                </span>
              </td>
              <td>
                <span className={`pf-badge pf-badge--${PLAN_TONE[c.plan]}`}>{c.plan}</span>
              </td>
              <td className="pf-num">{c.seats}</td>
              <td className="pf-num">{usd(c.mrr)}</td>
              <td>
                {isActive(c) ? (
                  <span className="pf-badge pf-badge--success">
                    <span className="pf-dot" /> Active
                  </span>
                ) : (
                  <span className="pf-badge">
                    <span className="pf-dot" /> Churned {c.churned}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
