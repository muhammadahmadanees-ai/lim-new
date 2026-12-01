const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : 'wgthxkqhjaxjccmeitwt.supabase.co';

const allowedSupabaseHosts = Array.from(
  new Set([
    supabaseHostname,
    'wgthxkqhjaxjccmeitwt.supabase.co',
    'kagimdnkyqfduhcbkceo.supabase.co',
    'wqkdkypfpgvubxfzokmg.supabase.co',
  ])
);

const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      ...allowedSupabaseHosts.map((hostname) => ({
        protocol: 'https',
        hostname,
        pathname: '/storage/v1/object/public/**',
      })),
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
    // Serve pre-optimized WebP/AVIF directly from Supabase CDN without /_next/image proxy timeouts
    unoptimized: true,
  },

  // Permanent 301 redirects for canonical host, singular /collection, and /visualizer
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'limfactory.co' }],
        destination: 'https://www.limfactory.co/:path*',
        permanent: true,
      },
      {
        source: '/collection',
        destination: '/collections',
        permanent: true,
      },
      {
        source: '/tiles',
        destination: '/collections',
        permanent: true,
      },
      {
        source: '/collections/tiles',
        destination: '/collections',
        permanent: true,
      },
      {
        source: '/collections/tiles/:slug',
        destination: '/collections/:slug',
        permanent: true,
      },
      {
        source: '/collection/:path*',
        destination: '/collections/:path*',
        permanent: true,
      },
      {
        source: '/faqs',
        destination: '/faq',
        permanent: true,
      },
      {
        source: '/visualizer',
        destination: '/room-visualizer',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-of-service',
        permanent: true,
      },
    ];
  },

  // Cache headers for static assets and proxied images (Section 6, Items 1-2)
  async headers() {
    return [
      {
        // Long cache for all static assets in /public
        source: '/:path*.(png|jpg|jpeg|webp|avif|svg|ico|mp4)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
