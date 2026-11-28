import '@pf/ui-tokens/tokens.css';
import '@pf/ui-kit/app.css';
import '@pf/demo-bar/element';
import './styles.css';
import sprite from '@pf/ui-kit/icons.svg?url';
import logo from '@pf/ui-kit/logo.svg?url';
import tokensCss from '@pf/ui-tokens/tokens.css?raw';
import kitCss from '@pf/ui-kit/app.css?raw';
import { startPhp } from '@pf/php-runtime';
import { drawInfographic } from './infographic.ts';
import { presets } from './presets.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

// The PHP sources, mounted at /www in php-wasm's filesystem.
const sources = import.meta.glob<string>('../php/*.php', {
  query: '?raw',
  import: 'default',
  eager: true,
});
// The kit styles + product art too, so the PHP-rendered page links them as plain static files
// (/demo/php/app/kit.css → /www/app/kit.css, served by PHPRequestHandler).
const art = import.meta.glob<string>('../../../packages/ui-kit/illustrations/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const name = (path: string) => path.split('/').pop() ?? path;
const files: Record<string, string> = {
  ...Object.fromEntries(Object.entries(sources).map(([p, text]) => [`/www/${name(p)}`, text])),
  ...Object.fromEntries(Object.entries(art).map(([p, svg]) => [`/www/app/img/${name(p)}`, svg])),
  '/www/app/tokens.css': tokensCss,
  '/www/app/kit.css': kitCss,
};
const base = import.meta.env.BASE_URL;

for (const use of document.querySelectorAll<SVGUseElement>('use[data-icon]'))
  use.setAttribute('href', `${sprite}#${use.dataset.icon}`);
$<HTMLImageElement>('logo').src = logo;

// Two views on one static page (the host must stay the scope root that runs PHP): hash routing.
const showRoute = () => {
  const how = location.hash === '#/how';
  $('view-products').hidden = how;
  $('view-how').hidden = !how;
  for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-route]')) {
    if (a.dataset.route === (how ? 'how' : 'products')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
};
addEventListener('hashchange', showRoute);
showRoute();

// Mobile drawer.
const shell = $('app-shell');
const sidebar = $('sidebar');
const menu = $('menu');
const mobile = matchMedia('(max-width: 900px)');
const setNav = (open: boolean) => {
  shell.toggleAttribute('data-nav-open', open);
  menu.setAttribute('aria-expanded', String(open));
  sidebar.inert = mobile.matches && !open;
};
menu.onclick = () => setNav(true);
$('scrim').onclick = () => setNav(false);
sidebar.addEventListener('click', (e) => (e.target as Element).closest('a') && setNav(false));
addEventListener('keydown', (e) => e.key === 'Escape' && setNav(false));
mobile.addEventListener('change', () => setNav(false));
setNav(false);

drawInfographic($<HTMLElement>('flow') as unknown as SVGSVGElement);
$<HTMLAnchorElement>('source').href = __SOURCE_URL__;

const versions = $('versions');
const addVersion = (k: string, v: string) => {
  const div = document.createElement('div');
  div.innerHTML = '<dt></dt><dd><code></code></dd>';
  (div.querySelector('dt') as HTMLElement).textContent = k;
  (div.querySelector('code') as HTMLElement).textContent = v;
  versions.append(div);
};
for (const [k, v] of Object.entries(__LIBS__)) addVersion(k, v);

const code = $<HTMLTextAreaElement>('code');
const preset = $<HTMLSelectElement>('preset');
for (const name of Object.keys(presets)) preset.add(new Option(name, name));
code.value = presets[preset.value] ?? '';
preset.onchange = () => (code.value = presets[preset.value] ?? '');

const mb = (n: number) => (n / 1048576).toFixed(1);
const loadText = $('load-text');
const loadBar = $('load-bar');

try {
  if (!('serviceWorker' in navigator))
    throw new Error('This browser has no Service Worker support.');
  const php = await startPhp({
    prefixes: ['api/', 'app/'],
    options: {
      files,
      docRoot: '/www',
      absoluteUrl: new URL(base, location.origin).href,
      boot: `<?php require '/www/seed.php';`,
    },
    onProgress(loaded, total) {
      // Compressed Content-Length vs decompressed bytes can overshoot; clamp below 100 %.
      const pct = total ? Math.min(99, (loaded / total) * 100) : 0;
      loadBar.style.transform = `scaleX(${pct / 100})`;
      loadText.textContent = total
        ? `Downloading PHP runtime… ${mb(loaded)} / ${mb(total)} MB`
        : `Downloading PHP runtime… ${mb(loaded)} MB`;
    },
  });

  const { info } = php;
  document
    .querySelector('pf-demo-bar')
    ?.setAttribute('version', `${info.php} · SQLite ${info.sqlite}`);
  const status = $('php-status');
  status.className = 'pf-badge pf-badge--success';
  status.innerHTML = '<span class="pf-dot"></span> PHP ';
  status.append(info.php, ' running');
  addVersion('PHP (live)', info.php);
  addVersion('SQLite (live)', info.sqlite);
  addVersion('PHP_OS (live)', info.os);

  // Deep links (/demo/php/api/…) bounce here as ?to=…; show them in the frame.
  const to = new URLSearchParams(location.search).get('to')?.replace(/^\//, '');
  const frame = $<HTMLIFrameElement>('app');
  frame.src = to?.startsWith('app/') ? to : 'app/';
  if (to?.startsWith('api/')) {
    // A deep API link opens in the explorer instead of raw JSON in the product frame.
    location.hash = '#/how';
    $<HTMLInputElement>('path').value = to;
  }
  frame.hidden = false;
  $('loader').hidden = true;

  // API explorer (the signature view): fetch through the service worker, show the raw response.
  const explorer = $<HTMLFormElement>('explorer');
  const method = $<HTMLSelectElement>('method');
  const path = $<HTMLInputElement>('path');
  const body = $<HTMLTextAreaElement>('body');
  const send = $<HTMLButtonElement>('send');
  const resStatus = $('res-status');
  const resMeta = $('res-meta');
  const resBody = $('res-body');
  send.disabled = false;
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-req]')) {
    b.onclick = () => {
      const [m = 'GET', p = '', ...rest] = (b.dataset.req ?? '').split(' ');
      method.value = m;
      path.value = p;
      body.value = rest.join(' ');
      explorer.requestSubmit();
    };
  }
  explorer.onsubmit = async (e) => {
    e.preventDefault();
    send.disabled = true;
    const t = performance.now();
    try {
      const res = await fetch(`${base}${path.value.replace(/^\//, '')}`, {
        method: method.value,
        headers: body.value.trim() ? { 'content-type': 'application/json' } : {},
        body:
          ['GET', 'DELETE'].includes(method.value) || !body.value.trim() ? undefined : body.value,
      });
      const text = await res.text();
      const tone = res.ok ? 'success' : res.status >= 500 ? 'danger' : 'warning';
      resStatus.className = `pf-badge pf-badge--${tone}`;
      resStatus.textContent = `${res.status} ${res.statusText || ''}`.trim();
      resMeta.textContent = `${(performance.now() - t).toFixed(0)} ms · ${res.headers.get('content-type') ?? 'no body'} · served by ${res.headers.get('x-served-by') ?? 'network'}`;
      resBody.textContent = text || '(empty body)';
      if (method.value !== 'GET' && res.ok) frame.contentWindow?.location.reload();
    } catch (err) {
      resStatus.className = 'pf-badge pf-badge--danger';
      resStatus.textContent = 'Failed';
      resBody.textContent = String(err);
    }
    send.disabled = false;
  };

  const run = $<HTMLButtonElement>('run');
  const meta = $('meta');
  const stdout = $('stdout');
  const htmlOut = $<HTMLIFrameElement>('html-out');
  const stderr = $('stderr');
  run.disabled = false;
  run.onclick = async () => {
    run.disabled = true;
    meta.textContent = 'Running…';
    const r = await php.run(code.value);
    const html = /<(html|table|body|div)\b/i.test(r.stdout);
    stdout.hidden = html;
    htmlOut.hidden = !html;
    if (html) htmlOut.srcdoc = r.stdout;
    else stdout.textContent = r.stdout || '(no output)';
    stderr.hidden = !r.stderr;
    stderr.textContent = r.stderr;
    meta.textContent = r.timedOut
      ? 'Stopped after 5 s — PHP was restarted, so the database was reset.'
      : `exit ${r.exitCode} · ${r.ms.toFixed(0)} ms`;
    if (r.timedOut) frame.contentWindow?.location.reload();
    run.disabled = false;
  };
} catch (e) {
  loadText.textContent = `PHP could not start: ${e instanceof Error ? e.message : String(e)}`;
}
