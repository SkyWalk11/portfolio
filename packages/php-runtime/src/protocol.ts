// Messages between page ↔ PHP worker and service worker → page.
export type Files = Record<string, string>;
export type BootOptions = {
  files: Files;
  docRoot: string;
  /** Origin + base path, e.g. https://you.github.io/demo/php/ — PHP sees it as the server URL. */
  absoluteUrl: string;
  /** A zip (e.g. a packed Laravel app) fetched with progress and unpacked into `dir`. */
  bundle?: { url: string; dir: string };
  /** Load PHP's intl extension (the app's Vite config must use `phpWasm({ intl: true })`). */
  intl?: boolean;
  /** PHP code run once after mounting (create + seed the database, …). */
  boot?: string;
};
export type RawRequest = {
  method: string;
  url: string;
  headers: Record<string, string>;
  body?: Uint8Array;
};
export type RawResponse = { status: number; headers: Record<string, string[]>; body: Uint8Array };
export type RunResult = { stdout: string; stderr: string; exitCode: number; ms: number };

export type ToWorker =
  | { id: number; type: 'boot'; options: BootOptions }
  | { id: number; type: 'request'; request: RawRequest }
  | { id: number; type: 'run'; code: string };

export type FromWorker =
  | { type: 'progress'; url: string; loaded: number; total: number }
  | { id: number; ok: true; value: unknown }
  | { id: number; ok: false; error: string };
