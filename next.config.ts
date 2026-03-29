import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  serverExternalPackages: [
    '@payloadcms/db-sqlite',
    'better-sqlite3',
    'sharp',
  ],
}

export default withPayload(nextConfig)
