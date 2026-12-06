/** @type {import('next').NextConfig} */
// Static export for the GitHub Pages SIT site. Off by default so the
// Cloudflare Pages and Vercel builds are unchanged.
const isPagesExport = process.env.PAGES_EXPORT === '1'
const basePath = process.env.PAGES_BASE_PATH || ''

const nextConfig = {
  reactStrictMode: true,
  ...(isPagesExport && {
    output: 'export',
    trailingSlash: true,
    ...(basePath && { basePath, assetPrefix: basePath }),
  }),
  
  // TypeScript configuration
  typescript: {
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors. Use with caution!
    ignoreBuildErrors: true,
  },
  
  // ESLint configuration
  eslint: {
    // Only run ESLint on these directories during production builds
    // This allows build to succeed with warnings
    ignoreDuringBuilds: true,
  },
  
  // Enable SWC minification
  swcMinify: true,
  
  // Experimental features
  experimental: {
    // Enable Turbopack for faster development
    turbo: {
      rules: {
        '*.ts': ['ts-loader'],
        '*.tsx': ['ts-loader'],
      },
    },
  },
  
  // Image optimization
  images: {
    domains: ['localhost'],
    ...(isPagesExport && { unoptimized: true }),
  },
  
  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  },
}

export default nextConfig
