// Theme bus shared by the shell and every demo (same origin, so localStorage is shared).
// SSR-safe: nothing touches the DOM at import time.
export type Theme = 'light' | 'dark';

export const THEME_KEY = 'pf-theme';
export const THEME_EVENT = 'pf:theme';

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null; // private mode / blocked storage
  }
}

export function getTheme(): Theme {
  return stored() ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function apply(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: theme }));
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* still apply for this page */
  }
  apply(theme);
}

let started = false;
/** Apply the saved theme and follow changes made in other tabs/apps. Idempotent. */
export function initTheme(): void {
  if (started) return;
  started = true;
  apply(getTheme());
  window.addEventListener('storage', (e) => {
    if (e.key === THEME_KEY) apply(getTheme());
  });
}

export interface BuildInfo {
  sha: string;
  time: string;
}

/**
 * Deploy info written by scripts/assemble.mjs. Kept out of the bundles on purpose so a new
 * commit doesn't bust Turbo's cache for apps that didn't change.
 */
export async function getBuildInfo(home = '/'): Promise<BuildInfo | null> {
  try {
    const res = await fetch(`${home}build-info.json`, { cache: 'no-cache' });
    return res.ok ? ((await res.json()) as BuildInfo) : null;
  } catch {
    return null;
  }
}
