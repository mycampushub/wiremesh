import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export — the site is fully prerendered (all routes have
     generateStaticParams / are static), so it deploys to Cloudflare
     Pages as plain files in `out/`. Note: `next start` is not
     available with output: "export"; local development via
     `next dev` is unaffected. */
  output: "export",

  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "*.space-z.ai",
    "space-z.ai",
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
