// Build-time constants: versions read from the installed packages (not hand-typed) and the
// source link from the shell's profile, so there is one place to set the repo URL.
import { readFileSync } from 'node:fs';

const json = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const ver = (pkg: string): string => json(`./node_modules/${pkg}/package.json`).version;

const profile = json('../shell/content/profile.json') as { repoUrl: string };

export const define = {
  __VITE_VERSION__: JSON.stringify(ver('vite')),
  __LIBS__: JSON.stringify({
    '@dnd-kit/core': ver('@dnd-kit/core'),
    '@dnd-kit/sortable': ver('@dnd-kit/sortable'),
    'framer-motion': ver('framer-motion'),
    'idb-keyval': ver('idb-keyval'),
  }),
  __SOURCE_URL__: JSON.stringify(`${profile.repoUrl}/tree/main/apps/react-demo`),
};
