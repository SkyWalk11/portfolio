// <pf-demo-bar stack="SvelteKit 2 (static)" version="2.20.0" home="/"></pf-demo-bar>
// Browser-only: import as a side effect ('@pf/demo-bar/element') from client code.
import { getBuildInfo, getTheme, initTheme, setTheme, THEME_EVENT } from './theme';

const css = `
:host { display: block; position: sticky; top: 0; z-index: 1000; font: 14px/1.4 var(--pf-font-sans);
  background: var(--pf-surface); color: var(--pf-text); border-bottom: 1px solid var(--pf-border); }
/* One fixed-height row at every width (the badge truncates instead of wrapping), so the height
   reserved in tokens.css before this element is defined is exact: no layout shift. */
nav { display: flex; align-items: center; gap: var(--pf-space-3); height: var(--pf-bar-height);
  padding: 0 var(--pf-space-4); white-space: nowrap; }
a { color: var(--pf-accent); text-decoration: none; font-weight: 600; flex: none; }
a:hover { text-decoration: underline; }
.badge { margin-inline-start: auto; display: inline-flex; align-items: center; gap: var(--pf-space-2);
  color: var(--pf-muted); font-size: 13px; min-width: 0; }
.badge > span:last-child { overflow: hidden; text-overflow: ellipsis; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pf-ok); flex: none; }
code { font-family: var(--pf-font-mono); font-size: 12px; }
button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--pf-border);
  border-radius: var(--pf-radius-sm); padding: 2px 10px; cursor: pointer; flex: none; }
a:focus-visible, button:focus-visible { outline: 2px solid var(--pf-accent); outline-offset: 2px; }
@media (max-width: 480px) { .short-hide { display: none; } }
`;

// ponytail: `pnpm dev` runs each demo on its own 31xx port, so "/" there isn't the shell; send
// the link to the shell's dev port (3100). Preview/production share one origin and keep `home`.
const homeLink = (home: string): string =>
  location.hostname === 'localhost' && /^310[1-9]$/.test(location.port)
    ? 'http://localhost:3100/'
    : home;

class PfDemoBar extends HTMLElement {
  static observedAttributes = ['stack', 'version', 'home'];
  #root = this.attachShadow({ mode: 'open' });
  #onTheme = () => this.#renderToggle();

  connectedCallback(): void {
    initTheme();
    this.#render();
    window.addEventListener(THEME_EVENT, this.#onTheme);
    void getBuildInfo(this.#home).then((info) => {
      const el = this.#root.querySelector('.build');
      if (el && info) el.textContent = ` · ${info.sha.slice(0, 7)} · ${info.time.slice(0, 10)}`;
      this.#syncTitle();
    });
  }

  disconnectedCallback(): void {
    window.removeEventListener(THEME_EVENT, this.#onTheme);
  }

  attributeChangedCallback(): void {
    if (this.isConnected) this.#render();
  }

  get #home(): string {
    return this.getAttribute('home') ?? '/';
  }

  #render(): void {
    const stack = this.getAttribute('stack') ?? '';
    const version = this.getAttribute('version');
    this.#root.innerHTML = `<style>${css}</style>
      <nav aria-label="Demo">
        <a href="${encodeURI(homeLink(this.#home))}">← Back to portfolio</a>
        <span class="badge" role="status"><span class="dot" aria-hidden="true"></span>
          <span>Running on: <strong></strong><span class="short-hide"> · in your browser</span><code class="build"></code></span></span>
        <button type="button"></button>
      </nav>`;
    // textContent, not innerHTML, for attribute values
    const label = this.#root.querySelector('strong');
    if (label) label.textContent = version ? `${stack} ${version}` : stack;
    this.#syncTitle();
    this.#root
      .querySelector('button')
      ?.addEventListener('click', () => setTheme(getTheme() === 'dark' ? 'light' : 'dark'));
    this.#renderToggle();
  }

  /** Full badge text as a tooltip, since it truncates on narrow screens. */
  #syncTitle(): void {
    const badge = this.#root.querySelector<HTMLElement>('.badge');
    if (badge) badge.title = (badge.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  #renderToggle(): void {
    const btn = this.#root.querySelector('button');
    if (!btn) return;
    const dark = getTheme() === 'dark';
    btn.textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  }
}

if (!customElements.get('pf-demo-bar')) customElements.define('pf-demo-bar', PfDemoBar);

declare global {
  interface HTMLElementTagNameMap {
    'pf-demo-bar': PfDemoBar;
  }
}
