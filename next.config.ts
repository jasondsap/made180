import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        // Unlisted client plan pages: static HTML in public/plans, served without the .html
        source: '/plans/:slug',
        destination: '/plans/:slug.html',
      },
      {
        // Unlisted product documents: static HTML in public/documents, served without the .html
        source: '/documents/:slug',
        destination: '/documents/:slug.html',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/documents/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
      {
        source: '/plans/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Short URL printed on the Kentucky Recovery Rally QR code
        source: '/rally',
        destination: '/made180/KentuckyRecoveryRally',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
