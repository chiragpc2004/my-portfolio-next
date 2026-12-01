import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  async redirects() {
    // The Eyebright case study used to live at /work/teachable-machine.
    return [{ source: "/work/teachable-machine", destination: "/work/eyebright", permanent: true }];
  },
};

export default nextConfig;
