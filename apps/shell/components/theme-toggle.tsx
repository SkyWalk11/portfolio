'use client';
import { useEffect, useState } from 'react';
import { getTheme, initTheme, setTheme, THEME_EVENT, type Theme } from '@pf/demo-bar';

export function ThemeToggle() {
  // null until mounted: the server can't know the visitor's theme.
  const [theme, setState] = useState<Theme | null>(null);

  useEffect(() => {
    initTheme();
    const sync = () => setState(getTheme());
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      className="rounded-md border border-border px-3 py-1 text-sm text-text hover:bg-surface"
    >
      {theme === null ? 'Theme' : theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
