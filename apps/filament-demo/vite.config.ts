import { defineConfig } from 'vite';
import { phpWasm } from '@pf/php-runtime/vite';
import { define } from './build-info.ts';

export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/demo/filament/`,
  plugins: [phpWasm({ intl: true })], // Filament requires ext-intl
  define,
  // The Laravel sources are packed into laravel.zip; don't let the dev server watch vendor/.
  server: { watch: { ignored: ['**/laravel/**', '**/.build/**'] } },
});
