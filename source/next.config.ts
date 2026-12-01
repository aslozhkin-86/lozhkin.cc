import type { NextConfig } from "next";

// Files named page.dev.tsx (the local Playground) are routes only in the dev server.
// Production builds ignore them, so the Playground never reaches the static site.
// Same value as PHASE_DEVELOPMENT_SERVER in next/constants; vinext passes it to config functions.
const PHASE_DEVELOPMENT_SERVER = "phase-development-server";
const productionPageExtensions = ["tsx", "ts", "jsx", "js"];

export default function nextConfig(phase: string): NextConfig {
  return {
    images: { unoptimized: true },
    pageExtensions:
      phase === PHASE_DEVELOPMENT_SERVER
        ? ["dev.tsx", ...productionPageExtensions]
        : productionPageExtensions,
  };
}
