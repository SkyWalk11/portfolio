// Serve dist/ the way GitHub Pages does: static files, dir → index.html (with slash redirect),
// "x" → "x.html", everything else → 404.html with status 404. No rewrites.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const base = process.env.BASE_PATH ?? '';
const port = Number(process.env.PORT ?? 4173);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.zip': 'application/zip',
  '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json',
  '.map': 'application/json',
};

const isFile = (p) => existsSync(p) && statSync(p).isFile();

/** @returns {{ status: number, file?: string, location?: string }} */
export function resolve(urlPath) {
  let path;
  try {
    path = decodeURIComponent(urlPath);
  } catch {
    return { status: 400 };
  }
  if (base && !path.startsWith(`${base}/`)) return { status: 404, file: join(dist, '404.html') };
  const rel = path.slice(base.length);
  const abs = normalize(join(dist, rel));
  if (abs !== dist && !abs.startsWith(dist + sep))
    return { status: 404, file: join(dist, '404.html') };

  if (isFile(abs)) return { status: 200, file: abs };
  if (existsSync(abs) && statSync(abs).isDirectory() && isFile(join(abs, 'index.html'))) {
    return rel.endsWith('/')
      ? { status: 200, file: join(abs, 'index.html') }
      : { status: 301, location: `${path}/` };
  }
  if (isFile(`${abs}.html`)) return { status: 200, file: `${abs}.html` };
  return { status: 404, file: join(dist, '404.html') };
}

export function start(listenPort = port) {
  return createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://x');
    const r = resolve(url.pathname);
    if (r.location) {
      res.writeHead(r.status, { location: r.location + url.search });
      return res.end();
    }
    if (!r.file || !isFile(r.file)) {
      res.writeHead(r.status, { 'content-type': 'text/plain' });
      return res.end(String(r.status));
    }
    res.writeHead(r.status, {
      'content-type': TYPES[extname(r.file)] ?? 'application/octet-stream',
      'cache-control': 'no-cache',
    });
    createReadStream(r.file).pipe(res);
  }).listen(listenPort);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!existsSync(dist)) {
    console.error('preview: dist/ missing — run `pnpm build && pnpm assemble`');
    process.exit(1);
  }
  start();
  console.log(`preview: http://localhost:${port}${base}/`);
}
