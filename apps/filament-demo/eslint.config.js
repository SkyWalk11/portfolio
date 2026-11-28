import pf from '@pf/config/eslint';

const config = [
  { ignores: ['laravel/**', '.build/**'] },
  ...pf,
  {
    files: ['scripts/**'],
    languageOptions: {
      globals: { URL: 'readonly', process: 'readonly', console: 'readonly' },
    },
  },
];
export default config;
