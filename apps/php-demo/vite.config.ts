import { defineConfig } from 'vite';
import { phpWasm } from '@pf/php-runtime/vite';
import { define } from './build-info.ts';

export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/demo/php/`,
  plugins: [phpWasm()],
  define,
});
