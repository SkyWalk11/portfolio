// Smoke-test the assembled dist/ through the Pages-like preview server.
// Run after `pnpm build && pnpm assemble` (CI does this before deploying).
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { APPS } from './assemble.mjs';
import { start } from './preview.mjs';
import { generate } from '../apps/next-demo/scripts/generate-data.mjs';

const server = start(0);
after(() => server.close());
const url = (p) => `http://localhost:${server.address().port}${process.env.BASE_PATH ?? ''}${p}`;

test('every app root serves index.html', async () => {
  for (const app of APPS) {
    const res = await fetch(url(app.to ? `/${app.to}/` : '/'));
    assert.equal(res.status, 200, app.to || '/');
    assert.match(res.headers.get('content-type') ?? '', /text\/html/);
  }
});

test('unknown path returns 404.html with status 404', async () => {
  const res = await fetch(url('/definitely-missing/'));
  assert.equal(res.status, 404);
  assert.match(await res.text(), /<html/i);
});

test('directory without slash redirects like Pages', async () => {
  const sub = APPS.find((a) => a.to);
  if (!sub) return; // shell only for now
  const res = await fetch(url(`/${sub.to}`), { redirect: 'manual' });
  assert.equal(res.status, 301);
});

test('path traversal stays inside dist', async () => {
  const res = await fetch(url('/..%2f..%2fpackage.json'));
  assert.equal(res.status, 404);
});

test('.nojekyll and build-info.json exist', async () => {
  assert.ok(existsSync(new URL('../dist/.nojekyll', import.meta.url)));
  const info = await (await fetch(url('/build-info.json'))).json();
  assert.ok(info.sha && info.time);
});

test('every skill demoPath that has a built app resolves', async () => {
  const skills = JSON.parse(
    readFileSync(new URL('../packages/skills/skills.json', import.meta.url), 'utf8'),
  );
  const built = new Set(APPS.filter((a) => a.to).map((a) => `/${a.to}/`));
  for (const s of skills) {
    if (!s.demoPath || !built.has(s.demoPath)) continue;
    const res = await fetch(url(s.demoPath));
    assert.equal(res.status, 200, `${s.id} → ${s.demoPath}`);
  }
});

test('widget bundles are served as JavaScript', async () => {
  for (const to of ['demo/react', 'demo/svelte']) {
    if (!APPS.some((a) => a.to === to)) continue;
    const res = await fetch(url(`/${to}/widget.js`));
    assert.equal(res.status, 200, to);
    assert.match(res.headers.get('content-type') ?? '', /javascript/);
  }
});

test('prerendered SvelteKit routes survive a hard refresh', async () => {
  if (!APPS.some((a) => a.to === 'demo/svelte')) return;
  for (const p of ['/demo/svelte/', '/demo/svelte/events/', '/demo/svelte/how-its-built/']) {
    const res = await fetch(url(p));
    assert.equal(res.status, 200, p);
  }
  const bare = await fetch(url('/demo/svelte/events'), { redirect: 'manual' });
  assert.equal(bare.status, 301);
});

test('Next export: one prerendered page per customer, plus the runtime JSON', async () => {
  if (!APPS.some((a) => a.to === 'demo/next')) return;
  // Same seed as the build (deterministic), so this works when Turbo restores out/ from cache.
  const { customers } = generate();
  for (const c of customers) {
    const res = await fetch(url(`/demo/next/customers/${c.id}/`));
    assert.equal(res.status, 200, c.id);
    assert.ok((await res.text()).includes(c.company), `page ${c.id} has its data baked in`);
  }
  const metrics = await fetch(url('/demo/next/metrics.json'));
  assert.match(metrics.headers.get('content-type') ?? '', /json/);
  assert.equal((await metrics.json()).months.length, 12);
  assert.equal((await fetch(url('/demo/next/customers/999/'))).status, 404);
});

test('php-wasm demo: service worker, one PHP build, wasm served as application/wasm', async () => {
  if (!APPS.some((a) => a.to === 'demo/php')) return;
  const sw = await fetch(url('/demo/php/sw.js'));
  assert.equal(sw.status, 200);
  assert.match(sw.headers.get('content-type') ?? '', /javascript/);
  const assets = readdirSync(new URL('../dist/demo/php/assets/', import.meta.url));
  const wasm = assets.filter((f) => f.endsWith('.wasm'));
  // JSPI + Asyncify builds of PHP 8.3 only; other versions and ICU are stubbed out.
  assert.deepEqual([...new Set(wasm.map((f) => f.split('-')[0]))], ['php_8_3']);
  assert.ok(!assets.some((f) => f.endsWith('.dat')), 'no ICU data');
  const res = await fetch(url(`/demo/php/assets/${wasm[0]}`), { method: 'HEAD' });
  assert.match(res.headers.get('content-type') ?? '', /application\/wasm/);
  // Deep links without the service worker fall back to 404.html, which bounces to ?to=.
  const deep = await (await fetch(url('/demo/php/api/products'))).text();
  assert.match(deep, /\?to=/);
});

test('shell home does not reference php-wasm', () => {
  const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /\.wasm|php_8/);
});

test('Laravel + Filament demo: app bundle, PHP 8.3 and intl ship together', async () => {
  if (!APPS.some((a) => a.to === 'demo/filament')) return;
  const assets = readdirSync(new URL('../dist/demo/filament/assets/', import.meta.url));
  const zip = assets.find((f) => /^laravel-.*\.zip$/.test(f));
  assert.ok(zip, 'laravel-<hash>.zip in assets');
  const res = await fetch(url(`/demo/filament/assets/${zip}`), { method: 'HEAD' });
  assert.equal(res.status, 200);
  assert.ok(assets.some((f) => /^php_8_3-.*\.wasm$/.test(f)));
  // Filament needs ext-intl: the intl extension and its ICU data must be bundled here.
  assert.ok(
    assets.some((f) => /^intl-.*\.so$/.test(f)),
    'intl.so',
  );
  assert.ok(
    assets.some((f) => /^icu-.*\.dat$/.test(f)),
    'icu.dat',
  );
  assert.equal((await fetch(url('/demo/filament/sw.js'))).status, 200);
  assert.match(await (await fetch(url('/demo/filament/app/admin/customers'))).text(), /\?to=/);
});
