import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  webpack: (config, { isServer, dev }) => {
    if (isServer) config.resolve.alias['msw/browser'] = false;
    if (dev) {
      // Playwright MCP 로그 파일 변경으로 HMR이 무한 반복되지 않도록 감시에서 제외
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ['**/node_modules/**', '**/.git/**', '**/.next-dev/**', '**/.playwright-mcp/**'],
      };
    }
    return config;
  },
  output: 'export',
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  assetPrefix:
    process.env.NODE_ENV === 'production' && !process.env.VERCEL && !process.env.ANDROID_BUILD
      ? './'
      : undefined,
  trailingSlash: true,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
