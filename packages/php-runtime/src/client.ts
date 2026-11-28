// Page side: registers the service worker, boots PHP in a Web Worker and answers the service
// worker's forwarded requests with it.
import PhpWorker from './worker?worker';
import type {
  BootOptions,
  FromWorker,
  RawRequest,
  RawResponse,
  RunResult,
  ToWorker,
} from './protocol';

export type { BootOptions, RunResult } from './protocol';
export type PhpInfo = { php: string; os: string; sqlite: string };

type Start = {
  options: BootOptions;
  /** Path prefixes (relative to the base) the service worker sends to PHP, e.g. ['api/', 'app/']. */
  prefixes: string[];
  onProgress?: (loaded: number, total: number) => void;
};

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

function spawn(onProgress: Start['onProgress']) {
  const worker = new PhpWorker();
  let next = 0;
  // Several downloads (runtime + app bundle) run at once: report their sum.
  const downloads = new Map<string, [number, number]>();
  const pending = new Map<number, { resolve: (v: unknown) => void; reject: (e: Error) => void }>();
  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    if ('type' in data) {
      downloads.set(data.url, [data.loaded, data.total]);
      let loaded = 0;
      let total = 0;
      let known = true;
      for (const [l, t] of downloads.values())
        [loaded, total, known] = [loaded + l, total + t, known && t > 0];
      // One response without Content-Length makes the total meaningless: report it as unknown.
      return onProgress?.(loaded, known ? total : 0);
    }
    const p = pending.get(data.id);
    pending.delete(data.id);
    if (data.ok) p?.resolve(data.value);
    else p?.reject(new Error(data.error));
  };
  // A worker that fails to load (bad chunk, CSP, …) only fires `error`; fail loudly, never hang.
  worker.onerror = (e) => {
    for (const p of pending.values()) p.reject(new Error(e.message || 'PHP worker failed to load'));
    pending.clear();
  };
  const call = <T>(msg: DistributiveOmit<ToWorker, 'id'>) =>
    new Promise<T>((resolve, reject) => {
      const id = next++;
      pending.set(id, { resolve: resolve as (v: unknown) => void, reject });
      worker.postMessage({ ...msg, id });
    });
  return { worker, call };
}

export async function startPhp({ options, prefixes, onProgress }: Start) {
  const sw = navigator.serviceWorker;
  // Register first and wait until it controls this page: the worker then inherits the service
  // worker, so even the first .wasm download lands in the cache.
  await sw.register(`${import.meta.env.BASE_URL}sw.js?php=${prefixes.join(',')}`, {
    scope: import.meta.env.BASE_URL,
  });
  if (!sw.controller)
    await new Promise((r) => sw.addEventListener('controllerchange', r, { once: true }));

  let current = spawn(onProgress);
  let ready = current.call<PhpInfo>({ type: 'boot', options });
  const info = await ready;

  sw.addEventListener('message', async (e: MessageEvent) => {
    if (e.data?.type !== 'php-request') return;
    const port = e.ports[0];
    try {
      await ready;
      const res = await current.call<RawResponse>({
        type: 'request',
        request: e.data.request as RawRequest,
      });
      port?.postMessage(res, [res.body.buffer]);
    } catch (err) {
      port?.postMessage({ error: String(err) });
    }
  });

  const restart = () => {
    current.worker.terminate();
    current = spawn(onProgress);
    ready = current.call<PhpInfo>({ type: 'boot', options });
    return ready;
  };

  return {
    info,
    restart,
    /** Runs code; past `timeoutMs` the worker is killed and PHP rebooted (wasm cannot be interrupted). */
    async run(code: string, timeoutMs = 5000): Promise<RunResult & { timedOut?: boolean }> {
      await ready;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const timeout = new Promise<null>((r) => (timer = setTimeout(() => r(null), timeoutMs)));
      const result = await Promise.race([current.call<RunResult>({ type: 'run', code }), timeout]);
      clearTimeout(timer);
      if (result) return result;
      await restart();
      return { stdout: '', stderr: '', exitCode: -1, ms: timeoutMs, timedOut: true };
    },
  };
}
