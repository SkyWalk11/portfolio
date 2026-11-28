// Pack ../laravel into one zip that php-wasm mounts at /var/www/laravel.
// Runs in a staging copy so the dev checkout keeps its dev dependencies.
// Needs php (8.3, same minor as php-wasm) + composer on PATH: CI installs them with setup-php.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { zipSync } from 'fflate';

const app = fileURLToPath(new URL('../', import.meta.url));
const src = join(app, 'laravel');
const stage = join(app, '.build/laravel');
const out = join(app, 'laravel.zip');

// Never shipped: dev deps, caches, logs, tests, local DB. bootstrap/cache keeps only what
// package:discover writes below (no config/route cache: absolute paths would not match the VFS).
const SKIP = [
  /^vendor(\/|$)/,
  /^node_modules(\/|$)/,
  /^tests(\/|$)/,
  /^\.env$/,
  /^database\/database\.sqlite$/,
  /^storage\/(logs|framework\/(cache|sessions|views))\/(?!\.gitignore$)/,
  /^bootstrap\/cache\/(?!\.gitignore$)/,
  /^\.(phpunit|phpactor|idea|vscode)/,
];

// `--if-missing` (used by `pnpm dev`): keep an existing zip, packing takes a while.
if (process.argv.includes('--if-missing') && existsSync(out)) process.exit(0);

const run = (cmd, args) => execFileSync(cmd, args, { cwd: stage, stdio: 'inherit' });

rmSync(stage, { recursive: true, force: true });
cpSync(src, stage, {
  recursive: true,
  filter: (p) => !SKIP.some((re) => re.test(relative(src, p))),
});

run('composer', [
  'install',
  '--no-dev',
  '--optimize-autoloader',
  '--no-interaction',
  '--no-progress',
]);
cpSync(join(stage, '.env.wasm'), join(stage, '.env'));
writeFileSync(join(stage, 'database/database.sqlite'), '');
run('php', ['artisan', 'migrate', '--seed', '--force', '--no-interaction']);
for (const d of ['tests', 'storage/logs']) rmSync(join(stage, d), { recursive: true, force: true });
mkdirSync(join(stage, 'storage/logs'), { recursive: true });

// Files the demo never loads: package tests/docs/markdown, source maps, and translations for
// locales other than English (APP_LOCALE=en). ponytail: add a locale's lang dir back if needed.
const DEAD = new RegExp(
  [
    String.raw`^vendor/[^/]+/[^/]+/(tests|Tests|docs|\.github)/`,
    String.raw`^vendor/.*\.(md|markdown|map)$`,
    String.raw`^vendor/filament/[^/]+/resources/lang/(?!en/)`,
    String.raw`^vendor/nesbot/carbon/src/Carbon/Lang/(?!en(_[A-Z]+)?\.php$)`,
    String.raw`^vendor/livewire/livewire/dist/.*\.map$`,
  ].join('|'),
);
const files = {};
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const rel = relative(stage, p);
    if (statSync(p).isDirectory()) walk(p);
    else if (!DEAD.test(rel)) files[rel] = readFileSync(p);
  }
})(stage);
writeFileSync(out, zipSync(files, { level: 9 }));

const mb = (n) => (n / 1048576).toFixed(1);
const raw = Object.values(files).reduce((s, b) => s + b.length, 0);
console.log(
  `pack-laravel: ${Object.keys(files).length} files, ${mb(raw)} MB → laravel.zip ${mb(statSync(out).size)} MB`,
);
