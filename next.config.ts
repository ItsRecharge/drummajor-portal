import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite (dev DB) ships WASM + a Node FS layer that breaks when bundled.
  // Keep it (and its Prisma adapter) external so it's loaded via native require.
  serverExternalPackages: ["@electric-sql/pglite", "pglite-prisma-adapter"],
  experimental: {
    serverActions: {
      // Add music / Add parts send every part PDF in one request, and scanned
      // sets run well past 10 MB (images and roster pages are smaller). The
      // forms cap a submit at MAX_UPLOAD_MB (90) so this leaves headroom.
      bodySizeLimit: "100mb",
    },
  },
};

export default nextConfig;
