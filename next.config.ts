import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { viewTransition: true },
  images: {
    remotePatterns: [new URL("https://cdn.21st.dev/assets/mirror/**")],
  },
  async redirects() {
    return [
      {
        source: "/side-quests",
        destination: "/playground",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
