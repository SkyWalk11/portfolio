// Service Worker: makes PHP look like a web server. Requests under the PHP prefixes
// (sw.js?php=api/,app/) are posted to the page that hosts the php-wasm worker; hashed build
// assets (the ~20 MB .wasm included) are cached so the second visit downloads nothing.
const scope = new URL(self.registration.scope).pathname;
const prefixes = (new URL(location.href).searchParams.get('php') ?? '').split(',').filter(Boolean);
// Vite file names carry a content hash, so cache-first never serves stale files. Large binaries
// (wasm, ICU data, extensions, app zips) replace their older hash when cached, so redeploys don't
// pile up tens of MB; small JS/CSS leftovers stay (ponytail: tiny).
const CACHE = 'pf-php-assets';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(scope)) return;
  const rel = url.pathname.slice(scope.length);
  if (prefixes.some((p) => rel.startsWith(p))) e.respondWith(toPhp(e.request, rel + url.search));
  else if (rel.startsWith('assets/') && e.request.method === 'GET')
    e.respondWith(cacheFirst(e.request));
});

async function cacheFirst(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (!res.ok) return res;
  const cache = await caches.open(CACHE);
  // Same folder + same name stem + same type = an older build of this file. The folder check
  // matters: /demo/php/ and /demo/filament/ share this cache and both ship php_8_3-*.wasm.
  const BIG = /^(.*\/)([\w.]+)-[\w-]+\.(wasm|dat|so|zip)$/;
  const big = BIG.exec(new URL(request.url).pathname);
  if (big) {
    for (const old of await cache.keys()) {
      const m = BIG.exec(new URL(old.url).pathname);
      if (m && m[1] === big[1] && m[2] === big[2] && m[3] === big[3] && old.url !== request.url)
        await cache.delete(old);
    }
  }
  await cache.put(request, res.clone());
  return res;
}

async function toPhp(request, rel) {
  // PHP pages only render inside the host's iframe: a top-level PHP page would replace the host
  // tab, and with it the worker that runs PHP. Bounce it to the host, which frames it.
  if (request.mode === 'navigate' && request.destination === 'document')
    return Response.redirect(`${scope}?to=${encodeURIComponent(rel)}`, 302);
  // The host page is the scope root itself. matchAll lists the most recently focused first.
  const hosts = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(
    (c) => new URL(c.url).pathname === scope,
  );
  const host = hosts[0];
  if (!host) return new Response('PHP is not running: open the demo page first.', { status: 503 });
  const body = ['GET', 'HEAD'].includes(request.method)
    ? undefined
    : new Uint8Array(await request.arrayBuffer());
  const { port1, port2 } = new MessageChannel();
  const reply = new Promise((resolve) => (port1.onmessage = (m) => resolve(m.data)));
  host.postMessage(
    {
      type: 'php-request',
      request: {
        method: request.method,
        url: request.url,
        headers: Object.fromEntries(request.headers),
        body,
      },
    },
    [port2],
  );
  const res = await reply;
  if (res.error) return new Response(res.error, { status: 502 });
  const headers = new Headers();
  for (const [k, vs] of Object.entries(res.headers)) for (const v of vs) headers.append(k, v);
  headers.set('x-served-by', 'php-wasm');
  const empty = [101, 204, 205, 304].includes(res.status) || request.method === 'HEAD';
  return new Response(empty ? null : res.body, { status: res.status, headers });
}
