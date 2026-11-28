'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Icon, KIT } from './icon';

type Hit = { id: string; company: string; name: string };

const NAV = [
  { href: '/', label: 'Dashboard', icon: 'dashboard', match: (p: string) => p === '/' },
  {
    href: '/customers/',
    label: 'Customers',
    icon: 'users',
    match: (p: string) => p.startsWith('/customers'),
  },
  {
    href: '/how-its-built/',
    label: "How it's built",
    icon: 'code',
    match: (p: string) => p.startsWith('/how'),
  },
];
const SOON = [
  { label: 'Billing', icon: 'bank' },
  { label: 'Settings', icon: 'settings' },
];

const mobile = '(max-width: 900px)';
const subscribe = (cb: () => void) => {
  const m = matchMedia(mobile);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

function Search({ customers }: { customers: Hit[] }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.current?.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
  const needle = q.trim().toLowerCase();
  const hits = needle
    ? customers.filter((c) => `${c.company} ${c.name}`.toLowerCase().includes(needle)).slice(0, 6)
    : [];
  return (
    <form
      role="search"
      className="pf-search"
      onSubmit={(e) => {
        e.preventDefault();
        const first = hits[0];
        if (first) {
          setQ('');
          router.push(`/customers/${first.id}/`);
        }
      }}
    >
      <Icon name="search" />
      <label htmlFor="search" className="pf-sr-only">
        Search customers
      </label>
      <input
        id="search"
        ref={input}
        className="pf-input"
        placeholder="Search customers…"
        autoComplete="off"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && setQ('')}
      />
      <kbd>⌘K</kbd>
      {needle && (
        <ul className="search-results" aria-label="Matching customers">
          {hits.length === 0 && <li className="pf-muted">No customer matches “{q}”.</li>}
          {hits.map((c) => (
            <li key={c.id}>
              <Link href={`/customers/${c.id}/`} onClick={() => setQ('')}>
                <strong>{c.company}</strong> <span className="pf-muted">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

/** App frame: sidebar (a drawer on phones) + topbar. Pages render inside <main>. */
export function Shell({ customers, children }: { customers: Hit[]; children: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isMobile = useSyncExternalStore(
    subscribe,
    () => matchMedia(mobile).matches,
    () => false,
  );
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => setOpen(false);

  return (
    <div className="pf-app" data-nav-open={open || undefined}>
      <aside className="pf-sidebar" id="sidebar" aria-label="Main" inert={isMobile && !open}>
        <Link href="/" className="pf-brand" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, tiny SVG */}
          <img src={`${KIT}/logo.svg`} alt="" width={36} height={36} />
          <span>
            <strong>Nimbus</strong>
            <small>Subscription analytics</small>
          </span>
        </Link>
        <nav className="pf-nav" aria-label="Pages">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="pf-nav__item"
              aria-current={n.match(path) ? 'page' : undefined}
              onClick={close}
            >
              <Icon name={n.icon} />
              {n.label}
            </Link>
          ))}
          <p className="pf-nav__label">Coming soon</p>
          {SOON.map((n) => (
            <span key={n.label} className="pf-nav__item" aria-disabled="true">
              <Icon name={n.icon} />
              {n.label}
              <span className="pf-soon">Soon</span>
            </span>
          ))}
        </nav>
        <div className="pf-sidebar__footer">
          <div className="pf-sidebar__card">
            <strong>Static export</strong>
            <br />
            Every page here is a prebuilt HTML file on GitHub Pages.
          </div>
          <div className="pf-user">
            <span className="pf-avatar">DA</span>
            <span>
              Demo Admin
              <small>Administrator</small>
            </span>
          </div>
        </div>
      </aside>
      <div className="pf-scrim" onClick={close} />
      <div className="pf-main">
        <header className="pf-topbar">
          <button
            type="button"
            className="pf-btn pf-btn--icon pf-btn--ghost pf-menu-btn"
            aria-label="Open navigation"
            aria-controls="sidebar"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <Search customers={customers} />
          <div className="pf-topbar__end">
            <span className="pf-avatar" title="Demo Admin">
              DA
            </span>
          </div>
        </header>
        <main className="pf-content">{children}</main>
      </div>
    </div>
  );
}
