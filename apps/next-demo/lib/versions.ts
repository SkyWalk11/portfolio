// Versions from the installed packages at build time (never hand-typed).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const json = (p: string) =>
  JSON.parse(readFileSync(join(process.cwd(), p), 'utf8')) as Record<string, string>;
const ver = (pkg: string) => json(`node_modules/${pkg}/package.json`).version ?? '?';

export const versions: [string, string][] = [
  ['Next.js', ver('next')],
  ['React', ver('react')],
  ['framer-motion', ver('framer-motion')],
  ['TypeScript', ver('typescript')],
];
export const sourceUrl = `${json('../shell/content/profile.json').repoUrl}/tree/main/apps/next-demo`;
