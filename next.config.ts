import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hi2lmvsffy.ufs.sh',
      },
    ],
  },
};

export default nextConfig;
