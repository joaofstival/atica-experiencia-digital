import type { NextConfig } from "next";

// raiz explícita: cada sessão roda num worktree (que pode ficar dentro da pasta principal);
// sem isso, o Next poderia escolher o pnpm-lock.yaml de fora como raiz.
const root = process.cwd();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: { root },
  outputFileTracingRoot: root,
  images: {
    formats: ["image/avif", "image/webp"],
    // qualidades aceitas pelo componente <Media quality={...}>
    qualities: [60, 75, 85],
  },
};

export default nextConfig;
