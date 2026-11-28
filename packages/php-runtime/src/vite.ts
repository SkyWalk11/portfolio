// Vite setup for php-wasm apps (php-demo, filament-demo):
// - serves/emits the plain-JS service worker at <base>sw.js,
// - bundles only PHP 8.3: @php-wasm/web lazily imports every PHP version plus intl/ICU (~400 MB);
//   the others are swapped for a stub so dist/ carries just the two 8.3 builds (JSPI + Asyncify),
// - the options the @php-wasm/web README asks for.
import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

const PHP = '8-3';
const STUB = '\0pf-php-stub';
const source = () => readFileSync(new URL('./sw.js', import.meta.url), 'utf8');

function onlyOneVersion(intl: boolean): Plugin {
  return {
    name: 'pf-php-only-one-version',
    enforce: 'pre',
    resolveId(id) {
      const other = /^@php-wasm\/web-(\d-\d)$/.exec(id);
      if (other && other[1] !== PHP) return STUB;
      // intl + its ICU data (~30 MB) only for apps that ask for it (Filament needs ext-intl).
      if (
        !intl &&
        (/(^|\/)extensions\/intl\/intl\.so\?url$/.test(id) || /shared\/icu\.dat$/.test(id))
      )
        return STUB;
      return null;
    },
    load(id) {
      if (id !== STUB) return null;
      return `const off = () => { throw new Error('Not bundled in this demo'); };
export default ''; export const getPHPLoaderModule = off; export const getIntlExtensionPath = off;`;
    },
  };
}

/** `intl: true` ships PHP's intl extension + ICU data; pair it with `BootOptions.intl`. */
export function phpWasm({ intl = false }: { intl?: boolean } = {}): Plugin[] {
  return [
    onlyOneVersion(intl),
    {
      name: 'pf-php-config',
      config: () => ({
        assetsInclude: [/\.dat$/, /\.so$/, /\.la$/],
        optimizeDeps: { exclude: ['@php-wasm/web'] },
        // php-wasm lives in the worker bundle, which has its own plugin list.
        worker: { format: 'es', plugins: () => [onlyOneVersion(intl)] },
      }),
    },
    {
      name: 'pf-php-sw',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (!req.url?.split('?')[0]?.endsWith('/sw.js')) return next();
          res.setHeader('content-type', 'text/javascript');
          res.end(source());
        });
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sw.js', source: source() });
      },
    },
  ];
}
