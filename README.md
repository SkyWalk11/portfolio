# Portfolio — microfrontends on GitHub Pages

A personal portfolio built as a **pnpm + Turborepo monorepo** and hosted **100% on GitHub Pages**
(static files only). Every demo is a separate app that genuinely runs its own stack in the
visitor's browser — JavaScript frameworks as static builds, PHP / Laravel / Filament through
**WebAssembly** (php-wasm). Nothing is mocked with screenshots.

| Path              | App                  | Stack                                             | What it shows                                                                        |
| ----------------- | -------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `/`               | `apps/shell`         | Next.js 16 static export, Tailwind 4              | Home: hero, skill map, sample-software cards, experience                             |
| `/demo/next/`     | `apps/next-demo`     | Next.js 16 static export                          | **Nimbus** SaaS dashboard: SSG page per customer, CSR chart from static JSON         |
| `/demo/react/`    | `apps/react-demo`    | React 18 + Vite, dnd-kit, IndexedDB               | **Taskflow** kanban: drag & drop, reducer, card drawer, saved in the browser         |
| `/demo/svelte/`   | `apps/svelte-demo`   | SvelteKit 3 + adapter-static, Svelte 5            | **Pulse** live analytics: stores, transitions, simulated real-time feed, regions map |
| `/demo/php/`      | `apps/php-demo`      | PHP 8.3 via php-wasm, PDO SQLite                  | **Stockroom**: page rendered by PHP, JSON API, API explorer, PHP playground          |
| `/demo/filament/` | `apps/filament-demo` | Laravel 13 + Filament 5 + Livewire 4 via php-wasm | **Mekong Admin**: Filament panel (customers, orders, filters, charts) on SQLite      |

The demos are **UI showcases on small mock data**: the stack runs for real, but there is no real
business logic or backend behind them.

## Prerequisites

- **Node 22+** (CI uses 24) and **pnpm 11** — `corepack enable` picks the version from
  `package.json` → `packageManager`.
- **PHP 8.3 + Composer** — only for the Laravel/Filament bundle (`apps/filament-demo`). PHP needs
  `pdo_sqlite` and `intl`. Use 8.3 to match the php-wasm runtime.

## Setup

```bash
pnpm install
pnpm dev        # every app in watch mode (Turbo)
```

`pnpm dev` starts each app on its own port with hot reload:

| App                | URL                                  |
| ------------------ | ------------------------------------ |
| Shell              | http://localhost:3100/               |
| React              | http://localhost:3101/demo/react/    |
| SvelteKit          | http://localhost:3102/demo/svelte/   |
| Next               | http://localhost:3103/demo/next/     |
| PHP                | http://localhost:3104/demo/php/      |
| Laravel + Filament | http://localhost:3105/demo/filament/ |

Run one app: `pnpm --filter react-demo dev`, or a few: `pnpm turbo dev --filter=next-demo --filter=svelte-demo`.

Dev-mode notes:

- The shell's demo links point at each demo's dev port, and "Back to portfolio" in the demo bar
  points at the shell on :3100. `pnpm preview` / production use one origin for all of them.
- The first `pnpm dev` packs the Laravel app (needs PHP + Composer, ~30 s). After changing
  `apps/filament-demo/laravel/`, run `pnpm --filter filament-demo bundle` (or delete
  `apps/filament-demo/laravel.zip`) and restart.
- PHP sources in `apps/php-demo/php/` reload the page, which restarts PHP (data resets).
- Ports already in use: `lsof -ti :3101 | xargs kill`.

## Build and preview exactly like GitHub Pages

```bash
pnpm build      # turbo run build — cached per app
pnpm preview    # assemble dist/ and serve it at http://localhost:4173/
pnpm test:dist  # smoke-test the assembled site
```

`pnpm preview` serves `dist/` the way Pages does: real files only, `/x` → `/x/` redirects,
`404.html` for anything missing. It is the path-accurate check before pushing.

Quality gates (all run in CI):

```bash
pnpm format:check
pnpm turbo run lint typecheck test
```

## How the repo is organised

```text
apps/
  shell/            Next.js static export → /
  next-demo/        Next.js static export → /demo/next/
  react-demo/       Vite + React 18 → /demo/react/ (+ widget.js)
  svelte-demo/      SvelteKit static → /demo/svelte/ (+ widget.js)
  php-demo/         Vite host + Service Worker + php-wasm → /demo/php/
  filament-demo/    Vite host + php-wasm; laravel/ is the real Laravel app → /demo/filament/
packages/
  ui-tokens/        tokens.css — colours, spacing, light/dark (every app imports it)
  ui-kit/           app.css + icons.svg + logo.svg + illustrations/ (shared UI look)
  demo-bar/         <pf-demo-bar> custom element + theme bus + build-info fetch
  php-runtime/      php-wasm worker, Service Worker, Vite plugin (php-demo + filament-demo)
  skills/           skills.json + type + tests
  config/           shared tsconfig, ESLint and Prettier config
scripts/
  assemble.mjs      copy every app build into dist/ by route, add .nojekyll, 404.html, build-info.json
  preview.mjs       Pages-like static server for dist/
  dist.test.mjs     smoke tests for the assembled site
```

Shared pieces:

- **Top bar** — every demo renders `<pf-demo-bar stack="…" version="…" home="…">`. The version
  is read live (React's `version`, `window.next.version`, Svelte's package version,
  `phpversion()` / `app()->version()` from php-wasm); the commit SHA and time come from
  `/build-info.json`, written by `assemble.mjs` (keeps Turbo's cache valid across commits).
- **Theme** — `localStorage['pf-theme']` + a `pf:theme` CustomEvent; the `storage` event syncs
  other tabs and the PHP iframes.
- **UI kit** (`@pf/ui-kit`) — framework-free CSS on top of the tokens:
  - Shell: `pf-app`, `pf-sidebar` (`pf-brand`, `pf-nav__item[aria-current]`, `pf-soon`),
    `pf-topbar`, `pf-search`, `pf-content`, `pf-page-head`, drawer + `pf-scrim` at ≤ 900px.
  - Components: `pf-card`, `pf-kpi` (+ `--violet|--green|--amber`, `pf-delta`), `pf-badge--*`
    (statuses, priorities, tones), `pf-btn` (`--primary|--ghost|--icon`), `pf-input`,
    `pf-select`, `pf-tabs`, `pf-table`, `pf-avatar`, `pf-list`, `pf-progress`, `pf-banner`,
    `pf-drawer`, `pf-empty`, `pf-skeleton`, `pf-grid` + `pf-span-*`, chart helpers.
  - Icons: `<svg class="pf-icon" aria-hidden="true"><use href="<sprite url>#cart"/></svg>`.
    Vite apps import the sprite with `?url`; the Next apps copy it into `public/kit/` (`pnpm kit`),
    because Next's image import can't size an SVG sprite.
  - Illustrations are small flat SVGs; use them as `<img>` (gradient ids are per file).

## Add a skill

Edit `packages/skills/skills.json` (`id`, `name`, `branch`, `icon` = a simple-icons slug,
`level` 1–5, `years`, `description`, optional `demoPath`, `children`). `children` in the same group draw the tree branches on the home-page skill map; links across groups show as dashed curves. If the icon is new, add
its import to `apps/shell/components/brand-icons.ts`. `pnpm test` validates the file.

## Add a demo

1. Create `apps/<name>` with `build`, `dev` (`--port ${PORT:-31xx}`), `lint`, `typecheck` scripts.
2. Set its base path to `${BASE_PATH}/demo/<name>/` (Vite `base`, Next `basePath` + `assetPrefix`,
   SvelteKit `paths.base`) and render `<pf-demo-bar>`.
3. Add it to `APPS` in `scripts/assemble.mjs` (`spa: true` only if deep links must fall back to
   the app's own `index.html`).
4. Add a card to `apps/shell/content/demos.json`, point the skill's `demoPath` at it, add its dev
   port to `apps/shell/components/href.ts`, and add the route to `apps/shell/app/sitemap.ts`.
5. `pnpm build && pnpm preview`, then `pnpm test:dist`.

## Deployment

1. The repo is **`SkyWalk11/portfolio`**, a project site served at
   **https://skywalk11.github.io/portfolio/**, so `.github/workflows/deploy.yml` builds with
   `BASE_PATH: /portfolio`. (A `<username>.github.io` repo would be served at `/`: set
   `BASE_PATH: ''`.) To preview with the same paths locally:
   `BASE_PATH=/portfolio pnpm build && BASE_PATH=/portfolio pnpm preview`.
2. Fill in `apps/shell/content/profile.json` and `experience.json` (they ship
   with `[placeholder]` values). `siteUrl` / `repoUrl` already point at SkyWalk11.
3. **Settings → Pages → Source: GitHub Actions.**
4. Run the workflow: **Actions → Deploy to GitHub Pages → Run workflow**. It's manual-only for
   now (no `push` trigger); add `push: branches: [main]` under `on:` in
   `.github/workflows/deploy.yml` to deploy on every push. The workflow installs, checks
   formatting, runs lint/typecheck/test, builds every app (Turbo cache restored between runs),
   packs Laravel with PHP 8.3 + Composer, assembles `dist/`, smoke-tests it and deploys with
   `actions/deploy-pages`.

## Known limits of static hosting

- **No server state.** Every demo keeps data in the visitor's browser: IndexedDB (React), memory
  (Svelte), SQLite inside php-wasm (PHP, Laravel). PHP and Laravel data **reset on reload**, and
  the pages say so.
- **PHP needs a Service Worker.** The first visit registers it before PHP starts; PHP pages
  render inside an iframe of the demo page (a top-level PHP page would unload the tab that runs
  PHP). Browsers without Service Workers can't run those two demos.
- **WebAssembly is heavy on the first visit.** The PHP demo downloads ~7 MB (gzip); the Filament
  demo ~45 MB (PHP, ICU data for `ext-intl`, the 16 MB app zip). Everything is cached afterwards,
  and the home page loads no wasm.
- **WebAssembly can't be interrupted:** the PHP playground stops code after 5 s by restarting
  PHP.
- **No secrets.** Everything is public — including the Laravel demo's `APP_KEY` and its
  auto-login, which are safe only because the app runs entirely in the visitor's browser.
- **One `404.html` for the whole site.** Prerendered apps (Next, SvelteKit) have a real file per
  route; the PHP demos bounce unknown deep links to their page with `?to=`.
- The React and Svelte demos still build `widget.js` web components; the home page no longer
  embeds them.

Design and implementation decisions are recorded in the project notes (Obsidian vault:
`Projects/github-portfolio/decisions.md`).
