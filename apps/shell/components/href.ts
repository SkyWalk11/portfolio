// Demos are separate apps, so plain <a> links (not next/link) and BASE_PATH added by hand.
// In `pnpm dev` every app runs on its own port, so map /demo/<app>/ to that port; `pnpm preview`
// (and Pages) serve everything from one origin. ponytail: no dev proxy.
const DEV_PORTS: Record<string, number> = {
  '/demo/react/': 3101,
  '/demo/svelte/': 3102,
  '/demo/next/': 3103,
  '/demo/php/': 3104,
  '/demo/filament/': 3105,
};

export const demoHref = (demoPath?: string) => {
  if (!demoPath) return undefined;
  const port = process.env.NODE_ENV === 'development' ? DEV_PORTS[demoPath] : undefined;
  return port
    ? `http://localhost:${port}${demoPath}`
    : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${demoPath}`;
};
