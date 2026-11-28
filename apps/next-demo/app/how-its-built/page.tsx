import type { Metadata } from 'next';
import { HowBuilt } from '@/components/how-built';
import { Infographic } from '@/components/infographic';
import { customers, metrics } from '@/lib/data';

export const metadata: Metadata = { title: "How it's built" };

export default function HowItsBuilt() {
  return (
    <>
      <div className="pf-page-head">
        <div>
          <h1>How it&apos;s built</h1>
          <p>
            Next.js static export: {customers.length + 3} HTML pages written at build time from{' '}
            {customers.length} customers × {metrics.months.length} months of generated data.
          </p>
        </div>
      </div>
      <Infographic />
      <HowBuilt />
    </>
  );
}
