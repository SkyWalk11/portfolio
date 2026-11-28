import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.BASE_PATH ?? '',
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH ?? '' },
  transpilePackages: ['@pf/demo-bar'],
};

export default config;
