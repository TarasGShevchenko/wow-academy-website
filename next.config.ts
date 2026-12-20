import type { NextConfig } from 'next'

import { PRODUCTION_HOST } from './constants'

const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]

const nextConfig: NextConfig = {
  devIndicators: false,

  // Only the real domain may be indexed. Everything else (*.vercel.app, staging, previews) gets
  // noindex. While PRODUCTION_HOST is null (no domain yet) that means every host.
  async headers() {
    if (!PRODUCTION_HOST) return [{ source: '/:path*', headers: noindex }]

    const host = PRODUCTION_HOST.replace(/\./g, '\\.')
    return [
      {
        source: '/:path*',
        missing: [{ type: 'host', value: `(www\\.)?${host}` }],
        headers: noindex,
      },
    ]
  },
}

export default nextConfig
