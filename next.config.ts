import type { NextConfig } from "next";
import vercel from "./vercel.json";

const nextConfig: NextConfig = {
  // Infaris Cloud runs the traced server only (.next/standalone): a small image instead of all of node_modules.
  output: "standalone",
  // The root is read-only on Infaris Cloud: ISR regenerations stay in memory instead of being written into .next.
  experimental: { isrFlushToDisk: false },
  // Security headers live in vercel.json; Next.js applies them itself so they also work outside Vercel (Infaris Cloud).
  poweredByHeader: false,
  // One address: www forwards to the domain without www.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.mhcarcleaning.nl" }],
        destination: "https://mhcarcleaning.nl/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return vercel.headers ?? [];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default nextConfig;
