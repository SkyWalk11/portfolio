import type { NextConfig } from 'next';

const basePath = `${process.env.BASE_PATH ?? ''}/demo/next`;

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: { unoptimized: true },
  // fetch() is not base-path aware; the client chart needs the prefix for /metrics.json.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  transpilePackages: ['@pf/demo-bar'],
};

export default config;
