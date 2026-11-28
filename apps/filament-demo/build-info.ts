// Versions from the installed packages (not hand-typed) + the source link from the shell profile.
import { readFileSync } from 'node:fs';

const json = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const runtime = '../../packages/php-runtime/node_modules/';
const profile = json('../shell/content/profile.json') as { repoUrl: string };

export const define = {
  __LIBS__: JSON.stringify({
    '@php-wasm/web': json(`${runtime}@php-wasm/web/package.json`).version,
    '@php-wasm/universal': json(`${runtime}@php-wasm/universal/package.json`).version,
    vite: json('./node_modules/vite/package.json').version,
  }),
  __SOURCE_URL__: JSON.stringify(`${profile.repoUrl}/tree/main/apps/filament-demo`),
};
