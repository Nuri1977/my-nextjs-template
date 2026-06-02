import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "randomuser.me" },
      { protocol: "https", hostname: "media.istockphoto.com" },
      { protocol: "https", hostname: "utfs.io" },
      { protocol: "https", hostname: "uploadthing.com" },
      { protocol: "https", hostname: "files.uploadthing.com" },
      {
        protocol: "https",
        hostname: "*.utfs.io",
      },
    ],
  },
  allowedDevOrigins: [
    "9004-idx-studio-1744504031934.cluster-blu4edcrfnajktuztkjzgyxzek.cloudworkstations.dev",
  ],
};

export default nextConfig;
