import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
    // Include the portrait at 1x and 2x, plus narrow one-column cards.
    imageSizes: [32, 48, 64, 80, 96, 128, 160, 256, 320, 384, 480],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "skillicons.dev",
        port: "",
        pathname: "/icons/**",
      },
      {
        protocol: "https",
        hostname: "user-images.githubusercontent.com",
        port: "",
        pathname: "/958486/218346783-72be5ae3-b953-4dd7-b239-788a882fdad6.svg",
      },
    ],
  },
};

export default nextConfig;
