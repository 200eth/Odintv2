import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.pexels.com',
        pathname: '/**',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: (() => {
              const dev = process.env.NODE_ENV !== 'production'
              const scriptSrc = dev
                ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:"
                : "script-src 'self' 'unsafe-inline'"
              const connectSrc = dev
                ? "connect-src 'self' ws: http://localhost:* http://127.0.0.1:*"
                : "connect-src 'self'"
              return [
                "default-src 'self'",
                scriptSrc,
                connectSrc,
                "img-src 'self' data: https://images.unsplash.com https://images.pexels.com https://www.pexels.com",
                "style-src 'self' 'unsafe-inline'",
                "font-src 'self'",
                "frame-ancestors 'self'",
                "base-uri 'self'",
                "form-action 'self'",
              ].join('; ')
            })(),
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=*',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ]
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
}

export default nextConfig
