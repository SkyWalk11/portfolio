// Versions read from installed packages at build time; source link from the shell's profile.
import { readFileSync } from 'node:fs';

const json = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const ver = (pkg: string): string => json(`./node_modules/${pkg}/package.json`).version;
const profile = json('../shell/content/profile.json') as { repoUrl: string };

export const define = {
  __SVELTE_VERSION__: JSON.stringify(ver('svelte')),
  __KIT_VERSION__: JSON.stringify(ver('@sveltejs/kit')),
  __VITE_VERSION__: JSON.stringify(ver('vite')),
  __ADAPTER_VERSION__: JSON.stringify(ver('@sveltejs/adapter-static')),
  __SOURCE_URL__: JSON.stringify(`${profile.repoUrl}/tree/main/apps/svelte-demo`),
};
