// Combine every app's static build into dist/ with the GitHub Pages folder layout.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const base = process.env.BASE_PATH ?? '';

// Add each new demo here. spa: deep links must reach the app's index.html (SPA / Service Worker
// demos); prerendered apps (Next export, SvelteKit static) have a real file per route instead.
export const APPS = [
  { from: 'apps/shell/out', to: '' },
  { from: 'apps/react-demo/dist', to: 'demo/react' },
  { from: 'apps/svelte-demo/build', to: 'demo/svelte' },
  { from: 'apps/next-demo/out', to: 'demo/next' },
  { from: 'apps/php-demo/dist', to: 'demo/php', spa: true },
  { from: 'apps/filament-demo/dist', to: 'demo/filament', spa: true },
];

function buildInfo() {
  const git = (cmd) => {
    try {
      return execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
    } catch {
      return '';
    }
  };
  return {
    sha: process.env.GITHUB_SHA || git('git rev-parse HEAD') || 'local',
    time: git('git log -1 --format=%cI') || new Date().toISOString(),
  };
}

// GitHub Pages serves one 404.html for every missing path. For SPA demos, bounce the deep link
// to the demo root as ?to=<rest>; the demo restores it on boot.
function spaRedirect(prefixes) {
  if (prefixes.length === 0) return '';
  return `<script>(function(){var p=location.pathname,l=${JSON.stringify(prefixes)};for(var i=0;i<l.length;i++){if(p.indexOf(l[i])===0&&p!==l[i]){location.replace(l[i]+'?to='+encodeURIComponent(p.slice(l[i].length)+location.search)+location.hash);return}}})()</script>`;
}

function fail(msg) {
  console.error(`assemble: ${msg}`);
  process.exit(1);
}

function main() {
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });

  for (const app of APPS) {
    const from = join(root, app.from);
    if (!existsSync(join(from, 'index.html')))
      fail(`missing ${app.from}/index.html — build that app first`);
    cpSync(from, join(dist, app.to), { recursive: true });
  }

  const notFound = join(dist, '404.html');
  if (!existsSync(notFound)) fail('shell must export 404.html (app/not-found.tsx)');
  const html = readFileSync(notFound, 'utf8');
  if (!html.includes('<head>')) fail('404.html has no <head> to inject the SPA redirect into');
  const prefixes = APPS.filter((a) => a.spa).map((a) => `${base}/${a.to}/`);
  writeFileSync(notFound, html.replace('<head>', `<head>${spaRedirect(prefixes)}`));

  writeFileSync(join(dist, '.nojekyll'), '');
  writeFileSync(join(dist, 'build-info.json'), JSON.stringify(buildInfo()));
  console.log(`assemble: ${APPS.length} app(s) → dist/`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
