import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    localPatterns: [
      {
        pathname: "/**",
        search: "?v=20260710",
      },
    ],
  },
};

export default nextConfig;
