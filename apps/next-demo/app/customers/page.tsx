import type { Metadata } from 'next';
import { CustomerTable } from '@/components/customer-table';
import { Mode } from '@/components/mode';
import { customers, isActive } from '@/lib/data';

export const metadata: Metadata = { title: 'Customers' };

export default function Customers() {
  const active = customers.filter(isActive).length;
  return (
    <>
      <div className="pf-page-head">
        <div>
          <h1>Customers</h1>
          <p>
            {customers.length} accounts · {active} active. Each one has its own pre-rendered page:
            open one and hard-refresh, it is a real file on GitHub Pages.
          </p>
        </div>
        <Mode kind="SSG" />
      </div>
      <section className="pf-card" aria-label="All customers">
        <CustomerTable rows={customers} />
      </section>
    </>
  );
}
