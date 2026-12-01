/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  async redirects() {
    const serviceSlugs = [
      'chimney-sweep-little-elm-tx',
      'chimney-cleaning-little-elm-tx',
      'chimney-inspection-little-elm-tx',
      'chimney-repair-little-elm-tx',
      'fireplace-cleaning-little-elm-tx',
      'chimney-cap-installation-little-elm-tx',
      'chimney-crown-repair-little-elm-tx',
      'chimney-leak-repair-little-elm-tx',
      'chimney-flashing-repair-little-elm-tx',
      'chimney-maintenance-little-elm-tx',
      'wood-stove-cleaning-little-elm-tx',
      'creosote-removal-little-elm-tx',
    ];

    const locationSlugs = [
      'chimney-sweep-frisco-tx',
      'chimney-sweep-the-colony-tx',
      'chimney-sweep-prosper-tx',
      'chimney-sweep-aubrey-tx',
      'chimney-sweep-oak-point-tx',
      'chimney-sweep-cross-roads-tx',
      'chimney-sweep-lakewood-village-tx',
      'chimney-sweep-savannah-tx',
      'chimney-sweep-denton-tx',
      'chimney-sweep-corinth-tx',
    ];

    return [
      {
        source: '/services',
        destination: '/our-services',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/about-us',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/frequently-asked-questions',
        permanent: true,
      },
      {
        source: '/faqs',
        destination: '/frequently-asked-questions',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      ...serviceSlugs.map((slug) => ({
        source: `/services/${slug}`,
        destination: `/${slug}`,
        permanent: true,
      })),
      ...locationSlugs.flatMap((slug) => [
        {
          source: `/locations/${slug}`,
          destination: `/${slug}`,
          permanent: true,
        },
        {
          source: `/service-areas/${slug}`,
          destination: `/${slug}`,
          permanent: true,
        },
      ]),
    ];
  },
};

export default nextConfig;
