/// <reference lib="webworker" />
// Web Worker: owns the single PHP instance. Booted once per page; dies with the page (data resets).
import { PHP, PHPRequestHandler, setPhpIniEntries } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';
import { unzipSync } from 'fflate';
import type { BootOptions, FromWorker, RawRequest, RunResult, ToWorker } from './protocol';

const post = (m: FromWorker) => postMessage(m);

// Report download progress of the big binaries (the php-wasm loader uses fetch()).
const realFetch = fetch;
globalThis.fetch = async (input, init) => {
  const res = await realFetch(input, init);
  const url = input instanceof Request ? input.url : String(input);
  if (!/\.(wasm|dat|zip)(\?|$)/.test(url) || !res.body) return res;
  const total = Number(res.headers.get('content-length')) || 0;
  let loaded = 0;
  const body = res.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, ctl) {
        loaded += chunk.byteLength;
        post({ type: 'progress', url, loaded, total });
        ctl.enqueue(chunk);
      },
    }),
  );
  return new Response(body, { status: res.status, headers: res.headers });
};

let php: PHP | undefined;
let handler: PHPRequestHandler | undefined;

function mount(target: PHP, entries: Record<string, string | Uint8Array>) {
  const made = new Set<string>();
  for (const [path, data] of Object.entries(entries)) {
    const dir = path.slice(0, path.lastIndexOf('/')) || '/';
    if (!made.has(dir)) target.mkdir(dir);
    made.add(dir);
    target.writeFile(path, data);
  }
}

async function boot({ files, bundle, intl, docRoot, absoluteUrl, boot: bootCode }: BootOptions) {
  // Download the bundle while the runtime compiles.
  const zip =
    bundle &&
    fetch(bundle.url).then(async (r) => {
      if (!r.ok) throw new Error(`${bundle.url}: HTTP ${r.status}`);
      return new Uint8Array(await r.arrayBuffer());
    });
  php = new PHP(await loadWebRuntime('8.3', intl ? { extensions: ['intl'] } : {}));
  if (bundle && zip) {
    const unpacked = unzipSync(await zip);
    mount(
      php,
      Object.fromEntries(
        Object.entries(unpacked)
          .filter(([name]) => !name.endsWith('/'))
          .map(([name, data]) => [`${bundle.dir}/${name}`, data]),
      ),
    );
  }
  mount(php, files);
  // php-wasm sets SCRIPT_NAME relative to the document root (/index.php). Real hosting under a
  // sub-path reports /demo/php/index.php, which routers (and Laravel's url()) rely on.
  const base = new URL(absoluteUrl).pathname.replace(/\/$/, '');
  php.mkdir('/internal/pf');
  php.writeFile(
    '/internal/pf/prepend.php',
    `<?php if (PHP_SAPI !== 'cli' && isset($_SERVER['SCRIPT_NAME']) && !str_starts_with($_SERVER['SCRIPT_NAME'], ${JSON.stringify(base + '/')})) { $_SERVER['SCRIPT_NAME'] = ${JSON.stringify(base)} . $_SERVER['SCRIPT_NAME']; $_SERVER['PHP_SELF'] = $_SERVER['SCRIPT_NAME']; }`,
  );
  await setPhpIniEntries(php, { auto_prepend_file: '/internal/pf/prepend.php' });
  if (bootCode) await php.run({ code: bootCode });
  const own = php;
  handler = new PHPRequestHandler({
    php: own,
    documentRoot: docRoot,
    absoluteUrl,
    // Front controller: anything that is not a real file goes to index.php (like nginx try_files).
    getFileNotFoundAction: () => ({ type: 'internal-redirect', uri: '/index.php' }),
  });
  const info = await own.run({
    code: `<?php echo json_encode(['php' => phpversion(), 'os' => PHP_OS, 'sqlite' => (new PDO('sqlite::memory:'))->query('select sqlite_version()')->fetchColumn()]);`,
  });
  return JSON.parse(info.text) as { php: string; os: string; sqlite: string };
}

async function request(r: RawRequest) {
  if (!handler) throw new Error('PHP not booted');
  const res = await handler.request({
    method: r.method as 'GET',
    url: r.url,
    headers: r.headers,
    body: r.body,
  });
  return { status: res.httpStatusCode, headers: res.headers, body: res.bytes };
}

async function run(code: string): Promise<RunResult> {
  if (!php) throw new Error('PHP not booted');
  const t = performance.now();
  try {
    const res = await php.run({ code });
    return {
      stdout: res.text,
      stderr: res.errors,
      exitCode: res.exitCode,
      ms: performance.now() - t,
    };
  } catch (e) {
    // Fatal errors reject; surface them like CLI PHP would.
    return { stdout: '', stderr: String(e), exitCode: 255, ms: performance.now() - t };
  }
}

onmessage = async ({ data }: MessageEvent<ToWorker>) => {
  try {
    const value =
      data.type === 'boot'
        ? await boot(data.options)
        : data.type === 'request'
          ? await request(data.request)
          : await run(data.code);
    post({ id: data.id, ok: true, value });
  } catch (e) {
    post({ id: data.id, ok: false, error: e instanceof Error ? e.message : String(e) });
  }
};
