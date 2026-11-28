// Second build: <react-kanban-mini> as one self-contained ES module (React bundled in) that the
// shell imports lazily. Written next to the app build as dist/widget.js.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { define } from './build-info.ts';

export default defineConfig({
  plugins: [react()],
  define: { ...define, 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    lib: { entry: 'src/widget.tsx', formats: ['es'], fileName: () => 'widget.js' },
  },
});
