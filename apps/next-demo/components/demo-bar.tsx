'use client';
import { useEffect, useSyncExternalStore } from 'react';

const home = `${(process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/demo\/next$/, '')}/`;
// Next's client runtime sets window.next.version: the live version of the bundle you loaded.
const runtimeVersion = () => (window as { next?: { version?: string } }).next?.version ?? '';

export function DemoBar() {
  const version = useSyncExternalStore(
    () => () => undefined,
    runtimeVersion,
    () => '',
  );
  useEffect(() => {
    void import('@pf/demo-bar/element');
  }, []);
  return <pf-demo-bar stack="Next.js (static export)" version={version} home={home} />;
}
