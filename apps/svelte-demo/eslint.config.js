import pf from '@pf/config/eslint';
import svelte from 'eslint-plugin-svelte';
import tseslint from 'typescript-eslint';

const config = [
  { ignores: ['.svelte-kit/**', 'build/**'] },
  ...pf,
  ...svelte.configs.recommended,
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
    // svelte-check (TypeScript) already catches undefined names; no-undef can't see TS globals.
    rules: { 'no-undef': 'off' },
  },
  {
    // The widget isn't inside the Kit app (no $app/paths); HowBuilt only links off-site.
    files: ['src/widget/**', 'src/lib/HowBuilt.svelte'],
    rules: { 'svelte/no-navigation-without-resolve': 'off' },
  },
];
export default config;
