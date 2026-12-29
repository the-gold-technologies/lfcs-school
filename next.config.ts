import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Content images are uploaded through the CMS to Cloudinary
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/kdiu9prw/**",
      },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  experimental: {
    serverActions: {
      // Careers form accepts a CV up to 5 MB (MAX_CV_BYTES); leave room for the other fields
      bodySizeLimit: "6mb",
    },
  },
  async headers() {
    return [
      // Build assets (JS/CSS chunks) must stay crawlable so Google can render pages,
      // but they should never appear in search results. Never Disallow /_next/ in robots.txt.
      {
        source: "/_next/static/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      // Many apps encode "&" as "%26" when sharing links; send those to the real page.
      {
        source: "/news-%26-events",
        destination: "/news-&-events",
        permanent: true,
      },
      // The Start a School page moved to /school-franchise; keep old links working.
      {
        source: "/start-school",
        destination: "/school-franchise",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
