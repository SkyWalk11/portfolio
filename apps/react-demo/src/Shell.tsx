import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import logo from '@pf/ui-kit/logo.svg?url';
import { Icon } from './icon';

export type Route = 'board' | 'how';
const routeOf = () => (location.hash === '#/how' ? 'how' : 'board');
const onHash = (cb: () => void) => {
  addEventListener('hashchange', cb);
  return () => removeEventListener('hashchange', cb);
};
/** ponytail: two views, hash routing; add react-router when there are more. */
export const useRoute = () => useSyncExternalStore(onHash, routeOf, () => 'board' as Route);

const mobile = '(max-width: 900px)';
const onMedia = (cb: () => void) => {
  const m = matchMedia(mobile);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

const NAV = [
  { href: '#/', route: 'board', label: 'Board', icon: 'dashboard' },
  { href: '#/how', route: 'how', label: "How it's built", icon: 'code' },
] as const;

export function Shell({ topbar, children }: { topbar: ReactNode; children: ReactNode }) {
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const isMobile = useSyncExternalStore(onMedia, () => matchMedia(mobile).matches);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => setOpen(false);

  return (
    <div className="pf-app" data-nav-open={open || undefined}>
      <aside
        className="pf-sidebar"
        id="sidebar"
        aria-label="Main"
        {...(isMobile && !open ? { inert: '' } : {})}
      >
        <a href="#/" className="pf-brand" onClick={close}>
          <img src={logo} alt="" width={36} height={36} />
          <span>
            <strong>Taskflow</strong>
            <small>Team boards</small>
          </span>
        </a>
        <nav className="pf-nav" aria-label="Pages">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="pf-nav__item"
              aria-current={route === n.route ? 'page' : undefined}
              onClick={close}
            >
              <Icon name={n.icon} />
              {n.label}
            </a>
          ))}
          <p className="pf-nav__label">Coming soon</p>
          {[
            ['Timeline', 'calendar'],
            ['Reports', 'chart'],
          ].map(([label, icon]) => (
            <span key={label} className="pf-nav__item" aria-disabled="true">
              <Icon name={icon ?? 'chart'} />
              {label}
              <span className="pf-soon">Soon</span>
            </span>
          ))}
        </nav>
        <div className="pf-sidebar__footer">
          <div className="pf-sidebar__card">
            <strong>Saved locally</strong>
            <br />
            Your board lives in IndexedDB, in this browser only.
          </div>
          <div className="pf-user">
            <span className="pf-avatar">DA</span>
            <span>
              Demo Admin
              <small>Project lead</small>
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
          {topbar}
        </header>
        <main className="pf-content">{children}</main>
      </div>
    </div>
  );
}
