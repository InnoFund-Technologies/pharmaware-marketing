import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Screenshots are full of small text, so they need more than the default 75.
    qualities: [75, 85],
  },
};

export default nextConfig;
