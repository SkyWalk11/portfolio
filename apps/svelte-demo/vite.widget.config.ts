// Second build: <svelte-live-feed> as one ES module, compiled as a custom element.
// Plain vite-plugin-svelte (no Kit) — the widget is a single component, no routing.
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { define } from './build-info.ts';

export default defineConfig({
  define,
  plugins: [svelte({ compilerOptions: { customElement: true } })],
  build: {
    outDir: 'build',
    emptyOutDir: false,
    copyPublicDir: false,
    lib: { entry: 'src/widget/index.ts', formats: ['es'], fileName: () => 'widget.js' },
  },
});
