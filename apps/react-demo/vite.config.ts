import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { define } from './build-info.ts';

export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/demo/react/`,
  plugins: [react()],
  define,
});
