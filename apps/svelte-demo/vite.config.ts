import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { define } from './build-info.ts';

const base = `${process.env.BASE_PATH ?? ''}/demo/svelte` as `/${string}`;

// SvelteKit 3: config lives here (svelte.config.js is no longer supported).
export default defineConfig({
  define,
  plugins: [
    sveltekit({
      adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
      // Absolute URLs: the "Back to portfolio" link is derived from resolve('/').
      paths: { base, relative: false },
      prerender: {
        // Links outside the base (the shell's favicon, "Back to portfolio") belong to other
        // apps of the same site; anything else that fails still breaks the build.
        handleHttpError: ({ path, message }) => {
          if (!path.startsWith(base)) return;
          throw new Error(message);
        },
      },
    }),
  ],
});
