import pf from '@pf/config/eslint';

const config = [
  ...pf,
  {
    files: ['src/sw.js'],
    languageOptions: {
      globals: {
        self: 'readonly',
        location: 'readonly',
        caches: 'readonly',
        fetch: 'readonly',
        Response: 'readonly',
        Headers: 'readonly',
        MessageChannel: 'readonly',
        URL: 'readonly',
        Uint8Array: 'readonly',
      },
    },
  },
];
export default config;
