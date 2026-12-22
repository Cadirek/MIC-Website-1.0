import type { NextConfig } from "next";

/* Cloudflare sets one of the first two while it builds. The site is then written to out/ as plain files. */
const plainFiles = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES || process.env.PLAIN_FILES);

const nextConfig: NextConfig = {
  ...(plainFiles && { output: "export", images: { unoptimized: true } }),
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
