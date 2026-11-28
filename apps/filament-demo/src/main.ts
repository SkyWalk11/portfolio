import '@pf/ui-tokens/tokens.css';
import '@pf/ui-kit/app.css';
import '@pf/demo-bar/element';
import './styles.css';
import sprite from '@pf/ui-kit/icons.svg?url';
import logo from '@pf/ui-kit/logo.svg?url';
import { startPhp } from '@pf/php-runtime';
import laravelZip from '../laravel.zip?url';
import { drawInfographic } from './infographic.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const base = import.meta.env.BASE_URL;

for (const use of document.querySelectorAll<SVGUseElement>('use[data-icon]'))
  use.setAttribute('href', `${sprite}#${use.dataset.icon}`);
$<HTMLImageElement>('logo').src = logo;

// Two views on one static page (the host must stay the scope root that runs PHP): hash routing.
const showRoute = () => {
  const how = location.hash === '#/how';
  $('view-admin').hidden = how;
  $('view-how').hidden = !how;
  for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-route]')) {
    if (a.dataset.route === (how ? 'how' : 'admin')) a.setAttribute('aria-current', 'page');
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

const mb = (n: number) => (n / 1048576).toFixed(1);
const loadText = $('load-text');
const loadBar = $('load-bar');
const status = $('php-status');

try {
  if (!('serviceWorker' in navigator))
    throw new Error('This browser has no Service Worker support.');
  const t0 = performance.now();
  await startPhp({
    prefixes: ['app/'],
    options: {
      files: {},
      bundle: { url: laravelZip, dir: '/var/www/laravel' },
      intl: true,
      docRoot: '/var/www/laravel/public',
      absoluteUrl: new URL(`${base}app/`, location.origin).href,
    },
    onProgress(loaded, total) {
      const pct = total ? Math.min(99, (loaded / total) * 100) : 0;
      loadBar.style.transform = `scaleX(${pct / 100})`;
      loadText.textContent =
        pct >= 99
          ? 'Unpacking Laravel…'
          : `Downloading PHP + Laravel… ${mb(loaded)}${total ? ` / ${mb(total)}` : ''} MB`;
    },
  });

  // Runtime proof straight from Laravel: versions read by a real route in php-wasm.
  const v = (await (await fetch(`${base}app/version`)).json()) as Record<string, string>;
  document
    .querySelector('pf-demo-bar')
    ?.setAttribute('version', `${v.laravel ?? '?'} · Filament ${v.filament ?? '?'}`);
  for (const [k, label] of [
    ['laravel', 'Laravel'],
    ['filament', 'Filament'],
    ['livewire', 'Livewire'],
    ['php', 'PHP'],
    ['sqlite', 'SQLite'],
  ] as const)
    addVersion(`${label} (live)`, v[k] ?? '?');
  addVersion('Boot time', `${((performance.now() - t0) / 1000).toFixed(1)} s`);
  status.className = 'pf-badge pf-badge--success';
  status.innerHTML = '<span class="pf-dot"></span> ';
  status.append(`Laravel ${v.laravel ?? ''} running`);

  // Deep links (/demo/filament/app/…) bounce here as ?to=…; show them in the frame.
  const to = new URLSearchParams(location.search).get('to')?.replace(/^\//, '');
  const frame = $<HTMLIFrameElement>('app');
  frame.src = to?.startsWith('app/') && to !== 'app/' ? to : 'app/admin';
  frame.hidden = false;
  $('loader').hidden = true;
  for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-panel]')) {
    a.onclick = () => {
      frame.src = `app/${a.dataset.panel ?? 'admin'}`;
    };
  }
  $<HTMLIFrameElement>('poc').src = 'app/version';
} catch (e) {
  loadText.textContent = `PHP could not start: ${e instanceof Error ? e.message : String(e)}`;
  status.className = 'pf-badge pf-badge--danger';
  status.textContent = 'PHP failed to start';
}
